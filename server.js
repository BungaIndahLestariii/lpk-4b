require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const itemsRouter = require("./routes/items");

const app = express();
app.use(express.json());
app.use("/api/items", itemsRouter);

app.get("/", (req, res) => {
  res.json({
    sukses: true,
    pesan: "REST API LPK 4B Express + MongoDB",
  });
});

const PORT = process.env.PORT || 3000;

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("✅ MongoDB terhubung");
    app.listen(PORT, () => {
      console.log(`🚀 REST API LPK 4B Express + MongoDB berjalan di http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Gagal koneksi MongoDB:", err.message);
    process.exit(1);
  });