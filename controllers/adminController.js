const User = require('../models/User');
const Donor = require('../models/Donor');
const BloodRequest = require('../models/BloodRequest');

exports.getAllDonors = async (req, res) => {
  try {
    const donors = await Donor.find()
      .populate('userId', 'name email phone isApproved createdAt')
      .sort({ createdAt: -1 });

    res.json(donors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.approveDonor = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.userId,
      { isApproved: true },
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteDonor = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.userId);
    await Donor.findOneAndDelete({ userId: req.params.userId });

    res.json({ message: 'Donor deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllRequests = async (req, res) => {
  try {
    const requests = await BloodRequest.find()
      .populate('requestedBy', 'name email phone')
      .sort({ createdAt: -1 });

    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteRequest = async (req, res) => {
  try {
    await BloodRequest.findByIdAndDelete(req.params.id);
    res.json({ message: 'Request deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getStats = async (req, res) => {
  try {
    const totalDonors = await Donor.countDocuments();
    const activeDonors = await Donor.countDocuments({ availableForDonation: true });
    const totalRequests = await BloodRequest.countDocuments();
    const activeRequests = await BloodRequest.countDocuments({ status: 'Active' });
    const pendingApprovals = await User.countDocuments({ role: 'donor', isApproved: false });

    res.json({
      totalDonors,
      activeDonors,
      totalRequests,
      activeRequests,
      pendingApprovals
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};