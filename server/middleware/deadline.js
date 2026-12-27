const DEFAULT_DEADLINE_ISO = '2027-01-01T00:00:00-03:00';

function getDeadlineDate() {
  const raw = (process.env.DEADLINE_ISO || DEFAULT_DEADLINE_ISO).trim();
  const parsed = new Date(raw);
  return Number.isNaN(parsed.getTime()) ? new Date(DEFAULT_DEADLINE_ISO) : parsed;
}

function isAdminRequest(req) {
  const provided =
    req.get('x-admin-password') ||
    (req.body && req.body.adminPassword) ||
    '';
  const expected = process.env.ADMIN_PASSWORD || '';
  return Boolean(expected) && provided === expected;
}

function enforceDeadline(req, res, next) {
  const deadline = getDeadlineDate();
  const now = new Date();

  if (now >= deadline && !isAdminRequest(req)) {
    return res.status(403).json({
      error: 'RSVP editing is locked after the deadline.',
      deadlineIso: deadline.toISOString(),
      timezone: 'America/Paramaribo',
    });
  }

  req.deadlineMeta = {
    deadlineIso: deadline.toISOString(),
    locked: now >= deadline,
  };
  return next();
}

module.exports = {
  enforceDeadline,
  getDeadlineDate,
  isAdminRequest,
};
