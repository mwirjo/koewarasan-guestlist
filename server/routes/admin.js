const express = require('express');
const {
  verifyAdmin,
  adminDeleteGuest,
  exportGuestsCsv,
  adminCreateGuest,
} = require('../controllers/adminController');

const router = express.Router();
router.post('/admin-verify', verifyAdmin);
router.post('/admin/guests', adminCreateGuest);
router.delete('/admin/guests/:id', adminDeleteGuest);
router.get('/admin/export.csv', exportGuestsCsv);

module.exports = router;
