// In-memory "database"
let jobs = [
    { id: "1", title: "Software Developer", description: "Write code all day." },
    { id: "2", title: "UI/UX Designer", description: "Design clean user interfaces." }
  ];
  
  const generateId = () => String(Date.now());
  
  const getAllJobs = () => jobs;
  
  const getJobById = (id) => jobs.find((job) => job.id === id);
  
  const createNewJob = (jobData) => {
    const newJob = { id: generateId(), ...jobData };
    jobs.push(newJob);
  };
  
  const updateJobById = (id, updatedData) => {
    jobs = jobs.map((job) =>
      job.id === id ? { ...job, ...updatedData } : job
    );
  };
  
  const deleteJobById = (id) => {
    jobs = jobs.filter((job) => job.id !== id);
  };
  
  const calculateTotalPages = (jobList, pageSize = 10) => {
    return Math.ceil(jobList.length / pageSize);
  };
  
  module.exports = {
    getAllJobs,
    getJobById,
    createNewJob,
    updateJobById,
    deleteJobById,
    calculateTotalPages
  };
  