const express=require("express");
const userRoutes=require("./src/routes/userRoutes")
const productRoutes=require("./src/routes/productRoute")
const cartRoutes=require("./src/routes/cartRoute")
const path = require("path");
const app=express();
app.use(express.json());

// Serve static files from uploads (images)
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api/user",userRoutes);
app.use("/api/products",productRoutes);
app.use("/api/cart",cartRoutes);
const orderRoutes = require("./src/routes/orderRoute");
app.use("/api/orders", orderRoutes);

module.exports=app;