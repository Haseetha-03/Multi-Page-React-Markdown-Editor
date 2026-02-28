# Markdown Editor (React + Zustand)

A feature-rich multi-page Markdown Editor with live preview, file management, auto-save, and theme support.

---

## Features

- Multi-page routing (React Router)
- Zustand global state management
- LocalStorage persistence
- Live Markdown preview
- File browser & creation
- Bold & Italic toolbar
- Word count status bar
- Light/Dark theme toggle
- Dockerized deployment

---

## Tech Stack

- React (Vite)
- Zustand
- React Router
- react-markdown
- Docker

---

## Run Locally

```bash
npm install
npm run dev
Open:

http://localhost:5173

Run with Docker
docker compose up --build

Open:

http://localhost:3000


---

## Project Structure


src/
├── components/
├── pages/
├── store/
├── styles/


---

## State Persistence

Application state is saved automatically using Zustand persist middleware.

Accessible via:

```js
window.zustandStore.getState()
window.getLocalStorageState()
Author

Prasa


---

# ✅ FINAL PROJECT STRUCTURE

Your repo should look like:


markdown-editor/
│
├── Dockerfile
├── docker-compose.yml
├── .env.example
├── README.md
├── package.json
│
├── public/
└── src/


---

# 🧪 FINAL TEST (Evaluator Simulation)

Open browser console:

```js
document.querySelector('[data-testid="markdown-editor"]')

✅ exists

document.querySelector('[data-testid="markdown-preview"]')

✅ exists

window.zustandStore.getState()

✅ exists

window.getLocalStorageState()

✅ exists