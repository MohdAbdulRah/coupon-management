const {clearAllCoupons, addCoupon, getAllCoupons } = require('./src/store');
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

// Only seed if coupons don't exist
setTimeout(() => {
  const existing = getAllCoupons();
  seedCoupons.forEach(coupon => {
    if (!existing.some(c => c.code === coupon.code)) {
      addCoupon(coupon);
      console.log(`Seeded: ${coupon.code}`);
    }
  });
  console.log("Seed complete. Server ready!");
}, 500);