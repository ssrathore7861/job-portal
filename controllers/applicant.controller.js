import { findJobById, addApplicantToJob } from "../models/job.model.js";
import path from 'path';

export const renderJobDetails = (req, res) => {
  const job = findJobById(req.params.id);
  if (!job) {
    return res.status(404).render("404");
  }
  res.render("jobs/show", { job });
};

export const applyToJob = (req, res) => {
  const job = findJobById(req.params.id);
  if (!job) {
    return res.status(404).render("404");
  }

  const { name, email, contact } = req.body;
  const resume = req.file ? req.file.path : null; // Resume file path

  // Store applicant data in job's applicants array
  const applicant = {
    name,
    email,
    contact,
    resumepath: resume,
  };

  addApplicantToJob(job.id, applicant);

  // Send a confirmation email (you can implement this using Nodemailer in the next steps)
  res.redirect(`/jobs/${job.id}`);
};

