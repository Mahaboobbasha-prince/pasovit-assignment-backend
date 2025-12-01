const nodemailer = require("nodemailer");

const createTransporter = () => {
  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
};

const sendOrderEmail = async (order, user) => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.warn("EMAIL_USER or EMAIL_PASS not set. Skipping email sending.");
    return;
  }

  const transporter = createTransporter();

  const itemsHtml = order.items
    .map(
      (item) =>
        `<li>${item.name} (${item.size}) x ${item.qty} - ₹${item.price} each</li>`
    )
    .join("");

  const html = `
    <h1>Thank you for your order!</h1>
    <p>Hi ${user.name || ""},</p>
    <p>Your order has been placed successfully.</p>
    <p><strong>Order ID:</strong> ${order._id}</p>
    <p><strong>Date:</strong> ${new Date(order.orderDate).toLocaleString()}</p>
    <h3>Items:</h3>
    <ul>${itemsHtml}</ul>
    <h2>Total: ₹${order.totalPrice}</h2>
    <p>We appreciate your purchase.</p>
  `;

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: user.email,
    subject: `Order Confirmation - #${order._id}`,
    html
  };

  await transporter.sendMail(mailOptions);
};

module.exports = { sendOrderEmail };
