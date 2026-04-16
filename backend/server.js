const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// ✅ DB CONNECT
mongoose.connect("mongodb://127.0.0.1:27017/flipkart")
  .then(() => console.log("DB Connected"))
  .catch(err => console.log(err));

// ✅ ROUTES (VERY IMPORTANT)
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes"); // CHECK NAME

app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes); // MUST EXIST

// TEST ROUTE (ADD THIS TEMPORARY)
app.get("/", (req, res) => {
  res.send("Server Working ✅");
});

app.listen(5000, () => console.log("Server running on port 5000"));