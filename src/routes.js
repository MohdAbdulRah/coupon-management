const { z } = require('zod');
const { addCoupon } = require('./store');
const { getBestCoupon } = require('./service');

// Zod validation for creating a coupon
const couponSchema = z.object({
  code: z.string().min(1),
  description: z.string(),
  discountType: z.enum(['FLAT', 'PERCENT']),
  discountValue: z.number().positive(),
  maxDiscountAmount: z.number().optional(),
  startDate: z.string(),
  endDate: z.string(),
  usageLimitPerUser: z.number().int().positive().optional(),
  eligibility: z.record(z.any()).optional()
});

// POST /api/coupons → Create coupon
const createCoupon = (req, res) => {
  try {
    const data = couponSchema.parse(req.body);
    addCoupon(data);
    res.status(201).json({ message: 'Coupon created successfully', code: data.code });
  } catch (error) {
    res.status(400).json({ error: error.errors || error.message });
  }
};

// POST /api/coupons/best → Get best coupon
const getBestCouponRoute = (req, res) => {
  try {
    const { user, cart } = req.body;

    if (!user || !cart || !Array.isArray(cart.items)) {
      return res.status(400).json({ error: 'Invalid request: user and cart.items required' });
    }

    const result = getBestCoupon(user, cart);

    if (!result) {
      const cartValue = cart.items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
      return res.json({
        message: 'No applicable coupon found',
        discountAmount: 0,
        finalCartValue: cartValue
      });
    }

    res.json({
      coupon: {
        code: result.coupon.code,
        description: result.coupon.description,
        discountType: result.coupon.discountType,
        discountValue: result.coupon.discountValue,
        maxDiscountAmount: result.coupon.maxDiscountAmount || null
      },
      discountAmount: Math.round(result.discount),
      finalCartValue: Math.round(result.finalValue)
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { createCoupon, getBestCouponRoute };