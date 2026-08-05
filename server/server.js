const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');

dotenv.config();

const connectDB = require('./config/db');
const seedInitialData = require('./utils/seeder');
const { errorHandler } = require('./middlewares/errorMiddleware');
const { apiLimiter } = require('./middlewares/rateLimiter');

// Import Routes
const authRoutes       = require('./routes/authRoutes');
const productRoutes    = require('./routes/productRoutes');
const categoryRoutes   = require('./routes/categoryRoutes');
const enquiryRoutes    = require('./routes/enquiryRoutes');
const contactRoutes    = require('./routes/contactRoutes');
const clientRoutes     = require('./routes/clientRoutes');
const testimonialRoutes = require('./routes/testimonialRoutes');
const settingsRoutes   = require('./routes/settingsRoutes');
const adminRoutes      = require('./routes/adminRoutes');

const app = express();

// Middlewares
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true,
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

// Static uploads
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'UP',
    service: 'Siddhivinayak Distributors Enterprise Backend',
    database: 'JSON File Store (lowdb)',
    timestamp: new Date().toISOString(),
  });
});

// Rate limiting
app.use('/api', apiLimiter);

// Mount API Routes
app.use('/api/auth',         authRoutes);
app.use('/api/products',     productRoutes);
app.use('/api/categories',   categoryRoutes);
app.use('/api/enquiries',    enquiryRoutes);
app.use('/api/contact',      contactRoutes);
app.use('/api/clients',      clientRoutes);
app.use('/api/testimonials', testimonialRoutes);
app.use('/api/settings',     settingsRoutes);
app.use('/api/admin',        adminRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` });
});

// Central error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();
  await seedInitialData();

  app.listen(PORT, () => {
    console.log(`\n======================================================`);
    console.log(`  Siddhivinayak Distributors Backend Running!`);
    console.log(`  Port:         ${PORT}`);
    console.log(`  Mode:         ${process.env.NODE_ENV || 'development'}`);
    console.log(`  Database:     JSON File Store (no MongoDB needed)`);
    console.log(`  Health Check: http://localhost:${PORT}/api/health`);
    console.log(`  Admin Login:  admin@siddhivinayak.com / Admin@123456`);
    console.log(`======================================================\n`);
  });
};

startServer().catch(err => {
  console.error('[Server Start Error]:', err.message);
  process.exit(1);
});

module.exports = app;
