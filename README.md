🚀 Chatbot + Multi-Language Code Sandbox (Docker)

A full-stack mini-project that combines an AI-powered chatbot with a secure Docker-based code execution sandbox — similar to ChatGPT’s “Run Code” feature.

⭐ Key Features

ChatGPT-style conversational UI

Automatic code block detection

“▶ Run” button for bot-generated code

Split-screen live preview

Monaco Editor (VS Code editor)

Secure Docker sandbox

Supports Python, JavaScript, C, and C++

Auto-run when clicking “Run” in chat

Sticky bottom input bar (ChatGPT-style)

Clean, modern UI

🏗️ Tech Stack
Frontend

React + Vite

Monaco Editor (@monaco-editor/react)

Axios

Modern chat UI with split preview

Backend

Node.js + Express

/api/chat → LLM responses (Groq/OpenAI)

/api/run → Docker-based code runner

Docker Sandbox

Supports isolated execution of:

🐍 Python – python:3.11-slim

🟦 JavaScript – node:18-slim

🔵 C – gcc:14.2.0

🔵 C++ – gcc:14.2.0

Sandbox security:

No network access

CPU and memory limits

PID limits

Temporary file system

Auto cleanup

📁 Project Structure
chatbot-sandbox/
│
├── frontend/
│   ├── src/components/
│   │   ├── Chat.jsx
│   │   ├── Message.jsx
│   │   ├── Sandbox.jsx
│   ├── App.jsx
│   ├── styles.css
│   ├── vite.config.js
│   └── package.json
│
└── backend/
    ├── src/routes/chat.js
    ├── src/routes/run.js
    ├── src/server.js
    ├── package.json
    └── .env

🔧 Setup Instructions
1️⃣ Clone the Repo
git clone  https://github.com/shravani-hiregowda/Sandbox.git
cd chatbot-sandbox

🔷 2️⃣ Backend Setup
cd backend
npm install

Create .env:
PORT=4000
OPENAI_KEY=api_key_here
OPENAI_MODEL=llama-3.1-8b-instant

Start backend:
npm run dev


Runs at:

http://localhost:4000

🔶 3️⃣ Frontend Setup
cd frontend
npm install
npm run dev


Runs at:

http://localhost:5173

🐳 4️⃣ Docker Requirements

Install Docker Desktop:
https://www.docker.com/products/docker-desktop/

Pull required images:

docker pull python:3.11-slim
docker pull node:18-slim
docker pull gcc:14.2.0


These will be auto-pulled on first run if missing.

🔥 How Code Execution Works

Chatbot responds with code blocks

User clicks ▶ Run

Code is sent to backend /api/run

Backend:

creates an isolated temp folder

writes code file

starts a Docker container

disables network

limits CPU/memory

runs code

destroys container + cleans temp folder

Output is returned to Sandbox panel

Exactly like how online judges and ChatGPT’s code runner work.

🧠 Supported Example Code
Python
a = 10
b = 20
print(a + b)

JavaScript
console.log(10 + 20);

C
#include <stdio.h>

int main() {
    printf("%d", 5 + 7);
    return 0;
}

C++
#include <iostream>
using namespace std;

int main() {
    cout << 5 + 7;
}

🎨 UI Features

Clean, modern chat layout

Sticky input bar (like ChatGPT)

Auto-scrolling to latest message

Syntax-highlighted code blocks

Monaco Editor for editing before run

Output panel with terminal theme

Smooth 50/50 split view on run

🔒 Security

Each execution is:

Fully isolated in Docker

CPU-limited

Memory-limited

PID-limited

No network

Uses temporary disposable directory

Auto-deleted after run

This prevents malicious or accidental damage.

📌 Future Enhancements

Add Java, Go, Rust runtime

Add conversation history

Add dark mode

Add streaming LLM responses

Add file uploads

Add copy-to-clipboard buttons

📜 License

This project is under the MIT License — free for personal, educational, and open-source use.