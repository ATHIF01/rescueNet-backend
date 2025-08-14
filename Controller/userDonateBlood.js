const Report = require('../Model/donateBloodSchema');

exports.donateBlood = async (req, res) => {
  const { name,email,phoneNumber,bloodType,date, location,unit, note } = req.body;
  const image = req.file?.filename;

  try {
    const existingBloodDonation = await Report.findOne({ email,date, location });
    if (existingBloodDonation) {
      return res.status(406).json(`${email} already exists at this ${date}`);
    }

    const newReport = new Report({
      name,
      email,
      phoneNumber,
      bloodType,
      date,
      location,
      unit,
      note,
      image,
    });

    await newReport.save();
    res.status(201).json("Blood donation report submitted successfully.");
  } catch (error) {
    res.status(400).json(error);
  }
};
