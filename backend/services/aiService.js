const axios2 = require('axios');

exports.callGroqAPI = async (prompt) => {
  const res = await axios2.post(
    'https://api.groq.com/openai/v1/chat/completions',
    {
      model: 'llama3-70b-8192',
      messages: [{ role: 'user', content: prompt }]
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        'Content-Type': 'application/json'
      }
    }
  );

  return res.data.choices[0].message.content;
};

// Execute AI action on files
exports.executeAgentAction = (action, project) => {
  const fs = require('fs');
  const path = require('path');

  const basePath = `./temp/${project._id}`;

  if (action.action === 'createFile') {
    const filePath = path.join(basePath, action.path);
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, action.content);
  }

  if (action.action === 'writeFile') {
    const filePath = path.join(basePath, action.path);
    fs.writeFileSync(filePath, action.content);
  }

  if (action.action === 'readFile') {
    const filePath = path.join(basePath, action.path);
    return fs.readFileSync(filePath, 'utf-8');
  }
};