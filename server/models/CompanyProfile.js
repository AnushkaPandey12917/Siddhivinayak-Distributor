const mongoose = require('mongoose');

const companyProfileSchema = new mongoose.Schema(
  {
    name: { type: String, default: 'Siddhivinayak Distributors' },
    established: { type: String, default: 'September 2010' },
    type: { type: String, default: 'Proprietor Firm' },
    description: { type: String, default: 'Supplier of Housekeeping Cleaning Materials for Residential & Commercial Premises.' },
    leadership: [
      {
        name: { type: String },
        role: { type: String }
      }
    ],
    experience: { type: String, default: '5+ Years' },
    address: { type: String, default: 'Shree Laxmi Stores, Ganesh Chowk, Golibar Cross Road, Altaf Nagar, Ghatkopar (West), Mumbai – 400086' },
    phones: [{ type: String }],
    email: { type: String, default: 'siddhivinayak77d@gmail.com' },
    stats: {
      establishedYear: { type: Number, default: 2010 },
      experienceYears: { type: String, default: '5+' },
      qualityPercent: { type: String, default: '100%' },
      trustPercent: { type: String, default: '100%' }
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('CompanyProfile', companyProfileSchema);
