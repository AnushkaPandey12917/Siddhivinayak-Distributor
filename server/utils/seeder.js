/**
 * Production data seeder.
 * Uses the JSON db layer (no MongoDB required).
 */
const db = require('../config/db');

const seedInitialData = async () => {
  try {
    console.log('[Seeder]: Starting production data seeder...');

    // ==================== ADMIN USER ====================
    const adminEmail = process.env.DEFAULT_ADMIN_EMAIL || 'admin@siddhivinayak.com';
    const adminPassword = process.env.DEFAULT_ADMIN_PASSWORD || 'Admin@123456';

    const existingAdmin = await db.User.findOne({ email: adminEmail });
    if (!existingAdmin) {
      await db.User.create({
        name: process.env.DEFAULT_ADMIN_NAME || 'Admin',
        email: adminEmail,
        password: adminPassword,
        role: 'admin',
        isActive: true,
      });
      console.log(`[Seeder]: ✓ Admin User Created — Email: ${adminEmail} | Password: ${adminPassword}`);
    } else {
      // Always reset admin password to ensure it works after restart
      await db.User.findByIdAndUpdate(existingAdmin._id, {
        password: adminPassword,
        isActive: true,
      });
      console.log(`[Seeder]: ✓ Admin User Verified — ${adminEmail}`);
    }

    // ==================== CATEGORIES ====================
    const categoriesData = [
      { name: 'Housekeeping Chemicals', slug: 'housekeeping-chemicals', icon: '✨', description: 'Professional cleaning & disinfecting chemicals' },
      { name: 'Cleaning Equipment',     slug: 'cleaning-equipment',     icon: '🧹', description: 'Mops, brooms, wipers & manual cleaning tools' },
      { name: 'Paper Products',         slug: 'paper-products',         icon: '🧻', description: 'Tissues, paper towels & dispenser rolls' },
      { name: 'Hand Wash',              slug: 'hand-wash',              icon: '🧼', description: 'Antibacterial hand soaps & sanitizers' },
      { name: 'Garbage Bags',           slug: 'garbage-bags',           icon: '🗑️', description: 'Biodegradable & heavy-duty trash liners' },
      { name: 'Machinery',              slug: 'machinery',              icon: '🔌', description: 'Industrial vacuums, scrubbers & polishers' },
      { name: 'PPE',                    slug: 'ppe',                    icon: '🧤', description: 'Gloves, masks, safety boots & aprons' },
    ];

    for (const cat of categoriesData) {
      await db.Category.findOneAndUpdate({ slug: cat.slug }, cat, { upsert: true, new: true });
    }
    console.log(`[Seeder]: ✓ ${categoriesData.length} Categories Seeded`);

    // ==================== PRODUCTS ====================
    const productsData = [
      {
        name: 'Premium Floor Cleaner 5L',
        slug: 'premium-floor-cleaner-5l',
        category: 'Housekeeping Chemicals',
        icon: '✨',
        featured: true,
        popular: true,
        availability: 'In Stock',
        description: 'Multi-surface floor disinfectant cleaner with long-lasting jasmine fragrance. Kills 99.9% germs on hard floors.',
        specifications: 'Volume: 5 Litres | Type: Concentrate | Fragrance: Jasmine',
        distributorPrice: 'Bulk Only',
      },
      {
        name: 'Heavy Duty Microfiber Mop Set',
        slug: 'heavy-duty-microfiber-mop-set',
        category: 'Cleaning Equipment',
        icon: '🧹',
        featured: true,
        popular: true,
        availability: 'In Stock',
        description: 'High-absorption microfiber mop set with durable stainless steel telescopic handle. Suitable for all floor types.',
        specifications: 'Handle: Stainless Steel | Head: Microfiber | Length: 120-150cm',
        distributorPrice: 'Ask for Quote',
      },
      {
        name: 'Multi-fold Paper Towels (200 Sheets)',
        slug: 'multi-fold-paper-towels',
        category: 'Paper Products',
        icon: '🧻',
        featured: true,
        popular: false,
        availability: 'In Stock',
        description: 'Soft, absorbent 2-ply multi-fold paper towels for commercial restrooms, offices & hospitality.',
        specifications: 'Ply: 2 | Sheets/pack: 200 | Pack/case: 20',
        distributorPrice: 'Bulk Only',
      },
      {
        name: 'Antibacterial Hand Wash 5L',
        slug: 'antibacterial-hand-wash-5l',
        category: 'Hand Wash',
        icon: '🧼',
        featured: true,
        popular: true,
        availability: 'In Stock',
        description: 'Gentle moisturizing antibacterial liquid hand soap in bulk 5 Liter can for refill dispensers.',
        specifications: 'Volume: 5 Litres | Type: Liquid Soap | Fragrance: Aloe Vera',
        distributorPrice: 'Ask for Quote',
      },
      {
        name: 'Industrial Wet & Dry Vacuum Cleaner C200',
        slug: 'industrial-wet-dry-vacuum-c200',
        category: 'Machinery',
        icon: '🔌',
        featured: false,
        popular: false,
        availability: 'Ask for Quote',
        description: 'Heavy-duty 1400W wet & dry industrial vacuum cleaner for warehouses, factories & commercial premises.',
        specifications: 'Power: 1400W | Tank: 20 Litres | Type: Wet & Dry',
        distributorPrice: 'Bulk Only',
      },
      {
        name: 'Nitrile Disposable Gloves (100 pcs)',
        slug: 'nitrile-gloves-100',
        category: 'PPE',
        icon: '🧤',
        featured: false,
        popular: false,
        availability: 'In Stock',
        description: 'Powder-free disposable blue nitrile gloves. Latex-free, puncture resistant.',
        specifications: 'Qty: 100 pcs | Sizes: S, M, L, XL | Material: Nitrile',
        distributorPrice: 'Bulk Only',
      },
      {
        name: 'Biodegradable Garbage Bags (Large)',
        slug: 'biodegradable-garbage-bags-large',
        category: 'Garbage Bags',
        icon: '🗑️',
        featured: false,
        popular: false,
        availability: 'In Stock',
        description: 'Eco-friendly large biodegradable trash liners for hotels, hospitals & commercial facilities.',
        specifications: 'Size: 48"×54" | Qty: 25/roll | Type: Biodegradable',
        distributorPrice: 'Bulk Only',
      },
      {
        name: 'Glass Cleaner Spray 5L',
        slug: 'glass-cleaner-spray-5l',
        category: 'Housekeeping Chemicals',
        icon: '🪟',
        featured: false,
        popular: false,
        availability: 'In Stock',
        description: 'Streak-free, fast drying professional glass and window cleaning solution.',
        specifications: 'Volume: 5 Litres | Type: Spray | Streak Free: Yes',
        distributorPrice: 'Ask for Quote',
      },
    ];

    for (const prod of productsData) {
      await db.Product.findOneAndUpdate({ slug: prod.slug }, prod, { upsert: true, new: true });
    }
    console.log(`[Seeder]: ✓ ${productsData.length} Products Seeded`);

    // ==================== CLIENTS ====================
    const clientsData = [
      { name: 'Vetoquinol India Animal Health Pvt Ltd', location: 'Hiranandani' },
      { name: 'SMA Solar India Pvt Ltd',               location: 'Hiranandani' },
      { name: 'Shree Total Solutions',                 location: 'Vikhroli' },
      { name: 'BVC Group Pvt Ltd',                     location: 'Andheri' },
      { name: 'Suyog Industries Estate',               location: 'Vikhroli (W)' },
      { name: 'Unique Enterprises',                    location: 'Vikhroli (W)' },
      { name: 'GE Health India',                       location: 'Vikhroli' },
      { name: 'Hind Rajasthan Co-op Commercial Premises', location: 'Dadar (E)' },
      { name: 'New Satara Co-op Society',              location: 'Ghatkopar (W)' },
      { name: 'Gangawadi Co-op Society',               location: 'Ghatkopar (W)' },
      { name: 'Dhaval Colour Chem Pvt Ltd',            location: 'Andheri (E)' },
      { name: 'Navneet Publication Pvt Ltd',           location: 'Andheri (E)' },
      { name: 'Navjivan Distributors Pvt Ltd',         location: 'Andheri (E)' },
      { name: 'Play Health & Fitness Center',          location: 'Bandra (W)' },
      { name: 'Rambha Tower Co-op Hsg Society',        location: 'Ghatkopar (W)' },
      { name: 'Taj Lands End Hotel',                   location: 'Bandra (W)' },
      { name: 'Kohinoor Business Park',                location: 'Kurla (W)' },
      { name: 'L&T Technology Services',               location: 'Powai' },
    ];

    for (const cli of clientsData) {
      await db.Client.findOneAndUpdate({ name: cli.name }, cli, { upsert: true, new: true });
    }
    console.log(`[Seeder]: ✓ ${clientsData.length} Clients Seeded`);

    // ==================== TESTIMONIALS ====================
    const testimonialsData = [
      {
        name: 'Rajesh Kumar',
        company: 'Taj Hotels Group',
        content: 'Siddhivinayak Distributors has been our primary supplier for the last 5 years. Quality of housekeeping materials is unmatched and delivery is always on time.',
        rating: 5,
        avatar: 'R',
      },
      {
        name: 'Priya Sharma',
        company: 'Apollo Hospitals',
        content: 'In the healthcare sector, hygiene is non-negotiable. We trust their premium cleaning chemicals and PPE kits implicitly. Exceptional service and top-tier products.',
        rating: 5,
        avatar: 'P',
      },
      {
        name: 'Amit Patel',
        company: 'Reliance Corporate Park',
        content: 'Managing a huge facility requires reliable partners. Machinery and bulk supplies from them are highly durable and cost-effective. Highly recommended.',
        rating: 5,
        avatar: 'A',
      },
      {
        name: 'Sneha Desai',
        company: 'TechPark Solutions',
        content: 'Their eco-friendly range of products has helped us achieve our sustainability goals. The team is very responsive and always ready to help.',
        rating: 5,
        avatar: 'S',
      },
    ];

    for (const test of testimonialsData) {
      await db.Testimonial.findOneAndUpdate({ name: test.name }, test, { upsert: true, new: true });
    }
    console.log(`[Seeder]: ✓ ${testimonialsData.length} Testimonials Seeded`);

    // ==================== COMPANY PROFILE ====================
    const existingProfile = await db.CompanyProfile.findOne();
    if (!existingProfile) {
      await db.CompanyProfile.create({
        name: 'Siddhivinayak Distributors',
        established: 'September 2010',
        type: 'Proprietor Firm',
        description: 'Supplier of Housekeeping Cleaning Materials for Residential & Commercial Premises across Mumbai.',
        leadership: [
          { name: 'Mrs. Pushpa D. More', role: 'Proprietor' },
          { name: 'Mr. Dyaneshwar More', role: 'Management' },
        ],
        experience: '15+ Years',
        address: 'Shree Laxmi Stores, Ganesh Chowk, Golibar Cross Road, Altaf Nagar, Ghatkopar (West), Mumbai – 400086',
        phones: ['+91 98337 54551', '+91 98213 66797'],
        email: 'siddhivinayak77d@gmail.com',
        stats: [
          { label: 'Years Experience', value: '15+' },
          { label: 'Happy Clients',    value: '150+' },
          { label: 'Products',         value: '500+' },
          { label: 'Cities Served',    value: '10+' },
        ],
      });
      console.log('[Seeder]: ✓ Company Profile Seeded');
    }

    console.log('\n[Seeder]: ✅ ALL DATA SEEDED SUCCESSFULLY!\n');
  } catch (error) {
    console.error(`[Seeder Error]: ${error.message}`);
    console.error(error.stack);
  }
};

module.exports = seedInitialData;
