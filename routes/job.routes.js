const express = require("express");

const {
  renderAllJobs,
  renderNewJobForm,
  createJob,
  renderEditJobForm,
  updateJob,
  deleteJob,
  renderJobDetails
} = require("../controllers/job.controller.js");

const router = express.Router();

// Routes
router.get("/", renderAllJobs);  // List all jobs
router.get("/new", renderNewJobForm);  // Create new job form
router.post("/new", createJob);  // Create new job
router.get("/:id", renderJobDetails);  // Show job details
router.get("/:id/edit", renderEditJobForm);  // Edit job form
router.post("/:id/edit", updateJob);  // Update job
router.post("/:id/delete", deleteJob);  // Delete job

module.exports = router;
