const {
  getAllJobs,
  getJobById,
  createNewJob,
  updateJobById,
  deleteJobById,
  calculateTotalPages
} = require("../helpers/job.helpers.js"); // Use correct path

const renderAllJobs = (req, res) => {
  const jobs = getAllJobs();
  const totalPages = calculateTotalPages(jobs);
  const currentPage = req.query.page || 1;

  res.render("jobs/index", { jobs, totalPages, currentPage });
};

const renderJobDetails = (req, res) => {
  const { id } = req.params;
  const job = getJobById(id);

  if (!job) {
    return res.status(404).send("Job not found");
  }

  res.render("jobs/details", { job });
};

const renderNewJobForm = (req, res) => {
  res.render("jobs/new");
};

const createJob = (req, res) => {
  const jobData = req.body;
  createNewJob(jobData);
  res.redirect("/jobs");
};

const renderEditJobForm = (req, res) => {
  const { id } = req.params;
  const job = getJobById(id);

  if (!job) {
    return res.status(404).send("Job not found");
  }

  res.render("jobs/edit", { job });
};

const updateJob = (req, res) => {
  const { id } = req.params;
  const updatedJobData = req.body;
  updateJobById(id, updatedJobData);
  res.redirect(`/jobs/${id}`);
};

const deleteJob = (req, res) => {
  const { id } = req.params;
  deleteJobById(id);
  res.redirect("/jobs");
};

// Export all functions using CommonJS
module.exports = {
  renderAllJobs,
  renderJobDetails,
  renderNewJobForm,
  createJob,
  renderEditJobForm,
  updateJob,
  deleteJob
};
