const express = require('express');
const { enforceDeadline } = require('../middleware/deadline');
const { createOrUpdateRsvp } = require('../controllers/rsvpController');

const router = express.Router();
router.post('/', enforceDeadline, createOrUpdateRsvp);
router.put('/', enforceDeadline, createOrUpdateRsvp);

module.exports = router;
