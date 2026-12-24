const root = document.documentElement;
const themeButton = document.querySelector('.theme-toggle');
const menuButton = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
const toast = document.querySelector('.toast');
const pageProgress = document.querySelector('.page-progress span');
const themeColor = document.querySelector('meta[name="theme-color"]');

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove('is-visible'), 2200);
}

themeButton.addEventListener('click', () => {
  const isDark = root.dataset.theme !== 'dark';
  root.dataset.theme = isDark ? 'dark' : 'light';
  themeButton.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
  themeButton.title = isDark ? 'Switch to light theme' : 'Switch to dark theme';
  themeButton.querySelector('span').textContent = isDark ? 'â˜¼' : 'â—';
  themeColor.content = isDark ? '#0d1022' : '#f6f4ee';
});

function updatePageProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
  pageProgress.style.width = `${Math.min(1, Math.max(0, progress)) * 100}%`;
}
window.addEventListener('scroll', updatePageProgress, { passive: true });
window.addEventListener('resize', updatePageProgress);
updatePageProgress();

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  siteNav.classList.toggle('is-open', isOpen);
});

siteNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    siteNav.classList.remove('is-open');
  });
});

document.querySelectorAll('.filter-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    const filter = chip.dataset.filter;
    document.querySelectorAll('.filter-chip').forEach((item) => {
      const active = item === chip;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    document.querySelectorAll('.project-card').forEach((card) => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
    });
  });
});

document.querySelectorAll('.details-toggle').forEach((button) => {
  button.addEventListener('click', () => {
    const details = button.nextElementSibling;
    const isOpen = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(isOpen));
    details.hidden = !isOpen;
    button.firstChild.textContent = isOpen ? 'Hide details ' : 'Project details ';
    button.querySelector('span').textContent = isOpen ? 'âˆ’' : 'ï¼‹';
  });
});

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  root.classList.add('has-reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
  document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));
}

document.querySelectorAll('.project-card').forEach((card) => {
  card.addEventListener('pointermove', (event) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    card.style.setProperty('--my', `${event.clientY - rect.top}px`);
  });
});

const assistant = document.querySelector('.assistant');
const assistantLauncher = assistant.querySelector('.assistant-launcher');
const assistantPanel = assistant.querySelector('.assistant-panel');
const assistantClose = assistant.querySelector('.assistant-close');
const assistantForm = assistant.querySelector('.assistant-form');
const assistantInput = assistant.querySelector('#assistant-input');
const assistantMessages = assistant.querySelector('.assistant-messages');

function setAssistantOpen(isOpen) {
  assistantLauncher.setAttribute('aria-expanded', String(isOpen));
  assistantPanel.hidden = !isOpen;
  if (isOpen) assistantInput.focus();
}

assistantLauncher.addEventListener('click', () => setAssistantOpen(assistantPanel.hidden));
assistantClose.addEventListener('click', () => setAssistantOpen(false));
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  setAssistantOpen(false);
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  siteNav.classList.remove('is-open');
});

const guideCards = [
  {
    keys: ['storage', 'lsm', 'database', 'key value', 'key-value', 'systems', 'c++', 'cpp'],
    answer: 'Prajjwal built a persistent C++20 LSM-tree key-value store. It uses skip-list memtables, a write-ahead log, SSTables, sparse indexes, Bloom filters, and size-tiered compaction. The project includes 44 tests.'
  },
  {
    keys: ['ml', 'machine learning', 'model', 'sem', 'defect', 'onnx', 'accuracy', 'inference', 'pytorch'],
    answer: 'His SEM defect classification work covers eight defect categories. He converted a PyTorch model to ONNX, built a Streamlit app, reached 98.02% validation accuracy, and benchmarked about 4.5Ã— faster inference.'
  },
  {
    keys: ['app', 'streamlit', 'interface', 'product'],
    answer: 'The defect review app is a focused Streamlit application for presenting and exploring the SEM classification model. It grew out of the defect classification work.'
  },
  {
    keys: ['ai', 'cybershield', 'cybersecurity', 'phishing', 'security', 'online safety'],
    answer: 'AI CyberShield is an AI and cybersecurity project focused on phishing and online safety.'
  },
  {
    keys: ['traceiq', 'trace', 'regression', 'api testing'],
    answer: 'TraceIQ is an in-progress project focused on API testing and regression checks.'
  },
  {
    keys: ['calendar', 'dates', 'date ranges', 'notes', 'themes'],
    answer: 'The Calendar project supports date ranges, notes, and theme choices.'
  },
  {
    keys: ['experience', 'intern', 'internship', 'drdo', 'cantilever', 'work'],
    answer: 'Prajjwal completed an eight-week Project Intern experience with DRDO SSPL, working on SEM classification, PyTorch to ONNX conversion, runtime benchmarking, and a Streamlit app. He also completed a Python Programming Internship with Cantilever.in.'
  },
  {
    keys: ['skill', 'stack', 'technology', 'tech', 'language', 'tools'],
    answer: 'His toolkit includes C++, Python, SQL, TypeScript, FastAPI, Spring Boot, React, Next.js, PostgreSQL, SQLite, Supabase, Docker, Git, GitHub Actions, and CMake. His foundations include DSA, OOP, DBMS, OS, and networks.'
  },
  {
    keys: ['contact', 'email', 'reach', 'linkedin', 'github', 'connect', 'hire'],
    answer: 'You can reach Prajjwal at p84610501@gmail.com, or connect on LinkedIn and GitHub using the links in the footer.'
  },
  {
    keys: ['about', 'who', 'prajjwal', 'location', 'delhi', 'class', '2027'],
    answer: 'Prajjwal Gupta is a B.Tech ECE student specializing in VLSI Design and Technology at MAIT under GGSIPU. He is in the class of 2027 and based in Delhi, India.'
  },
  {
    keys: ['education', 'degree', 'college', 'mait', 'ggsipu', 'ece', 'vlsi'],
    answer: 'Prajjwal is studying B.Tech in Electronics and Communication Engineering, specializing in VLSI Design and Technology, at MAIT under GGSIPU. He is in the class of 2027.'
  }
];

const fillerWords = new Set(['about', 'what', 'tell', 'me', 'his', 'him', 'the', 'and', 'for', 'with', 'does', 'can', 'you', 'is', 'how', 'much', 'please', 'prajjwal']);

function normalize(text) {
  return text.toLowerCase().replace(/[^a-z0-9.+Ã— -]/g, ' ').replace(/\s+/g, ' ').trim();
}

function getGuideAnswer(question) {
  const query = normalize(question);
  const tokens = query.split(' ').filter((word) => word.length > 2 && !fillerWords.has(word));
  const scored = guideCards.map((card) => {
    const score = card.keys.reduce((total, key) => {
      const normalizedKey = normalize(key);
      return total + (query.includes(normalizedKey) ? (normalizedKey.includes(' ') ? 3 : 1) : 0);
    }, 0) + tokens.reduce((total, token) => total + (card.answer.toLowerCase().includes(token) ? 0.35 : 0), 0);
    return { score, answer: card.answer };
  }).sort((a, b) => b.score - a.score);

  if (scored[0].score > 0) return scored[0].answer;
  return 'I can help with Prajjwalâ€™s projects, skills, internships, or contact details. Try asking about the LSM-tree, SEM defect classification, DRDO SSPL, or his tech stack.';
}

function addMessage(text, kind) {
  const message = document.createElement('div');
  message.className = `assistant-message ${kind === 'user' ? 'user-message' : ''}`;
  message.textContent = text;
  assistantMessages.append(message);
  assistantMessages.scrollTop = assistantMessages.scrollHeight;
}

async function askGuide(question) {
  const cleanQuestion = question.trim();
  if (!cleanQuestion) return;
  addMessage(cleanQuestion, 'user');
  const loading = document.createElement('div');
  loading.className = 'assistant-message assistant-loading';
  loading.textContent = 'Thinkingâ€¦';
  assistantMessages.append(loading);
  assistantMessages.scrollTop = assistantMessages.scrollHeight;

  let answer;
  try {
    if (!['http:', 'https:'].includes(window.location.protocol)) throw new Error('Hosted assistant is unavailable in a local file preview.');
    const response = await fetch('/api/assistant', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question: cleanQuestion })
    });
    if (!response.ok) throw new Error('Hosted assistant is not configured.');
    const result = await response.json();
    if (typeof result.answer !== 'string' || !result.answer.trim()) throw new Error('No answer returned.');
    answer = result.answer.trim();
  } catch {
    answer = getGuideAnswer(cleanQuestion);
  }

  loading.remove();
  addMessage(answer, 'assistant');
}

assistantForm.addEventListener('submit', (event) => {
  event.preventDefault();
  askGuide(assistantInput.value);
  assistantInput.value = '';
});

assistant.querySelectorAll('.assistant-prompts button').forEach((button) => {
  button.addEventListener('click', () => askGuide(button.dataset.question));
});

document.querySelectorAll('a[href^="mailto:"]').forEach((link) => {
  link.addEventListener('click', () => showToast('Opening your email appâ€¦'));
});

