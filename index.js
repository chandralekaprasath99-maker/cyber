const express = require('express');
const { exec } = require('child_process');
const _ = require('lodash');

const app = express();
app.use(express.json());

// 1. Snyk Code Flag: Reflected Cross-Site Scripting (XSS)
app.get('/greet', (req, res) => {
  const user = req.query.user || 'Guest';
  res.send(`<h1>Welcome, ${user}</h1>`);
});

// 2. Snyk Code Flag: Command Injection
app.get('/ping', (req, res) => {
  const host = req.query.host;
  exec(`ping -c 1 ${host}`, (error, stdout, stderr) => {
    if (error) {
      return res.status(500).send(stderr);
    }
    res.send(`<pre>${stdout}</pre>`);
  });
});

// 3. Snyk Open Source Flag: Uses vulnerable lodash merge
app.post('/config', (req, res) => {
  const config = {};
  _.merge(config, req.body);
  res.json({ status: 'updated', config });
});

app.listen(3000, () => console.log('Server running on port 3000'));
