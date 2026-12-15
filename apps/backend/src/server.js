const express = require('express');
const app = express();
const VERSION = "1.0.0";

app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from backend' })
})

app.get('/health', (req, res) => res.send('ok'))

app.get('/api/version', (req, res) => res.send(String(VERSION)))

const PORT = process.env.PORT || 3000;
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`backend running on ${PORT}`);
  })
}

module.exports = app;
