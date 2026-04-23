# 🤖 Gemini AI Chatbot

A full-stack AI chatbot built with **React.js**, **Node.js**, and **Google Gemini API**.  
Perfect for portfolio/resume projects — clean architecture, professional UI, and maintainable code.

---

## 🗂️ Project Structure

```
gemini-chatbot/
├── server/          # Node.js + Express backend
│   ├── index.js     # API routes & Gemini integration
│   ├── .env.example # Environment variable template
│   └── package.json
└── client/          # React.js frontend
    ├── src/
    │   ├── App.js   # Main chat component
    │   ├── App.css  # Styles
    │   └── index.js
    └── package.json
```

---

## ⚡ Quick Start

### 1. Get a Gemini API Key
1. Go to [https://aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)
2. Click **Create API key**
3. Copy the key

### 2. Setup the Backend
```bash
cd server
npm install

# Create your .env file
cp .env.example .env
# Edit .env and paste your GEMINI_API_KEY

npm run dev    # starts on http://localhost:5000
```

### 3. Setup the Frontend
```bash
cd client
npm install
npm start      # starts on http://localhost:3000
```

---

## 🔑 Environment Variables

Create `server/.env`:
```env
GEMINI_API_KEY=your_api_key_here
PORT=5000
CLIENT_URL=http://localhost:3000
```

---

## 🛠 Tech Stack

| Layer     | Technology                          |
|-----------|-------------------------------------|
| Frontend  | React.js, React Markdown            |
| Backend   | Node.js, Express.js                 |
| AI Model  | Google Gemini 1.5 Flash             |
| Styling   | Pure CSS with CSS variables         |
| Session   | UUID-based in-memory sessions       |

---

## 🚀 Features

- 💬 Multi-turn conversation with memory (per session)
- 📝 Markdown rendering for AI responses (code blocks, lists, etc.)
- ⌨️ Typing indicator animation
- 🔄 Clear chat / reset session
- 📱 Responsive — works on mobile
- ⚡ Real-time streaming feel
- 🎨 Professional dark UI

---

## 📡 API Endpoints

| Method | Endpoint              | Description               |
|--------|-----------------------|---------------------------|
| POST   | `/api/chat`           | Send message, get reply   |
| DELETE | `/api/chat/:sessionId`| Clear session history     |
| GET    | `/api/health`         | Server health check       |

### POST `/api/chat`
**Request:**
```json
{ "message": "Hello!", "sessionId": "uuid-here" }
```
**Response:**
```json
{ "reply": "Hi! How can I help?", "sessionId": "uuid-here" }
```

---

## 🌐 Deployment

### Backend (e.g. Render / Railway)
- Set `GEMINI_API_KEY` and `CLIENT_URL` as environment variables
- Start command: `node index.js`

### Frontend (e.g. Vercel / Netlify)
- Set `REACT_APP_API_URL` if deploying separately
- Update the `proxy` in `client/package.json` to your backend URL

---

## 📄 License

MIT — free to use in your portfolio.
