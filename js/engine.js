/* ═══════════════════════════════════════════════════════
   engine.js  —  Day logic, arrivals, challenges, events
═══════════════════════════════════════════════════════ */

/* ── GUEST CREATION ──────────────────────────────────── */
function createGuest(type) {
  const def = GT[type];
  const dur = rand(def.stays[0], def.stays[1]);

  // Pick best available room type for guest preference, fallback to any free
  const free = freeRooms();
  if (!free.length) return null;
  const preferred = free.find(r => def.preferredRooms?.includes(r.type)) || free[0];

  let sat = def.baseSat + rand(-8, 12);
  const roomDef = ROOM_TYPES[preferred.type];
  sat += roomDef.satBonus || 0;
  if (STATE.upgrades.pool)              sat += 15;
  if (STATE.upgrades.breakfast_upgrade) sat += 10;
  if (type === 'culture' && STATE.upgrades.garden)  sat += 10;
  if (type === 'culture' && STATE.upgrades.library) sat += 8;
  if (type === 'business' && STATE.services.airport_transfer) sat += 5;
  if (STATE.services.bike_rental) sat += 5;
  if (type === 'honeymoon' && STATE.upgrades.spa_room) sat += 20;
  sat = clamp(sat, 10, 100);

  const reqPool = def.requests;
  const request = Math.random() < 0.72
    ? { ...reqPool[rand(0, reqPool.length - 1)], resolved: false }
    : null;

  STATE.guestId++;
  STATE.stats.totalGuests++;

  return {
    id: STATE.guestId,
    type,
    roomId: preferred.id,
    dur,
    daysLeft: dur,
    sat,
    request,
    active: true,
  };
}

/* ── DAY ADVANCE ─────────────────────────────────────── */
function advanceDay() {
  STATE.day++;
  STATE.stats.daysPlayed++;
  STATE.weather = WEATHERS[rand(0, WEATHERS.length - 1)];
  if (STATE.day % 90 === 0) STATE.season++;

  // Tick event cooldowns
  Object.keys(STATE.eventCooldowns).forEach(id => {
    STATE.eventCooldowns[id] = Math.max(0, STATE.eventCooldowns[id] - 1);
  });

  // Process departures
  STATE.guests.filter(g => g.active && g.daysLeft <= 1).forEach(g => {
    processDeparture(g);
  });

  // Tick remaining guests
  STATE.guests.filter(g => g.active).forEach(g => {
    g.daysLeft--;
    const avgF = (STATE.facilities.clean + STATE.facilities.comfort + STATE.facilities.amenities) / 3;
    const drift = avgF > 75 ? +1 : avgF < 50 ? -2 : -1;
    g.sat = clamp(g.sat + drift, 0, 100);
    // Pantry: toiletries per occupied room
    consumePantry('toiletries', 1);
  });

  // New arrivals
  const maxArrivals = Math.min(freeRooms().length, rand(0, 3));
  const types = Object.keys(GT);
  for (let i = 0; i < maxArrivals; i++) {
    if (!freeRooms().length) break;
    const type = types[rand(0, types.length - 1)];
    const g = createGuest(type);
    if (g) {
      STATE.guests.push(g);
      addLog(`Room ${g.roomId}: ${GT[g.type].name} arrived 🏡`, 'good');
    }
  }

  // Daily pantry use
  const occ = activeGuests().length;
  Object.entries(CONSUMABLES_DEF).forEach(([k, def]) => {
    const use = Math.ceil(def.dailyUse * Math.max(1, occ * 0.7));
    consumePantry(k, use);
  });

  // Facility decay
  STATE.facilities.clean    = clamp(STATE.facilities.clean - rand(1, 3), 0, 100);
  STATE.facilities.comfort  = clamp(STATE.facilities.comfort - 1, 0, 100);
  STATE.facilities.amenities = clamp(STATE.facilities.amenities - 1, 0, 100);

  // Passive income (bar upgrade)
  if (STATE.upgrades.bar) {
    STATE.bank += 40;
    STATE.weekRevenue += 40;
  }

  // Daily expenses
  STATE.bank = clamp(STATE.bank - STATE.dailyExpenses, 0, Infinity);

  // Ana passive shifts
  const n = activeGuests().length;
  const stressDelta = n > 5 ? 5 : n > 3 ? 3 : 1;
  const energyDelta = -(n > 3 ? 8 : 5);
  const moodDelta   = n === 0 ? 2 : STATE.ana.stress > 60 ? -3 : +1;
  STATE.ana.stress = clamp(STATE.ana.stress + stressDelta, 0, 100);
  STATE.ana.energy = clamp(STATE.ana.energy + energyDelta, 0, 100);
  STATE.ana.mood   = clamp(STATE.ana.mood   + moodDelta,   0, 100);
  if (STATE.upgrades.hammock) STATE.ana.mood = clamp(STATE.ana.mood + 1, 0, 100);

  // Weekly reset
  if (STATE.day % 7 === 0) STATE.weekRevenue = 0;

  // Random challenge (15% chance per day if no active challenge)
  if (!STATE.activeChallenge && Math.random() < 0.15) {
    const eligible = CHALLENGES.filter(c => c.id !== (STATE._lastChallenge));
    STATE.activeChallenge = eligible[rand(0, eligible.length - 1)];
  }

  return maxArrivals;
}

function processDeparture(g) {
  const def  = GT[g.type];
  const room = STATE.rooms.find(r => r.id === g.roomId);
  const roomDef = ROOM_TYPES[room?.type || 'standard'];

  let pay = def.basePay * g.dur * roomDef.basePay;
  if (STATE.upgrades.wifi && g.type === 'business')          pay *= 1.2;
  if (STATE.upgrades.garden && g.type === 'culture')         pay *= 1.15;
  if (STATE.upgrades.library && g.type === 'culture')        pay *= 1.1;
  if (STATE.services.airport_transfer && g.type === 'business') pay *= 1.1;
  if (STATE.upgrades.spa_room && g.type === 'honeymoon')     pay *= 1.3;
  pay = Math.round(pay);

  STATE.bank += pay;
  STATE.weekRevenue += pay;
  STATE.stats.totalRevenue += pay;

  if (g.sat >= 80)     STATE.reputation = clamp(STATE.reputation + 0.2, 1, 5);
  else if (g.sat < 45) STATE.reputation = clamp(STATE.reputation - 0.15, 1, 5);

  const type = g.sat >= 70 ? 'good' : g.sat < 45 ? 'bad' : 'warn';
  addLog(`Room ${g.roomId} checked out: ${def.name} · ${fmtR(pay)} · ${g.sat}% happy`, type);
  g.active = false;
}

/* ── EVENTS ──────────────────────────────────────────── */
function hostEvent(eventDef) {
  const guests = activeGuests();

  if (guests.length < eventDef.guestMin) {
    showToast(`Need at least ${eventDef.guestMin} guest${eventDef.guestMin > 1 ? 's' : ''} for this event.`);
    return false;
  }
  if (STATE.bank < eventDef.cost) {
    showToast(`Not enough funds. This event costs ${fmtR(eventDef.cost)}.`);
    return false;
  }
  if (STATE.ana.energy < eventDef.energyCost) {
    showToast(`Ana doesn't have enough energy right now.`);
    return false;
  }
  const coolLeft = STATE.eventCooldowns[eventDef.id] || 0;
  if (coolLeft > 0) {
    showToast(`${eventDef.name} is on cooldown for ${coolLeft} more day${coolLeft > 1 ? 's' : ''}.`);
    return false;
  }

  // Check consumables
  if (eventDef.consumables) {
    for (const [key, qty] of Object.entries(eventDef.consumables)) {
      if ((STATE.pantry[key] || 0) < qty) {
        showToast(`Not enough ${CONSUMABLES_DEF[key].name} in the pantry.`);
        return false;
      }
    }
    for (const [key, qty] of Object.entries(eventDef.consumables)) {
      consumePantry(key, qty);
    }
  }

  STATE.bank -= eventDef.cost;
  STATE.ana.energy = clamp(STATE.ana.energy - eventDef.energyCost, 0, 100);
  STATE.ana.mood   = clamp(STATE.ana.mood + (eventDef.anaMood || 0), 0, 100);
  STATE.reputation = clamp(STATE.reputation + (eventDef.reputationBoost || 0), 1, 5);
  STATE.eventCooldowns[eventDef.id] = eventDef.cooldown;
  STATE.stats.eventsHosted++;

  // Apply satisfaction bonuses
  guests.forEach(g => {
    const bonus = eventDef.satBonus[g.type] ?? eventDef.satBonus.all ?? 0;
    g.sat = clamp(g.sat + bonus, 0, 100);
  });

  setAnaSprite(eventDef.anaSprite || 'party');
  addLog(`Event: ${eventDef.name} 🎉 All guests attended!`, 'good');

  return true;
}

/* ── CHALLENGE RESOLUTION ────────────────────────────── */
function resolveChallenge(optIdx) {
  const ch  = STATE.activeChallenge;
  const opt = ch.options[optIdx];

  if (opt.cost > 0 && STATE.bank < opt.cost) {
    showToast('Not enough funds for that option.');
    return;
  }

  if (opt.cost)          STATE.bank         = clamp(STATE.bank - opt.cost, 0, Infinity);
  if (opt.facilityHit)   Object.entries(opt.facilityHit).forEach(([k,v]) => { STATE.facilities[k] = clamp(STATE.facilities[k] + v, 0, 100); });
  if (opt.reputationHit) STATE.reputation   = clamp(STATE.reputation + opt.reputationHit, 1, 5);
  if (opt.anaStress)     STATE.ana.stress   = clamp(STATE.ana.stress + opt.anaStress, 0, 100);
  if (opt.anaEnergy)     STATE.ana.energy   = clamp(STATE.ana.energy + opt.anaEnergy, 0, 100);
  if (opt.anaMood)       STATE.ana.mood     = clamp(STATE.ana.mood + opt.anaMood, 0, 100);
  if (opt.pantryBoost)   Object.entries(opt.pantryBoost).forEach(([k,v]) => restockPantry(k, v));
  if (opt.pantryHit)     Object.entries(opt.pantryHit).forEach(([k,v]) => consumePantry(k, Math.abs(v)));

  // Guest satisfaction impact from challenge
  if (opt.sat) {
    activeGuests().forEach(g => { g.sat = clamp(g.sat + opt.sat, 0, 100); });
  }

  STATE.stats.challengesSolved++;
  STATE._lastChallenge = ch.id;
  STATE.activeChallenge = null;

  addLog(`Challenge: ${ch.title} — "${opt.label}"`, opt.cost > 150 ? 'warn' : 'good');
}

/* ── ANA ACTIONS ─────────────────────────────────────── */
function doActivity(act) {
  if (act.cost > 0 && STATE.bank < act.cost) {
    showToast('Not enough funds for this activity.');
    return false;
  }
  if (act.cost > 0) STATE.bank -= act.cost;

  STATE.ana.energy = clamp(STATE.ana.energy + act.energy, 0, 100);
  STATE.ana.mood   = clamp(STATE.ana.mood   + act.mood,   0, 100);
  STATE.ana.stress = clamp(STATE.ana.stress + act.stress, 0, 100);

  if (act.id === 'garden') {
    STATE.facilities.clean    = clamp(STATE.facilities.clean + 3, 0, 100);
    STATE.facilities.amenities = clamp(STATE.facilities.amenities + 2, 0, 100);
  }
  if (act.consumable && act.qty < 0) {
    consumePantry(act.consumable, Math.abs(act.qty));
  }
  if (act.restockAll) {
    Object.keys(CONSUMABLES_DEF).forEach(k => restockPantry(k, act.restockAll));
  }

  setAnaSprite(act.sprite);
  addLog(`Ana: ${act.name} 🌿`, 'good');
  return true;
}

function giveRestDay() {
  const cost = 150;
  if (STATE.bank < cost) {
    showToast(`A rest day costs ${fmtR(cost)} for staff cover.`);
    return false;
  }
  STATE.bank -= cost;
  STATE.ana.energy = clamp(STATE.ana.energy + 35, 0, 100);
  STATE.ana.mood   = clamp(STATE.ana.mood   + 20, 0, 100);
  STATE.ana.stress = clamp(STATE.ana.stress - 35, 0, 100);
  setAnaSprite('home');
  addLog("Ana had a full rest day. She's refreshed! 🌿", 'good');
  return true;
}

/* ── PURCHASES ───────────────────────────────────────── */
function purchaseUpgrade(id) {
  const up = UPGRADES_DEF.find(u => u.id === id);
  if (!up || STATE.upgrades[id]) return;
  if (STATE.bank < up.cost) { showToast('Not enough funds.'); return; }
  STATE.bank -= up.cost;
  STATE.upgrades[id] = true;
  if (id === 'hammock') STATE.ana.mood = clamp(STATE.ana.mood + 5, 0, 100);
  addLog(`Upgrade installed: ${up.name} 🎉`, 'good');
  showToast(`🎉 ${up.name} installed!`);
}

function purchaseService(id) {
  const svc = SERVICES_DEF.find(s => s.id === id);
  if (!svc || STATE.services[id]) return;
  if (STATE.bank < svc.cost) { showToast('Not enough funds.'); return; }
  STATE.bank -= svc.cost;
  STATE.services[id] = true;
  addLog(`Service added: ${svc.name} 🎉`, 'good');
  showToast(`🎉 ${svc.name} is now available!`);
}

function purchaseRoomExpansion(id) {
  const exp = ROOM_EXPANSIONS.find(e => e.id === id);
  if (!exp || STATE.rooms.find(r => r.expansionId === id)) return;
  if (STATE.bank < exp.cost) { showToast('Not enough funds.'); return; }
  STATE.bank -= exp.cost;
  const newId = Math.max(...STATE.rooms.map(r => r.id)) + 1;
  STATE.rooms.push({ id: newId, type: exp.roomType, expansionId: id });
  addLog(`New room added: Room ${newId} (${ROOM_TYPES[exp.roomType].name}) 🏡`, 'good');
  showToast(`🏡 Room ${newId} is ready for guests!`);
}

function reorderConsumable(key) {
  const def = CONSUMABLES_DEF[key];
  if (!def) return;
  if (STATE.bank < def.reorderCost) { showToast(`Need ${fmtR(def.reorderCost)} to reorder.`); return; }
  STATE.bank -= def.reorderCost;
  restockPantry(key, def.reorderQty);
  addLog(`Restocked: ${def.name} (+${def.reorderQty} ${def.unit}) 📦`, 'good');
  showToast(`📦 ${def.name} restocked!`);
}

function reorderAll() {
  const needed = Object.entries(STATE.pantry)
    .filter(([k,v]) => v < CONSUMABLES_DEF[k].maxStock * 0.5);
  const totalCost = needed.reduce((s,[k]) => s + CONSUMABLES_DEF[k].reorderCost, 0);
  if (STATE.bank < totalCost) { showToast(`Need ${fmtR(totalCost)} to reorder everything low.`); return; }
  needed.forEach(([k]) => reorderConsumable(k));
  if (needed.length === 0) showToast('Pantry is already well stocked!');
}

/* ── REQUEST RESOLUTION ──────────────────────────────── */
function resolveRequest(guest, optIdx) {
  const opt = guest.request.options[optIdx];
  if (opt.cost > 0 && STATE.bank < opt.cost) {
    showToast('Not enough in the bank right now.');
    return false;
  }
  // Consumable check
  if (opt.consumable && opt.qty > 0) {
    if ((STATE.pantry[opt.consumable] || 0) < opt.qty) {
      showToast(`Not enough ${CONSUMABLES_DEF[opt.consumable].name} in the pantry!`);
      return false;
    }
    consumePantry(opt.consumable, opt.qty);
  }
  if (opt.cost > 0)    STATE.bank      = clamp(STATE.bank - opt.cost, 0, Infinity);
  guest.sat =          clamp(guest.sat + opt.sat, 0, 100);
  if (opt.anaMood)     STATE.ana.mood   = clamp(STATE.ana.mood   + opt.anaMood,   0, 100);
  if (opt.anaEnergy)   STATE.ana.energy = clamp(STATE.ana.energy + opt.anaEnergy, 0, 100);
  guest.request.resolved = true;

  addLog(`Room ${guest.roomId}: "${opt.label}" — guest ${opt.sat > 0 ? 'pleased' : 'grumbled'}.`, opt.sat > 0 ? 'good' : 'bad');
  showToast(opt.sat > 0 ? '✅ Request handled beautifully!' : 'The guest wasn\'t thrilled, but you managed it.');
  return true;
}

function personalService(guest) {
  const opts = {
    tourist:   [{ label:'Arrange a private caipirinha hour',    sat:+22, cost:60 },
                { label:'Leave chocolates on the pillow',       sat:+12, cost:15 }],
    culture:   [{ label:'Leave a handwritten local guide',      sat:+18, cost:0  },
                { label:'Arrange a local craft workshop',       sat:+25, cost:40 }],
    budget:    [{ label:'Share some homemade granola',          sat:+15, cost:0  },
                { label:'Leave fresh flowers in the room',      sat:+12, cost:10 }],
    family:    [{ label:'Set up a movie night in the garden',   sat:+28, cost:30 },
                { label:'Bake cookies with the kids',           sat:+24, cost:20 }],
    business:  [{ label:'Prepare a quiet workspace with coffee',sat:+20, cost:10 },
                { label:'Offer a late checkout',                sat:+18, cost:0  }],
    honeymoon: [{ label:'Leave a love note and rose petals',    sat:+30, cost:20 },
                { label:'Arrange a surprise picnic basket',     sat:+35, cost:50 }],
  };
  const pool = opts[guest.type] || opts.budget;
  const chosen = pool[rand(0, pool.length - 1)];
  if (chosen.cost > 0 && STATE.bank < chosen.cost) { showToast('Not enough funds.'); return; }
  if (chosen.cost > 0) STATE.bank -= chosen.cost;
  guest.sat = clamp(guest.sat + chosen.sat, 0, 100);
  STATE.ana.mood = clamp(STATE.ana.mood + 5, 0, 100);
  addLog(`Room ${guest.roomId}: ${chosen.label} 💛`, 'good');
  showToast(`💛 ${chosen.label}! They'll remember this.`);
}
