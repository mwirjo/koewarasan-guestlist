const bcrypt = require('bcryptjs');
const Guest = require('../models/Guest');
const { isAdminRequest } = require('../middleware/deadline');

function sanitizeFamilyMembers(members, totalAttending) {
  const expectedExtraCount = Math.max(0, Number(totalAttending || 1) - 1);
  const cleaned = Array.isArray(members)
    ? members.map((m) => String(m || '').trim()).filter(Boolean)
    : [];
  return cleaned.slice(0, expectedExtraCount);
}

async function createOrUpdateRsvp(req, res) {
  try {
    const {
      fullName,
      pin,
      status = 'attending',
      totalAttending = 1,
      familyMembers = [],
      notes = '',
    } = req.body || {};

    const trimmedName = String(fullName || '').trim();
    if (!trimmedName) {
      return res.status(400).json({ error: 'Full name is required.' });
    }

    const normalizedName = Guest.normalizeName(trimmedName);
    const adminBypass = isAdminRequest(req);
    const existing = await Guest.findOne({ normalizedName });

    const numericStatus = ['attending', 'not_attending', 'pending'].includes(status)
      ? status
      : 'attending';
    const numericTotal =
      numericStatus === 'attending'
        ? Math.max(1, Number.parseInt(totalAttending, 10) || 1)
        : 0;
    const extraMembers = sanitizeFamilyMembers(familyMembers, numericTotal);

    if (!existing) {
      const pinStr = String(pin || '').trim();
      if (pinStr.length < 4) {
        return res.status(400).json({ error: 'A PIN of at least 4 characters is required.' });
      }
      const pinHash = await bcrypt.hash(pinStr, 10);
      const created = await Guest.create({
        fullName: trimmedName,
        normalizedName,
        status: numericStatus,
        totalAttending: numericTotal,
        familyMembers: extraMembers,
        notes: String(notes || '').trim(),
        pinHash,
      });

      const safeGuest = created.toObject();
      delete safeGuest.pinHash;
      return res.status(201).json({ guest: safeGuest });
    }

    if (!adminBypass) {
      const pinStr = String(pin || '').trim();
      const validPin = pinStr ? await bcrypt.compare(pinStr, existing.pinHash) : false;
      if (!validPin) {
        return res.status(401).json({ error: 'Invalid PIN for this guest entry.' });
      }
    }

    existing.fullName = trimmedName;
    existing.status = numericStatus;
    existing.totalAttending = numericTotal;
    existing.familyMembers = extraMembers;
    existing.notes = String(notes || '').trim();

    if (req.body && req.body.newPin && String(req.body.newPin).trim().length >= 4) {
      existing.pinHash = await bcrypt.hash(String(req.body.newPin).trim(), 10);
    }

    await existing.save();
    const safeGuest = existing.toObject();
    delete safeGuest.pinHash;
    return res.json({ guest: safeGuest });
  } catch (err) {
    console.error('createOrUpdateRsvp error:', err);
    return res.status(500).json({ error: 'Failed to save RSVP.' });
  }
}

module.exports = { createOrUpdateRsvp };
