const Guest = require('../models/Guest');
const { getDeadlineDate } = require('../middleware/deadline');

async function listGuests(req, res) {
  try {
    const q = String(req.query.q || '').trim().toLowerCase();
    const filter = q
      ? {
          $or: [
            { fullName: { $regex: q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' } },
            { familyMembers: { $elemMatch: { $regex: q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' } } },
          ],
        }
      : {};

    const guests = await Guest.find(filter)
      .select('-pinHash')
      .sort({ fullName: 1 })
      .lean();

    const summary = guests.reduce(
      (acc, g) => {
        acc.totalEntries += 1;
        if (g.status === 'attending') {
          acc.attendingEntries += 1;
          acc.totalHeadcount += Number(g.totalAttending || 0);
        } else if (g.status === 'not_attending') {
          acc.declinedEntries += 1;
        } else {
          acc.pendingEntries += 1;
        }
        return acc;
      },
      {
        totalEntries: 0,
        attendingEntries: 0,
        declinedEntries: 0,
        pendingEntries: 0,
        totalHeadcount: 0,
      }
    );

    const deadline = getDeadlineDate();
    return res.json({
      guests,
      summary,
      deadlineIso: deadline.toISOString(),
      locked: new Date() >= deadline,
    });
  } catch (err) {
    console.error('listGuests error:', err);
    return res.status(500).json({ error: 'Failed to load guestlist.' });
  }
}

module.exports = { listGuests };
