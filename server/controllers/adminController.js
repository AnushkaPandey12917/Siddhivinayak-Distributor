const Product = require('../models/Product');
const Category = require('../models/Category');
const Enquiry = require('../models/Enquiry');
const ContactMessage = require('../models/ContactMessage');
const Client = require('../models/Client');
const ActivityLog = require('../models/ActivityLog');

exports.getDashboardStats = async (req, res, next) => {
  try {
    const [totalProducts, totalCategories, totalClients, totalMessages] = await Promise.all([
      Product.countDocuments(),
      Category.countDocuments(),
      Client.countDocuments(),
      ContactMessage.countDocuments(),
    ]);

    const allEnquiries = await Enquiry.find({});
    const totalEnquiries = allEnquiries.length;
    const pendingEnquiries = allEnquiries.filter(e => e.status === 'Pending').length;

    const latestEnquiriesAll = await Enquiry.find({});
    latestEnquiriesAll.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    const latestEnquiries = latestEnquiriesAll.slice(0, 5);

    const latestProductsAll = await Product.find({});
    latestProductsAll.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    const latestProducts = latestProductsAll.slice(0, 5);

    const allLogs = await ActivityLog.find({});
    allLogs.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    const recentLogs = allLogs.slice(0, 10);

    // Simple monthly stats from data
    const monthlyMap = {};
    for (const enq of allEnquiries) {
      const month = new Date(enq.createdAt).getMonth() + 1;
      monthlyMap[month] = (monthlyMap[month] || 0) + 1;
    }
    const monthlyStats = Object.entries(monthlyMap).map(([month, count]) => ({ _id: Number(month), count }));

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
    const allLogs = await ActivityLog.find({});
    allLogs.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    const logs = allLogs.slice(0, 100);
    res.json({ success: true, count: logs.length, logs });
  } catch (error) {
    next(error);
  }
};
