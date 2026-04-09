const Project = require('../models/Project');

exports.createProject = async (req, res) => {
  const project = await Project.create(req.body);
  res.json(project);
};

exports.getProject = async (req, res) => {
  const project = await Project.findById(req.params.id);
  res.json(project);
};