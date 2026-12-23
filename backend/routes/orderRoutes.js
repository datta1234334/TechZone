const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const { protect } = require('../middleware/auth');

// অর্ডার প্লেস করা (Logged-in User)
router.post('/', protect, async (req, res) => {
  try {
    const { items, totalPrice } = req.body;
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, message: 'Order items are required' });
    }
    if (!Number.isFinite(Number(totalPrice)) || Number(totalPrice) < 0) {
      return res.status(400).json({ success: false, message: 'Invalid total price' });
    }
    const order = await Order.create({
      user: req.user._id,
      items,
      totalPrice
    });
    res.status(201).json({ success: true, data: order });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// নিজের অর্ডারগুলো দেখা (Logged-in User)
router.get('/my', protect, async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).populate('items.product', 'name price');
  res.json({ success: true, data: orders });
});

module.exports = router;