const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
const User = require('../models/User');

router.get('/', async (req, res) => {
    const posts = await Post.find().populate('author').exec();
    res.render('posts', { posts });
});

router.post('/like/:id', async (req, res) => {
    const post = await Post.findById(req.params.id);
    if (!post.likes.includes(req.session.userId)) {
        post.likes.push(req.session.userId);
        await post.save();
    }
    res.redirect('/posts');
});

module.exports = router;