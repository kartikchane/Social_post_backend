# Backend - Social Post Application

Node + Express backend with MongoDB for the Social Post mini app.

Setup

1. Copy `.env.sample` to `.env` and set `MONGO_URI` and `JWT_SECRET`.
2. Install dependencies: `npm install`
3. Run dev server: `npm run dev` or `npm start`

API endpoints (base: /api)

- POST /api/auth/signup { name, email, password }
- POST /api/auth/login { email, password }
- GET /api/posts  (public)
- POST /api/posts  (auth) { text?, image? }
- POST /api/posts/:id/like  (auth)
- POST /api/posts/:id/comment  (auth) { text }
