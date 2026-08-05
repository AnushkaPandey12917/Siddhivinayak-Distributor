const ActivityLog = require('../models/ActivityLog');

const logActivity = async (action, userId = null, userName = 'System', ip = '', details = '') => {
  try {
    await ActivityLog.create({
      action,
      user: userId,
      userName,
      ip,
      details,
    });
  } catch (error) {
    console.error(`[ActivityLog Error]: ${error.message}`);
  }
};

module.exports = { logActivity };
