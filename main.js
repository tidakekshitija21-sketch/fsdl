
const express = require('express');
const app = express();
const port = 8000;
app.get('/', (req, res) =>{
    res.status(200).json("Welcome to Student Port")
})
app.get('/about', (req, res) =>{
    res.status(200).json("This is an Express app")
})
app.get('/contact', (req, res) =>{
    let name = "abc";
    let email = "xyz@demo.com";
    res.status(200).json({name, email})
})
app.listen(port, () =>{
    console.log(`Server started on http://localhost:${port}`);
})
