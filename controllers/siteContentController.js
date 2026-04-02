const SiteContent = require('../models/SiteContent');

const getSection = async (req, res) => {
  try {
    const doc = await SiteContent.findOne({ section: req.params.section });
    res.json(doc ? doc.data : null);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const upsertSection = async (req, res) => {
  try {
    const doc = await SiteContent.findOneAndUpdate(
      { section: req.params.section },
      { $set: { data: req.body } },
      { new: true, upsert: true }
    );
    res.json(doc.data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getSection, upsertSection };
