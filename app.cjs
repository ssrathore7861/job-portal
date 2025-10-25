const express = require("express");
const jobRoutes = require("./routes/job.routes.js");
const authRoutes = require("./routes/auth.routes.js");
const path = require("path");
const cookieParser = require("cookie-parser");
const session = require("express-session");

const app = express();

// Middleware
app.use(cookieParser());
app.use(session({ secret: "your-secret-key", resave: false, saveUninitialized: true }));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));

// Static files
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.use("/jobs", jobRoutes);
app.use("/auth", authRoutes);

module.exports = app;
