cd backend
npm install
npm start

Server listens on http://127.0.0.1:4000

POST /api/diagnostic          -> Run diagnostic (body: { answers?, learning_style?, mastery? })
POST /api/generate-plan       -> Generate 30-day plan (body: { mastery, learning_style })
POST /api/update-plan         -> Adaptive update (body: { skill, score })
GET  /api/problems?skill=...  -> Get sample problems for skill
POST /api/submit-answer       -> Submit answer to a problem (body: { userId, skill, problem, answer })
