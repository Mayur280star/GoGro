const Order = require('../models/order');

exports.placeOrder = async (req, res) => {
  const { userEmail, name, phone, address, paymentMethod, items } = req.body;

  if (!userEmail || !name || !phone || !address || !paymentMethod || !items || items.length === 0) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  try {
    const newOrder = new Order({
      userEmail,
      customerName: name,
      phone,
      address,
      paymentMethod,
      items,
      status: 'Pending',
    });

    const savedOrder = await newOrder.save();
    res.status(201).json({ message: 'Order placed successfully', order: savedOrder });
  } catch (error) {
    console.error('Error placing order:', error);
    res.status(500).json({ message: 'Server error while placing order' });
  }
};
