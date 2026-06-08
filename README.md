# MongoDB 블로그

Node.js + Express + MongoDB Atlas 로 만든 심플 블로그입니다.

## 기술 스택

- **Backend**: Node.js + Express
- **DB**: MongoDB Atlas (Mongoose)
- **View**: EJS 템플릿
- **Deploy**: Vercel (또는 Railway)

## 로컬 실행 방법

### 1. MongoDB Atlas 설정

1. https://mongodb.com/atlas 에서 무료 계정 생성
2. Free Tier 클러스터 생성 (M0, 512MB 무료)
3. Database Access → 유저 생성 (ID/PW 메모)
4. Network Access → `0.0.0.0/0` 추가 (모든 IP 허용)
5. Connect → Drivers → connection string 복사

### 2. 프로젝트 설정

```bash
# 패키지 설치
npm install

# 환경변수 설정
cp .env.example .env
# .env 파일에서 MONGODB_URI에 Atlas connection string 붙여넣기

# 개발 서버 실행
npm run dev
```

### 3. 접속
http://localhost:3000

## 기능

- 글 목록 조회
- 글 작성 (제목, 내용, 작성자, 태그)
- 글 상세 조회 (조회수 자동 증가)
- 글 수정
- 글 삭제

## Vercel 배포

```bash
# Vercel CLI 설치
npm i -g vercel

# 배포
vercel

# 환경변수 설정 (Vercel 대시보드에서)
# MONGODB_URI = Atlas connection string
```

## 프로젝트 구조

```
blog/
├── server.js          # 서버 진입점
├── models/
│   └── Post.js        # MongoDB 스키마
├── routes/
│   └── posts.js       # CRUD 라우터
├── views/
│   ├── index.ejs      # 글 목록
│   ├── new.ejs        # 글 작성
│   ├── show.ejs       # 글 상세
│   └── edit.ejs       # 글 수정
└── public/
    └── css/style.css  # 스타일
```
