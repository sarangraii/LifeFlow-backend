const Donor = require('../models/Donor');
const User = require('../models/User');

exports.createDonorProfile = async (req, res) => {
  try {
    const existingDonor = await Donor.findOne({ userId: req.user._id });
    if (existingDonor) {
      return res.status(400).json({ message: 'Donor profile already exists' });
    }

    const donor = await Donor.create({
      userId: req.user._id,
      ...req.body
    });

    res.status(201).json(donor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getDonorProfile = async (req, res) => {
  try {
    const donor = await Donor.findOne({ userId: req.user._id }).populate('userId', 'name email phone');
    if (!donor) {
      return res.status(404).json({ message: 'Donor profile not found' });
    }
    res.json(donor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateDonorProfile = async (req, res) => {
  try {
    const donor = await Donor.findOneAndUpdate(
      { userId: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!donor) {
      return res.status(404).json({ message: 'Donor profile not found' });
    }

    res.json(donor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.searchDonors = async (req, res) => {
  try {
    const { bloodGroup, city, state } = req.query;
    const query = { availableForDonation: true };

    if (bloodGroup) query.bloodGroup = bloodGroup;
    if (city) query.city = new RegExp(city, 'i');
    if (state) query.state = new RegExp(state, 'i');

    const donors = await Donor.find(query)
      .populate('userId', 'name email phone isApproved')
      .sort({ createdAt: -1 });

    const approvedDonors = donors.filter(donor => donor.userId.isApproved);

    res.json(approvedDonors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.toggleAvailability = async (req, res) => {
  try {
    const donor = await Donor.findOne({ userId: req.user._id });
    if (!donor) {
      return res.status(404).json({ message: 'Donor profile not found' });
    }

    donor.availableForDonation = !donor.availableForDonation;
    await donor.save();

    res.json(donor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};