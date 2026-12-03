# Book Library Management System (React, Express, MongoDB)

## Run locally (needs Node.js 18.11+)
1. MongoDB Atlas: create a free cluster, add a database user, allow your IP under Network Access, copy the connection string.
2. Backend:
       cd backend
       npm install
       cp .env.example .env     (Windows: copy .env.example .env)
   Fill MONGO_URI and JWT_SECRET in .env, then: npm run dev
3. Frontend (second terminal):
       cd frontend
       npm install
       cp .env.example .env
       npm run dev
   Open http://localhost:5173

## Deploy
1. Push this folder to GitHub (.env is ignored).
2. Atlas > Network Access: allow Render to connect (0.0.0.0/0 is simplest for a student demo).
3. Render > New Web Service: Root Directory `backend`, Build `npm install`, Start `npm start`.
   Environment variables: MONGO_URI, JWT_SECRET, CLIENT_URL.
4. Netlify > Import from GitHub: Base directory `frontend`, Build `npm run build`, Publish `dist`
   (shown as `frontend/dist` in some screens). Environment variable: VITE_API_URL = Render URL.
5. Set CLIENT_URL on Render to the Netlify URL, redeploy, and test every feature.
