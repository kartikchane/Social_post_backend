const express = require('express');
const Post = require('../models/post');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all posts (public feed)
router.get('/', async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 }).lean();
    // include counts
    const mapped = posts.map(p => ({
      ...p,
      likesCount: p.likes ? p.likes.length : 0,
      commentsCount: p.comments ? p.comments.length : 0
    }));
    res.json(mapped);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create post
router.post('/', auth, async (req, res) => {
  try {
    const { text, image } = req.body; // image optional (base64 or URL)
    if (!text && !image) return res.status(400).json({ message: 'Either text or image is required' });
    const post = new Post({ authorId: req.user.id, authorName: req.user.name, text, image });
    await post.save();
    res.json(post);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Like / unlike
router.post('/:id/like', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });
    const existing = post.likes.find(l => l.userId.toString() === req.user.id);
    if (existing) {
      // unlike
      post.likes = post.likes.filter(l => l.userId.toString() !== req.user.id);
    } else {
      post.likes.push({ userId: req.user.id, username: req.user.name });
    }
    await post.save();
    res.json({ likesCount: post.likes.length, likes: post.likes });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add comment
router.post('/:id/comment', auth, async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ message: 'Comment text required' });
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });
    post.comments.push({ userId: req.user.id, username: req.user.name, text });
    await post.save();
    res.json({ commentsCount: post.comments.length, comments: post.comments });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
