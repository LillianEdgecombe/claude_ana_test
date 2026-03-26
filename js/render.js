/* ═══════════════════════════════════════════════════════
   render.js  —  All DOM rendering
═══════════════════════════════════════════════════════ */

function renderAll() {
  updateHeader();
  updateAnaSidebar();
  renderFinances();
  // Re-render whichever tab is active
  const active = document.querySelector('.vtab.active');
  if (active) renderTab(active.dataset.tab);
}

/* ── HEADER ──────────────────────────────────────────── */
function updateHeader() {
  document.getElementById('hd-day').textContent    = 'Day ' + STATE.day;
  document.getElementById('hd-season').textContent = SEASONS[STATE.season % 4];
  document.getElementById('hd-weather').textContent = STATE.weather;

  // Pantry alert badge on Pantry tab
  const pantryTab = document.querySelector('[data-tab=pantry]');
  if (pantryTab) {
    pantryTab.textContent = anyPantryLow() ? '🥚 Pantry ⚠' : '🥚 Pantry';
    pantryTab.style.color = anyPantryLow() ? 'var(--danger)' : '';
  }
}

/* ── GUESTS ──────────────────────────────────────────── */
function renderGuests() {
  const grid  = document.getElementById('guests-grid');
  const guests = activeGuests();
  if (!guests.length) {
    grid.innerHTML = '<div class="no-guests-msg">No guests at the moment. A quiet B&B is a peaceful B&B. 🌿</div>';
    return;
  }
  grid.innerHTML = '';
  guests.forEach(g => {
    const def  = GT[g.type];
    const room = STATE.rooms.find(r => r.id === g.roomId);
    const roomDef = ROOM_TYPES[room?.type || 'standard'];
    const hasReq = g.request && !g.request.resolved;
    const card = document.createElement('div');
    card.className = 'guest-card' + (hasReq ? ' has-request' : '');

    card.innerHTML = `
      <div class="gc-header">
        <div class="gc-avatar">${def.icon}</div>
        <div class="gc-info">
          <div class="gc-name">${def.name}</div>
          <div class="gc-meta">
            <span>🗓 ${g.daysLeft} day${g.daysLeft !== 1 ? 's' : ''} left</span>
            <span>${roomDef.icon} ${roomDef.name}</span>
          </div>
        </div>
        <div class="gc-room">Room ${g.roomId}</div>
      </div>
      <div class="gc-sat-row">
        <span class="gc-sat-label">Happiness</span>
        <div class="gc-sat-bar">
          <div class="gc-sat-fill" style="width:${g.sat}%;background:${satCol(g.sat)}"></div>
        </div>
        <span class="gc-sat-val">${g.sat}%</span>
      </div>`;

    if (hasReq) {
      const rDiv = document.createElement('div');
      rDiv.className = 'gc-request';
      rDiv.innerHTML = `<div class="gc-req-label">✉️ Request</div>${g.request.text}`;
      const oDiv = document.createElement('div');
      oDiv.className = 'gc-req-opts';
      g.request.options.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.className = 'req-btn';
        btn.innerHTML = `
          <div>
            <span>${opt.label}</span>
            <span class="re">${opt.effect}</span>
          </div>
          <span class="rc">${opt.cost > 0 ? '–' + fmtR(opt.cost) : opt.anaEnergy ? '–energy' : opt.consumable ? '–' + CONSUMABLES_DEF[opt.consumable]?.icon : ''}</span>`;
        btn.addEventListener('click', () => {
          if (resolveRequest(g, i)) { renderAll(); }
        });
        oDiv.appendChild(btn);
      });
      rDiv.appendChild(oDiv);
      card.appendChild(rDiv);
    } else if (g.request?.resolved) {
      const done = document.createElement('div');
      done.className = 'gc-req-done';
      done.textContent = '✅ Request handled';
      card.appendChild(done);
    }

    const foot = document.createElement('div');
    foot.className = 'gc-footer';
    const chk = document.createElement('button');
    chk.className = 'gcf-btn gcf-secondary';
    chk.textContent = '💬 Check in';
    chk.addEventListener('click', () => {
      const lines = {
        demanding: ['Not quite what I expected, but passable.', 'The wifi could be faster.', 'I suppose it\'ll do.'],
        curious:   ['This place has such wonderful character!', 'Could you tell me more about the area?', 'I love the little details here.'],
        easygoing: ['Honestly, I\'m just happy to be here!', 'Everything\'s lovely, thank you.', 'You\'re so kind.'],
        protective:['The kids are having such a wonderful time.', 'Is the garden safe for little ones?', 'We\'re very comfortable.'],
        efficient: ['Wifi works. Breakfast was prompt. Good.', 'Could I get an early checkout tomorrow?', 'Everything as expected.'],
        romantic:  ['This place is magical.', 'We couldn\'t have chosen better.', 'The garden last night was perfect.'],
      };
      const pool = lines[def.personality] || lines.easygoing;
      anaSpeak(`I just checked on Room ${g.roomId}. They said: "${pool[rand(0, pool.length - 1)]}"`);
      addLog(`Room ${g.roomId} check-in`);
    });
    const svc = document.createElement('button');
    svc.className = 'gcf-btn gcf-primary';
    svc.textContent = '✨ Personal service';
    svc.addEventListener('click', () => { personalService(g); renderAll(); });
    foot.appendChild(chk);
    foot.appendChild(svc);
    card.appendChild(foot);
    grid.appendChild(card);
  });
}

/* ── ROOMS ───────────────────────────────────────────── */
function renderRooms() {
  const grid = document.getElementById('rooms-grid');
  grid.innerHTML = '';
  STATE.rooms.forEach(room => {
    const g = STATE.guests.find(g => g.active && g.roomId === room.id);
    const roomDef = ROOM_TYPES[room.type];
    const card = document.createElement('div');
    card.className = 'room-card ' + (g ? 'occupied' : 'vacant');
    card.innerHTML = `
      <div class="room-type-badge">${roomDef.icon}</div>
      <div class="room-num">Room ${room.id}</div>
      <div class="room-type-name">${roomDef.name}</div>
      <div class="room-st ${g ? 'occ' : 'vac'}">${g ? 'Occupied' : 'Vacant'}</div>
      <div class="room-gn">${g ? GT[g.type].icon + ' ' + GT[g.type].name : '—'}</div>`;
    if (!g) {
      const btn = document.createElement('button');
      btn.className = 'room-btn';
      btn.textContent = '🧽 Deep clean (–R$30)';
      btn.addEventListener('click', () => {
        if (STATE.bank < 30) { showToast('Not enough funds.'); return; }
        STATE.bank -= 30;
        STATE.facilities.clean = clamp(STATE.facilities.clean + 8, 0, 100);
        addLog(`Room ${room.id} deep-cleaned ✨`, 'good');
        showToast('Room sparkling!');
        renderAll();
      });
      card.appendChild(btn);
    } else {
      const btn = document.createElement('button');
      btn.className = 'room-btn';
      btn.textContent = `${g.sat}% happy`;
      btn.style.color = satCol(g.sat);
      btn.style.borderColor = satCol(g.sat);
      card.appendChild(btn);
    }
    grid.appendChild(card);
  });
}

/* ── FINANCES ────────────────────────────────────────── */
function renderFinances() {
  const el = id => document.getElementById(id);
  el('fin-balance').textContent  = fmtR(STATE.bank);
  el('fin-revenue').textContent  = fmtR(STATE.weekRevenue);
  el('fin-expenses').textContent = '–' + fmtR(STATE.dailyExpenses);
  el('fin-rep').textContent      = '⭐'.repeat(Math.round(STATE.reputation));
  const occ = activeGuests().length;
  el('fin-occ').textContent = Math.round(occ / STATE.rooms.length * 100) + '%';
  el('fin-total-guests').textContent  = STATE.stats.totalGuests;
  el('fin-total-revenue').textContent = fmtR(STATE.stats.totalRevenue);
  el('fin-events').textContent        = STATE.stats.eventsHosted;
  setFac('fac-clean',    STATE.facilities.clean);
  setFac('fac-comfort',  STATE.facilities.comfort);
  setFac('fac-amenities',STATE.facilities.amenities);
}
function setFac(id, v) {
  document.getElementById(id).style.width = v + '%';
  document.getElementById(id + '-p').textContent = Math.round(v) + '%';
}

/* ── PANTRY ──────────────────────────────────────────── */
function renderPantry() {
  const container = document.getElementById('pantry-grid');
  container.innerHTML = '';
  Object.entries(CONSUMABLES_DEF).forEach(([key, def]) => {
    const stock = STATE.pantry[key] ?? 0;
    const pct   = Math.round(stock / def.maxStock * 100);
    const low   = stock <= def.lowThreshold;
    const card  = document.createElement('div');
    card.className = 'pantry-card' + (low ? ' low' : '');
    card.innerHTML = `
      <div class="pantry-icon">${def.icon}</div>
      <div class="pantry-name">${def.name}</div>
      <div class="pantry-desc">${def.desc}</div>
      <div class="pantry-stock-row">
        <div class="pantry-bar">
          <div class="pantry-fill" style="width:${pct}%;background:${low ? 'var(--danger)' : 'var(--leaf)'}"></div>
        </div>
        <span class="pantry-qty ${low ? 'low-text' : ''}">${stock} ${def.unit}</span>
      </div>
      ${low ? '<div class="pantry-warning">⚠ Running low!</div>' : ''}
      <button class="pantry-reorder-btn" data-key="${key}">
        📦 Reorder ${def.reorderQty} ${def.unit} (${fmtR(def.reorderCost)})
      </button>`;
    card.querySelector('.pantry-reorder-btn').addEventListener('click', () => {
      reorderConsumable(key);
      renderPantry();
      renderFinances();
    });
    container.appendChild(card);
  });

  // Reorder all button
  const reorderAllBtn = document.getElementById('btn-reorder-all');
  if (reorderAllBtn) {
    reorderAllBtn.onclick = () => { reorderAll(); renderPantry(); renderFinances(); };
  }
}

/* ── EVENTS ──────────────────────────────────────────── */
function renderEvents() {
  const grid = document.getElementById('events-grid');
  grid.innerHTML = '';
  const n = activeGuests().length;

  EVENTS_DEF.forEach(ev => {
    const coolLeft = STATE.eventCooldowns[ev.id] || 0;
    const canHost  = STATE.bank >= ev.cost && STATE.ana.energy >= ev.energyCost
                     && n >= ev.guestMin && coolLeft === 0;

    const card = document.createElement('div');
    card.className = 'event-card' + (!canHost ? ' disabled' : '');
    card.innerHTML = `
      <div class="ev-icon">${ev.icon}</div>
      <div class="ev-name">${ev.name}</div>
      <div class="ev-desc">${ev.desc}</div>
      <div class="ev-meta">
        <span class="ev-cost">💰 ${fmtR(ev.cost)}</span>
        <span class="ev-energy">⚡ –${ev.energyCost} energy</span>
        <span class="ev-guests">👥 min. ${ev.guestMin} guest${ev.guestMin > 1 ? 's' : ''}</span>
      </div>
      <div class="ev-effects">
        ${Object.entries(ev.satBonus).map(([type, val]) =>
          `<span class="ev-effect">${type === 'all' ? '🎉 All' : GT[type]?.icon || type} +${val} sat</span>`
        ).join('')}
        ${ev.reputationBoost ? `<span class="ev-effect">⭐ +${(ev.reputationBoost * 100).toFixed(0)} rep</span>` : ''}
      </div>
      ${ev.consumables ? `<div class="ev-consumes">🛒 Uses: ${Object.entries(ev.consumables).map(([k,v])=>`${CONSUMABLES_DEF[k].icon}×${v}`).join(' ')}</div>` : ''}
      ${coolLeft > 0 ? `<div class="ev-cooldown">⏳ Available in ${coolLeft} day${coolLeft > 1 ? 's' : ''}</div>` : ''}
      <button class="ev-host-btn ${canHost ? 'can' : 'cant'}" ${!canHost ? 'disabled' : ''}>
        ${coolLeft > 0 ? 'On cooldown' : !canHost ? 'Cannot host' : 'Host this event'}
      </button>`;
    card.querySelector('.ev-host-btn').addEventListener('click', () => {
      if (hostEvent(ev)) {
        renderAll();
        const gCount = activeGuests().length;
        anaSpeak(`The ${ev.name} was wonderful! ${gCount > 0 ? `All ${gCount} guests came out for it.` : ''} I love evenings like that. 🎉`);
        closeModal();
      }
    });
    grid.appendChild(card);
  });
}

/* ── PURCHASE (upgrades, services, rooms) ─────────────── */
function renderPurchase() {
  // Upgrades
  const upgGrid = document.getElementById('upgrades-grid');
  upgGrid.innerHTML = '';
  UPGRADES_DEF.forEach(up => {
    const owned  = STATE.upgrades[up.id] || false;
    const canBuy = !owned && STATE.bank >= up.cost;
    const card = document.createElement('div');
    card.className = 'up-card' + (owned ? ' owned' : '');
    card.innerHTML = `
      <div class="up-icon">${up.icon}</div>
      <div class="up-name">${up.name}${owned ? ' ✅' : ''}</div>
      <div class="up-desc">${up.desc}</div>
      <div class="up-cost">${owned ? 'Installed' : fmtR(up.cost)}</div>
      <div class="up-effect">${up.effect}</div>
      <button class="up-btn ${owned ? 'done' : canBuy ? 'buy' : 'no'}" ${owned || !canBuy ? 'disabled' : ''}>
        ${owned ? 'Installed ✔' : canBuy ? 'Purchase' : 'Can\'t afford yet'}
      </button>`;
    card.querySelector('button').addEventListener('click', () => {
      purchaseUpgrade(up.id);
      renderAll();
    });
    upgGrid.appendChild(card);
  });

  // Services
  const svcGrid = document.getElementById('services-grid');
  svcGrid.innerHTML = '';
  SERVICES_DEF.forEach(svc => {
    const owned  = STATE.services[svc.id] || false;
    const canBuy = !owned && STATE.bank >= svc.cost;
    const card = document.createElement('div');
    card.className = 'up-card' + (owned ? ' owned' : '');
    card.innerHTML = `
      <div class="up-icon">${svc.icon}</div>
      <div class="up-name">${svc.name}${owned ? ' ✅' : ''}</div>
      <div class="up-desc">${svc.desc}</div>
      <div class="up-cost">${owned ? 'Active' : fmtR(svc.cost)}</div>
      <div class="up-effect">${svc.effect}</div>
      <button class="up-btn ${owned ? 'done' : canBuy ? 'buy' : 'no'}" ${owned || !canBuy ? 'disabled' : ''}>
        ${owned ? 'Active ✔' : canBuy ? 'Purchase' : 'Can\'t afford yet'}
      </button>`;
    card.querySelector('button').addEventListener('click', () => {
      purchaseService(svc.id);
      renderAll();
    });
    svcGrid.appendChild(card);
  });

  // Room Expansions
  const rmGrid = document.getElementById('rooms-expand-grid');
  rmGrid.innerHTML = '';
  ROOM_EXPANSIONS.forEach(exp => {
    const owned  = STATE.rooms.some(r => r.expansionId === exp.id);
    const canBuy = !owned && STATE.bank >= exp.cost;
    const roomTypeDef = ROOM_TYPES[exp.roomType];
    const card = document.createElement('div');
    card.className = 'up-card' + (owned ? ' owned' : '');
    card.innerHTML = `
      <div class="up-icon">${exp.icon}</div>
      <div class="up-name">${exp.name}${owned ? ' ✅' : ''}</div>
      <div class="up-desc">${exp.desc}</div>
      <div class="up-cost">${owned ? 'Built' : fmtR(exp.cost)}</div>
      <div class="up-effect">${roomTypeDef.desc} · Rate: ×${roomTypeDef.basePay}</div>
      <button class="up-btn ${owned ? 'done' : canBuy ? 'buy' : 'no'}" ${owned || !canBuy ? 'disabled' : ''}>
        ${owned ? 'Built ✔' : canBuy ? 'Build' : 'Can\'t afford yet'}
      </button>`;
    card.querySelector('button').addEventListener('click', () => {
      purchaseRoomExpansion(exp.id);
      renderAll();
    });
    rmGrid.appendChild(card);
  });
}

/* ── ANA ACTIVITY MODAL ──────────────────────────────── */
function openActivities() {
  openModal("Ana's Activities", body => {
    const grid = document.createElement('div');
    grid.className = 'act-grid';
    ANA_ACTIVITIES.forEach(act => {
      const card = document.createElement('div');
      card.className = 'act-card';
      card.innerHTML = `
        <div class="ai">${act.icon}</div>
        <div class="an">${act.name}</div>
        <div class="ae">⚡${act.energy > 0 ? '+' : ''}${act.energy} &nbsp; 😊${act.mood > 0 ? '+' : ''}${act.mood} &nbsp; 😌–${Math.abs(act.stress)} stress</div>
        ${act.note ? `<div class="ac note">✨ ${act.note}</div>` : ''}
        ${act.cost > 0 ? `<div class="ac">Costs ${fmtR(act.cost)}</div>` : '<div class="ac">Free</div>'}
        <div class="ac dim">${act.time}</div>`;
      card.addEventListener('click', () => {
        if (doActivity(act)) {
          anaSpeak(`I just finished ${act.name.toLowerCase()}. ${STATE.ana.mood > 75 ? "I feel so much better. 🌿" : "That was exactly what I needed."}`);
          showToast(`🌿 ${act.name} — Ana feels refreshed!`);
          renderAll();
          closeModal();
        }
      });
      grid.appendChild(card);
    });
    body.appendChild(grid);
  });
}

/* ── ANA CHAT MODAL ──────────────────────────────────── */
function openChat() {
  openModal('Chat with Ana', body => {
    const wrap = document.createElement('div');
    wrap.className = 'chat-opts';
    ANA_CHAT.forEach(topic => {
      const btn = document.createElement('div');
      btn.className = 'chat-topic';
      btn.innerHTML = `
        <span class="ct-icon">${topic.icon}</span>
        <div>
          <div class="ct-label">${topic.label}</div>
          <div class="ct-sub">${topic.sub}</div>
        </div>`;
      btn.addEventListener('click', () => showChatReply(topic));
      wrap.appendChild(btn);
    });
    body.appendChild(wrap);
  });
}

function showChatReply(topic) {
  const data = topic.replies(STATE);
  const body = document.getElementById('modal-body');
  body.innerHTML = '';
  const back = document.createElement('button');
  back.style.cssText = 'background:none;border:none;color:var(--faded);cursor:pointer;font-size:.8rem;margin-bottom:var(--s4);';
  back.textContent = '← Back';
  back.addEventListener('click', openChat);
  body.appendChild(back);
  const resp = document.createElement('div');
  resp.className = 'chat-resp';
  resp.innerHTML = `<div class="as">${data.says}</div>`;
  const repliesDiv = document.createElement('div');
  repliesDiv.className = 'chat-replies';
  data.choices.forEach(ch => {
    const btn = document.createElement('button');
    btn.className = 'reply-btn';
    btn.textContent = ch.text;
    btn.addEventListener('click', () => {
      if (ch.mood)   STATE.ana.mood   = clamp(STATE.ana.mood   + ch.mood,   0, 100);
      if (ch.stress) STATE.ana.stress = clamp(STATE.ana.stress + ch.stress, 0, 100);
      anaSpeak(data.says);
      updateAnaSidebar();
      const flash = document.createElement('div');
      flash.className = 'result-flash';
      flash.textContent = 'Ana appreciated that. 🌿';
      resp.appendChild(flash);
      repliesDiv.style.display = 'none';
    });
    repliesDiv.appendChild(btn);
  });
  resp.appendChild(repliesDiv);
  body.appendChild(resp);
}
