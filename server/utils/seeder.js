const User = require('../models/User');
const Category = require('../models/Category');
const Product = require('../models/Product');
const Client = require('../models/Client');
const Testimonial = require('../models/Testimonial');
const CompanyProfile = require('../models/CompanyProfile');

const seedInitialData = async () => {
  try {
    // 1. Seed Admin User
    const adminEmail = process.env.DEFAULT_ADMIN_EMAIL || 'admin@siddhivinayak.com';
    const adminExists = await User.findOne({ email: adminEmail });
    if (!adminExists) {
      await User.create({
        name: process.env.DEFAULT_ADMIN_NAME || 'Admin',
        email: adminEmail,
        password: process.env.DEFAULT_ADMIN_PASSWORD || 'Admin@123456',
        role: 'admin',
      });
      console.log(`[Seeder]: Created Default Admin (${adminEmail})`);
    }

    // 2. Seed Categories
    const categoriesData = [
      { name: 'Housekeeping Chemicals', slug: 'housekeeping-chemicals', icon: '✨', description: 'Professional cleaning & disinfecting chemicals' },
      { name: 'Cleaning Equipment', slug: 'cleaning-equipment', icon: '🧹', description: 'Mops, brooms, wipers & manual cleaning tools' },
      { name: 'Paper Products', slug: 'paper-products', icon: '🧻', description: 'Tissues, paper towels & dispenser rolls' },
      { name: 'Hand Wash', slug: 'hand-wash', icon: '🧼', description: 'Antibacterial hand soaps & sanitizers' },
      { name: 'Garbage Bags', slug: 'garbage-bags', icon: '🗑️', description: 'Biodegradable & heavy-duty trash liners' },
      { name: 'Machinery', slug: 'machinery', icon: '🔌', description: 'Industrial vacuums, scrubbers & polishers' },
      { name: 'PPE', slug: 'ppe', icon: '🧤', description: 'Gloves, masks, safety boots & aprons' },
    ];

    for (const cat of categoriesData) {
      await Category.findOneAndUpdate({ slug: cat.slug }, cat, { upsert: true, new: true });
    }
    console.log('[Seeder]: Categories Seeded');

    // 3. Seed Initial Products
    const productsData = [
      { name: 'Premium Floor Cleaner', slug: 'premium-floor-cleaner', category: 'Housekeeping Chemicals', distributorPrice: 'Bulk Only', icon: '✨', featured: true, availability: 'In Stock', description: 'Multi-surface floor disinfectant cleaner with long-lasting fragrance.' },
      { name: 'Heavy Duty Mop Set', slug: 'heavy-duty-mop-set', category: 'Cleaning Equipment', distributorPrice: 'Ask for Quote', icon: '🧹', featured: true, availability: 'In Stock', description: 'High-absorption microfiber mop set with durable stainless steel handle.' },
      { name: 'Multi-fold Paper Towels', slug: 'multi-fold-paper-towels', category: 'Paper Products', distributorPrice: 'Bulk Only', icon: '🧻', featured: true, availability: 'In Stock', description: 'Soft, absorbent 2-ply multi-fold towels for commercial restrooms.' },
      { name: 'Antibacterial Hand Wash', slug: 'antibacterial-hand-wash', category: 'Hand Wash', distributorPrice: 'Ask for Quote', icon: '🧼', featured: true, availability: 'In Stock', description: 'Gentle moisturizing antibacterial liquid hand soap (5 Liter Can).' },
      { name: 'Industrial Vacuum C200', slug: 'industrial-vacuum-c200', category: 'Machinery', distributorPrice: 'Bulk Only', icon: '🔌', featured: false, availability: 'Ask for Quote', description: 'Heavy-duty wet & dry industrial vacuum cleaner for commercial premises.' },
      { name: 'Nitrile Gloves Pack', slug: 'nitrile-gloves-pack', category: 'PPE', distributorPrice: 'Bulk Only', icon: '🧤', featured: false, availability: 'In Stock', description: 'Powder-free disposable blue nitrile gloves (Pack of 100).' },
      { name: 'Glass Cleaning Kit', slug: 'glass-cleaning-kit', category: 'Cleaning Equipment', distributorPrice: 'Ask for Quote', icon: '🪟', featured: false, availability: 'In Stock', description: 'Streak-free window squeegee and glass cleaner solution kit.' },
    ];

    for (const prod of productsData) {
      await Product.findOneAndUpdate({ slug: prod.slug }, prod, { upsert: true, new: true });
    }
    console.log('[Seeder]: Initial Products Seeded');

    // 4. Seed Clients
    const clientsData = [
      { name: 'Vetoquinol India Animal Health Pvt Ltd', location: 'Hiranandani' },
      { name: 'SMA Solar India Pvt Ltd', location: 'Hiranandani' },
      { name: 'Shree Total Solutions', location: 'Vikhroli' },
      { name: 'BVC Group Pvt Ltd', location: 'Andheri' },
      { name: 'Suyog Industries Estate', location: 'Vikhroli (W)' },
      { name: 'Unique Enterprises', location: 'Vikhroli (W)' },
      { name: 'GE Health India', location: 'Vikhroli' },
      { name: 'Hind Rajasthan Co-op Commercial Premises', location: 'Dadar (E)' },
      { name: 'New Satara Co-op Society', location: 'Ghatkopar (W)' },
      { name: 'Gangawadi Co-op Society', location: 'Ghatkopar (W)' },
      { name: 'Dhaval Colour Chem Pvt Ltd', location: 'Andheri (E)' },
      { name: 'Navneet Publication Pvt Ltd', location: 'Andheri (E)' },
      { name: 'Navjivan Distributors Pvt Ltd', location: 'Andheri (E)' },
      { name: 'Play Health & Fitness Center', location: 'Bandra (W)' },
      { name: 'Rambha Tower Co-op Hsg Society', location: 'Ghatkopar (W)' }
    ];

    for (const cli of clientsData) {
      await Client.findOneAndUpdate({ name: cli.name }, cli, { upsert: true, new: true });
    }
    console.log('[Seeder]: Clients Seeded');

    // 5. Seed Testimonials
    const testimonialsData = [
      { name: 'Rajesh Kumar', company: 'Taj Hotels Group', content: 'Siddhivinayak Distributors has been our primary supplier for the last 5 years. Their quality of housekeeping materials is unmatched, and their delivery is always on time.', rating: 5, avatar: 'R' },
      { name: 'Priya Sharma', company: 'Apollo Hospitals', content: 'In the healthcare sector, hygiene is non-negotiable. We trust their premium cleaning chemicals and PPE kits implicitly. Exceptional service and top-tier products.', rating: 5, avatar: 'P' },
      { name: 'Amit Patel', company: 'Reliance Corporate Park', content: 'Managing a huge facility requires reliable partners. The machinery and bulk supplies we get from them are highly durable and cost-effective. Highly recommended.', rating: 5, avatar: 'A' },
      { name: 'Sneha Desai', company: 'TechPark Solutions', content: 'Their eco-friendly range of products has helped us achieve our sustainability goals. The team is very responsive and always ready to help with our ad-hoc requirements.', rating: 5, avatar: 'S' }
    ];

    for (const test of testimonialsData) {
      await Testimonial.findOneAndUpdate({ name: test.name }, test, { upsert: true, new: true });
    }
    console.log('[Seeder]: Testimonials Seeded');

    // 6. Seed Company Profile
    const profileExists = await CompanyProfile.findOne();
    if (!profileExists) {
      await CompanyProfile.create({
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
      console.log('[Seeder]: Company Profile Seeded');
    }

  } catch (error) {
    console.error(`[Seeder Error]: ${error.message}`);
  }
};

module.exports = seedInitialData;

if (require.main === module) {
  require('dotenv').config({ path: '../.env' });
  const connectDB = require('../config/db');
  connectDB().then(async () => {
    await seedInitialData();
    process.exit(0);
  });
}
