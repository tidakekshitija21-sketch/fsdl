const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('welcome to my college');
});

app.get('/about', (req, res) => {
  res.send('This is the about page of the college.');
});

app.get('/contact', (req, res) => {
  res.send('Contact us at: college@email.com');
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

