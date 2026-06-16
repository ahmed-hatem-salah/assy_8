const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");

router.post("/books", async (req, res) => {
  await mongoose.connection.createCollection("books", {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: ["title"],
        properties: {
          title: {
            bsonType: "string",
            minLength: 1
          }
        }
      }
    }
  });
  res.json({ ok: 1 });
});

router.post("/authors", async (req, res) => {
  const db = mongoose.connection.db;
  const result = await db.collection("authors").insertOne({
    name: "Author1",
    nationality: "British"
  });
  res.json({ acknowledged: true, insertedId: result.insertedId });
});

router.post("/logs/capped", async (req, res) => {
  await mongoose.connection.createCollection("logs", {
    capped: true,
    size: 1048576
  });
  res.json({ ok: 1 });
});

router.post("/books/index", async (req, res) => {
  const db = mongoose.connection.db;
  const result = await db.collection("books").createIndex({ title: 1 });
  res.json(result);
});

module.exports = router;