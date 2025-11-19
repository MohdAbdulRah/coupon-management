// seed-once.js   ← is file ka naam kuch bhi rakh sakte ho
const { clearAllCoupons, addCoupon } = require('./src/store');

console.log("Clearing old coupons...");
clearAllCoupons();

const seedCoupons = [
  {
    code: "WELCOME100",
    description: "₹100 off on first order",
    discountType: "FLAT",
    discountValue: 100,
    startDate: "2025-01-01",
    endDate: "2025-12-31",
    usageLimitPerUser: 1,
    eligibility: { firstOrderOnly: true, minCartValue: 500 }
  },
  {
    code: "SAVE20",
    description: "20% off for GOLD users (max ₹1000)",
    discountType: "PERCENT",
    discountValue: 20,
    maxDiscountAmount: 1000,
    startDate: "2025-01-01",
    endDate: "2025-12-31",
    eligibility: { allowedUserTiers: ["GOLD"] }
  },
  {
    code: "FASHION50",
    description: "50% off on fashion (max ₹2000)",
    discountType: "PERCENT",
    discountValue: 50,
    maxDiscountAmount: 2000,
    startDate: "2025-01-01",
    endDate: "2025-12-31",
    eligibility: { applicableCategories: ["fashion"] }
  },
  {
    code: "INDIA500",
    description: "₹500 off for India users",
    discountType: "FLAT",
    discountValue: 500,
    startDate: "2025-01-01",
    endDate: "2025-12-31",
    eligibility: { allowedCountries: ["IN"], minCartValue: 5000 }
  }
];

seedCoupons.forEach(coupon => addCoupon(coupon));
console.log("4 coupons seeded successfully!");