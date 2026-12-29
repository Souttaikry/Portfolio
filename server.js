
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files
['css', 'js', 'images', 'views'].forEach(dir =>
    app.use(`/${dir}`, express.static(path.join(__dirname, dir)))
);

// Home page
app.get(['/', '/index.html'], (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Design page
app.get('/design', (req, res) => {
    res.redirect('/views/design.html');
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
