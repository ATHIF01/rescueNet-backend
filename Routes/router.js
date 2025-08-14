const express = require('express');
const userController = require('../Controller/userController');
const reportController = require('../Controller/userReportControoller');
const bloodDonation = require('../Controller/userDonateBlood');
const supplyDonation = require('../Controller/userSupplyDonationControlller');
const multer = require('multer');
const path = require('path');

const router = new express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

// Auth & report routes
router.post('/user/register', userController.registerUser);
router.post('/user/login', userController.loginUser);
router.post('/user/report', upload.single('image'), reportController.submitReport);
router.post('/user/donation-blood_donation', upload.single('image'), bloodDonation.donateBlood);
router.post('/user/donation-supply_donation', upload.single('image'), supplyDonation.donateSupply);

module.exports = router;
