const express = require('express');
const router = express.Router();
const User = require('../models/User');

router.post('/register', async (req, res) => {
    const { username } = req.body;
    const user = new User({ username });
    await user.save();
    req.session.userId = user._id;
    res.redirect('/posts');
});

router.get('/follow/:id', async (req, res) => {
    const user = await User.findById(req.session.userId);
    if (!user.following.includes(req.params.id)) {
        user.following.push(req.params.id);
        await user.save();
    }
    res.redirect('/posts');
});

module.exports = router;