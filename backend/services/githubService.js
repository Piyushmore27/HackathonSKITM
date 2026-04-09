const axios = require('axios');
const simpleGit = require('simple-git');

// Create GitHub Repo
exports.createRepo = async (user) => {
  const res = await axios.post(
    'https://api.github.com/user/repos',
    { name: `project-${Date.now()}`, private: false },
    { headers: { Authorization: `token ${user.accessToken}` } }
  );
  return res.data.clone_url;
};
// Push code to GitHub
exports.pushToRepo = async (project, repoUrl) => {
  const git = simpleGit();

  await git.init();

  // Write files locally
  const fs = require('fs');
  const path = require('path');

  const basePath = `./temp/${project._id}`;
  fs.mkdirSync(basePath, { recursive: true });

  project.files.forEach(file => {
    const filePath = path.join(basePath, file.path);
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, file.content);
  });

  await git.cwd(basePath);
  await git.add('.');
  await git.commit('initial commit');
  await git.addRemote('origin', repoUrl);
  await git.push('origin', 'main');
};
