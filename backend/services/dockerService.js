const { exec } = require('child_process');
const getPort = require('../utils/portManager');

exports.buildAndRunContainer = (project) => {
  return new Promise((resolve, reject) => {
    const port = getPort();

    exec(`docker build -t project-${project._id} .`, (err) => {
      if (err) return reject(err);

      exec(`docker run -d -p ${port}:3000 project-${project._id}`, (err, stdout) => {
        if (err) return reject(err);

        resolve({ port, containerId: stdout.trim() });
      });
    });
  });
};
