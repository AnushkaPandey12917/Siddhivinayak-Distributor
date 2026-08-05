const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    category: { type: String, required: true, trim: true },
    brand: { type: String, default: 'Siddhivinayak' },
    description: { type: String, default: '' },
    specifications: [
      {
        key: { type: String, required: true },
        value: { type: String, required: true },
      }
    ],
    mrp: { type: Number, default: 0 },
    distributorPrice: { type: String, default: 'Bulk Only' },
    availability: { type: String, enum: ['In Stock', 'Out of Stock', 'Ask for Quote', 'Bulk Only'], default: 'Ask for Quote' },
    featured: { type: Boolean, default: false },
    popular: { type: Boolean, default: false },
    status: { type: String, enum: ['active', 'inactive'], default: 'active' },
    images: [
      {
        url: { type: String, required: true },
        public_id: { type: String, default: '' }
      }
    ],
    icon: { type: String, default: '✨' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);
