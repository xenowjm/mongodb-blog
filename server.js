require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const app = express();

// ── 미들웨어 ──────────────────────────────
app.set('view engine', 'ejs');
app.set('views', './views');
app.use(express.urlencoded({ extended: true }));  // form 데이터 파싱
app.use(express.json());
app.use(express.static('public'));

// ── MongoDB 연결 ──────────────────────────
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ MongoDB 연결 성공'))
  .catch(err => console.error('❌ MongoDB 연결 실패:', err));

// ── 라우터 ────────────────────────────────
const postRouter = require('./routes/posts');
app.use('/', postRouter);

// ── 서버 시작 ─────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 서버 실행 중: http://localhost:${PORT}`);
});
