const Report = require('../Model/userDisasterUpdateSchema');

exports.submitReport = async (req, res) => {
  const { disasterType, location, description, severity } = req.body;
  const image = req.file?.filename;

  try {
    const existingReport = await Report.findOne({ disasterType, location });
    if (existingReport) {
      return res.status(406).json(`${disasterType} already exists at this location`);
    }

    const newReport = new Report({
      disasterType,
      location,
      description,
      severity,
      image,
    });

    await newReport.save();
    res.status(201).json("Disaster report submitted successfully.");
  } catch (error) {
    res.status(400).json(error);
  }
};
