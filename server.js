// Padhai Saathi server. No npm packages needed: only Node's built-in modules.
const http = require('http');
const fs = require('fs');
const path = require('path');
const { TOPICS, findTopic, byId } = require('./data');

const PORT = process.env.PORT || 3000;
const KEY = (process.env.ANTHROPIC_API_KEY || '').trim();
const MODEL = process.env.AI_MODEL || 'claude-haiku-5-5';
const PUBLIC_DIR = path.join(__dirname, 'public');
const hasKey = () => KEY.length > 0 && KEY !== 'your-key-here';

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webmanifest': 'application/manifest+json',
  '.png': 'image/png',
  '.ico': 'image/x-icon'
};

function sendJson(res, code, obj) {
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(obj));
}

function readBody(req) {
  return new Promise((resolve) => {
    let data = '';
    req.on('data', (c) => { data += c; if (data.length > 10000) req.destroy(); });
    req.on('end', () => { try { resolve(JSON.parse(data || '{}')); } catch { resolve({}); } });
    req.on('error', () => resolve({}));
  });
}

// Ask the AI model for a short, simple answer. Throws on any problem so we can fall back to demo mode.
async function askAI(question, lang) {
  const language = lang === 'hi' ? 'simple Hindi (Devanagari script)' : 'simple English';
  const resp = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': KEY, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 300,
      system: 'You are Padhai Saathi, a friendly study buddy for Indian school students. ' +
        'Answer in ' + language + ', in at most 3 short sentences, for a student in class 6 to 10. No markdown.',
      messages: [{ role: 'user', content: question }]
    })
  });
  if (!resp.ok) throw new Error('AI request failed: ' + resp.status);
  const data = await resp.json();
  const text = (data.content || []).filter((b) => b.type === 'text').map((b) => b.text).join(' ').trim();
  if (!text) throw new Error('Empty AI answer');
  return text;
}

function demoAnswer(question, lang) {
  const topic = findTopic(question);
  if (topic) {
    return { topic: topic.id, title: topic.title[lang] || topic.title.en, answer: topic[lang] || topic.en, mode: 'demo' };
  }
  const names = TOPICS.map((t) => t.title[lang] || t.title.en).join(', ');
  const answer = lang === 'hi'
    ? 'डेमो मोड में मैं सिर्फ़ इन विषयों के बारे में बता सकता हूँ: ' + names + '।'
    : 'In demo mode I can only explain these topics: ' + names + '.';
  return { topic: null, title: lang === 'hi' ? 'यह विषय अभी नहीं है' : 'Topic not in demo', answer, mode: 'demo' };
}

async function handleAsk(req, res) {
  const body = await readBody(req);
  const question = String(body.q || '').trim().slice(0, 300);
  const lang = body.lang === 'en' ? 'en' : 'hi';
  if (!question) return sendJson(res, 400, { error: 'Please say or type a question.' });

  if (hasKey()) {
    try {
      const answer = await askAI(question, lang);
      const topic = findTopic(question);
      return sendJson(res, 200, { topic: topic ? topic.id : null, title: question, answer, mode: 'ai' });
    } catch (err) {
      console.error(err.message);
      // fall through to demo mode so the student still gets help
    }
  }
  sendJson(res, 200, demoAnswer(question, lang));
}

function handleQuiz(url, res) {
  const topic = byId(url.searchParams.get('topic')) || TOPICS[Math.floor(Math.random() * TOPICS.length)];
  sendJson(res, 200, {
    topic: topic.id,
    title: topic.title.en,
    questions: topic.quiz.map(([q, options, answer]) => ({ q, options, answer }))
  });
}

function serveStatic(url, res) {
  let rel = decodeURIComponent(url.pathname);
  if (rel === '/') rel = '/index.html';
  const file = path.normalize(path.join(PUBLIC_DIR, rel));
  if (!file.startsWith(PUBLIC_DIR)) { res.writeHead(403); return res.end('Forbidden'); }
  fs.readFile(file, (err, content) => {
    if (err) { res.writeHead(404, { 'Content-Type': 'text/plain' }); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
    res.end(content);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  try {
    if (req.method === 'GET' && url.pathname === '/api/status') return sendJson(res, 200, { demo: !hasKey() });
    if (req.method === 'POST' && url.pathname === '/api/ask') return await handleAsk(req, res);
    if (req.method === 'GET' && url.pathname === '/api/quiz') return handleQuiz(url, res);
    if (req.method === 'GET') return serveStatic(url, res);
    res.writeHead(405); res.end();
  } catch (err) {
    console.error(err);
    sendJson(res, 500, { error: 'Something went wrong. Please try again.' });
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log('Padhai Saathi running on http://localhost:' + PORT + (hasKey() ? ' (AI mode)' : ' (demo mode, no key set)'));
});
