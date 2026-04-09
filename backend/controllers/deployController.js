const { buildAndRunContainer } = require('../services/dockerService');
const Project = require('../models/Project');

exports.deployProject = async (req, res) => {
  const project = await Project.findById(req.params.id);

  const result = await buildAndRunContainer(project);

  project.port = result.port;
  project.containerId = result.containerId;
  await project.save();

  res.json({ url: `http://server-ip:${result.port}` });
};