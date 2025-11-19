const fs = require('fs');

// Write to file
fs.writeFileSync('demo1.txt', 'Hello Node.js!');

// Read from file
const data = fs.readFileSync('demo1.txt', 'utf8');
console.log(data);

 