const mongoose = require('mongoose');

// ── MongoDB 도큐먼트 구조 정의 ────────────
const postSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  content: {
    type: String,
    required: true
  },
  author: {
    type: String,
    default: '익명'
  },
  tags: [String],          // 배열로 저장 (MongoDB 강점)
  viewCount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true         // createdAt, updatedAt 자동 생성
});

module.exports = mongoose.model('Post', postSchema);
