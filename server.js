const express = require('express');
const cors = require('cors');
const { createCoupon, getBestCouponRoute } = require('./src/routes');

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.post('/api/coupons', createCoupon);
app.post('/api/coupons/best', getBestCouponRoute);
app.get('/api/coupons', (req, res) => {
  const { getAllCoupons } = require('./src/store');
  res.json(getAllCoupons());
});

// SEED ONLY ONCE — YE LINE HATA DO YAHAN SE
// require('./seed');   <--- YE LINE DELETE KAR DO

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Coupon System RUNNING at http://localhost:${PORT}`);
});