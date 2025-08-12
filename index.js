const express = require('express');
const app = express();
const port = 5000;

app.get('/', (req, res) => {
  res.send('Hello from Service B!');
});

app.listen(port, () => {
  console.log(`Service A running on port ${port}`);
});
