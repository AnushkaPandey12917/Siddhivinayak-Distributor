const mongoose = require('mongoose');

const clientSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    logo: {
      url: { type: String, default: '' },
      public_id: { type: String, default: '' }
    },
    category: { type: String, default: 'Corporate' },
    orderIndex: { type: Number, default: 0 },
    status: { type: String, enum: ['active', 'inactive'], default: 'active' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Client', clientSchema);
