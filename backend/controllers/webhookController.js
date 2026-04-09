exports.handleWebhook = async (req, res) => {
  const event = req.headers['x-github-event'];

  if (event === 'push') {
    console.log('Auto deploy trigger');
  }

  res.sendStatus(200);
};