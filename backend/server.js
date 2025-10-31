const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const paymentRoutes = require("./routes/payment.js");
const donationRoutes = require("./routes/donationRoutes.js");
const eventRoutes = require("./routes/eventRoutes.js");
const connectDB = require("./config/db.js");
const authRoutes = require("./routes/authRoutes.js");


dotenv.config();

connectDB();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));
app.use(cors());

// Routes
app.use("/api/payment", paymentRoutes);

app.use("/api/donations", donationRoutes);

app.use("/api/events", eventRoutes);

app.use("/api/auth", authRoutes);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

app.get("/", (req, res) => {
  res.send(`Server is running on port ${PORT}`);
});
