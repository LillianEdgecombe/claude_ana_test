/* ── MAIN ── */
injectTemplates();

document.getElementById('btn-next-day').addEventListener('click', () => {
  const arrivals = advanceDay();
  anaSpeak(anaDayLine());
  renderAll();

  const n = activeGuests().length;
  showDayBanner('Day ' + STATE.day,
    arrivals > 0
      ? `${arrivals} new arrival${arrivals > 1 ? 's' : ''} · ${n} guest${n !== 1 ? 's' : ''} total`
      : `${n} guest${n !== 1 ? 's' : ''} · ${STATE.weather}`
  );

  // Show modals (Special Departure takes precedence, then Special Inquiry, then Morning Event, then Challenge)
  if (STATE.activeSpecialDeparture) {
    const dep = STATE.activeSpecialDeparture;
    STATE.activeSpecialDeparture = null;
    setTimeout(() => {
      showSpecialGuestDepartureModal(dep);
    }, 600);
  } else if (STATE.activeSpecialInquiry) {
    const inq = STATE.activeSpecialInquiry;
    setTimeout(() => {
      showSpecialInquiryModal(inq);
    }, 600);
  } else if (STATE.activeMorningEvent) {
    setTimeout(() => {
      showMorningEventModal();
    }, 600);
  } else if (STATE.activeChallenge) {
    setTimeout(() => showChallengeModal(), 600);
  }
  
  // Auto-save on day change
  saveGame();
});

document.getElementById('btn-chat').addEventListener('click', openChat);
document.getElementById('btn-activity').addEventListener('click', openActivities);
document.getElementById('btn-rest').addEventListener('click', () => {
  if (giveRestDay()) {
    anaSpeak('Oh, thank you. I had tea, sat in the hammock, watched a hummingbird for a while... I needed that more than I realised. 🌿');
    showToast('Ana had a lovely rest day 🌿');
    renderAll();
    saveGame();
  }
});
document.getElementById('btn-achievements').addEventListener('click', openAchievements);
document.getElementById('modal-close').addEventListener('click', closeModal);
document.getElementById('modal-overlay').addEventListener('click', e => {
  if (e.target.id === 'modal-overlay') closeModal();
});

document.getElementById('btn-save-game').addEventListener('click', () => {
  saveGame();
  showToast('💾 Progress saved successfully!');
});
document.getElementById('btn-reset-game').addEventListener('click', () => {
  resetGame();
});

initTabs();

/* Update achievement badge count on sidebar button */
function updateAchievementBadge() {
  const btn = document.getElementById('btn-achievements');
  if (!btn) return;
  const total = ACHIEVEMENTS_DEF.length;
  const done = (STATE.achievements || []).length;
  btn.innerHTML = `<span class="i">🏆</span> Achievements <span style="
    background:var(--terracotta);color:#fff;border-radius:999px;
    padding:1px 7px;font-size:.72rem;font-weight:700;margin-left:4px
  ">${done}/${total}</span>`;
}

/* ── INIT ── */
function init() {
  const hasSave = localStorage.getItem('anas_emerald_bb_save') !== null;
  const splash = document.getElementById('splash-screen');
  const btnLoad = document.getElementById('btn-load-game');
  const btnNew = document.getElementById('btn-start-new');

  if (hasSave) {
    btnLoad.style.display = 'block';
  }

  btnLoad.addEventListener('click', () => {
    if (loadGame()) {
      recalculateDailyExpenses();
      initPantry();
      addLog('Welcome back to Ana\'s Emerald B&B! 🌿', 'good');
      renderAll();
      anaSpeak(anaDayLine());
      splash.classList.add('hide');
    }
  });

  btnNew.addEventListener('click', () => {
    if (hasSave && !confirm("Are you sure you want to start anew? This will overwrite your existing save.")) {
      return;
    }
    localStorage.removeItem('anas_emerald_bb_save');
    initPantry();
    initMap();
    STATE.reviews = (typeof INITIAL_REVIEWS !== 'undefined') ? JSON.parse(JSON.stringify(INITIAL_REVIEWS)) : [];
    STATE.guests = [];
    STATE.guests.push(createGuest('culture'));
    STATE.guests.push(createGuest('budget'));
    addLog('Welcome to Ana\'s Emerald B&B! 🌿', 'good');
    addLog('Two guests have arrived for opening day.', 'good');
    recalculateDailyExpenses();
    renderAll();
    splash.classList.add('hide');
    setTimeout(() => {
      if (typeof showNewGameWelcomeModal === 'function') {
        showNewGameWelcomeModal();
      }
    }, 350);
  });
}

init();
initIdleCheckIn();
