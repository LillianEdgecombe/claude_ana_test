/* ═══════════════════════════════════════════════════════
   render.js  —  All DOM rendering
═══════════════════════════════════════════════════════ */

function renderAll() {
  updateHeader();
  updateAnaSidebar();
  renderFinances();
  if (typeof updateAchievementBadge === 'function') updateAchievementBadge();
  // Re-render whichever tab is active
  const active = document.querySelector('.vtab.active');
  if (active) renderTab(active.dataset.tab);
}

function renderTab(name) {
  if (name === 'guests')   renderGuests();
  if (name === 'rooms')    renderRooms();
  if (name === 'map')      renderMap();
  if (name === 'finances') renderFinances();
  if (name === 'pantry')   renderPantry();
  if (name === 'events')   renderEvents();
  if (name === 'purchase') renderPurchase();
}

let placementMode = null; // { type: 'room'|'facility', id, cost, def, footprint:{w,h} }

function startPlacementMode(type, id, cost, def) {
  const footprint = def.footprint || { w:1, h:1 };
  placementMode = { type, id, cost, def, footprint };
  
  // Switch to map tab
  document.querySelectorAll('.vtab').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  const mapBtn = document.querySelector('.vtab[data-tab="map"]');
  if (mapBtn) mapBtn.classList.add('active');
  document.getElementById('tab-map').classList.add('active');
  
  renderTab('map');
  const tiles = footprint.w * footprint.h;
  const free  = freeTileCount();
  showToast(`Select a map tile to place ${def.name} (needs ${tiles} tile${tiles > 1 ? 's' : ''} — ${free} free)`);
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

/* ── MAP ───────────────────────────────────────────── */
function renderMap() {
  const grid = document.getElementById('map-grid');
  if (!grid) return;

  const COLS = STATE.mapCols || 6;
  const ROWS = STATE.mapRows || 5;

  // Space usage bar — inject/update above the grid
  let spaceBar = document.getElementById('map-space-bar');
  if (!spaceBar) {
    spaceBar = document.createElement('div');
    spaceBar.id = 'map-space-bar';
    grid.parentElement.insertBefore(spaceBar, grid);
  }
  const used  = usedTiles();
  const total = totalMapTiles();
  const free  = total - used;
  const pct   = Math.round(used / total * 100);
  const barCol = pct > 85 ? 'var(--danger)' : pct > 65 ? 'var(--honey)' : 'var(--leaf)';
  spaceBar.innerHTML = `
    <div class="map-space-info">
      <span class="map-space-label">🗺️ <strong>${free} tile${free !== 1 ? 's' : ''} free</strong> &nbsp;···&nbsp; ${used} / ${total} used &nbsp;···&nbsp; Map&nbsp;${COLS}×${ROWS}</span>
      <div class="map-space-track"><div class="map-space-fill" style="width:${pct}%;background:${barCol}"></div></div>
    </div>`;

  grid.innerHTML = '';
  grid.style.gridTemplateColumns = `repeat(${COLS}, 1fr)`;

  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const key  = `${x},${y}`;
      const cell = STATE.map[key];
      const tile = document.createElement('div');
      tile.dataset.pos = key; // needed for hover preview lookups

      if (cell) {
        // ── OCCUPIED TILE ─────────────────────────────
        if (cell.type === 'extension') {
          // Non-root tile of a multi-tile facility — show a ghost icon
          const upDef = UPGRADES_DEF.find(u => u.id === cell.parentId);
          tile.className = 'map-tile map-tile--extension';
          tile.title = upDef ? `Part of ${upDef.name}` : 'Extension';
          tile.innerHTML = `<div class="mt-icon mt-icon--ext">${upDef?.icon || '·'}</div>`;

        } else if (cell.type === 'room') {
          const roomObj = STATE.rooms.find(r => r.id === cell.id);
          const roomDef = roomObj ? ROOM_TYPES[roomObj.type] : null;
          const guest   = roomObj ? STATE.guests.find(g => g.active && g.roomId === roomObj.id) : null;
          const icon    = roomDef ? roomDef.icon : '🛏';
          tile.className = 'map-tile map-tile--room' + (guest ? ' occupied' : ' vacant');
          tile.innerHTML = `
            <div class="mt-icon">${icon}</div>
            <div class="mt-label">Room ${cell.id}</div>
            <div class="mt-sub">${guest ? `${GT[guest.type].icon} ${guest.sat}%` : 'Vacant'}</div>`;

        } else if (cell.type === 'facility') {
          const upDef  = UPGRADES_DEF.find(u => u.id === cell.id);
          const icon   = upDef ? upDef.icon : '🏗';
          const label  = upDef ? upDef.name : cell.id;
          tile.className = 'map-tile map-tile--facility';
          tile.innerHTML = `
            <div class="mt-icon">${icon}</div>
            <div class="mt-label">${label}</div>
            <div class="mt-sub">Facility</div>`;
          tile.title = 'Click to remove from map';
          tile.addEventListener('click', () => {
            if (confirm(`Remove ${label} from this map tile? (The upgrade stays purchased.)`)) {
              delete STATE.map[key];
              // Remove any extension tiles belonging to this root
              Object.keys(STATE.map).forEach(k => {
                if (STATE.map[k]?.type === 'extension' && STATE.map[k]?.root === key) {
                  delete STATE.map[k];
                }
              });
              saveGame();
              renderMap();
            }
          });
        }

      } else {
        // ── EMPTY TILE ───────────────────────────────
        if (placementMode) {
          const fp        = placementMode.footprint;
          const positions = getTilePositions(x, y, fp);
          const isValid   = canPlaceAt(x, y, fp);

          tile.className = 'map-tile map-tile--empty map-tile--placeable';
          tile.title = isValid
            ? `Place ${placementMode.def.name} here`
            : 'Not enough contiguous space at this position';
          tile.innerHTML = `<div class="mt-icon">${isValid ? '＋' : '×'}</div><div class="mt-label">${isValid ? 'Place here' : 'No space'}</div>`;

          // Multi-tile hover preview
          tile.addEventListener('mouseenter', () => {
            document.querySelectorAll('.map-tile--hover-preview,.map-tile--hover-invalid')
              .forEach(el => el.classList.remove('map-tile--hover-preview', 'map-tile--hover-invalid'));
            const valid = canPlaceAt(x, y, fp);
            positions.forEach(({x:tx, y:ty}) => {
              const el = document.querySelector(`[data-pos="${tx},${ty}"]`);
              if (el) el.classList.add(valid ? 'map-tile--hover-preview' : 'map-tile--hover-invalid');
            });
          });
          tile.addEventListener('mouseleave', () => {
            document.querySelectorAll('.map-tile--hover-preview,.map-tile--hover-invalid')
              .forEach(el => el.classList.remove('map-tile--hover-preview', 'map-tile--hover-invalid'));
          });

          tile.addEventListener('click', () => {
            if (STATE.bank < placementMode.cost) { showToast('Not enough funds!'); return; }
            if (!canPlaceAt(x, y, fp)) {
              showToast('Not enough contiguous space here. Try a different tile or buy more land.');
              return;
            }
            STATE.bank -= placementMode.cost;

            if (placementMode.type === 'room') {
              const exp = ROOM_EXPANSIONS.find(e => e.id === placementMode.id);
              if (exp) {
                const newId  = STATE.rooms.length + 1;
                const newRoom = { id: newId, type: exp.roomType, expansionId: exp.id, x, y };
                STATE.rooms.push(newRoom);
                STATE.map[key] = { type: 'room', id: newId };
                addLog(`Built ${exp.name} (Room ${newId}) 🏗`, 'good');
              }
            } else {
              // Facility: place root tile + extension tiles
              STATE.map[key] = { type: 'facility', id: placementMode.id };
              STATE.upgrades[placementMode.id] = true;
              positions.slice(1).forEach(({x:tx, y:ty}) => {
                STATE.map[`${tx},${ty}`] = { type: 'extension', parentId: placementMode.id, root: key };
              });
              addLog(`Placed ${placementMode.def.name} on the map 🏗`, 'good');
            }

            placementMode = null;
            showToast('Placed! 🎉');
            saveGame();
            renderAll();
          });

        } else {
          tile.className = 'map-tile map-tile--empty';
          tile.innerHTML = `<div class="mt-icon">·</div>`;
        }
      }

      grid.appendChild(tile);
    }
  }

  // Update instructions banner
  const instrEl = document.getElementById('map-instructions');
  if (instrEl) {
    if (placementMode) {
      const fp    = placementMode.footprint;
      const tiles = fp.w * fp.h;
      instrEl.innerHTML = `<strong>Placement mode:</strong> Click a valid tile (shown with +) to place <strong>${placementMode.def.icon} ${placementMode.def.name}</strong> — needs ${tiles} tile${tiles>1?'s':''} &nbsp;<button id="map-cancel-place" style="font-size:.75rem;padding:2px 10px;cursor:pointer;border:1px solid var(--danger);background:none;color:var(--danger);border-radius:var(--rpill);">Cancel</button>`;
      document.getElementById('map-cancel-place')?.addEventListener('click', () => {
        placementMode = null;
        renderMap();
      });
    } else {
      instrEl.textContent = 'Your B&B layout map. Rooms show guest happiness; facilities show their bonus. Buy land in the Purchase tab to unlock more space.';
    }
  }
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

  // Render the kitchen cooktop
  renderRecipes();
}

/* ── EVENTS ──────────────────────────────────────────── */
function renderEvents() {
  const grid = document.getElementById('events-grid');
  grid.innerHTML = '';
  const n = activeGuests().length;

  EVENTS_DEF.forEach(ev => {
    const coolLeft = STATE.eventCooldowns[ev.id] || 0;

    // Calculate seasonal modifiers
    let costMod = 1.0;
    let satAdd = 0;
    let festivalLabel = "";
    const curSeason = SEASONS[STATE.season % 4];
    if (ev.id === 'samba_night' && curSeason === '☀️ Summer') {
      costMod = 0.7;
      satAdd = 10;
      festivalLabel = " (Carnival 30% off!)";
    } else if (ev.id === 'folklore' && curSeason === '❄️ Winter') {
      costMod = 0.7;
      satAdd = 12;
      festivalLabel = " (Festa Junina 30% off!)";
    }

    const finalCost = Math.round(ev.cost * costMod);
    const canHost  = STATE.bank >= finalCost && STATE.ana.energy >= ev.energyCost
                     && n >= ev.guestMin && coolLeft === 0;

    const card = document.createElement('div');
    card.className = 'event-card' + (!canHost ? ' disabled' : '');
    card.innerHTML = `
      <div class="ev-icon">${ev.icon}</div>
      <div class="ev-name">${ev.name}</div>
      <div class="ev-desc">${ev.desc}</div>
      <div class="ev-meta">
        <span class="ev-cost" style="${costMod < 1 ? 'color:var(--leaf);font-weight:bold;' : ''}">💰 ${fmtR(finalCost)}${festivalLabel}</span>
        <span class="ev-energy">⚡ –${ev.energyCost} energy</span>
        <span class="ev-guests">👥 min. ${ev.guestMin} guest${ev.guestMin > 1 ? 's' : ''}</span>
      </div>
      <div class="ev-effects">
        ${Object.entries(ev.satBonus).map(([type, val]) => {
          const finalVal = val + satAdd;
          return `<span class="ev-effect">${type === 'all' ? '🎉 All' : GT[type]?.icon || type} +${finalVal} sat</span>`;
        }).join('')}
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
  // Staff
  const staffGrid = document.getElementById('staff-grid');
  if (staffGrid) {
    staffGrid.innerHTML = '';
    STAFF_DEF.forEach(st => {
      const active = STATE.staff && STATE.staff[st.id] || false;
      const card = document.createElement('div');
      card.className = 'up-card' + (active ? ' owned' : '');
      card.innerHTML = `
        <div class="up-icon">${st.icon}</div>
        <div class="up-name">${st.name}${active ? ' ✅' : ''}</div>
        <div class="up-desc">${st.desc}</div>
        <div class="up-cost">${active ? 'Active' : fmtR(st.dailyCost) + '/day'}</div>
        <div class="up-effect">${st.effect}</div>
        <button class="up-btn" style="${active ? 'background:var(--terracotta);color:#fff;cursor:pointer;' : 'background:var(--emerald);color:#fff;cursor:pointer;'}" >
          ${active ? 'Dismiss Staff ❌' : 'Hire Staff 👥'}
        </button>`;
      card.querySelector('button').addEventListener('click', () => {
        toggleHireStaff(st.id);
        renderAll();
      });
      staffGrid.appendChild(card);
    });
  }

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
      <div class="up-effect">${up.effect}${up.footprint ? ` &nbsp;<span class="up-footprint">🗺️ ${up.footprint.w * up.footprint.h} tiles</span>` : ''}</div>
      <button class="up-btn ${owned ? 'done' : canBuy ? 'buy' : 'no'}" ${owned || !canBuy ? 'disabled' : ''}>
        ${owned ? 'Installed ✔' : canBuy ? (up.isPlaceable ? 'Place on Map' : 'Purchase') : 'Can\'t afford yet'}
      </button>`;
    card.querySelector('button').addEventListener('click', () => {
      if (up.isPlaceable) {
        startPlacementMode('facility', up.id, up.cost, up);
      } else {
        purchaseUpgrade(up.id);
        renderAll();
      }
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
      <div class="up-effect">${roomTypeDef.desc} · Rate: ×${roomTypeDef.basePay} &nbsp;<span class="up-footprint">🗺️ 1 tile</span></div>
      <button class="up-btn ${owned ? 'done' : canBuy ? 'buy' : 'no'}" ${owned || !canBuy ? 'disabled' : ''}>
        ${owned ? 'Built ✔' : canBuy ? 'Place on Map' : "Can't afford yet"}
      </button>`;
    card.querySelector('button').addEventListener('click', () => {
      startPlacementMode('room', exp.id, exp.cost, exp);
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

/* ── RECIPES / KITCHEN COOKTOP ───────────────────────── */
function renderRecipes() {
  const grid = document.getElementById('recipes-grid');
  if (!grid) return;
  grid.innerHTML = '';

  // Show kitchen inventory summary
  const kitchenDisplay = document.getElementById('kitchen-inventory-display');
  if (kitchenDisplay) {
    const inv = STATE.kitchenInventory || {};
    const items = RECIPES_DEF.filter(r => (inv[r.id] || 0) > 0);
    kitchenDisplay.textContent = items.length
      ? items.map(r => `${r.icon} ${r.name} ×${inv[r.id]}`).join('  ·  ')
      : 'Kitchen is empty — cook something!';
  }

  RECIPES_DEF.forEach(recipe => {
    const inv = STATE.kitchenInventory || {};
    const hasCooked = (inv[recipe.id] || 0) > 0;
    const canCook = Object.entries(recipe.ingredients).every(([k, qty]) => (STATE.pantry[k] || 0) >= qty);
    const hasGuests = activeGuests().length > 0;

    const card = document.createElement('div');
    card.className = 'up-card' + (hasCooked ? ' owned' : '');
    card.innerHTML = `
      <div class="up-icon">${recipe.icon}</div>
      <div class="up-name">${recipe.name}</div>
      <div class="up-desc">${recipe.desc}</div>
      <div class="up-cost" style="color:var(--sepia)">
        Uses: ${Object.entries(recipe.ingredients).map(([k,v]) => `${CONSUMABLES_DEF[k].icon}×${v}`).join(' + ')}
      </div>
      <div class="up-effect">+${recipe.satBonus} sat to guests · Loved by: ${recipe.preferredTypes.map(t => GT[t]?.icon || t).join(' ')}</div>
      ${hasCooked ? `<div class="gc-req-done" style="margin:0">✅ Ready to serve (×${inv[recipe.id]})</div>` : ''}
      <div style="display:flex;gap:var(--s2);margin-top:auto">
        <button class="up-btn ${canCook ? 'buy' : 'no'}" ${!canCook ? 'disabled' : ''} data-action="cook">
          ${canCook ? '🍳 Cook' : 'Not enough supplies'}
        </button>
        ${hasCooked ? `<button class="up-btn" style="background:var(--terracotta);color:#fff;cursor:pointer;" data-action="serve" ${!hasGuests ? 'disabled' : ''}>
          🍽️ Serve
        </button>` : ''}
      </div>`;

    card.querySelector('[data-action="cook"]')?.addEventListener('click', () => {
      if (cookDish(recipe)) { renderPantry(); renderFinances(); }
    });
    card.querySelector('[data-action="serve"]')?.addEventListener('click', () => {
      if (serveDish(recipe)) { renderPantry(); renderAll(); }
    });

    grid.appendChild(card);
  });
}

/* ── ACHIEVEMENTS MODAL ──────────────────────────────── */
function openAchievements() {
  openModal('🏆 Achievements', body => {
    const unlocked = STATE.achievements || [];
    const wrap = document.createElement('div');
    wrap.style.cssText = 'display:flex;flex-direction:column;gap:var(--s3)';

    ACHIEVEMENTS_DEF.forEach(ach => {
      const done = unlocked.includes(ach.id);
      const row = document.createElement('div');
      row.style.cssText = `display:flex;align-items:flex-start;gap:var(--s4);padding:var(--s4) var(--s5);
        border-radius:var(--r3);border:1.5px solid ${done ? 'var(--leaf)' : 'var(--sand)'};
        background:${done ? 'rgba(64,145,108,.08)' : 'var(--linen)'};transition:all 180ms var(--ease)`;
      row.innerHTML = `
        <div style="font-size:2rem;flex-shrink:0">${ach.icon}</div>
        <div style="flex:1">
          <div style="font-family:var(--serif);font-weight:600;font-size:.95rem;color:${done ? 'var(--forest)' : 'var(--sepia)'}">
            ${ach.name} ${done ? '✅' : '🔒'}
          </div>
          <div style="font-size:.78rem;color:var(--faded);margin-top:2px">${ach.desc}</div>
          ${done ? `<div style="font-size:.75rem;font-weight:700;color:var(--leaf);margin-top:var(--s2)">🎁 ${ach.reward}</div>` : ''}
        </div>`;
      wrap.appendChild(row);
    });

    const progress = document.createElement('div');
    progress.style.cssText = `margin-top:var(--s5);padding:var(--s4);background:var(--parchment);
      border-radius:var(--r3);text-align:center;font-family:var(--serif);font-style:italic;
      color:var(--sepia);font-size:.9rem`;
    progress.textContent = `${unlocked.length} / ${ACHIEVEMENTS_DEF.length} achievements unlocked`;
    wrap.appendChild(progress);

    body.appendChild(wrap);
  });
}

