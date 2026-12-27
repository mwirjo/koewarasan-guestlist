const express = require('express');
const { listGuests } = require('../controllers/guestsController');

const router = express.Router();
router.get('/', listGuests);

module.exports = router;
