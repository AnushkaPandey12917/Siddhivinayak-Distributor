const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema(
  {
    enquiryNumber: { type: String, required: true, unique: true },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    company: { type: String, default: '', trim: true },
    address: { type: String, default: '' },
    subject: { type: String, default: 'Product Bulk Enquiry' },
    message: { type: String, required: true },
    items: [
      {
        product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
        productName: { type: String, required: true },
        quantity: { type: Number, default: 1 },
        unit: { type: String, default: 'Units' }
      }
    ],
    status: {
      type: String,
      enum: ['Pending', 'In Process', 'Quoted', 'Completed', 'Cancelled'],
      default: 'Pending'
    },
    notes: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Enquiry', enquirySchema);
