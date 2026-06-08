const express = require('express');
const router = express.Router();
const Post = require('../models/Post');

// ── 목록 조회 (GET /) ─────────────────────
router.get('/', async (req, res) => {
  try {
    const posts = await Post.find()
      .sort({ createdAt: -1 })   // 최신순
      .limit(20);
    res.render('index', { posts });
  } catch (err) {
    res.status(500).send('서버 오류');
  }
});

// ── 글 작성 폼 (GET /posts/new) ───────────
router.get('/posts/new', (req, res) => {
  res.render('new');
});

// ── 글 작성 저장 (POST /posts) ────────────
router.post('/posts', async (req, res) => {
  try {
    const { title, content, author, tags } = req.body;
    const post = new Post({
      title,
      content,
      author,
      tags: tags ? tags.split(',').map(t => t.trim()) : []
    });
    await post.save();
    res.redirect('/');
  } catch (err) {
    res.status(400).send('글 저장 실패: ' + err.message);
  }
});

// ── 글 상세 조회 (GET /posts/:id) ─────────
router.get('/posts/:id', async (req, res) => {
  try {
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { $inc: { viewCount: 1 } },  // 조회수 +1
      { new: true }
    );
    if (!post) return res.status(404).send('글을 찾을 수 없습니다');
    res.render('show', { post });
  } catch (err) {
    res.status(500).send('서버 오류');
  }
});

// ── 글 수정 폼 (GET /posts/:id/edit) ──────
router.get('/posts/:id/edit', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).send('글을 찾을 수 없습니다');
    res.render('edit', { post });
  } catch (err) {
    res.status(500).send('서버 오류');
  }
});

// ── 글 수정 저장 (POST /posts/:id/update) ─
router.post('/posts/:id/update', async (req, res) => {
  try {
    const { title, content, author, tags } = req.body;
    await Post.findByIdAndUpdate(req.params.id, {
      title,
      content,
      author,
      tags: tags ? tags.split(',').map(t => t.trim()) : []
    });
    res.redirect(`/posts/${req.params.id}`);
  } catch (err) {
    res.status(400).send('수정 실패: ' + err.message);
  }
});

// ── 글 삭제 (POST /posts/:id/delete) ──────
router.post('/posts/:id/delete', async (req, res) => {
  try {
    await Post.findByIdAndDelete(req.params.id);
    res.redirect('/');
  } catch (err) {
    res.status(500).send('삭제 실패');
  }
});

module.exports = router;
