/* ═══════════════════════════════════════════════════════
   ui.js  —  Toast, modal, tabs, log
═══════════════════════════════════════════════════════ */

/* ── TOAST ───────────────────────────────────────────── */
let _toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => t.classList.remove('show'), 2900);
}

/* ── LOG ─────────────────────────────────────────────── */
function addLog(msg, type = '') {
  const el = document.getElementById('log-entries');
  const d  = document.createElement('div');
  d.className = 'log-entry' + (type ? ' ' + type : '');
  d.textContent = msg;
  el.prepend(d);
  while (el.children.length > 35) el.removeChild(el.lastChild);
}

/* ── MODAL ───────────────────────────────────────────── */
function openModal(title, bodyFn) {
  document.getElementById('modal-title').textContent = title;
  const body = document.getElementById('modal-body');
  body.innerHTML = '';
  bodyFn(body);
  document.getElementById('modal-overlay').classList.add('open');
}
function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
}

/* ── TABS ────────────────────────────────────────────── */
function initTabs() {
  document.querySelectorAll('.vtab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.vtab').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
      renderTab(btn.dataset.tab);
    });
  });
}

/* ── CHALLENGE MODAL ─────────────────────────────────── */
function showChallengeModal() {
  const ch = STATE.activeChallenge;
  if (!ch) return;
  openModal('⚠️ ' + ch.title, body => {
    const urgencyColor = ch.urgency === 'high' ? 'var(--danger)' : ch.urgency === 'medium' ? 'var(--gold)' : 'var(--sage)';
    const intro = document.createElement('div');
    intro.style.cssText = `background:var(--parchment);border-radius:var(--r3);padding:var(--s5);margin-bottom:var(--s5);border-left:4px solid ${urgencyColor};`;
    intro.innerHTML = `<p style="font-family:var(--serif);font-style:italic;font-size:.95rem;color:var(--sepia);line-height:1.7">${ch.desc}</p>
      <p style="font-size:.72rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:${urgencyColor};margin-top:var(--s3)">Urgency: ${ch.urgency}</p>`;
    body.appendChild(intro);

    const opts = document.createElement('div');
    opts.style.cssText = 'display:flex;flex-direction:column;gap:var(--s3)';
    ch.options.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.className = 'challenge-opt-btn';
      btn.innerHTML = `
        <div class="cob-main">
          <span class="cob-label">${opt.label}</span>
          ${opt.cost > 0 ? `<span class="cob-cost">–${fmtR(opt.cost)}</span>` : ''}
        </div>
        <div class="cob-effects">
          ${opt.sat ? `<span class="${opt.sat > 0 ? 'ce-good' : 'ce-bad'}">guests ${opt.sat > 0 ? '+' : ''}${opt.sat} sat</span>` : ''}
          ${opt.anaStress ? `<span class="ce-bad">+${opt.anaStress} stress</span>` : ''}
          ${opt.facilityHit ? Object.entries(opt.facilityHit).map(([k,v])=>`<span class="${v<0?'ce-bad':'ce-good'}">${k} ${v>0?'+':''}${v}</span>`).join('') : ''}
        </div>`;
      btn.addEventListener('click', () => {
        resolveChallenge(i);
        closeModal();
        renderAll();
        // show outcome
        showToast(opt.text);
        anaSpeak(`We dealt with the ${ch.title.replace(/[⚠️🔧⚡🐜📱🚚🔊🤒⛈️]/g,'').trim()} situation. ${STATE.ana.stress > 60 ? "That took it out of me a bit." : "All sorted! 🌿"}`);
      });
      opts.appendChild(btn);
    });
    body.appendChild(opts);
  });
}

/* ── MORNING COFFEE MODAL ────────────────────────────── */
function showMorningEventModal() {
  const ev = STATE.activeMorningEvent;
  if (!ev) return;
  openModal('☕ Morning Coffee with Ana', body => {
    const intro = document.createElement('div');
    intro.style.cssText = `background:var(--cream);border-radius:var(--r3);padding:var(--s5);margin-bottom:var(--s5);border:1.5px solid var(--sand);display:flex;gap:var(--s4);align-items:center;`;
    intro.innerHTML = `
      <div class="idle-ana-portrait" style="width:72px;height:72px;">
        <img src="attached_assets/new/ana_coffee_1.png" alt="Ana with coffee" />
      </div>
      <p style="font-family:var(--serif);font-size:.95rem;color:var(--sepia);line-height:1.5;margin:0;">"${ev.text}"</p>`;
    body.appendChild(intro);

    const opts = document.createElement('div');
    opts.style.cssText = 'display:flex;flex-direction:column;gap:var(--s3)';
    ev.options.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.className = 'challenge-opt-btn'; // reuse styling
      btn.innerHTML = `
        <div class="cob-main">
          <span class="cob-label">${opt.label}</span>
          ${opt.cost > 0 ? `<span class="cob-cost">–${fmtR(opt.cost)}</span>` : ''}
        </div>
        <div class="cob-effects">
          ${opt.trust ? `<span class="${opt.trust > 0 ? 'ce-good' : 'ce-bad'}">trust ${opt.trust > 0 ? '+' : ''}${opt.trust}</span>` : ''}
          ${opt.mood ? `<span class="${opt.mood > 0 ? 'ce-good' : 'ce-bad'}">mood ${opt.mood > 0 ? '+' : ''}${opt.mood}</span>` : ''}
          ${opt.energy ? `<span class="${opt.energy > 0 ? 'ce-good' : 'ce-bad'}">energy ${opt.energy > 0 ? '+' : ''}${opt.energy}</span>` : ''}
        </div>`;
      btn.addEventListener('click', () => {
        resolveMorningEvent(i);
        closeModal();
        renderAll();
        if (STATE.activeChallenge) {
          setTimeout(() => showChallengeModal(), 300);
        }
      });
      opts.appendChild(btn);
    });
    body.appendChild(opts);
  });
}

/* ── DAY BANNER ──────────────────────────────────────── */
function showDayBanner(title, sub) {
  const b = document.getElementById('day-banner');
  document.getElementById('banner-h').textContent = title;
  document.getElementById('banner-p').textContent = sub;
  b.classList.add('show');
  setTimeout(() => b.classList.remove('show'), 1900);
}
