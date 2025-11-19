const fs = require('fs');
const path = require('path');

// Auto-create data folder + file if not exist
const DATA_DIR = path.join(__dirname, '../data');
const DATA_PATH = path.join(DATA_DIR, 'coupons.json');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  console.log('Created data folder');
}

if (!fs.existsSync(DATA_PATH)) {
  fs.writeFileSync(DATA_PATH, '[]', 'utf-8');
  console.log('Created coupons.json');
}

let coupons = [];
let usageTracking = {}; // { userId: { couponCode: count } }

// Load from file
try {
  const data = fs.readFileSync(DATA_PATH, 'utf-8');
  coupons = JSON.parse(data);
  console.log(`${coupons.length} coupons loaded`);
} catch (err) {
  console.error('Error loading coupons, starting fresh');
  coupons = [];
}

const saveToFile = () => {
  try {
    fs.writeFileSync(DATA_PATH, JSON.stringify(coupons, null, 2));
  } catch (err) {
    console.error('Failed to save coupons.json', err);
  }
};
const clearAllCoupons = () => {
  coupons = [];
  usage = {}; // optional but clean
};

module.exports = {
  getAllCoupons: () => coupons,
  addCoupon: (coupon) => {
    // Remove existing with same code (overwrite)
    coupons = coupons.filter(c => c.code !== coupon.code);
    coupons.push(coupon);
    saveToFile();
  },
  getUsage: (userId, code) => (usageTracking[userId]?.[code]) || 0,
  incrementUsage: (userId, code) => {
    if (!usageTracking[userId]) usageTracking[userId] = {};
    usageTracking[userId][code] = (usageTracking[userId][code] || 0) + 1;
  },
  clearAllCoupons
};