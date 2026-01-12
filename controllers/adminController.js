const User = require("../models/User");
const Job = require("../models/Job");

exports.approveRecruiter = async (req, res) => {
  const recruiter = await User.findById(req.params.id);

  if (!recruiter) {
    return res.status(404).json({ message: "Recruiter not found" });
  }

  recruiter.status = "approved";
  await recruiter.save();

  res.json({ message: "Recruiter approved successfully" });
};

exports.approveJob = async (req, res) => {
  const job = await Job.findById(req.params.id);

  if (!job) {
    return res.status(404).json({ message: "Job not found" });
  }

  job.status = "approved";
  await job.save();

  res.json({ message: "Job approved successfully" });
};
