/* ═══════════════════════════════════════════════════════
   render.js  —  All DOM rendering
═══════════════════════════════════════════════════════ */

function renderAll() {
  updateHeader();
  updateAnaSidebar();
  renderFinances();
  if (typeof updateAchievementBadge === 'function') updateAchievementBadge();
  if (typeof updateReviewsBadge    === 'function') updateReviewsBadge();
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
  if (name === 'reviews')  renderReviews();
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

  const elBal = document.getElementById('hd-val-balance');
  if (elBal && typeof fmtR === 'function') elBal.textContent = fmtR(STATE.bank);
  const elG = document.getElementById('hd-val-guests');
  if (elG && typeof activeGuests === 'function') {
    const act = activeGuests().length;
    elG.textContent = `${act} Guest${act !== 1 ? 's' : ''}`;
  }

  // Pantry alert badge on Pantry tab
  const pantryTab = document.querySelector('[data-tab=pantry]');
  if (pantryTab) {
    pantryTab.textContent = anyPantryLow() ? '🍳 Pantry ⚠' : '🍳 Pantry';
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
    const room = STATE.rooms.find(r => r.id === g.roomId);
    const roomDef = ROOM_TYPES[room?.type || 'standard'];
    const card = document.createElement('div');

    /* ── SPECIAL VIP STORY GUEST CARD ── */
    if (g.isSpecial) {
      const def = (typeof SPECIAL_GUESTS_DEF !== 'undefined') ? SPECIAL_GUESTS_DEF[g.specialDefId] : null;
      if (!def) return;

      card.className = 'guest-card vip-guest-card';
      const accommodations = (typeof checkGuestAccommodations === 'function') ? checkGuestAccommodations(g) : [];
      const metCount = accommodations.filter(a => a.isMet).length;
      const totalCount = accommodations.length;

      let accHtml = '';
      if (accommodations.length > 0) {
        accHtml = `
          <div class="vip-accommodations-box">
            <div class="vip-acc-title">📋 Specific Accommodations (${metCount}/${totalCount} Met)</div>
            <div class="vip-acc-list">
              ${accommodations.map(acc => `
                <div class="vip-acc-item ${acc.isMet ? 'met' : 'pending'}">
                  <span class="acc-status">${acc.isMet ? '✅' : '⏳'}</span>
                  <div class="acc-details">
                    <span class="acc-name">${acc.label}</span>
                    <span class="acc-note">${acc.desc}</span>
                  </div>
                  ${(!acc.isMet && acc.type === 'action') ? `
                    <button class="vip-fulfill-btn" data-acc="${acc.id}">${acc.actionLabel}</button>
                  ` : ''}
                </div>
              `).join('')}
            </div>
          </div>
        `;
      }

      // Story chapter section
      let storyHtml = '';
      if (g.storyStep <= 3) {
        const curChapter = def.storyChapters.find(c => c.step === g.storyStep);
        if (!g.storyCompletedForDay && curChapter) {
          storyHtml = `
            <div class="vip-story-box">
              <button class="vip-story-btn pulse-glow" id="btn-vip-story-${g.id}">
                📖 Sit &amp; Chat — Chapter ${g.storyStep}: "${curChapter.title}" ✨
              </button>
            </div>
          `;
        } else {
          storyHtml = `
            <div class="vip-story-box">
              <div class="vip-story-done">
                ✨ Chapter ${g.storyStep - 1} shared today. Ana and ${def.name.split(' ')[0]} shared a touching conversation. Check back tomorrow morning for Chapter ${g.storyStep}!
              </div>
            </div>
          `;
        }
      } else {
        storyHtml = `
          <div class="vip-story-box">
            <div class="vip-story-done">
              🌟 All 3 story chapters complete! A deep, lifelong bond has formed between Ana and ${def.name}.
            </div>
          </div>
        `;
      }

      card.innerHTML = `
        <div class="gc-header gc-vip-header">
          <div class="gc-avatar gc-vip-avatar">${renderSpecialPortrait(def)}</div>
          <div class="gc-info">
            <div class="gc-vip-tag">⭐ VIP STORY GUEST</div>
            <div class="gc-name">${def.name} <span class="gc-origin">· ${def.origin}</span></div>
            <div class="gc-meta">
              <span>🗓 ${g.daysLeft} day${g.daysLeft !== 1 ? 's' : ''} left</span>
              <span>${roomDef.icon} Room ${g.roomId} (${roomDef.name})</span>
              <span style="font-style:italic;">${def.title}</span>
            </div>
          </div>
          <div class="gc-room gc-vip-room">VIP Suite</div>
        </div>
        <div class="gc-sat-row">
          <span class="gc-sat-label">Comfort &amp; Joy</span>
          <div class="gc-sat-bar">
            <div class="gc-sat-fill" style="width:${g.sat}%;background:linear-gradient(90deg, var(--gold-folk), var(--emerald-skin))"></div>
          </div>
          <span class="gc-sat-val">${g.sat}%</span>
        </div>
        ${accHtml}
        ${storyHtml}
      `;

      // Event listener for story button
      const storyBtn = card.querySelector(`#btn-vip-story-${g.id}`);
      if (storyBtn) {
        storyBtn.addEventListener('click', () => {
          openSpecialStoryModal(g.id);
        });
      }

      // Event listeners for fulfill buttons
      card.querySelectorAll('.vip-fulfill-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const accId = e.currentTarget.dataset.acc;
          if (typeof fulfillAccommodation === 'function') {
            if (fulfillAccommodation(g, accId)) {
              renderAll();
            }
          }
        });
      });

      const foot = document.createElement('div');
      foot.className = 'gc-footer';
      const chk = document.createElement('button');
      chk.className = 'gcf-btn gcf-secondary';
      chk.textContent = '💬 Check in';
      chk.addEventListener('click', () => {
        anaSpeak(`I just checked on ${def.name} in Room ${g.roomId}. They said: "Everything is so peaceful and beautiful here, Dona Ana. Thank you for your warm care." 🌿`);
        addLog(`VIP check-in: Room ${g.roomId} (${def.name})`);
      });

      const svc = document.createElement('button');
      svc.className = 'gcf-btn gcf-primary';
      svc.textContent = '✨ Extra Hospitality';
      svc.addEventListener('click', () => {
        if (STATE.ana.energy < 10) {
          showToast("Ana needs at least 10 energy for this!");
          return;
        }
        STATE.ana.energy -= 8;
        STATE.ana.trust = clamp(STATE.ana.trust + 5, 0, 100);
        g.sat = clamp(g.sat + 10, 0, 100);
        anaSpeak(`I spent a quiet moment tending to ${def.name}'s room and bringing fresh cold spring water. They smiled so brightly. 💛`);
        showToast(`Extra hospitality shared with ${def.name}!`);
        renderAll();
      });

      foot.appendChild(chk);
      foot.appendChild(svc);
      card.appendChild(foot);
      grid.appendChild(card);
      return;
    }

    /* ── REGULAR GUEST CARD ── */
    const def  = GT[g.type];
    const hasReq = g.request && !g.request.resolved;
    card.className = 'guest-card' + (hasReq ? ' has-request' : '');

    card.innerHTML = `
      <div class="gc-header">
        <div class="gc-avatar">${def.icon}</div>
        <div class="gc-info">
          <div class="gc-name">${g.guestName || def.name} <span style="font-weight:400;font-size:0.75rem;color:var(--faded);">· ${g.guestOrigin || def.name}</span></div>
          <div class="gc-meta">
            <span>🗓 ${g.daysLeft} day${g.daysLeft !== 1 ? 's' : ''} left</span>
            <span>${roomDef.icon} ${roomDef.name}</span>
            <span style="font-style:italic;">${def.name}</span>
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
    const decor = (STATE.roomDecor && STATE.roomDecor[room.id]) || {};
    const decorList = (typeof ROOM_DECOR_DEF !== 'undefined') ? ROOM_DECOR_DEF.filter(d => decor[d.id]) : [];
    const totalDecorBonus = decorList.reduce((s, d) => s + d.satBonus, 0);

    const card = document.createElement('div');
    card.className = 'room-card ' + (g ? 'occupied' : 'vacant');

    const decorBadges = decorList.map(d => `<span class="room-decor-badge" title="${d.name}: +${d.satBonus} sat">${d.icon}</span>`).join('');
    const decorStrip = decorList.length
      ? `<div class="room-decor-strip">${decorBadges}<span class="room-decor-bonus">+${totalDecorBonus} sat</span></div>`
      : '';

    card.innerHTML = `
      <div class="room-type-badge">${roomDef.icon}</div>
      <div class="room-num">Room ${room.id}</div>
      <div class="room-type-name">${roomDef.name}</div>
      <div class="room-st ${g ? 'occ' : 'vac'}">${g ? 'Occupied' : 'Vacant'}</div>
      <div class="room-gn">${g ? GT[g.type].icon + ' ' + (g.guestName || GT[g.type].name) : '—'}</div>
      ${decorStrip}`;

    const btnRow = document.createElement('div');
    btnRow.className = 'room-btn-row';

    if (!g) {
      const cleanBtn = document.createElement('button');
      cleanBtn.className = 'room-btn';
      cleanBtn.textContent = '🧽 Deep clean (–R$30)';
      cleanBtn.addEventListener('click', () => {
        if (STATE.bank < 30) { showToast('Not enough funds.'); return; }
        STATE.bank -= 30;
        STATE.facilities.clean = clamp(STATE.facilities.clean + 8, 0, 100);
        addLog(`Room ${room.id} deep-cleaned ✨`, 'good');
        showToast('Room sparkling!');
        renderAll();
      });
      btnRow.appendChild(cleanBtn);
    } else {
      const satBtn = document.createElement('button');
      satBtn.className = 'room-btn';
      satBtn.textContent = `${g.sat}% happy`;
      satBtn.style.color = satCol(g.sat);
      satBtn.style.borderColor = satCol(g.sat);
      btnRow.appendChild(satBtn);
    }

    const decorBtn = document.createElement('button');
    decorBtn.className = 'room-btn room-decor-btn';
    decorBtn.innerHTML = '🛁 Decorate';
    decorBtn.addEventListener('click', () => openDecorModal(room));
    btnRow.appendChild(decorBtn);

    card.appendChild(btnRow);
    grid.appendChild(card);
  });
}

function openDecorModal(room) {
  const decor = (STATE.roomDecor && STATE.roomDecor[room.id]) || {};
  openModal(`🛁 Decorate Room ${room.id}`, body => {
    const intro = document.createElement('div');
    intro.className = 'decor-modal-intro';
    intro.textContent = 'Add permanent touches that boost every future guest\'s satisfaction in this room.';
    body.appendChild(intro);

    const grid = document.createElement('div');
    grid.className = 'decor-opt-grid';

    if (typeof ROOM_DECOR_DEF !== 'undefined') {
      ROOM_DECOR_DEF.forEach(def => {
        const owned = !!decor[def.id];
        const canAfford = STATE.bank >= def.cost;
        const card = document.createElement('div');
        card.className = 'decor-opt' + (owned ? ' decor-owned' : '') + (!canAfford && !owned ? ' decor-cant' : '');
        const prefNames = def.preferredTypes.map(t => GT[t]?.name || t).join(', ');
        card.innerHTML = `
          <div class="decor-opt-icon">${def.icon}</div>
          <div class="decor-opt-body">
            <div class="decor-opt-name">${def.name}</div>
            <div class="decor-opt-desc">${def.desc}</div>
            <div class="decor-opt-stats">
              <span class="decor-stat">+${def.satBonus} sat all guests</span>
              <span class="decor-stat decor-stat-pref">+${def.satBonus + def.preferredBonus} sat (${prefNames})</span>
            </div>
          </div>
          <div class="decor-opt-right">
            <div class="decor-opt-cost">${owned ? 'Installed' : fmtR(def.cost)}</div>
            <button class="decor-buy-btn ${owned ? 'done' : canAfford ? 'buy' : 'no'}" ${owned || !canAfford ? 'disabled' : ''}>
              ${owned ? '✓ Added' : 'Add to room'}
            </button>
          </div>`;

        if (!owned && canAfford) {
          card.querySelector('.decor-buy-btn').addEventListener('click', () => {
            if (STATE.bank < def.cost) { showToast('Not enough funds.'); return; }
            STATE.bank -= def.cost;
            if (!STATE.roomDecor) STATE.roomDecor = {};
            if (!STATE.roomDecor[room.id]) STATE.roomDecor[room.id] = {};
            STATE.roomDecor[room.id][def.id] = true;
            addLog(`Room ${room.id} upgraded: ${def.name} ${def.icon}`, 'good');
            showToast(`Added ${def.name} to Room ${room.id}! ✨`);
            saveGame();
            closeModal();
            renderAll();
          });
        }
        grid.appendChild(card);
      });
    }
    body.appendChild(grid);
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
                const newId  = Math.max(...STATE.rooms.map(r => r.id)) + 1;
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

  // Render Keepsakes & Story Treasures
  const kDisp = document.getElementById('keepsakes-display');
  if (kDisp) {
    const keepsakes = STATE.specialGuests?.keepsakes || [];
    if (!keepsakes.length) {
      kDisp.innerHTML = '<div style="font-size:0.82rem;font-style:italic;color:var(--faded);padding:var(--s2) 0;">No story keepsakes unlocked yet. Host special guests with care to earn unique mementos for the B&amp;B! 🌿</div>';
    } else {
      kDisp.innerHTML = keepsakes.map(k => `
        <div class="keepsake-card">
          <div class="ks-icon">${renderKeepsakeVisual(k)}</div>
          <div class="ks-info">
            <div class="ks-name">${k.name}</div>
            <div class="ks-lore">Gifted by ${k.guestName || 'a special guest'} · Day ${k.unlockedDay || STATE.day}</div>
            <div class="ks-desc">${k.desc}</div>
            <div class="ks-perk">✨ <strong>Active Bonus:</strong> ${k.benefit}</div>
          </div>
        </div>
      `).join('');
    }
  }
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

  // Land Expansions
  const landGrid = document.getElementById('land-grid');
  if (landGrid) {
    landGrid.innerHTML = '';
    LAND_EXPANSIONS.forEach(lnd => {
      const bought = STATE.landPurchases?.[lnd.id] || 0;
      const maxed = bought >= lnd.maxPurchases;
      const canBuy = !maxed && STATE.bank >= lnd.cost;
      const card = document.createElement('div');
      card.className = 'up-card' + (maxed ? ' owned' : '');
      card.innerHTML = `
        <div class="up-icon">${lnd.icon}</div>
        <div class="up-name">${lnd.name}${maxed ? ' (Max)' : ''}</div>
        <div class="up-desc">${lnd.desc}</div>
        <div class="up-cost">${maxed ? 'Max Purchased' : fmtR(lnd.cost)}</div>
        <div class="up-effect">Adds ${lnd.cols} columns to the map. Owned: ${bought}/${lnd.maxPurchases}</div>
        <button class="up-btn ${maxed ? 'done' : canBuy ? 'buy' : 'no'}" ${maxed || !canBuy ? 'disabled' : ''}>
          ${maxed ? 'Maxed Out' : canBuy ? 'Purchase Land' : "Can't afford yet"}
        </button>`;
      card.querySelector('button').addEventListener('click', () => {
        purchaseLand(lnd.id);
        renderAll();
      });
      landGrid.appendChild(card);
    });
  }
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

/* ── REVIEWS SYSTEM ──────────────────────────────────── */
let _reviewFilters = {
  stars: 'all',
  type: 'all',
  query: ''
};

function renderReviews() {
  const summaryEl = document.getElementById('reviews-summary');
  const listEl    = document.getElementById('reviews-list');
  const controlsEl = document.getElementById('reviews-controls');
  if (!summaryEl || !listEl) return;

  const reviews = STATE.reviews || [];

  // ── Empty State ─────────────────────────────────────
  if (!reviews.length) {
    summaryEl.innerHTML = '';
    if (controlsEl) controlsEl.style.display = 'none';
    listEl.innerHTML = `
      <div class="rv-empty">
        <div class="rv-empty-icon">⭐</div>
        <div class="rv-empty-title">Guestbook is Empty</div>
        <div class="rv-empty-sub">Guests leave thoughtful, detailed reviews each time they check out. Check back after your guests complete their stay!</div>
      </div>`;
    updateReviewsBadge();
    return;
  }

  if (controlsEl) controlsEl.style.display = 'flex';

  // ── Calculate Summary Stats (1-5 Star Scale) ─────────
  const total = reviews.length;
  // Support both legacy 3-star and new 5-star reviews seamlessly
  const avgStarsNum = reviews.reduce((sum, r) => sum + (r.stars || 3), 0) / total;
  const avgStars = avgStarsNum.toFixed(1);

  const starCounts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  reviews.forEach(r => {
    const s = Math.min(5, Math.max(1, Math.round(r.stars || 3)));
    starCounts[s] = (starCounts[s] || 0) + 1;
  });

  // Calculate Sub-Category Averages
  let cleanTotal = 0, foodTotal = 0, serviceTotal = 0, comfortTotal = 0, valueTotal = 0;
  reviews.forEach(r => {
    const cats = r.categories || {};
    cleanTotal   += cats.cleanliness || r.stars || 4;
    foodTotal    += cats.food        || r.stars || 4;
    serviceTotal += cats.service     || r.stars || 4;
    comfortTotal += cats.comfort     || r.stars || 4;
    valueTotal   += cats.value       || r.stars || 4;
  });
  const avgClean   = (cleanTotal / total).toFixed(1);
  const avgFood    = (foodTotal / total).toFixed(1);
  const avgService = (serviceTotal / total).toFixed(1);
  const avgComfort = (comfortTotal / total).toFixed(1);
  const avgValue   = (valueTotal / total).toFixed(1);

  const avgColor = +avgStars >= 4.3 ? 'var(--leaf)' : +avgStars >= 3.5 ? 'var(--gold)' : 'var(--danger)';
  const avgLabel = +avgStars >= 4.7 ? 'Exceptional Sanctuary' : +avgStars >= 4.2 ? 'Wonderful Stay' : +avgStars >= 3.5 ? 'Good with Potential' : 'Needs Polish';

  // Render Summary Card
  summaryEl.innerHTML = `
    <div class="rv-summary-card">
      <div class="rv-score-box">
        <div class="rv-big-number" style="color:${avgColor}">
          ${avgStars}
        </div>
        <div class="rv-stars-gold">
          ${renderStarsHtml(Math.round(+avgStars), 5)}
        </div>
        <div class="rv-score-verdict" style="color:${avgColor}">${avgLabel}</div>
        <div class="rv-review-counter">${total} verified guest review${total !== 1 ? 's' : ''}</div>
      </div>

      <div class="rv-breakdown-box">
        <div class="rv-breakdown-title">Rating Distribution</div>
        ${[5, 4, 3, 2, 1].map(st => {
          const count = starCounts[st] || 0;
          const pct = Math.round((count / total) * 100);
          return `
            <div class="rv-bar-row" data-star-filter="${st}" title="Click to filter by ${st} stars">
              <span class="rv-bar-label">${st} ★</span>
              <div class="rv-bar-track">
                <div class="rv-bar-fill rv-fill-${st}" style="width:${pct}%"></div>
              </div>
              <span class="rv-bar-count">${count} <small>(${pct}%)</small></span>
            </div>
          `;
        }).join('')}
      </div>

      <div class="rv-categories-box">
        <div class="rv-breakdown-title">Experience Ratings</div>
        <div class="rv-cat-item">
          <span class="rv-cat-icon">🧼</span>
          <span class="rv-cat-name">Cleanliness</span>
          <div class="rv-cat-bar"><div class="rv-cat-fill" style="width:${Math.round(+avgClean / 5 * 100)}%"></div></div>
          <span class="rv-cat-val">${avgClean}</span>
        </div>
        <div class="rv-cat-item">
          <span class="rv-cat-icon">🍳</span>
          <span class="rv-cat-name">Food &amp; Dining</span>
          <div class="rv-cat-bar"><div class="rv-cat-fill" style="width:${Math.round(+avgFood / 5 * 100)}%"></div></div>
          <span class="rv-cat-val">${avgFood}</span>
        </div>
        <div class="rv-cat-item">
          <span class="rv-cat-icon">🌿</span>
          <span class="rv-cat-name">Hospitality</span>
          <div class="rv-cat-bar"><div class="rv-cat-fill" style="width:${Math.round(+avgService / 5 * 100)}%"></div></div>
          <span class="rv-cat-val">${avgService}</span>
        </div>
        <div class="rv-cat-item">
          <span class="rv-cat-icon">🛏</span>
          <span class="rv-cat-name">Room Comfort</span>
          <div class="rv-cat-bar"><div class="rv-cat-fill" style="width:${Math.round(+avgComfort / 5 * 100)}%"></div></div>
          <span class="rv-cat-val">${avgComfort}</span>
        </div>
        <div class="rv-cat-item">
          <span class="rv-cat-icon">💰</span>
          <span class="rv-cat-name">Value</span>
          <div class="rv-cat-bar"><div class="rv-cat-fill" style="width:${Math.round(+avgValue / 5 * 100)}%"></div></div>
          <span class="rv-cat-val">${avgValue}</span>
        </div>
      </div>
    </div>
  `;

  // Hook breakdown row click to filter
  summaryEl.querySelectorAll('.rv-bar-row').forEach(row => {
    row.addEventListener('click', () => {
      const st = row.dataset.starFilter;
      setStarFilter(st);
    });
  });

  // Setup / bind controls if not already bound
  bindReviewControls();

  // Render Filtered Review List
  renderFilteredReviewsList();

  // Update tab badge
  updateReviewsBadge();
}

function bindReviewControls() {
  const starBtns = document.querySelectorAll('.rv-filter-btn');
  starBtns.forEach(btn => {
    btn.onclick = () => {
      starBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      _reviewFilters.stars = btn.dataset.stars;
      renderFilteredReviewsList();
    };
  });

  const typeSelect = document.getElementById('rv-type-filter');
  if (typeSelect) {
    typeSelect.value = _reviewFilters.type || 'all';
    typeSelect.onchange = () => {
      _reviewFilters.type = typeSelect.value;
      renderFilteredReviewsList();
    };
  }

  const searchInput = document.getElementById('rv-search-input');
  const clearBtn = document.getElementById('rv-search-clear');
  if (searchInput) {
    searchInput.value = _reviewFilters.query || '';
    searchInput.oninput = () => {
      _reviewFilters.query = searchInput.value.trim().toLowerCase();
      if (clearBtn) clearBtn.style.display = _reviewFilters.query ? 'block' : 'none';
      renderFilteredReviewsList();
    };
  }
  if (clearBtn) {
    clearBtn.onclick = () => {
      if (searchInput) searchInput.value = '';
      _reviewFilters.query = '';
      clearBtn.style.display = 'none';
      renderFilteredReviewsList();
    };
  }
}

function setStarFilter(st) {
  _reviewFilters.stars = String(st);
  document.querySelectorAll('.rv-filter-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.stars === String(st));
  });
  renderFilteredReviewsList();
}

function renderFilteredReviewsList() {
  const listEl = document.getElementById('reviews-list');
  if (!listEl) return;

  const reviews = STATE.reviews || [];
  let filtered = reviews.filter(r => {
    // Star filter
    if (_reviewFilters.stars !== 'all') {
      if (_reviewFilters.stars === '1-2') {
        if (r.stars > 2) return false;
      } else if (String(r.stars) !== _reviewFilters.stars) {
        return false;
      }
    }
    // Type filter
    if (_reviewFilters.type !== 'all') {
      if (r.type !== _reviewFilters.type) return false;
    }
    // Search query
    if (_reviewFilters.query) {
      const q = _reviewFilters.query;
      const titleMatch = (r.title || '').toLowerCase().includes(q);
      const textMatch  = (r.text || '').toLowerCase().includes(q);
      const nameMatch  = (r.guestName || '').toLowerCase().includes(q);
      const tagMatch   = (r.tags || []).some(t => t.toLowerCase().includes(q));
      const roomMatch  = `room ${r.roomId}`.includes(q) || (r.roomTypeName || '').toLowerCase().includes(q);
      if (!titleMatch && !textMatch && !nameMatch && !tagMatch && !roomMatch) {
        return false;
      }
    }
    return true;
  });

  if (!filtered.length) {
    listEl.innerHTML = `
      <div class="rv-empty-filter">
        <div style="font-size:1.8rem;margin-bottom:var(--s2);">🔍</div>
        <div style="font-family:var(--serif);font-weight:600;font-size:1rem;color:var(--sepia);">No reviews match your filters</div>
        <div style="font-size:.82rem;color:var(--faded);margin-top:var(--s1);">Try clearing the search term or switching to "All Stars".</div>
        <button class="gcf-btn gcf-secondary" style="margin-top:var(--s3);padding:var(--s2) var(--s4);font-size:.78rem;" onclick="resetReviewFilters()">Reset Filters</button>
      </div>`;
    return;
  }

  listEl.innerHTML = '';
  filtered.forEach(r => {
    const def = GT[r.type] || GT.budget;
    const card = document.createElement('div');
    card.className = `rv-card rv-card-${r.stars || 3}`;

    const guestDisplayName = r.guestName || def.name;
    const guestOrigin = r.guestOrigin ? ` · ${r.guestOrigin}` : '';
    const roomLabel = `Room ${r.roomId}${r.roomTypeName ? ' (' + r.roomTypeName + ')' : ''}`;

    const tagsHtml = (r.tags && r.tags.length)
      ? `<div class="rv-tags">${r.tags.map(t => `<span class="rv-tag">${t}</span>`).join('')}</div>`
      : '';

    const categories = r.categories || {};
    const miniScoresHtml = `
      <div class="rv-mini-scores">
        <span class="rv-mini-pill" title="Cleanliness">🧼 Clean ${categories.cleanliness || r.stars || 4}★</span>
        <span class="rv-mini-pill" title="Food & Dining">🍳 Food ${categories.food || r.stars || 4}★</span>
        <span class="rv-mini-pill" title="Service">🌿 Service ${categories.service || r.stars || 4}★</span>
        <span class="rv-mini-pill" title="Comfort">🛏 Comfort ${categories.comfort || r.stars || 4}★</span>
      </div>
    `;

    // Ana's response section
    let responseHtml = '';
    if (r.anaResponse && r.anaResponse.text) {
      responseHtml = `
        <div class="rv-ana-reply">
          <div class="rv-reply-header">
            <div class="rv-reply-avatar-wrapper">
              <img src="attached_assets/new/ana_neutral_1.png" alt="Ana" class="rv-reply-avatar">
            </div>
            <div class="rv-reply-meta">
              <span class="rv-reply-author">Ana (Owner &amp; Host)</span>
              <span class="rv-reply-day">Day ${r.anaResponse.day || r.day}</span>
              ${r.anaResponse.custom ? '<span class="rv-custom-badge">Personal reply</span>' : ''}
            </div>
            <button class="rv-reply-edit-btn" onclick="openReplyModal(${r.id})">✏️ Edit</button>
          </div>
          <div class="rv-reply-body">&ldquo;${r.anaResponse.text}&rdquo;</div>
        </div>
      `;
    } else {
      responseHtml = `
        <div class="rv-no-reply">
          <button class="rv-reply-action-btn" onclick="openReplyModal(${r.id})">
            💬 Reply as Ana (+2 Trust)
          </button>
        </div>
      `;
    }

    card.innerHTML = `
      <div class="rv-card-header">
        <div class="rv-avatar rv-avatar-${r.type}">${renderSpecialPortrait(def)}</div>
        <div class="rv-meta">
          <div class="rv-guest-name">
            ${guestDisplayName}
            <span class="rv-origin-tag">${guestOrigin}</span>
          </div>
          <div class="rv-stay-details">
            <span>🗓 Day ${r.day}</span>
            <span>📍 ${roomLabel}</span>
            <span class="rv-verified">✓ Verified Stay</span>
          </div>
        </div>
        <div class="rv-stars-wrapper">
          <div class="rv-stars-gold">${renderStarsHtml(r.stars || 3, 5)}</div>
          <span class="rv-score-badge">${(r.stars || 3).toFixed(1)} / 5.0</span>
        </div>
      </div>

      ${r.title ? `<div class="rv-title">&ldquo;${r.title}&rdquo;</div>` : ''}

      <div class="rv-text">${r.text}</div>

      ${tagsHtml}

      ${miniScoresHtml}

      ${responseHtml}

      <div class="rv-footer">
        <div class="rv-footer-left">
          <button class="rv-helpful-btn ${r._voted ? 'voted' : ''}" onclick="toggleHelpfulReview(${r.id})">
            👍 Helpful <span class="rv-helpful-count">(${r.helpful || 0})</span>
          </button>
        </div>
        <div class="rv-footer-right">
          <span class="rv-sat-badge" style="background:${satCol(r.sat)}18;color:${satCol(r.sat)};border:1px solid ${satCol(r.sat)}40">
            ${r.sat}% happy at departure
          </span>
        </div>
      </div>
    `;

    listEl.appendChild(card);
  });
}

function resetReviewFilters() {
  _reviewFilters = { stars: 'all', type: 'all', query: '' };
  const typeSelect = document.getElementById('rv-type-filter');
  if (typeSelect) typeSelect.value = 'all';
  const searchInput = document.getElementById('rv-search-input');
  if (searchInput) searchInput.value = '';
  document.querySelectorAll('.rv-filter-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.stars === 'all');
  });
  renderFilteredReviewsList();
}

function renderStarsHtml(count, max = 5) {
  let s = '';
  for (let i = 1; i <= max; i++) {
    s += i <= count ? '★' : '☆';
  }
  return s;
}

function updateReviewsBadge() {
  const btn = document.getElementById('reviews-tab-btn');
  if (!btn) return;
  const reviews = STATE.reviews || [];
  if (!reviews.length) { btn.textContent = '⭐ Reviews'; return; }
  const avg = (reviews.reduce((s, r) => s + (r.stars || 3), 0) / reviews.length).toFixed(1);
  const color = +avg >= 4.2 ? 'var(--leaf)' : +avg >= 3.2 ? 'var(--gold)' : 'var(--danger)';
  btn.innerHTML = `⭐ Reviews <span style="background:${color};color:#fff;border-radius:999px;padding:1px 7px;font-size:.72rem;font-weight:700;margin-left:4px">${avg}★</span>`;
}

/* ── REPLY MODAL ─────────────────────────────────────── */
function openReplyModal(reviewId) {
  const reviews = STATE.reviews || [];
  const review = reviews.find(r => r.id === reviewId);
  if (!review) return;

  const def = GT[review.type] || GT.budget;
  const guestName = review.guestName || def.name;

  openModal(`💬 Reply to ${guestName}`, body => {
    const wrap = document.createElement('div');
    wrap.style.cssText = 'display:flex;flex-direction:column;gap:var(--s4);';

    // Quote preview
    const preview = document.createElement('div');
    preview.style.cssText = 'background:var(--parchment);padding:var(--s3) var(--s4);border-radius:var(--r2);border-left:3px solid var(--gold);font-size:.84rem;color:var(--sepia);';
    preview.innerHTML = `
      <div style="font-weight:700;margin-bottom:2px;">${renderStarsHtml(review.stars || 3, 5)} ${review.title ? '&ldquo;' + review.title + '&rdquo;' : ''}</div>
      <div style="font-style:italic;line-height:1.5;">&ldquo;${review.text.length > 180 ? review.text.substring(0, 180) + '...' : review.text}&rdquo;</div>
    `;
    wrap.appendChild(preview);

    // Quick templates title
    const tmplTitle = document.createElement('div');
    tmplTitle.style.cssText = 'font-size:.75rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--faded);';
    tmplTitle.textContent = 'Choose a thoughtful Ana response:';
    wrap.appendChild(tmplTitle);

    // Pre-composed response options based on review sentiment
    let options = [];
    if (review.stars >= 4) {
      options = [
        `Obrigada de coração, ${guestName}! Having you share our sanctuary brought so much light. You have a home here in the jungle anytime! 🌿 — Ana`,
        `Muito obrigada, ${guestName}! I am thrilled that you felt the love we pour into every detail. Save room for more pão de queijo on your next visit! 💚 — Ana`,
        `Reading your kind words made my whole day! Thank you for embracing our B&B with such warmth. Safe travels! ✨ — Ana`
      ];
    } else if (review.stars === 3) {
      options = [
        `Thank you for your honest feedback, ${guestName}. We truly appreciate your suggestions and are already working on refining our upkeep. Wishing you safe travels! ☕ — Ana`,
        `Obrigada, ${guestName}. Every critique helps us grow. We are addressing these rough edges directly so our guests enjoy a seamless stay. Warm regards, — Ana`,
        `We appreciate your stay and your candid thoughts, ${guestName}. We are taking notes and hope to welcome you back for a five-star experience! 🌿 — Ana`
      ];
    } else {
      options = [
        `Dear ${guestName}, I am deeply sorry that your stay fell short. This is not the standard we strive for at the B&B. We are already addressing these issues directly. Desculpe! 💛 — Ana`,
        `Thank you for bringing these concerns to light, ${guestName}. I sincerely apologize for the frustration you experienced. We are taking immediate steps to rectify this. — Ana`,
        `I am truly heartbroken to read this, ${guestName}. Please accept my personal apology. We take your words as an urgent wake-up call to do better. — Ana`
      ];
    }

    const tmplList = document.createElement('div');
    tmplList.style.cssText = 'display:flex;flex-direction:column;gap:var(--s2);';

    const textInput = document.createElement('textarea');
    textInput.className = 'rv-modal-textarea';
    textInput.rows = 3;
    textInput.value = review.anaResponse ? review.anaResponse.text : options[0];
    textInput.placeholder = 'Or type your own personal reply...';

    options.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.className = 'rv-modal-opt-btn';
      btn.innerHTML = `<span style="color:var(--leaf);font-weight:bold;">#${idx+1}</span> ${opt}`;
      btn.onclick = () => {
        textInput.value = opt;
      };
      tmplList.appendChild(btn);
    });
    wrap.appendChild(tmplList);

    // Textarea label
    const customLabel = document.createElement('div');
    customLabel.style.cssText = 'font-size:.75rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--faded);margin-top:var(--s2);';
    customLabel.textContent = 'Custom Message (editable):';
    wrap.appendChild(customLabel);
    wrap.appendChild(textInput);

    // Perks note
    const perkNote = document.createElement('div');
    perkNote.style.cssText = 'font-size:.75rem;color:var(--leaf);background:rgba(64,145,108,.1);padding:var(--s2) var(--s3);border-radius:var(--r1);border-left:3px solid var(--leaf);';
    perkNote.innerHTML = `🌟 <strong>Host Benefit:</strong> Replying to guest reviews builds Ana's trust (+2 Trust) and elevates our local B&B reputation!`;
    wrap.appendChild(perkNote);

    // Action buttons
    const actions = document.createElement('div');
    actions.style.cssText = 'display:flex;justify-content:flex-end;gap:var(--s3);margin-top:var(--s3);';

    const cancelBtn = document.createElement('button');
    cancelBtn.className = 'gcf-btn gcf-secondary';
    cancelBtn.textContent = 'Cancel';
    cancelBtn.onclick = closeModal;

    const sendBtn = document.createElement('button');
    sendBtn.className = 'gcf-btn gcf-primary';
    sendBtn.textContent = 'Post Response as Ana 🌿';
    sendBtn.onclick = () => {
      const val = textInput.value.trim();
      if (!val) {
        showToast('Please enter a response message.');
        return;
      }
      replyToReview(review.id, val);
      closeModal();
    };

    actions.appendChild(cancelBtn);
    actions.appendChild(sendBtn);
    wrap.appendChild(actions);

    body.appendChild(wrap);
  });
}

/* ═══════════════════════════════════════════════════════════
   SPECIAL VIP STORYLINE GUESTS MODALS
═══════════════════════════════════════════════════════════ */

function showSpecialInquiryModal(targetDef) {
  if (!targetDef || !targetDef.inquiryLetter) return;
  const inq = targetDef.inquiryLetter;

  openModal('✉️ Special Reservation Inquiry', body => {
    const wrap = document.createElement('div');
    wrap.className = 'inquiry-modal-wrap';

    wrap.innerHTML = `
      <div class="inquiry-stamp-row">
        <div class="inquiry-stamp">
          <span class="stamp-flag">🇧🇷</span>
          <span class="stamp-text">CORREIOS DO BRASIL · VIA POSTAL</span>
        </div>
        <div class="inquiry-date">${inq.dateText || 'Express Courier'} · Day ${STATE.day}</div>
      </div>
      <div class="inquiry-meta">
        <div class="inquiry-sender"><strong>From:</strong> ${inq.from} <span class="inquiry-origin">(${inq.origin})</span></div>
        <div class="inquiry-subject"><strong>Subject:</strong> ${inq.subject}</div>
      </div>
      <div class="inquiry-letter-card">
        ${inq.text.split('\n\n').map(p => `<p class="inquiry-letter-p">${p.replace(/\n/g, '<br>')}</p>`).join('')}
      </div>
      <div class="inquiry-requirements-card">
        <div class="inq-req-title">📋 Requested Accommodations:</div>
        <ul class="inq-req-list">
          ${inq.requirementsSummary.map(r => `<li><span class="bullet">✦</span> ${r}</li>`).join('')}
        </ul>
        <div class="inq-stay-terms">
          <span>🗓 Stay Length: <strong>${targetDef.dur} Days</strong></span>
          <span>💰 Daily Rate: <strong>${fmtR(targetDef.dailyPay)} / night</strong></span>
        </div>
      </div>
      <div class="inquiry-actions">
        <button id="btn-inquiry-decline" class="gcf-btn gcf-secondary" style="padding:var(--s3) var(--s4);">Politely Decline (Maybe Later)</button>
        <button id="btn-inquiry-accept" class="gcf-btn gcf-primary" style="padding:var(--s3) var(--s5);background:var(--red-dress);border-color:var(--gold-folk);">✦ Accept Reservation &amp; Prepare Room ✦</button>
      </div>
    `;

    body.appendChild(wrap);

    wrap.querySelector('#btn-inquiry-decline').addEventListener('click', () => {
      declineSpecialInquiry();
      closeModal();
      renderAll();
    });

    wrap.querySelector('#btn-inquiry-accept').addEventListener('click', () => {
      if (acceptSpecialInquiry(targetDef.id)) {
        closeModal();
        renderAll();
      }
    });
  });
}

function openSpecialStoryModal(guestId) {
  const guest = STATE.guests.find(g => g.id === guestId);
  if (!guest || !guest.isSpecial) return;
  const def = (typeof SPECIAL_GUESTS_DEF !== 'undefined') ? SPECIAL_GUESTS_DEF[guest.specialDefId] : null;
  if (!def) return;
  const chapter = def.storyChapters.find(c => c.step === guest.storyStep);
  if (!chapter) return;

  openModal(`📖 ${def.name} — Chapter ${chapter.step}: ${chapter.title}`, body => {
    const wrap = document.createElement('div');
    wrap.className = 'story-modal-wrap';

    wrap.innerHTML = `
      <div class="story-header-card">
        <div class="story-avatar">${renderSpecialPortrait(def)}</div>
        <div class="story-header-info">
          <div class="story-vip-tag">⭐ STORY CHAPTER ${chapter.step} OF 3</div>
          <div class="story-name">${def.name}</div>
          <div class="story-chap-title">${chapter.title}</div>
        </div>
      </div>

      <div class="story-scene-card">
        <p class="story-intro-text">${chapter.intro}</p>
        <div class="story-quote-box">
          <div class="story-quote-author">${def.name.split(' ')[0]} says:</div>
          <p class="story-quote-body">${chapter.guestQuote}</p>
        </div>
      </div>

      <div class="story-prompt-label">How does Ana respond?</div>
      <div class="story-choices-list" id="story-choices-container">
        ${chapter.anaChoices.map((choice, i) => `
          <button class="story-choice-card" data-idx="${i}">
            <div class="sc-top">
              <span class="sc-label">✦ ${choice.label}</span>
              <span class="sc-effect">${choice.effect}</span>
            </div>
            <div class="sc-text">"${choice.text}"</div>
          </button>
        `).join('')}
      </div>
      <div id="story-outcome-container" style="display:none;"></div>
    `;

    body.appendChild(wrap);

    wrap.querySelectorAll('.story-choice-card').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const idx = parseInt(e.currentTarget.dataset.idx, 10);
        const result = progressStoryChapter(guest, idx);
        if (!result) return;

        // Hide choices, show outcome
        wrap.querySelector('#story-choices-container').style.display = 'none';
        const outcome = wrap.querySelector('#story-outcome-container');
        outcome.style.display = 'block';
        outcome.innerHTML = `
          <div class="story-outcome-card">
            <div class="soc-quote-box">
              <div class="soc-author">Ana says:</div>
              <p class="soc-text">"${result.choice.text}"</p>
            </div>
            <div class="soc-reaction-box">
              <div class="soc-reaction-title">💛 Emotional Connection:</div>
              <p class="soc-reaction-text">${result.reaction}</p>
            </div>
            <div class="soc-reward-pill">✨ ${result.choice.effect}</div>
            <button class="gcf-btn gcf-primary" id="btn-story-continue" style="width:100%;padding:var(--s3);margin-top:var(--s4);background:var(--emerald-skin);font-size:0.85rem;">
              ✦ Continue with Ana ✦
            </button>
          </div>
        `;

        outcome.querySelector('#btn-story-continue').addEventListener('click', () => {
          closeModal();
          renderAll();
        });
      });
    });
  });
}

function showSpecialGuestDepartureModal(depResult) {
  if (!depResult) return;
  const { def, farewell, totalPay, isHappy, keepsake, perk, review } = depResult;
  const guestDef = def;

  openModal(`💖 A Memorable Farewell: ${guestDef.name}`, body => {
    const wrap = document.createElement('div');
    wrap.className = 'departure-modal-wrap';

    wrap.innerHTML = `
      <div class="dep-hero-card">
        <div class="dep-hero-icon">${renderSpecialPortrait(guestDef)}</div>
        <div class="dep-hero-info">
          <div class="dep-hero-tag">💖 FULFILLED JOURNEY</div>
          <div class="dep-hero-name">${guestDef.name}</div>
          <div class="dep-hero-sub">${guestDef.title} · ${guestDef.origin}</div>
        </div>
      </div>

      <div class="dep-story-card">
        <p class="dep-farewell-text">${farewell.text}</p>
        <div class="dep-quote-box">
          <p class="dep-quote-body">${farewell.quote}</p>
        </div>
      </div>

      ${keepsake ? `
        <div class="dep-keepsake-unlocked">
          <div class="dku-header">🎁 Pousada Keepsake Unlocked!</div>
          <div class="dku-body">
            <div class="dku-icon">${renderKeepsakeVisual(keepsake)}</div>
            <div class="dku-details">
              <div class="dku-name">${keepsake.name}</div>
              <div class="dku-desc">${keepsake.desc}</div>
              <div class="dku-benefit">✨ <strong>Permanent Benefit:</strong> ${keepsake.benefit}</div>
            </div>
          </div>
        </div>
      ` : ''}

      ${review ? `
        <div class="dep-review-preview">
          <div class="drp-header">⭐ Bespoke Review Posted to Board:</div>
          <div class="drp-stars">${'⭐'.repeat(review.stars)}</div>
          <div class="drp-title">"${review.title}"</div>
          <div class="drp-text">${review.text}</div>
        </div>
      ` : ''}

      <div class="dep-earnings-row">
        <span>💰 Total Received (Stays + Generous Tip):</span>
        <span class="dep-earnings-val">${fmtR(totalPay)}</span>
      </div>

      <button id="btn-dep-close" class="gcf-btn gcf-primary" style="width:100%;padding:var(--s3);margin-top:var(--s4);background:var(--red-dress);font-size:0.88rem;">
        ✦ Farewell with Gratitude &amp; Blessings ✦
      </button>
    `;

    body.appendChild(wrap);

    wrap.querySelector('#btn-dep-close').addEventListener('click', () => {
      closeModal();
      showToast(`💖 Keepsake added to Pousada Treasures!`);
      renderAll();
    });
  });
}

/* ── ANA IDLE CHECK-IN MODAL ─────────────────────────── */
function showIdleCheckInModal() {
  if (!ANA_IDLE_CHECKINS || !ANA_IDLE_CHECKINS.length) return;
  let idx = rand(0, ANA_IDLE_CHECKINS.length - 1);
  if (ANA_IDLE_CHECKINS.length > 1 && idx === _lastIdleIdx) {
    idx = (idx + 1) % ANA_IDLE_CHECKINS.length;
  }
  _lastIdleIdx = idx;
  const checkIn = ANA_IDLE_CHECKINS[idx];

  openModal('🌿 Ana Checks In', body => {
    const wrap = document.createElement('div');
    wrap.className = 'idle-checkin-wrap';

    const header = document.createElement('div');
    header.className = 'idle-ana-header';
    header.innerHTML = `
      <div class="idle-ana-portrait">
        <img src="${checkIn.sprite}" alt="Ana checking in" />
      </div>
      <div class="idle-ana-bubble">
        <div class="idle-ana-tag">A quiet moment on the veranda</div>
        <p class="idle-ana-greeting">"${checkIn.greeting(STATE)}"</p>
      </div>
    `;
    wrap.appendChild(header);

    const choicesDiv = document.createElement('div');
    choicesDiv.className = 'idle-choices';

    checkIn.choices.forEach(ch => {
      const btn = document.createElement('button');
      btn.className = 'reply-btn idle-choice-btn';
      btn.textContent = ch.label;
      btn.addEventListener('click', () => {
        if (ch.openFullChat) {
          closeModal();
          openChat();
          return;
        }
        if (ch.mood)   STATE.ana.mood   = clamp(STATE.ana.mood   + ch.mood,   0, 100);
        if (ch.stress) STATE.ana.stress = clamp(STATE.ana.stress + ch.stress, 0, 100);
        if (ch.trust)  STATE.ana.trust  = (STATE.ana.trust || 0) + ch.trust;

        const replyText = ch.reply(STATE);
        anaSpeak(replyText);
        updateAnaSidebar();

        choicesDiv.style.display = 'none';

        const replyBox = document.createElement('div');
        replyBox.className = 'idle-reply-box';
        replyBox.innerHTML = `
          <div class="idle-reply-quote">"${replyText}"</div>
          <div class="idle-reply-note">Ana smiled and appreciated you checking in. 🌿</div>
          <button id="btn-idle-done" class="gcf-btn gcf-primary" style="width:100%;margin-top:var(--s3);padding:var(--s2) var(--s3);">
            Back to the Pousada 🌿
          </button>
        `;
        wrap.appendChild(replyBox);
        replyBox.querySelector('#btn-idle-done').addEventListener('click', closeModal);
      });
      choicesDiv.appendChild(btn);
    });

    wrap.appendChild(choicesDiv);
    body.appendChild(wrap);
  });
}

/* ── SPECIAL ARTWORK HELPERS (WITH EMOJI FALLBACK) ──── */
function renderSpecialPortrait(def) {
  if (!def) return '✨';
  if (def.portrait) {
    return `<img src="${def.portrait}" alt="${def.name || 'Guest'}" class="special-portrait-img" onerror="this.style.display='none';this.nextElementSibling.style.display='inline-flex';"><span class="special-portrait-fallback" style="display:none">${def.icon || '✨'}</span>`;
  }
  return def.icon || '✨';
}

function renderKeepsakeVisual(k) {
  if (!k) return '🎁';
  if (k.keepsakeImg) {
    return `<img src="${k.keepsakeImg}" alt="${k.name || 'Keepsake'}" class="keepsake-art-img" onerror="this.style.display='none';this.nextElementSibling.style.display='inline-flex';"><span class="keepsake-art-fallback" style="display:none">${k.icon || '🎁'}</span>`;
  }
  return k.icon || '🎁';
}

/* ── NEW GAME WELCOME MODAL ──────────────────────────── */
function showNewGameWelcomeModal() {
  openModal('🌿 Bem-vindo to Ana\'s B&B!', body => {
    const wrap = document.createElement('div');
    wrap.className = 'welcome-modal-wrap';
    wrap.innerHTML = `
      <div class="welcome-logo-banner">
        <img src="attached_assets/anas_bb_logo.png" alt="Ana's B&amp;B" class="welcome-logo-img" />
      </div>

      <div class="welcome-ana-card">
        <div class="welcome-ana-portrait">
          <img src="attached_assets/new/ana_happy_1.png" alt="Ana smiling warmly" />
        </div>
        <div class="welcome-ana-speech">
          <div class="idle-ana-tag">A Warm Welcome from Ana</div>
          <p class="welcome-ana-text">
            "Oi, querida! I'm so glad you're finally here! With my husband away handling supplies and errands in town so often, keeping our little rainforest pousada running takes more than just one pair of hands."
          </p>
          <p class="welcome-ana-text" style="margin-top:var(--s2);">
            "You're here to help me and my husband manage the B&amp;B — welcoming guests from all over Brazil and beyond, keeping our rooms cosy and spotless, cooking fresh pão de queijo and regional dishes, and keeping an eye on our treasury and garden. Take a breath, look around, and let's make this place shine together!"
          </p>
        </div>
      </div>

      <button id="btn-welcome-start" class="gcf-btn gcf-primary" style="width:100%;padding:var(--s3);background:var(--emerald-skin);font-size:0.92rem;">
        ✦ Let's Manage the B&amp;B Together! 🌿 ✦
      </button>
    `;
    body.appendChild(wrap);

    wrap.querySelector('#btn-welcome-start').addEventListener('click', () => {
      closeModal();
      anaSpeak('Welcome aboard! Our first two guests have already arrived — let\'s take good care of them! 🌿');
    });
  });
}
