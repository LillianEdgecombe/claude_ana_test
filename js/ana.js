/* ═══════════════════════════════════════════════════════
   ana.js  —  Ana portrait, sprite, dialogue
═══════════════════════════════════════════════════════ */

let _lastSprite = '';
let _spriteTimer = null;

function spriteStateFromStats(mood, stress) {
  if (stress > 70) return 'stressed';
  if (mood >= 85)  return 'happy';
  if (mood >= 50)  return 'neutral';
  if (mood >= 30)  return 'neutral';
  return 'sad';
}

function setAnaSprite(key) {
  const pool = SPRITES[key] || SPRITES.neutral;
  const pick = pool[rand(0, pool.length - 1)];
  const path = 'attached_assets/' + pick;
  if (path === _lastSprite) return;
  _lastSprite = path;
  const img = document.getElementById('ana-img');
  if (!img) return;
  img.style.opacity = '0';
  clearTimeout(_spriteTimer);
  _spriteTimer = setTimeout(() => {
    img.src  = path;
    img.style.opacity = '1';
  }, 220);
}

function moodBadge(mood, stress) {
  if (stress > 70) return '😰';
  if (mood >= 82)  return '😊';
  if (mood >= 62)  return '🙂';
  if (mood >= 42)  return '😐';
  return '😔';
}

function updateAnaSidebar() {
  const { mood, energy, stress, trust } = STATE.ana;
  document.getElementById('bar-mood').style.width    = mood + '%';
  document.getElementById('bar-energy').style.width  = energy + '%';
  document.getElementById('bar-stress').style.width  = stress + '%';
  const bt = document.getElementById('bar-trust');
  if (bt) bt.style.width = (trust || 0) + '%';
  document.getElementById('val-mood').textContent    = mood;
  document.getElementById('val-energy').textContent  = energy;
  document.getElementById('val-stress').textContent  = stress;
  const vt = document.getElementById('val-trust');
  if (vt) vt.textContent = trust || 0;
  document.getElementById('ana-mood-badge').textContent = moodBadge(mood, stress);
  setAnaSprite(spriteStateFromStats(mood, stress));
}

function anaSpeak(msg) {
  const b = document.getElementById('ana-bubble');
  if (!b) return;
  b.style.animation = 'none';
  b.textContent = msg;
  requestAnimationFrame(() => { b.style.animation = ''; });
}

function anaDayLine() {
  const n = activeGuests().length;
  const lines = [
    `Good morning! Day ${STATE.day}. ${STATE.weather} out there. 🌿`,
    `Day ${STATE.day} — let's make it a good one.`,
    `${n > 0 ? `We have ${n} guest${n !== 1 ? 's' : ''} with us today.` : 'Quiet morning. I made extra coffee.'} ☀️`,
    `I watched the mist lift from the garden this morning. Ready for the day.`,
    `The coffee's on. What shall we tackle today?`,
  ];
  if (anyPantryLow()) {
    return `Good morning. Just a heads-up — I noticed we're running low on some pantry items. Worth a look before the day gets busy. 🌿`;
  }
  if (STATE.ana.stress > 70) {
    return `Morning. I won't pretend — I'm feeling a little stretched. Could we maybe think about giving me a rest soon?`;
  }
  return lines[rand(0, lines.length - 1)];
}
