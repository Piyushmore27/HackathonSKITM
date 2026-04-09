const Project = require('../models/Project');

exports.updateFiles = async (req, res) => {
  const { projectId, files } = req.body;
  const project = await Project.findByIdAndUpdate(projectId, { files }, { new: true });
  res.json(project);
};
