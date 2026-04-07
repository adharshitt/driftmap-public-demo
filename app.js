const express = require('express');
const app = express();
app.get('/api/status', (req, res) => {
  res.json({ version: '1.0.0', mode: 'community', features: ['auth', 'storage'] });
});
app.listen(4000, () => console.log('Public Service on 4000'));
