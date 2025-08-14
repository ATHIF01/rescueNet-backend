const Report = require('../Model/donateSupplySchema');

exports.donateSupply = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      date,
      deliveryMethod,
      categories,
      quantities,
      otherDescription,
      estimatedValue
    } = req.body;

    const image = req.file?.filename;

    const parsedCategories = JSON.parse(categories);
    const parsedQuantities = JSON.parse(quantities);

    const existingSupplyDonation = await Report.findOne({ email, date });
    if (existingSupplyDonation) {
      return res.status(406).json("Donation already exists for this email and date.");
    }

    const newReport = new Report({
      name,
      email,
      phone,
      date,
      deliveryMethod,
      categories: parsedCategories,
      quantities: parsedQuantities,
      otherDescription,
      estimatedValue,
      image
    });

    await newReport.save();
    res.status(201).json("Supply donation report submitted successfully.");
  } catch (error) {
    console.error("Donation error:", error);
    res.status(400).json("Failed to submit supply donation.");
  }
};
