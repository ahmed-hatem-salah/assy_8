const express = require("express");
const connectDB = require("./config/db");
const collectionRoutes = require("./routes/collectionRoutes");
const bookRoutes = require("./routes/bookRoutes");
const logRoutes = require("./routes/logRoutes");

const app = express();
app.use(express.json());

connectDB();

app.use("/collection", collectionRoutes);
app.use("/books", bookRoutes);
app.use("/logs", logRoutes);

app.listen(3000, () => console.log("Server running on port 3000"));