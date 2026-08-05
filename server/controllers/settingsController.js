const CompanyProfile = require('../models/CompanyProfile');

exports.getCompanyProfile = async (req, res, next) => {
  try {
    let profile = await CompanyProfile.findOne();
    if (!profile) {
      profile = await CompanyProfile.create({
        name: 'Siddhivinayak Distributors',
        established: 'September 2010',
        type: 'Proprietor Firm',
        description: 'Supplier of Housekeeping Cleaning Materials for Residential & Commercial Premises.',
        leadership: [
          { name: 'Mrs. Pushpa D. More', role: 'Proprietor' },
          { name: 'Mr. Dyaneshwar More', role: 'Management' }
        ],
        experience: '5+ Years',
        address: 'Shree Laxmi Stores, Ganesh Chowk, Golibar Cross Road, Altaf Nagar, Ghatkopar (West), Mumbai – 400086',
        phones: ['+91 98337 54551', '+91 98213 66797'],
        email: 'siddhivinayak77d@gmail.com',
      });
    }
    res.json({ success: true, profile });
  } catch (error) {
    next(error);
  }
};

exports.updateCompanyProfile = async (req, res, next) => {
  try {
    let profile = await CompanyProfile.findOne();
    if (!profile) {
      profile = await CompanyProfile.create(req.body);
    } else {
      profile = await CompanyProfile.findByIdAndUpdate(profile._id, req.body, { new: true });
    }
    res.json({ success: true, profile });
  } catch (error) {
    next(error);
  }
};
