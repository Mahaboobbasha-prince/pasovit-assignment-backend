const Order = require("../models/Order");
const Product = require("../models/Product");
const { clearCartForUser } = require("./cartController");
const { sendOrderEmail } = require("../utils/sendEmail");

// POST /api/orders
// body: { items: [{ productId, size, qty }], totalPrice }
exports.placeOrder = async (req, res, next) => {
  try {
    const user = req.user;
    const { items, totalPrice } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "No items to place order" });
    }

    // Build items array with name & price from DB (not trusting frontend)
    const orderItems = [];

    for (const it of items) {
      const { productId, size, qty } = it;
      if (!productId || !size || !qty) continue;

      const product = await Product.findById(productId);
      if (!product) continue;

      orderItems.push({
        product: product._id,
        name: product.name,
        size,
        qty: Number(qty),
        price: product.price
      });
    }

    if (orderItems.length === 0) {
      return res.status(400).json({ message: "No valid items to place order" });
    }

    const computedTotal = orderItems.reduce(
      (sum, it) => sum + it.price * it.qty,
      0
    );

    const order = await Order.create({
      user: user._id,
      items: orderItems,
      totalPrice: computedTotal,
      status: "PLACED"
    });

    // Clear user's cart in DB
    await clearCartForUser(user._id);

    // Try sending email (don't fail order if email fails)
    try {
      await sendOrderEmail(order, user);
      console.log("Order confirmation email sent");
    } catch (mailErr) {
      console.error("Error sending email:", mailErr.message);
    }

    res.status(201).json(order);
  } catch (err) {
    console.error("placeOrder error:", err);
    next(err);
  }
};

// GET /api/orders/:id
exports.getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id).populate(
      "user",
      "name email"
    );
    if (!order) return res.status(404).json({ message: "Order not found" });

    // Ensure the user owns this order
    if (order.user._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to view this order" });
    }

    res.json(order);
  } catch (err) {
    next(err);
  }
};

// GET /api/orders/my
exports.getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({
      createdAt: -1
    });
    res.json(orders);
  } catch (err) {
    next(err);
  }
};
