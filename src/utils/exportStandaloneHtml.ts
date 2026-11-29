import { SlideMeta } from '../data/slidesData';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function buildStandaloneHtmlKeynote(slides: SlideMeta[]): string {
  const slidesJson = JSON.stringify(slides);

  const slideSections = slides
    .map((s) => {
      const isDark = s.theme === 'dark';
      return `
      <section class="slide ${isDark ? 'slide-dark' : 'slide-light'}" data-index="${s.id - 1}">
        <div class="slide-inner">
          <div class="kicker">${String(s.id).padStart(2, '0')} · ${escapeHtml(s.kicker)}</div>
          <h1 class="headline">${escapeHtml(s.title)}</h1>
          <p class="summary">${escapeHtml(s.summary)}</p>
          <ul class="points">
            ${s.bullets.map((b, idx) => `<li style="--delay:${0.18 + idx * 0.14}s">${escapeHtml(b)}</li>`).join('\n            ')}
          </ul>
        </div>
      </section>`;
    })
    .join('\n');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>STEAM Education Keynote — Ishwar Pujara</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      width: 100vw; height: 100dvh; overflow: hidden;
      font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      background: #ffffff; color: #0b0f19;
    }
    .stage { position: relative; width: 100vw; height: 100dvh; }
    .slide {
      position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
      padding: clamp(2rem, 6vw, 5.5rem);
      opacity: 0; pointer-events: none; transform: translateX(30px) scale(0.985);
      transition: opacity 0.65s cubic-bezier(0.16, 1, 0.3, 1), transform 0.65s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .slide.active { opacity: 1; pointer-events: auto; transform: translateX(0) scale(1); }
    .slide-dark, .slide-light { background: #ffffff; color: #0b0f19; }
    .slide-inner { max-width: 1080px; width: 100%; }
    .kicker { font-size: 0.85rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: #2563eb; margin-bottom: 1rem; }
    .headline { font-size: clamp(2.4rem, 5.2vw, 4.6rem); font-weight: 800; line-height: 1.04; letter-spacing: -0.035em; color: #0b0f19; margin-bottom: 1.25rem; }
    .summary { font-size: clamp(1.1rem, 1.9vw, 1.45rem); line-height: 1.55; color: #475569; max-width: 48ch; margin-bottom: 2rem; }
    .points { list-style: none; display: grid; gap: 0.75rem; }
    .points li {
      font-size: clamp(0.98rem, 1.4vw, 1.15rem); line-height: 1.55; color: #1e293b;
      padding: 0.9rem 0; border-top: 1px solid #e2e8f0;
      opacity: 0; transform: translateY(14px);
      transition: opacity 0.55s ease var(--delay), transform 0.55s ease var(--delay);
    }
    .slide.active .points li { opacity: 1; transform: translateY(0); }
    .controls {
      position: fixed; bottom: 18px; left: 50%; transform: translateX(-50%);
      display: flex; align-items: center; gap: 10px;
      background: rgba(255, 255, 255, 0.94); backdrop-filter: blur(12px);
      border: 1px solid #e2e8f0; border-radius: 999px;
      padding: 6px 14px; color: #0f172a; box-shadow: 0 8px 28px rgba(15, 23, 42, 0.08); z-index: 40;
    }
    .controls button {
      background: transparent; border: none; color: inherit; cursor: pointer;
      padding: 6px 10px; font-size: 0.85rem; font-weight: 600; border-radius: 8px;
    }
    .controls button:hover { background: rgba(255,255,255,0.12); }
    .notes-panel {
      position: fixed; top: 0; right: 0; bottom: 0; width: min(380px, 92vw);
      background: #0b1120; color: #e2e8f0; border-left: 1px solid rgba(255,255,255,0.12);
      padding: 1.5rem; overflow-y: auto; transform: translateX(100%);
      transition: transform 0.35s ease; z-index: 50;
    }
    .notes-panel.open { transform: translateX(0); }
    .notes-panel h3 { font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.06em; color: #60a5fa; margin-top: 1rem; margin-bottom: 0.35rem; }
    .notes-panel p { font-size: 0.92rem; line-height: 1.55; color: #cbd5e1; }
    @media (prefers-reduced-motion: reduce) {
      .slide, .points li { transition: none !important; transform: none !important; }
    }
  </style>
</head>
<body>
  <main class="stage" id="stage">
    ${slideSections}
  </main>
  <aside class="notes-panel" id="notesPanel">
    <div style="display:flex;justify-content:space-between;align-items:center;">
      <strong>Presenter Notes</strong>
      <button onclick="toggleNotes()" style="background:none;border:none;color:#94a3b8;cursor:pointer;font-size:1.1rem;">✕</button>
    </div>
    <div id="notesBody"></div>
  </aside>
  <nav class="controls" aria-label="Presentation controls">
    <button onclick="prevSlide()">← Prev</button>
    <span id="counter" style="font-variant-numeric:tabular-nums;font-size:0.85rem;">01 / ${slides.length}</span>
    <button onclick="nextSlide()">Next →</button>
    <button onclick="toggleNotes()">Notes (N)</button>
    <button onclick="toggleFullscreen()">Fullscreen (F)</button>
  </nav>
  <script>
    const SLIDES = ${slidesJson};
    let current = 0;
    const els = Array.from(document.querySelectorAll('.slide'));
    const counterEl = document.getElementById('counter');
    const notesBody = document.getElementById('notesBody');
    function render() {
      els.forEach((el, idx) => el.classList.toggle('active', idx === current));
      counterEl.textContent = String(current + 1).padStart(2, '0') + ' / ' + SLIDES.length;
      const n = SLIDES[current].notes;
      notesBody.innerHTML =
        '<h3>Main Explanation</h3><p>' + n.mainExplanation + '</p>' +
        '<h3>What to Say</h3><p>' + n.whatToSay + '</p>' +
        '<h3>Real-World Example</h3><p>' + n.realWorldExample + '</p>' +
        '<h3>Question for Students</h3><p>' + n.questionForStudents + '</p>' +
        '<h3>Suggested Interaction</h3><p>' + n.suggestedInteraction + '</p>';
    }
    function nextSlide() { if (current < SLIDES.length - 1) { current++; render(); } }
    function prevSlide() { if (current > 0) { current--; render(); } }
    function toggleNotes() { document.getElementById('notesPanel').classList.toggle('open'); }
    function toggleFullscreen() {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen();
      else document.exitFullscreen();
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); nextSlide(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); prevSlide(); }
      else if (e.key === 'Home') { current = 0; render(); }
      else if (e.key === 'End') { current = SLIDES.length - 1; render(); }
      else if (e.key.toLowerCase() === 'n') toggleNotes();
      else if (e.key.toLowerCase() === 'f') toggleFullscreen();
    });
    render();
  </script>
</body>
</html>`;
}

export function triggerStandaloneHtmlDownload(slides: SlideMeta[]): void {
  const html = buildStandaloneHtmlKeynote(slides);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'STEAM-Education-Keynote.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
