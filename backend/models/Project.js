const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  userId: String,
  name: String,
  files: [{ path: String, content: String }],
  repoUrl: String,
  containerId: String,
  port: Number
});

module.exports = mongoose.model('Project', projectSchema);