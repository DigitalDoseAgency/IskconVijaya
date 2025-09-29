const dotenv = require('dotenv');
const Razorpay = require('razorpay');
const crypto = require('crypto');
dotenv.config();
// Initialize Razorpay instance
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// Create Order
exports.createOrder = async (req, res) => {
  try {
    let { amount, currency = "INR" } = req.body;

    amount = Number(amount);
    // Validate amount
    if (!amount || isNaN(amount)) {
      return res
        .status(400)
        .json({ error: "Amount is required and must be a number" });
    }

    const options = {
      amount: amount * 100, // Convert to paise
      currency,
      receipt: "order_" + Date.now(),
    };

    const order = await razorpay.orders.create(options);
    console.log("Order created:", order);
    if (!order.id) {
      console.error("⚠️ Order ID is missing from Razorpay response:", order);
      return res.status(500).json({ error: "Failed to generate Order ID" });
    }
    res.json(order);
  } catch (error) {
    console.error(
  "Error creating order:",
  (error.response && error.response.data) || error.message || error
);
    res
      .status(500)
      .json({ error: (error.response && error.response.data) || "Something went wrong" });
  }
};

// Verify Payment
exports.verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      donationDetails,
    } = req.body;

    // Validate payment fields
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ error: "Missing required payment fields" });
    }

    // Create expected signature
    const sign = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSign = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(sign.toString())
      .digest("hex");

    if (razorpay_signature === expectedSign) {
      console.log("Successful payment:", {
        orderId: razorpay_order_id,
        paymentId: razorpay_payment_id,
        amount: donationDetails && donationDetails.amount || "N/A",
        donorDetails: donationDetails || {},
      });

      res.json({
        success: true,
        message: "Payment verified successfully",
      });
    } else {
      res.status(400).json({
        success: false,
        message: "Invalid signature",
      });
    }
  } catch (error) {
    console.error("Error verifying payment:", error);
    res.status(500).json({ error: "Something went wrong" });
  }
};
