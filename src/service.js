const { getAllCoupons, getUsage } = require('./store');

const isDateValid = (coupon, now = new Date()) => {
  const start = new Date(coupon.startDate);
  const end = new Date(coupon.endDate);
  return now >= start && now <= end;
};

const hasCategoryMatch = (cartItems, categories) => {
  return cartItems.some(item => categories.includes(item.category));
};

const checkEligibility = (coupon, user, cart, cartValue) => {
  const e = coupon.eligibility || {};
  const now = new Date();

  if (!isDateValid(coupon, now)) return false;
  if (coupon.usageLimitPerUser && getUsage(user.userId, coupon.code) >= coupon.usageLimitPerUser) return false;

  // User rules
  if (e.allowedUserTiers && !e.allowedUserTiers.includes(user.userTier)) return false;
  if (e.minLifetimeSpend && user.lifetimeSpend < e.minLifetimeSpend) return false;
  if (e.minOrdersPlaced && user.ordersPlaced < e.minOrdersPlaced) return false;
  if (e.firstOrderOnly && user.ordersPlaced > 0) return false;
  if (e.allowedCountries && !e.allowedCountries.includes(user.country)) return false;

  // Cart rules
  if (e.minCartValue && cartValue < e.minCartValue) return false;
  if (e.applicableCategories && !hasCategoryMatch(cart.items, e.applicableCategories)) return false;
  if (e.excludedCategories && hasCategoryMatch(cart.items, e.excludedCategories)) return false;
  if (e.minItemsCount) {
    const totalItems = cart.items.reduce((sum, i) => sum + i.quantity, 0);
    if (totalItems < e.minItemsCount) return false;
  }

  return true;
};

const calculateDiscount = (coupon, cartValue) => {
  if (coupon.discountType === 'FLAT') {
    return coupon.discountValue;
  }
  let discount = (coupon.discountValue / 100) * cartValue;
  if (coupon.maxDiscountAmount) {
    discount = Math.min(discount, coupon.maxDiscountAmount);
  }
  return discount;
};

const getBestCoupon = (user, cart) => {
  const cartValue = cart.items.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);
  const now = new Date();

  const eligible = getAllCoupons()
    .filter(coupon => checkEligibility(coupon, user, cart, cartValue))
    .map(coupon => {
      const discount = calculateDiscount(coupon, cartValue);
      return { coupon, discount, finalValue: cartValue - discount };
    });

  if (eligible.length === 0) return null;

  return eligible.sort((a, b) => {
    if (b.discount !== a.discount) return b.discount - a.discount;
    if (a.coupon.endDate !== b.coupon.endDate) {
      return new Date(a.coupon.endDate) - new Date(b.coupon.endDate);
    }
    return a.coupon.code.localeCompare(b.coupon.code);
  })[0];
};

module.exports = { getBestCoupon };