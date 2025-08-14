const mongoose = require('mongoose');

const userDisasterReportSchema = new mongoose.Schema({
  disasterType: {
    type: String,
    required: true,
  },
  location: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  severity: {
    type: String,
    required: true,
  },
  image: {
    type: String, // stores filename
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Report', userDisasterReportSchema);
