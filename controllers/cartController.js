const Cart = require("../models/Cart");
const Product = require("../models/Product");

// helper: get or create cart for user
const getOrCreateCart = async (userId) => {
  let cart = await Cart.findOne({ user: userId });
  if (!cart) {
    cart = await Cart.create({ user: userId, items: [] });
  }
  return cart;
};

// GET /api/cart
exports.getCart = async (req, res, next) => {
  try {
    const cart = await getOrCreateCart(req.user._id);
    res.json(cart);
  } catch (err) {
    next(err);
  }
};

// POST /api/cart/add
// body: { productId, size, qty }
exports.addToCart = async (req, res, next) => {
  try {
    const { productId, size, qty = 1 } = req.body;
    if (!productId || !size) {
      return res.status(400).json({ message: "productId and size are required" });
    }

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    const cart = await getOrCreateCart(req.user._id);

    const existing = cart.items.find(
      (it) => it.product.toString() === productId && it.size === size
    );

    if (existing) {
      existing.qty += Number(qty);
    } else {
      cart.items.push({
        product: product._id,
        name: product.name,
        size,
        qty: Number(qty),
        price: product.price
      });
    }

    await cart.save();
    res.json(cart);
  } catch (err) {
    next(err);
  }
};

// PUT /api/cart/update
// body: { productId, size, qty }
exports.updateCartItem = async (req, res, next) => {
  try {
    const { productId, size, qty } = req.body;
    if (!productId || !size || qty == null) {
      return res.status(400).json({ message: "productId, size, qty required" });
    }

    const cart = await getOrCreateCart(req.user._id);

    const item = cart.items.find(
      (it) => it.product.toString() === productId && it.size === size
    );
    if (!item) return res.status(404).json({ message: "Item not found in cart" });

    if (qty <= 0) {
      cart.items = cart.items.filter(
        (it) => !(it.product.toString() === productId && it.size === size)
      );
    } else {
      item.qty = Number(qty);
    }

    await cart.save();
    res.json(cart);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/cart/remove
// body: { productId, size }
exports.removeCartItem = async (req, res, next) => {
  try {
    const { productId, size } = req.body;
    if (!productId || !size) {
      return res.status(400).json({ message: "productId and size required" });
    }

    const cart = await getOrCreateCart(req.user._id);

    cart.items = cart.items.filter(
      (it) => !(it.product.toString() === productId && it.size === size)
    );

    await cart.save();
    res.json(cart);
  } catch (err) {
    next(err);
  }
};

// POST /api/cart/merge
// body: { items: [{ productId, size, qty }] }  (from guest cart)
exports.mergeCart = async (req, res, next) => {
  try {
    const { items } = req.body;
    const userId = req.user._id;

    const cart = await getOrCreateCart(userId);

    if (Array.isArray(items)) {
      for (const guestItem of items) {
        const { productId, size, qty } = guestItem;
        if (!productId || !size || !qty) continue;

        const product = await Product.findById(productId);
        if (!product) continue;

        const existing = cart.items.find(
          (it) => it.product.toString() === productId && it.size === size
        );

        if (existing) {
          existing.qty += Number(qty);
        } else {
          cart.items.push({
            product: product._id,
            name: product.name,
            size,
            qty: Number(qty),
            price: product.price
          });
        }
      }
    }

    await cart.save();
    res.json(cart);
  } catch (err) {
    next(err);
  }
};

// helper for orders later
exports.clearCartForUser = async (userId) => {
  const cart = await Cart.findOne({ user: userId });
  if (cart) {
    cart.items = [];
    await cart.save();
  }
};
