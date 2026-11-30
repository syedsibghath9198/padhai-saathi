// Padhai Saathi front end: voice in (Web Speech API), answer out (text + speech), and a 3-question quiz.
const $ = (s) => document.querySelector(s);
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

const LANGS = {
  hi: { rec: 'hi-IN', tts: 'hi-IN', next: 'English' },
  en: { rec: 'en-IN', tts: 'en-IN', next: 'हिंदी' }
};
const TEXT = {
  hi: {
    idle: 'माइक दबाओ और अपना सवाल पूछो।', listening: 'सुन रहा हूँ… बोलो।', thinking: 'सोच रहा हूँ…',
    heard: 'तुमने कहा: ', noSpeech: 'आवाज़ नहीं सुनाई दी। फिर से कोशिश करो।', noMic: 'इस ब्राउज़र में माइक काम नहीं करता। नीचे टाइप करो, या Chrome इस्तेमाल करो।',
    denied: 'माइक की अनुमति नहीं मिली। ब्राउज़र सेटिंग में माइक चालू करो।', error: 'कुछ गड़बड़ हो गई। फिर से कोशिश करो।',
    read: 'सुनो', stop: 'रुको', quiz: 'क्विज़', next: 'अगला', done: 'क्विज़ ख़त्म! स्कोर: ', right: 'सही!', wrong: 'ग़लत। सही जवाब: ',
    ask: 'पूछो', ph: 'या यहाँ लिखो, जैसे: गुरुत्वाकर्षण क्या है?', q: 'सवाल '
  },
  en: {
    idle: 'Tap the mic and ask your doubt.', listening: 'Listening… speak now.', thinking: 'Thinking…',
    heard: 'You said: ', noSpeech: 'I did not hear anything. Please try again.', noMic: 'Voice input does not work in this browser. Type below, or use Chrome.',
    denied: 'Mic permission was blocked. Turn on the mic in your browser settings.', error: 'Something went wrong. Please try again.',
    read: 'Read aloud', stop: 'Stop', quiz: 'Quiz me', next: 'Next', done: 'Quiz finished! Score: ', right: 'Correct!', wrong: 'Not quite. Right answer: ',
    ask: 'Ask', ph: 'Or type here, e.g. What is gravity?', q: 'Question '
  }
};

let lang = 'hi';
try { lang = localStorage.getItem('lang') === 'en' ? 'en' : 'hi'; } catch (e) { /* storage can be blocked */ }
let currentTopic = null;
let currentAnswer = '';
let recognition = null;
let listening = false;
let quiz = null;

const t = (key) => TEXT[lang][key];

function setStatus(msg) { $('#status').textContent = msg; }

function applyLang() {
  document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';
  $('#langBtn').textContent = LANGS[lang].next;
  $('#speakBtn').textContent = speechSynthesis.speaking ? t('stop') : t('read');
  $('#quizBtn').textContent = t('quiz');
  $('#nextBtn').textContent = t('next');
  $('#textInput').placeholder = t('ph');
  $('#textForm button').textContent = t('ask');
  if (!listening) setStatus(SR ? t('idle') : t('noMic'));
  try { localStorage.setItem('lang', lang); } catch (e) { /* ignore */ }
}

// ---------- Speaking ----------
function speak(text) {
  if (!('speechSynthesis' in window) || !text) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = LANGS[lang].tts;
  const voice = speechSynthesis.getVoices().find((v) => v.lang.replace('_', '-').startsWith(u.lang.slice(0, 2)));
  if (voice) u.voice = voice;
  u.rate = 0.95;
  u.onstart = () => { $('#speakBtn').textContent = t('stop'); };
  u.onend = u.onerror = () => { $('#speakBtn').textContent = t('read'); };
  speechSynthesis.speak(u);
}

// ---------- Listening ----------
function setupRecognition() {
  if (!SR) return;
  recognition = new SR();
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  recognition.onstart = () => { listening = true; $('#micBtn').classList.add('listening'); setStatus(t('listening')); };
  recognition.onend = () => { listening = false; $('#micBtn').classList.remove('listening'); };
  recognition.onresult = (e) => {
    const heard = e.results[0][0].transcript;
    setStatus(t('heard') + heard);
    ask(heard);
  };
  recognition.onerror = (e) => {
    if (e.error === 'not-allowed' || e.error === 'service-not-allowed') setStatus(t('denied'));
    else if (e.error === 'no-speech') setStatus(t('noSpeech'));
    else setStatus(t('error'));
  };
}

function toggleMic() {
  if (!recognition) { setStatus(t('noMic')); $('#textInput').focus(); return; }
  speechSynthesis.cancel();
  if (listening) { recognition.stop(); return; }
  recognition.lang = LANGS[lang].rec;
  try { recognition.start(); } catch (e) { /* already started */ }
}

// ---------- Asking ----------
async function ask(question) {
  question = question.trim();
  if (!question) return;
  setStatus(t('thinking'));
  $('#quizCard').hidden = true;
  try {
    const res = await fetch('/api/ask', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ q: question, lang })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Request failed');
    currentTopic = data.topic;
    currentAnswer = data.answer;
    $('#answerTitle').textContent = data.title;
    $('#answerText').textContent = data.answer;
    $('#answerCard').hidden = false;
    setStatus(t('heard') + question);
    speak(data.answer);
  } catch (err) {
    setStatus(t('error'));
  }
}

// ---------- Quiz ----------
async function startQuiz() {
  speechSynthesis.cancel();
  try {
    const res = await fetch('/api/quiz' + (currentTopic ? '?topic=' + encodeURIComponent(currentTopic) : ''));
    const data = await res.json();
    quiz = { title: data.title, questions: data.questions, index: 0, score: 0 };
    showQuestion();
  } catch (err) {
    setStatus(t('error'));
  }
}

function showQuestion() {
  const q = quiz.questions[quiz.index];
  $('#quizCard').hidden = false;
  $('#quizMeta').textContent = quiz.title + ' · ' + t('q') + (quiz.index + 1) + '/' + quiz.questions.length;
  $('#quizQuestion').textContent = q.q;
  $('#quizFeedback').textContent = '';
  $('#nextBtn').hidden = true;
  const box = $('#quizOptions');
  box.innerHTML = '';
  q.options.forEach((text, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'option';
    b.textContent = text;
    b.onclick = () => pickOption(i);
    box.appendChild(b);
  });
  $('#quizCard').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function pickOption(i) {
  const q = quiz.questions[quiz.index];
  const buttons = [...document.querySelectorAll('.option')];
  buttons.forEach((b, n) => {
    b.disabled = true;
    if (n === q.answer) b.classList.add('right');
    else if (n === i) b.classList.add('wrong');
  });
  if (i === q.answer) { quiz.score++; $('#quizFeedback').textContent = t('right'); }
  else { $('#quizFeedback').textContent = t('wrong') + q.options[q.answer]; }
  $('#nextBtn').hidden = false;
}

function nextQuestion() {
  quiz.index++;
  if (quiz.index < quiz.questions.length) return showQuestion();
  $('#quizQuestion').textContent = t('done') + quiz.score + '/' + quiz.questions.length;
  $('#quizOptions').innerHTML = '';
  $('#quizFeedback').textContent = '';
  $('#nextBtn').hidden = true;
}

// ---------- Start up ----------
async function init() {
  setupRecognition();
  applyLang();
  $('#micBtn').onclick = toggleMic;
  $('#langBtn').onclick = () => { lang = lang === 'hi' ? 'en' : 'hi'; applyLang(); };
  $('#textForm').onsubmit = (e) => { e.preventDefault(); const v = $('#textInput').value; $('#textInput').value = ''; ask(v); };
  $('#speakBtn').onclick = () => { if (speechSynthesis.speaking) { speechSynthesis.cancel(); $('#speakBtn').textContent = t('read'); } else speak(currentAnswer); };
  $('#quizBtn').onclick = startQuiz;
  $('#nextBtn').onclick = nextQuestion;
  if ('speechSynthesis' in window) speechSynthesis.onvoiceschanged = () => {};
  try {
    const status = await (await fetch('/api/status')).json();
    $('#demoNote').hidden = !status.demo;
  } catch (e) { /* offline: keep note hidden */ }
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
}
init();
