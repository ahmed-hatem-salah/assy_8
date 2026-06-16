const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");

router.post("/", async (req, res) => {
  const db = mongoose.connection.db;
  const result = await db.collection("books").insertOne(req.body);
  res.json({ acknowledged: true, insertedId: result.insertedId });
});

router.post("/batch", async (req, res) => {
  const db = mongoose.connection.db;
  const result = await db.collection("books").insertMany(req.body);
  res.json({ acknowledged: true, insertedIds: result.insertedIds });
});

router.patch("/:title", async (req, res) => {
  const db = mongoose.connection.db;
  const result = await db.collection("books").updateOne(
    { title: req.params.title },
    { $set: { year: 2022 } }
  );
  res.json({
    acknowledged: true,
    matchedCount: result.matchedCount,
    modifiedCount: result.modifiedCount
  });
});

router.get("/title", async (req, res) => {
  const db = mongoose.connection.db;
  const book = await db.collection("books").findOne({ title: req.query.title });
  res.json(book);
});

router.get("/year", async (req, res) => {
  const db = mongoose.connection.db;
  const books = await db.collection("books").find({
    year: { $gte: parseInt(req.query.from), $lte: parseInt(req.query.to) }
  }).toArray();
  res.json(books);
});

router.get("/genre", async (req, res) => {
  const db = mongoose.connection.db;
  const books = await db.collection("books").find({
    genres: req.query.genre
  }).toArray();
  res.json(books);
});

router.get("/skip-limit", async (req, res) => {
  const db = mongoose.connection.db;
  const books = await db.collection("books").find()
    .sort({ year: -1 })
    .skip(2)
    .limit(3)
    .toArray();
  res.json(books);
});

router.get("/year-integer", async (req, res) => {
  const db = mongoose.connection.db;
  const books = await db.collection("books").find({
    year: { $type: "int" }
  }).toArray();
  res.json(books);
});

router.get("/exclude-genres", async (req, res) => {
  const db = mongoose.connection.db;
  const books = await db.collection("books").find({
    genres: { $nin: ["Horror", "Science Fiction"] }
  }).toArray();
  res.json(books);
});

router.delete("/before-year", async (req, res) => {
  const db = mongoose.connection.db;
  const result = await db.collection("books").deleteMany({
    year: { $lt: parseInt(req.query.year) }
  });
  res.json({ acknowledged: true, deletedCount: result.deletedCount });
});

router.get("/aggregate1", async (req, res) => {
  const db = mongoose.connection.db;
  const result = await db.collection("books").aggregate([
    { $match: { year: { $gt: 2000 } } },
    { $sort: { year: -1 } }
  ]).toArray();
  res.json(result);
});

router.get("/aggregate2", async (req, res) => {
  const db = mongoose.connection.db;
  const result = await db.collection("books").aggregate([
    { $match: { year: { $gt: 2000 } } },
    { $project: { title: 1, author: 1, year: 1, _id: 0 } }
  ]).toArray();
  res.json(result);
});

router.get("/aggregate3", async (req, res) => {
  const db = mongoose.connection.db;
  const result = await db.collection("books").aggregate([
    { $unwind: "$genres" },
    { $project: { title: 1, genres: 1, _id: 0 } }
  ]).toArray();
  res.json(result);
});

router.get("/aggregate4", async (req, res) => {
  const db = mongoose.connection.db;
  const result = await db.collection("logs").aggregate([
    {
      $lookup: {
        from: "books",
        localField: "book_id",
        foreignField: "_id",
        as: "book_details"
      }
    },
    {
      $project: {
        action: 1,
        _id: 0,
        "book_details.title": 1,
        "book_details.author": 1,
        "book_details.year": 1
      }
    }
  ]).toArray();
  res.json(result);
});

module.exports = router;