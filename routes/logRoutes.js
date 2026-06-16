const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");

router.post("/", async (req, res) => {
  const db = mongoose.connection.db;
  const result = await db.collection("logs").insertOne(req.body);
  res.json({ acknowledged: true, insertedId: result.insertedId });
});

module.exports = router;