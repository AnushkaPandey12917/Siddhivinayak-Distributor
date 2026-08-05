/**
 * Database layer using lowdb (JSON file persistence).
 * Works with NO external database installation required.
 * Data is persisted in server/data/*.json files.
 */
const low = require('lowdb');
const FileSync = require('lowdb/adapters/FileSync');
const path = require('path');
const fs = require('fs');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

// Ensure data directory exists
const DATA_DIR = path.join(__dirname, '../data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const createDB = (filename) => {
  const adapter = new FileSync(path.join(DATA_DIR, filename));
  return low(adapter);
};

// Create separate databases per collection (like separate Mongoose models)
const usersDB       = createDB('users.json');
const categoriesDB  = createDB('categories.json');
const productsDB    = createDB('products.json');
const clientsDB     = createDB('clients.json');
const testimonialsDB= createDB('testimonials.json');
const enquiriesDB   = createDB('enquiries.json');
const contactDB     = createDB('contact.json');
const settingsDB    = createDB('settings.json');
const activityDB    = createDB('activity.json');

// Set defaults (empty arrays per collection)
usersDB.defaults({ records: [] }).write();
categoriesDB.defaults({ records: [] }).write();
productsDB.defaults({ records: [] }).write();
clientsDB.defaults({ records: [] }).write();
testimonialsDB.defaults({ records: [] }).write();
enquiriesDB.defaults({ records: [] }).write();
contactDB.defaults({ records: [] }).write();
settingsDB.defaults({ records: [] }).write();
activityDB.defaults({ records: [] }).write();

/**
 * Mongo-like model factory for lowdb collections.
 * Provides: find, findOne, findById, create, findByIdAndUpdate,
 *           findOneAndUpdate, findByIdAndDelete, countDocuments
 */
function createModel(db) {
  return {
    _db: db,

    find(query = {}) {
      let results = db.get('records').value();
      if (query && Object.keys(query).length > 0) {
        results = results.filter(record => matchesQuery(record, query));
      }
      // Return chainable object with sort/limit/skip support
      return createQueryChain(results);
    },

    findOne(query = {}) {
      const results = db.get('records').value();
      const found = results.find(record => matchesQuery(record, query));
      return Promise.resolve(found || null);
    },

    findById(id) {
      const found = db.get('records').find({ _id: id }).value();
      return Promise.resolve(found || null);
    },

    async create(data) {
      const isArray = Array.isArray(data);
      const items = isArray ? data : [data];
      const created = [];

      for (const item of items) {
        const now = new Date().toISOString();
        let processedItem = { ...item, _id: uuidv4(), createdAt: now, updatedAt: now };

        // Hash password if present (for User model)
        if (processedItem.password && !processedItem.password.startsWith('$2')) {
          processedItem.password = await bcrypt.hash(processedItem.password, 10);
        }
        db.get('records').push(processedItem).write();
        created.push(processedItem);
      }
      return isArray ? created : created[0];
    },

    async findByIdAndUpdate(id, update, opts = {}) {
      const { $set, ...rest } = update;
      const updateData = $set || rest;

      const existing = db.get('records').find({ _id: id }).value();
      if (!existing) {
        if (opts.upsert) {
          const now = new Date().toISOString();
          const newRecord = { ...updateData, _id: id || uuidv4(), createdAt: now, updatedAt: now };
          db.get('records').push(newRecord).write();
          return newRecord;
        }
        return null;
      }

      const merged = { ...existing, ...updateData, updatedAt: new Date().toISOString() };

      // Hash password if changed
      if (merged.password && !merged.password.startsWith('$2')) {
        merged.password = await bcrypt.hash(merged.password, 10);
      }

      db.get('records').find({ _id: id }).assign(merged).write();
      return opts.new !== false ? merged : existing;
    },

    async findOneAndUpdate(query, update, opts = {}) {
      const { $set, ...rest } = update;
      const updateData = $set || rest;

      const existing = db.get('records').value().find(r => matchesQuery(r, query));
      if (!existing) {
        if (opts.upsert) {
          const now = new Date().toISOString();
          const newRecord = { ...updateData, _id: uuidv4(), createdAt: now, updatedAt: now };
          db.get('records').push(newRecord).write();
          return newRecord;
        }
        return null;
      }

      const merged = { ...existing, ...updateData, updatedAt: new Date().toISOString() };

      if (merged.password && !merged.password.startsWith('$2')) {
        merged.password = await bcrypt.hash(merged.password, 10);
      }

      db.get('records').find({ _id: existing._id }).assign(merged).write();
      return opts.new !== false ? merged : existing;
    },

    findByIdAndDelete(id) {
      const existing = db.get('records').find({ _id: id }).value();
      if (!existing) return Promise.resolve(null);
      db.get('records').remove({ _id: id }).write();
      return Promise.resolve(existing);
    },

    countDocuments(query = {}) {
      let results = db.get('records').value();
      if (query && Object.keys(query).length > 0) {
        results = results.filter(r => matchesQuery(r, query));
      }
      return Promise.resolve(results.length);
    },

    // Save is a no-op for lowdb (writes happen immediately)
    save() {
      db.write();
      return Promise.resolve(this);
    },
  };
}

// Query matching helper
function matchesQuery(record, query) {
  for (const [key, value] of Object.entries(query)) {
    if (key === '$or') {
      const orMatch = value.some(cond => matchesQuery(record, cond));
      if (!orMatch) return false;
      continue;
    }
    if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
      // Handle $regex
      if (value.$regex) {
        const flags = value.$options || 'i';
        const rx = new RegExp(value.$regex, flags);
        if (!rx.test(record[key])) return false;
        continue;
      }
      // Handle $in
      if (value.$in) {
        if (!value.$in.includes(record[key])) return false;
        continue;
      }
      // Handle $ne
      if (value.$ne !== undefined) {
        if (record[key] === value.$ne) return false;
        continue;
      }
    }
    if (record[key] !== value) return false;
  }
  return true;
}

// Chainable query result for sort/limit/skip/populate/lean/select support
function createQueryChain(results) {
  let data = [...results];
  const chain = {
    sort(sortObj) {
      const [[field, dir]] = Object.entries(sortObj);
      data = data.sort((a, b) => {
        if (a[field] < b[field]) return dir === 1 ? -1 : 1;
        if (a[field] > b[field]) return dir === 1 ? 1 : -1;
        return 0;
      });
      return chain;
    },
    skip(n) { data = data.slice(n); return chain; },
    limit(n) { data = data.slice(0, n); return chain; },
    select(fields) { return chain; }, // no-op, already full objects
    lean() { return chain; },
    populate() { return chain; }, // no-op for flat data
    exec() { return Promise.resolve(data); },
    then(resolve, reject) { return Promise.resolve(data).then(resolve, reject); },
    catch(fn) { return Promise.resolve(data).catch(fn); },
  };
  return chain;
}

// Export model instances
const User        = createModel(usersDB);
const Category    = createModel(categoriesDB);
const Product     = createModel(productsDB);
const Client      = createModel(clientsDB);
const Testimonial = createModel(testimonialsDB);
const Enquiry     = createModel(enquiriesDB);
const ContactMessage = createModel(contactDB);
const CompanyProfile = createModel(settingsDB);
const ActivityLog = createModel(activityDB);

// Special overrides for User model: always attach matchPassword
const _addMatchPassword = (user) => {
  if (!user) return null;
  return {
    ...user,
    matchPassword: async (candidatePassword) => {
      return bcrypt.compare(candidatePassword, user.password);
    },
  };
};

User.findOne = async (query = {}) => {
  const results = usersDB.get('records').value();
  const found = results.find(r => matchesQuery(r, query));
  return _addMatchPassword(found);
};

User.findById = async (id) => {
  const found = usersDB.get('records').find({ _id: id }).value();
  return _addMatchPassword(found);
};

const connectDB = async () => {
  console.log('[Database]: Using local JSON file database (no MongoDB required)');
  console.log('[Database]: Data stored in server/data/*.json');
  return true;
};

module.exports = connectDB;
module.exports.User = User;
module.exports.Category = Category;
module.exports.Product = Product;
module.exports.Client = Client;
module.exports.Testimonial = Testimonial;
module.exports.Enquiry = Enquiry;
module.exports.ContactMessage = ContactMessage;
module.exports.CompanyProfile = CompanyProfile;
module.exports.ActivityLog = ActivityLog;

