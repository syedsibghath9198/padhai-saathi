# Padhai Saathi

A voice-first study buddy for Indian students. Tap the mic, ask a doubt in Hindi or English, get a simple answer (text + spoken), then tap **Quiz me** for a 3-question quiz.

Built for the Scalar x Wispr Flow "Build for Bharat" hackathon (prototype).

## Run it (one command)

```bash
docker compose up --build
```

Open http://localhost:3000. No key and no `.env` file needed.

## Without Docker

```bash
node server.js
```

Needs Node 18 or newer. There are no npm packages to install.

## Demo mode vs AI mode

- **Demo mode (default):** no key set. The app shows "Key not set, using demo mode" and answers 10 built-in topics: photosynthesis, gravity, water cycle, fractions, democracy, electric current, solar system, noun, Pythagoras, monsoon.
- **AI mode:** copy `.env.example` to `.env`, put your `ANTHROPIC_API_KEY` in it, then run `docker compose up --build`. Any question gets an AI answer. If the AI call fails, the app falls back to demo mode.

The quiz always uses the built-in questions (English).

## Voice notes

- Voice input uses the browser Web Speech API. Chrome or Edge works best. The mic needs `localhost` or HTTPS.
- If voice does not work, type the question in the box.
- Hindi voice quality depends on the voices installed on the device.

## Files

| File | Job |
| --- | --- |
| `server.js` | Small Node server: static files, `/api/ask`, `/api/quiz`, `/api/status` |
| `data.js` | Demo topics, answers (English + Hindi) and quiz questions |
| `public/` | Web app: `index.html`, `style.css`, `app.js`, PWA `manifest.webmanifest`, `sw.js`, `icon.svg` |
| `Dockerfile`, `docker-compose.yml` | One-command start on port 3000 |

## Install on a phone

Open the app in Chrome on your phone and choose "Add to Home screen". It then opens like a mobile app.
