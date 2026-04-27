const multer = require("multer");
const path = require("path");
const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const User = require("./models/User");
const Item = require("./models/Item");
const Location = require("./models/Location");
const Claim = require("./models/Claim");
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });
const app = express();
app.use(bodyParser.json());
app.use(cors());
app.use("/uploads", express.static("uploads"));

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/lostfoundDB") 
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

/* ---------------- USER ROUTES ---------------- */

// Create user
app.post("/users", async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.send(user);
  } catch (err) {
    res.status(400).send(err);
  }
});

// Get all users
app.get("/users", async (req, res) => {
  const users = await User.find();
  res.send(users);
});


/* ---------------- LOCATION ROUTES ---------------- */

// Add location
app.post("/locations", async (req, res) => {
  const location = new Location(req.body);
  await location.save();
  res.send(location);
});

// Get locations
app.get("/locations", async (req, res) => {
  const locations = await Location.find();
  res.send(locations);
});


/* ---------------- ITEM ROUTES ---------------- */

// Report lost/found item
app.post("/items", upload.single("image"), async (req, res) => {
  const item = new Item({
    title: req.body.title,
    description: req.body.description,
    category: req.body.category,
    status: req.body.status,
    reportedBy: req.body.reportedBy,
    location: req.body.location,
    image: req.file ? req.file.filename : null
  });

  await item.save();
  res.send(item);
});

// Get all items
app.get("/items", async (req, res) => {
  const items = await Item.find()
    .populate("reportedBy")
    .populate("location");

  res.send(items);
});

// Update item status
app.put("/items/:id", async (req, res) => {
  const item = await Item.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.send(item);
});


/* ---------------- CLAIM ROUTES ---------------- */

// Create claim
app.post("/claims", async (req, res) => {
  const claim = new Claim(req.body);
  await claim.save();
  res.send(claim);
});

// Get claims
app.get("/claims", async (req, res) => {
  const claims = await Claim.find()
    .populate("item")
    .populate("claimer");

  res.send(claims);
});

// Approve / Reject claim
app.put("/claims/:id", async (req, res) => {
  const claim = await Claim.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  // If approved → update item status
  if (claim.status === "approved") {
    await Item.findByIdAndUpdate(claim.item, {
      status: "claimed"
    });
  }

  res.send(claim);
});


/* ---------------- SERVER ---------------- */

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});