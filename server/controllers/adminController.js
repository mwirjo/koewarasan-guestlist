const bcrypt = require('bcryptjs');
const Guest = require('../models/Guest');
const { isAdminRequest } = require('../middleware/deadline');

async function verifyAdmin(req, res) {
  if (!isAdminRequest(req)) {
    return res.status(401).json({ valid: false, error: 'Invalid admin password.' });
  }
  return res.json({ valid: true });
}

async function adminDeleteGuest(req, res) {
  try {
    if (!isAdminRequest(req)) {
      return res.status(401).json({ error: 'Admin authorization required.' });
    }

    const deleted = await Guest.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Guest not found.' });
    }
    return res.json({ deleted: true, id: req.params.id });
  } catch (err) {
    console.error('adminDeleteGuest error:', err);
    return res.status(500).json({ error: 'Failed to delete guest.' });
  }
}

function escapeCsv(value) {
  const str = String(value ?? '');
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

async function exportGuestsCsv(req, res) {
  try {
    if (!isAdminRequest(req)) {
      return res.status(401).json({ error: 'Admin authorization required.' });
    }

    const guests = await Guest.find().select('-pinHash').sort({ fullName: 1 }).lean();
    const headers = [
      'Full Name',
      'Status',
      'Total Attending',
      'Family Members',
      'Notes',
      'Updated At',
    ];
    const rows = guests.map((g) => [
      escapeCsv(g.fullName),
      escapeCsv(g.status),
      escapeCsv(g.totalAttending),
      escapeCsv((g.familyMembers || []).join('; ')),
      escapeCsv(g.notes),
      escapeCsv(g.updatedAt ? new Date(g.updatedAt).toISOString() : ''),
    ]);

    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="koewarasan-guestlist.csv"');
    return res.send(csv);
  } catch (err) {
    console.error('exportGuestsCsv error:', err);
    return res.status(500).json({ error: 'Failed to export CSV.' });
  }
}

async function adminCreateGuest(req, res) {
  try {
    if (!isAdminRequest(req)) {
      return res.status(401).json({ error: 'Admin authorization required.' });
    }

    const { fullName, pin = '1234', status = 'pending', totalAttending = 1, familyMembers = [], notes = '' } = req.body || {};
    const trimmedName = String(fullName || '').trim();
    if (!trimmedName) {
      return res.status(400).json({ error: 'Full name is required.' });
    }

    const normalizedName = Guest.normalizeName(trimmedName);
    const pinHash = await bcrypt.hash(String(pin).trim() || '1234', 10);

    const doc = await Guest.findOneAndUpdate(
      { normalizedName },
      {
        fullName: trimmedName,
        normalizedName,
        status,
        totalAttending: status === 'attending' ? Math.max(1, Number(totalAttending) || 1) : 0,
        familyMembers: Array.isArray(familyMembers) ? familyMembers : [],
        notes: String(notes || '').trim(),
        pinHash,
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    const safe = doc.toObject();
    delete safe.pinHash;
    return res.status(201).json({ guest: safe });
  } catch (err) {
    console.error('adminCreateGuest error:', err);
    return res.status(500).json({ error: 'Failed to upsert guest.' });
  }
}

module.exports = {
  verifyAdmin,
  adminDeleteGuest,
  exportGuestsCsv,
  adminCreateGuest,
};
