const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

// Kết nối MongoDB (dùng env từ docker-compose)
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/mydb";

mongoose.connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

// Schema mẫu
const UserSchema = new mongoose.Schema({
  name: String,
  email: String
});
const User = mongoose.model("User", UserSchema);

// API tạo user
app.post("/users", async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.json(user);
});

// API lấy danh sách user
app.get("/users", async (req, res) => {
  const users = await User.find();
  res.json(users);
});


app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(3000, () => {
  console.log("🚀 Server running on port 3000");
});
