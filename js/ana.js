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

/* ── IDLE CHECK-IN SYSTEM ─────────────────────────────── */
const IDLE_CHECK_IN_MS = 60 * 60 * 1000; // 1 hour
let _idleTimer = null;
let _lastActivityReset = 0;
let _lastIdleIdx = -1;

const ANA_IDLE_CHECKINS = [
  {
    sprite: 'attached_assets/new/ana_coffee_1.png',
    greeting: (st) => `Hey there... you've been quiet for a little while. Everything alright on your side of the screen? Even the bem-te-vi outside noticed how still it got here on Day ${st.day}. 🌿`,
    choices: [
      {
        label: '☕ "I\'m doing okay! Just stepped away for a breather."',
        mood: 4, stress: -4,
        reply: (st) => `Oh, good — I'm glad to hear it! Remember, running a pousada isn't a race. Take all the breathers you need; ${activeGuests().length > 0 ? 'the guests are happy soaking in the forest air' : 'the garden isn\'t going anywhere'}.`
      },
      {
        label: '😮‍💨 "Honestly, I\'m feeling a little tired today."',
        mood: 3, stress: -6, trust: 2,
        reply: () => `Come sit by the veranda for a minute, then. You do a lot — keeping track of everyone, making sure things run smoothly. Don't forget to drink some water and unclench your shoulders, okay? I've got the kettle on for us both.`
      },
      {
        label: '🌴 "Just enjoying the quiet rainforest vibe with you."',
        mood: 6, stress: -5, trust: 2,
        reply: (st) => `Haha, you know what? That's my favourite way to spend an hour too. Just listening to the ${st.weather.toLowerCase().includes('rain') ? 'rain on the tin roof' : 'wind in the mango trees'} and not rushing anywhere.`
      },
      {
        label: '💬 "I\'m good — want to chat about the pousada?"',
        openFullChat: true
      }
    ]
  },
  {
    sprite: 'attached_assets/new/ana_happy_1.png',
    greeting: () => `Knock, knock! Sorry to peek in — it's been about an hour since I heard from you, and I just wanted to check if you're doing okay. Did you get caught up in something, or are you resting your eyes?`,
    choices: [
      {
        label: '📚 "Got distracted by something else — I\'m back now!"',
        mood: 4, stress: -3,
        reply: () => `Happens to the best of us! I nearly forgot a tray of pão de queijo in the oven yesterday because I was watching a toucan on the fence. Whenever you're ready, we'll pick right back up.`
      },
      {
        label: '🫖 "Just having a slow day. How are you holding up, Ana?"',
        mood: 6, stress: -5, trust: 3,
        reply: (st) => `Slow days are underrated! I'm ${st.ana.stress > 55 ? 'a tiny bit stretched, to be honest, but chatting with you always helps' : 'feeling pretty peaceful today — especially knowing you\'re looking out for me'}. Tell me you're taking care of yourself too!`
      },
      {
        label: '🌿 "Needed a quiet moment away from everything."',
        mood: 5, stress: -6, trust: 2,
        reply: () => `I understand completely. Sometimes the world gets too loud and you just need a patch of green and zero demands. Stay here as long as you like — no rush at all.`
      },
      {
        label: '💬 "Actually, let\'s have a proper chat!"',
        openFullChat: true
      }
    ]
  },
  {
    sprite: 'attached_assets/new/ana_relaxed_1.png',
    greeting: (st) => `Psst... still there? I poured a fresh mug of erva-cidreira tea and realized I hadn't seen you move in a while. How are you feeling today — really?`,
    choices: [
      {
        label: '😊 "Pretty good! Thanks for checking on me, Ana."',
        mood: 6, stress: -4, trust: 2,
        reply: () => `Always! What kind of host would I be if I looked after every guest in the valley and forgot to check on my favourite partner in crime?`
      },
      {
        label: '🌧️ "A bit overwhelmed, to be honest."',
        mood: 4, stress: -6, trust: 3,
        reply: () => `Hey — breathe with me for a second. Whatever's waiting for you out there, you don't have to solve all of it in the next five minutes. One small step at a time, just like we do here at the pousada.`
      },
      {
        label: '🌞 "Just daydreaming! What\'s happening around the B&B?"',
        mood: 5, stress: -4,
        reply: (st) => `Well, it's Day ${st.day}, the weather is ${st.weather}, and ${activeGuests().length > 0 ? `our ${activeGuests().length} guest${activeGuests().length > 1 ? 's are' : ' is'} keeping the place lively` : 'the rooms are spotless and waiting for new faces'}. Pretty cosy, if you ask me.`
      },
      {
        label: '💬 "Let\'s talk about something else!"',
        openFullChat: true
      }
    ]
  }
];

function resetIdleTimer() {
  if (_idleTimer) clearTimeout(_idleTimer);
  _idleTimer = setTimeout(onIdleTimeout, IDLE_CHECK_IN_MS);
}

function onIdleTimeout() {
  const splash = document.getElementById('splash-screen');
  const modalOverlay = document.getElementById('modal-overlay');
  const splashVisible = splash && !splash.classList.contains('hide');
  const modalOpen = modalOverlay && modalOverlay.classList.contains('open');

  if (splashVisible) {
    resetIdleTimer();
    return;
  }
  if (modalOpen) {
    // Don't interrupt an active modal; check again in 1 minute
    _idleTimer = setTimeout(onIdleTimeout, 60 * 1000);
    return;
  }

  if (typeof showIdleCheckInModal === 'function') {
    showIdleCheckInModal();
  }
  resetIdleTimer();
}

function initIdleCheckIn() {
  const events = ['mousemove', 'mousedown', 'keydown', 'touchstart', 'scroll', 'click'];
  const handleActivity = () => {
    const now = Date.now();
    if (now - _lastActivityReset < 5000) return; // throttle resets to once per 5s
    _lastActivityReset = now;
    resetIdleTimer();
  };
  events.forEach(ev => window.addEventListener(ev, handleActivity, { passive: true }));
  resetIdleTimer();
}
