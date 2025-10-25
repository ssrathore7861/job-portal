// Sample job data structure for the in-memory database
let jobs = [];

export const createJobInDb = (job) => {
  jobs.push(job);
};

export const findJobById = (id) => {
  return jobs.find((job) => job.id === id);
};

export const updateJobInDb = (id, updatedFields) => {
  const index = jobs.findIndex((job) => job.id === id);
  if (index !== -1) {
    jobs[index] = { ...jobs[index], ...updatedFields };
  }
};

export const deleteJobInDb = (id) => {
  const index = jobs.findIndex((job) => job.id === id);
  if (index !== -1) {
    jobs.splice(index, 1);
  }
};

export const getAllJobs = () => {
  return jobs;
};

export const addApplicantToJob = (jobId, applicant) => {
  const job = findJobById(jobId);
  if (job) {
    job.applicants.push(applicant); // Add applicant to the job's applicants array
  }
};

export const getApplicantsForJob = (jobId) => {
  const job = findJobById(jobId);
  return job ? job.applicants : [];
};
