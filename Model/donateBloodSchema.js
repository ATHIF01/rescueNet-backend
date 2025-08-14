const mongoose = require('mongoose');

const donateBloodSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  phoneNumber: {
    type: String,
    required: true,
  },
  bloodType: {
    type: String,
    required: true,
  },
   location:{
    type: String,
    required: true,
  },
  date:{
    type: Date,
    required: true,
  },
   unit:{
    type: String,
    required: true,
  },
   note:{
    type: String,
    required: true,
  },
  image: {
    type: String, // stores filename
    required: true,
  },
 
});

module.exports = mongoose.model('donateBlood', donateBloodSchema);
