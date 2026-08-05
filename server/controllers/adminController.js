const Product = require('../models/Product');
const Category = require('../models/Category');
const Enquiry = require('../models/Enquiry');
const ContactMessage = require('../models/ContactMessage');
const Client = require('../models/Client');
const ActivityLog = require('../models/ActivityLog');

exports.getDashboardStats = async (req, res, next) => {
  try {
    const totalProducts = await Product.countDocuments();
    const totalCategories = await Category.countDocuments();
    const totalEnquiries = await Enquiry.countDocuments();
    const pendingEnquiries = await Enquiry.countDocuments({ status: 'Pending' });
    const totalClients = await Client.countDocuments();
    const totalMessages = await ContactMessage.countDocuments();

    const latestEnquiries = await Enquiry.find().sort({ createdAt: -1 }).limit(5);
    const latestProducts = await Product.find().sort({ createdAt: -1 }).limit(5);
    const recentLogs = await ActivityLog.find().sort({ createdAt: -1 }).limit(10);

    // Monthly enquiries breakdown for dashboard charts
    const monthlyStats = await Enquiry.aggregate([
      {
        $group: {
          _id: { $month: '$createdAt' },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    res.json({
      success: true,
      stats: {
        totalProducts,
        totalCategories,
        totalEnquiries,
        pendingEnquiries,
        totalClients,
        totalMessages,
      },
      latestEnquiries,
      latestProducts,
      recentLogs,
      monthlyStats,
    });
  } catch (error) {
    next(error);
  }
};

exports.getActivityLogs = async (req, res, next) => {
  try {
    const logs = await ActivityLog.find().sort({ createdAt: -1 }).limit(100);
    res.json({ success: true, count: logs.length, logs });
  } catch (error) {
    next(error);
  }
};
