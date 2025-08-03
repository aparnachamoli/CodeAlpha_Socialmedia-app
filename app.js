const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const session = require('express-session');
const bodyParser = require('body-parser');

const app = express();

// Connect to MongoDB
mongoose.connect('mongodb://localhost/social_media', { useNewUrlParser: true, useUnifiedTopology: true });

// Middleware
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({ secret: 'secret123', resave: false, saveUninitialized: true }));
app.set('view engine', 'ejs');

// Routes
const userRoutes = require('./routes/users');
const postRoutes = require('./routes/posts');
app.use('/users', userRoutes);
app.use('/posts', postRoutes);

app.get('/', (req, res) => {
    res.redirect('/posts');
});

app.listen(3000, () => console.log("Server running at http://localhost:3000"));