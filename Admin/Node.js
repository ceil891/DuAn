const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const port = 3000;

app.use(bodyParser.json());

// Mock database
let roles = [];
let users = [];
let products = [];

// API to get roles
app.get('/api/roles', (req, res) => {
    res.json(roles);
});

// API to add role
app.post('/api/roles', (req, res) => {
    const { name } = req.body;
    roles.push({ id: roles.length + 1, name });
    res.status(201).json({ message: 'Role added' });
});

// API to get users
app.get('/api/users', (req, res) => {
    res.json(users);
});

// API to add user
app.post('/api/users', (req, res) => {
    const { name, email } = req.body;
    users.push({ id: users.length + 1, name, email });
    res.status(201).json({ message: 'User  added' });
});

// API to get products
app.get('/api/products', (req, res) => {
    res.json(products);
});

// API to add product
app.post('/api/products', (req, res) => {
    const { name, price } = req.body;
    products.push({ id: products.length + 1, name, price });
    res.status(201).json({ message: 'Product added' });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});