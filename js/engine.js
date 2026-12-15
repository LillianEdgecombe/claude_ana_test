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
  
  // Also consider adjacency bonuses when picking preferred room
  let bestRoom = free[0];
  let bestScore = -999;
  
  free.forEach(r => {
    let score = def.preferredRooms?.includes(r.type) ? 10 : 0;
    score += getAdjacencyBonus(r.id, type);
    if (score > bestScore) {
      bestScore = score;
      bestRoom = r;
    }
  });
  const preferred = bestRoom;

  let sat = def.baseSat + rand(-8, 12);
  const roomDef = ROOM_TYPES[preferred.type];
  sat += roomDef.satBonus || 0;
  sat += getAdjacencyBonus(preferred.id, type);
  if (STATE.upgrades.pool)              sat += 15;
  if (STATE.upgrades.breakfast_upgrade) sat += 10;
  if (type === 'culture' && STATE.upgrades.garden)  sat += 10;
  if (type === 'culture' && STATE.upgrades.library) sat += 8;
  if (type === 'business' && STATE.services.airport_transfer) sat += 5;
  if (STATE.services.bike_rental) sat += 5;
  if (type === 'honeymoon' && STATE.upgrades.spa_room) sat += 20;
  if (STATE.staff && STATE.staff.cook) sat += 8; // Mariana's breakfast prep boost!
  if (typeof hasPerk === 'function' && hasPerk('perk_samba_confidence')) sat += 8; // Ana's Samba Charisma!
  if (typeof hasKeepsake === 'function' && hasKeepsake('elena_notebook')) sat += 5; // Elena's gentle memory!
  // Room decoration bonus
  const roomDecor = STATE.roomDecor && STATE.roomDecor[preferred.id] || {};
  Object.keys(roomDecor).forEach(decorId => {
    const decDef = ROOM_DECOR_DEF.find(d => d.id === decorId);
    if (!decDef) return;
    sat += decDef.satBonus;
    if (decDef.preferredTypes.includes(type)) sat += decDef.preferredBonus;
  });
  sat = clamp(sat, 10, 100);

  const reqPool = def.requests;
  const request = Math.random() < 0.72
    ? { ...reqPool[rand(0, reqPool.length - 1)], resolved: false }
    : null;

  const namePool = (typeof GUEST_NAMES !== 'undefined' && GUEST_NAMES[type]) ? GUEST_NAMES[type] : null;
  const picked = namePool ? namePool[rand(0, namePool.length - 1)] : null;
  const guestName = picked ? picked.name : def.name;
  const guestOrigin = picked ? picked.origin : 'Brazil';

  STATE.guestId++;
  STATE.stats.totalGuests++;

  return {
    id: STATE.guestId,
    type,
    guestName,
    guestOrigin,
    roomId: preferred.id,
    dur,
    daysLeft: dur,
    sat,
    request,
    eventsAttended: [],
    dishesServed: [],
    arrivalDay: STATE.day,
    active: true,
  };
}

/* ── ADJACENCY SYNERGIES ─────────────────────────────── */
function getAdjacencyBonus(roomId, guestType) {
  let bonus = 0;
  const room = STATE.rooms.find(r => r.id === roomId);
  if (!room || room.x === undefined) return bonus;
  
  const dirs = [[0,-1],[0,1],[-1,0],[1,0]];
  dirs.forEach(([dx, dy]) => {
    const nx = room.x + dx;
    const ny = room.y + dy;
    const neighbor = STATE.map[`${nx},${ny}`];
    if (neighbor && neighbor.type === 'facility') {
      const syn = SYNERGIES[neighbor.id];
      if (syn) {
        bonus += syn.all || 0;
        if (syn[guestType]) bonus += syn[guestType];
      }
    }
  });
  return bonus;
}

/* ── WEATHER MODIFIERS BY SEASON ──────────────────────── */
function getRandomWeather() {
  const curSeason = SEASONS[STATE.season % 4];
  const r = Math.random();
  if (curSeason === '☀️ Summer') {
    if (r < 0.45) return '☀️ Sunny';
    if (r < 0.65) return '🌡 Very hot';
    if (r < 0.80) return '🌤 Partly cloudy';
    if (r < 0.95) return '🌧 Rainy';
    return '🌪 Windy';
  } else if (curSeason === '🍂 Autumn') {
    if (r < 0.35) return '🌤 Partly cloudy';
    if (r < 0.55) return '⛅ Overcast';
    if (r < 0.75) return '🌪 Windy';
    if (r < 0.90) return '🌧 Rainy';
    return '☀️ Sunny';
  } else if (curSeason === '❄️ Winter') {
    if (r < 0.40) return '🌧 Rainy';
    if (r < 0.70) return '⛅ Overcast';
    if (r < 0.85) return '🌪 Windy';
    if (r < 0.95) return '🌤 Partly cloudy';
    return '☀️ Sunny';
  } else { // Spring
    if (r < 0.35) return '☀️ Sunny';
    if (r < 0.55) return '🌈 After the rain';
    if (r < 0.75) return '🌤 Partly cloudy';
    if (r < 0.90) return '⛅ Overcast';
    return '🌧 Rainy';
  }
}

/* ── DAY ADVANCE ─────────────────────────────────────── */
function advanceDay() {
  STATE.day++;
  STATE.stats.daysPlayed++;
  
  // Seasonal weather calculation
  STATE.weather = getRandomWeather();
  
  // Advance season every 15 days instead of 90 days for better pacing
  if (STATE.day % 15 === 1 && STATE.day > 1) {
    STATE.season++;
    addLog(`A new season begins: ${SEASONS[STATE.season % 4]}! 🌿`, 'good');
  }

  // Tick event cooldowns
  Object.keys(STATE.eventCooldowns).forEach(id => {
    STATE.eventCooldowns[id] = Math.max(0, STATE.eventCooldowns[id] - 1);
  });

  // Passive perk boosts
  if (typeof hasKeepsake === 'function' && hasKeepsake('elena_notebook')) {
    STATE.ana.energy = clamp(STATE.ana.energy + 15, 0, 100);
  }

  // Clear noisy event tracking from yesterday
  STATE.activeNoisyEventToday = false;
  STATE.activeSpecialDeparture = null;
  STATE.activeSpecialInquiry = null;

  // Process departures
  STATE.guests.filter(g => g.active && g.daysLeft <= 1).forEach(g => {
    if (g.isSpecial) {
      const depResult = processSpecialGuestDeparture(g);
      if (depResult) STATE.activeSpecialDeparture = depResult;
    } else {
      processDeparture(g);
    }
  });

  // Tick remaining guests
  STATE.guests.filter(g => g.active).forEach(g => {
    g.daysLeft--;
    if (g.isSpecial) {
      g.storyCompletedForDay = false; // New morning: ready for next chapter!
    }
    const avgF = (STATE.facilities.clean + STATE.facilities.comfort + STATE.facilities.amenities) / 3;
    const drift = avgF > 75 ? +1 : avgF < 50 ? -2 : -1;
    // Map synergies provide a slight daily drift bonus/penalty too
    const synBonus = getAdjacencyBonus(g.roomId, g.type);
    const finalDrift = drift + (synBonus > 0 ? 1 : synBonus < 0 ? -1 : 0);
    g.sat = clamp(g.sat + finalDrift, 0, 100);
    // Pantry: toiletries per occupied room
    consumePantry('toiletries', 1);

    // Trust > 50 Perk: Ana automatically resolves minor requests sometimes
    if (g.request && !g.request.resolved && STATE.ana.trust > 50 && Math.random() < 0.25) {
      g.request.resolved = true;
      g.sat = clamp(g.sat + 10, 0, 100);
      addLog(`Ana automatically handled a request for Room ${g.roomId} 💛`, 'good');
    }
  });

  // New arrivals (regular guests)
  const maxArrivals = Math.min(freeRooms().length, rand(0, 3));
  const types = Object.keys(GT);
  for (let i = 0; i < maxArrivals; i++) {
    if (!freeRooms().length) break;
    // If eco steward perk active, higher chance of culture/nature guests
    let type = types[rand(0, types.length - 1)];
    if (typeof hasPerk === 'function' && hasPerk('perk_eco_steward') && Math.random() < 0.35) {
      type = 'culture';
    }
    const g = createGuest(type);
    if (g) {
      STATE.guests.push(g);
      addLog(`Room ${g.roomId}: ${GT[g.type].name} arrived 🏡`, 'good');
    }
  }

  // Daily pantry use
  const occ = activeGuests().length;
  Object.entries(CONSUMABLES_DEF).forEach(([k, def]) => {
    let use = Math.ceil(def.dailyUse * Math.max(1, occ * 0.7));
    if (STATE.staff && STATE.staff.cook && (k === 'breakfast_ingredients' || k === 'food_supplies')) {
      use = Math.ceil(use * 0.7); // Mariana optimizes kitchen waste!
    }
    consumePantry(k, use);
  });

  // Facility decay
  // Thiago (Cleaner staff) reduces clean decay by 60%, Eco plaque reduces by 1
  let cleanDecay = STATE.staff?.cleaner ? rand(0, 1) : rand(1, 3);
  if (typeof hasKeepsake === 'function' && hasKeepsake('eco_sanctuary_plaque')) {
    cleanDecay = Math.max(0, cleanDecay - 1);
  }
  STATE.facilities.clean    = clamp(STATE.facilities.clean - cleanDecay, 0, 100);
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
  // If Thiago or other staff is hired, Ana accumulates stress slower and conserves energy
  const staffCount = Object.values(STATE.staff || {}).filter(Boolean).length;
  let stressDelta = clamp((n > 5 ? 5 : n > 3 ? 3 : 1) - staffCount, 1, 10);
  if (typeof hasPerk === 'function' && hasPerk('perk_gentle_hospitality')) {
    stressDelta = Math.max(1, stressDelta - 2);
  }
  if (typeof hasKeepsake === 'function' && hasKeepsake('carnival_tamborim')) {
    stressDelta = Math.max(1, stressDelta - 2);
  }
  const energyDelta = -(clamp((n > 3 ? 8 : 5) - staffCount * 2, 2, 12));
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

  // Check for Special Guest Inquiries
  if (typeof checkSpecialGuestTriggers === 'function') {
    const inq = checkSpecialGuestTriggers();
    if (inq) {
      STATE.activeSpecialInquiry = inq;
    }
  }

  // Track clean streak & check achievements daily
  updateCleanStreak();
  checkAchievements();

  // Trigger Morning Coffee Event (every ~2-3 days, or if trust is low)
  if (STATE.day > 1 && Math.random() < 0.4) {
    const eventPool = MORNING_EVENTS.filter(e => e.id !== STATE._lastMorningEvent);
    if (eventPool.length > 0) {
      STATE.activeMorningEvent = eventPool[rand(0, eventPool.length - 1)];
    }
  }

  return maxArrivals;
}

function resolveMorningEvent(optIdx) {
  const ev = STATE.activeMorningEvent;
  if (!ev) return;
  const opt = ev.options[optIdx];

  if (opt.cost > 0 && STATE.bank < opt.cost) {
    showToast('Not enough funds for that option.');
    return;
  }
  if (opt.cost > 0) STATE.bank -= opt.cost;
  if (opt.trust)  STATE.ana.trust  = clamp(STATE.ana.trust + opt.trust, 0, 100);
  if (opt.mood)   STATE.ana.mood   = clamp(STATE.ana.mood + opt.mood, 0, 100);
  if (opt.energy) STATE.ana.energy = clamp(STATE.ana.energy + opt.energy, 0, 100);

  STATE._lastMorningEvent = ev.id;
  STATE.activeMorningEvent = null;
  addLog(`Morning Coffee: ${opt.text}`, opt.trust > 0 ? 'good' : 'warn');
  saveGame();
}

function processDeparture(g) {
  const def  = GT[g.type];
  const room = STATE.rooms.find(r => r.id === g.roomId);
  const roomDef = ROOM_TYPES[room?.type || 'standard'];

  // Seasonal rate modifier
  const curSeason = SEASONS[STATE.season % 4];
  let seasonMod = 1.0;
  let seasonLabel = "";
  if (curSeason === '☀️ Summer') {
    seasonMod = 1.2;
    seasonLabel = " (Summer rate +20%)";
  } else if (curSeason === '❄️ Winter') {
    seasonMod = 0.9;
    seasonLabel = " (Winter rate -10%)";
  }

  let pay = def.basePay * g.dur * roomDef.basePay * seasonMod;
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

  addLog(`Room ${g.roomId} checked out: ${def.name} · ${fmtR(pay)}${seasonLabel} · ${g.sat}% happy`, g.sat >= 80 ? 'good' : 'warn');
  if (STATE.staff && STATE.staff.cleaner) {
    STATE.facilities.clean = clamp(STATE.facilities.clean + 5, 0, 100);
    addLog(`Thiago deep-cleaned Room ${g.roomId} after checkout. ✨`, 'good');
  }
  // Generate a procedural guest review based on stay history and satisfaction
  const review = generateProceduralReview(g);
  if (!STATE.reviews) STATE.reviews = [];
  STATE.reviews.unshift(review);
  if (STATE.reviews.length > 50) STATE.reviews.length = 50;
  if (!STATE.stats.reviewsReceived) STATE.stats.reviewsReceived = 0;
  STATE.stats.reviewsReceived++;
  checkAchievements();

  g.active = false;
}

/* ── EVENTS ──────────────────────────────────────────── */
function hostEvent(eventDef) {
  const guests = activeGuests();

  if (guests.length < eventDef.guestMin) {
    showToast(`Need at least ${eventDef.guestMin} guest${eventDef.guestMin > 1 ? 's' : ''} for this event.`);
    return false;
  }

  // Seasonal festival & Bruno guide discount & Keepsake perk
  let costMod = 1.0;
  if (STATE.staff && STATE.staff.guide) {
    costMod *= 0.8; // Bruno negotiated guide discount!
  }
  if (typeof hasKeepsake === 'function' && hasKeepsake('carnival_tamborim') && (eventDef.id === 'samba_night' || eventDef.id === 'feijoada')) {
    costMod *= 0.5; // Troupe’s cultural partnership discount!
  }
  const curSeason = SEASONS[STATE.season % 4];
  if (eventDef.id === 'samba_night') {
    STATE.activeNoisyEventToday = true;
    if (curSeason === '☀️ Summer') costMod *= 0.7; // Carnival discount!
  } else if (eventDef.id === 'folklore' && curSeason === '❄️ Winter') {
    costMod *= 0.7; // Festa Junina discount!
  }
  const finalCost = Math.round(eventDef.cost * costMod);

  if (STATE.bank < finalCost) {
    showToast(`Not enough funds. This event costs ${fmtR(finalCost)}.`);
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

  STATE.bank -= finalCost;
  STATE.ana.energy = clamp(STATE.ana.energy - eventDef.energyCost, 0, 100);
  STATE.ana.mood   = clamp(STATE.ana.mood + (eventDef.anaMood || 0), 0, 100);
  let repBoost = eventDef.reputationBoost || 0;
  if (STATE.staff && STATE.staff.guide && repBoost > 0) {
    repBoost += 0.05; // Bruno boosts event reputation!
  }
  STATE.reputation = clamp(STATE.reputation + repBoost, 1, 5);
  STATE.eventCooldowns[eventDef.id] = eventDef.cooldown;
  STATE.stats.eventsHosted++;

  // Apply satisfaction bonuses (plus festival adjustments)
  guests.forEach(g => {
    let bonus = eventDef.satBonus[g.type] ?? eventDef.satBonus.all ?? 0;
    if (eventDef.id === 'samba_night' && curSeason === '☀️ Summer') {
      bonus += 10; // Carnival bonus satisfaction
    } else if (eventDef.id === 'folklore' && curSeason === '❄️ Winter') {
      bonus += 12; // Festa Junina bonus satisfaction
    }
    g.sat = clamp(g.sat + bonus, 0, 100);
    if (!g.eventsAttended) g.eventsAttended = [];
    if (!g.eventsAttended.includes(eventDef.id)) g.eventsAttended.push(eventDef.id);
  });

  setAnaSprite(eventDef.anaSprite || 'party');
  addLog(`Event: ${eventDef.name} 🎉 All guests attended!`, 'good');
  
  saveGame();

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
  saveGame();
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
  saveGame();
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
  STATE.stats.restDays = (STATE.stats.restDays || 0) + 1;
  addLog("Ana had a full rest day. She's refreshed! 🌿", 'good');
  checkAchievements();
  saveGame();
  return true;
}

/* ── PURCHASES ───────────────────────────────────────── */
function purchaseUpgrade(id, x, y) {
  const up = UPGRADES_DEF.find(u => u.id === id);
  if (!up || STATE.upgrades[id]) return;
  if (STATE.bank < up.cost) { showToast('Not enough funds.'); return; }
  STATE.bank -= up.cost;
  STATE.upgrades[id] = true;
  if (up.isPlaceable && x !== undefined && y !== undefined) {
    STATE.map[`${x},${y}`] = { type: 'facility', id };
  }
  if (id === 'hammock') STATE.ana.mood = clamp(STATE.ana.mood + 5, 0, 100);
  addLog(`Upgrade installed: ${up.name} 🎉`, 'good');
  showToast(`🎉 ${up.name} installed!`);
  saveGame();
}

function purchaseService(id) {
  const svc = SERVICES_DEF.find(s => s.id === id);
  if (!svc || STATE.services[id]) return;
  if (STATE.bank < svc.cost) { showToast('Not enough funds.'); return; }
  STATE.bank -= svc.cost;
  STATE.services[id] = true;
  addLog(`Service added: ${svc.name} 🎉`, 'good');
  showToast(`🎉 ${svc.name} is now available!`);
  saveGame();
}

function purchaseRoomExpansion(id, x, y) {
  const exp = ROOM_EXPANSIONS.find(e => e.id === id);
  if (!exp || STATE.rooms.find(r => r.expansionId === id)) return;
  if (STATE.bank < exp.cost) { showToast('Not enough funds.'); return; }
  STATE.bank -= exp.cost;
  const newId = Math.max(...STATE.rooms.map(r => r.id)) + 1;
  STATE.rooms.push({ id: newId, type: exp.roomType, expansionId: id, x, y });
  if (x !== undefined && y !== undefined) {
    STATE.map[`${x},${y}`] = { type: 'room', id: newId };
  }
  addLog(`New room added: Room ${newId} (${ROOM_TYPES[exp.roomType].name}) 🏡`, 'good');
  showToast(`🏡 Room ${newId} is ready for guests!`);
  saveGame();
}

function reorderConsumable(key) {
  const def = CONSUMABLES_DEF[key];
  if (!def) return;
  if (STATE.bank < def.reorderCost) { showToast(`Need ${fmtR(def.reorderCost)} to reorder.`); return; }
  STATE.bank -= def.reorderCost;
  restockPantry(key, def.reorderQty);
  addLog(`Restocked: ${def.name} (+${def.reorderQty} ${def.unit}) 📦`, 'good');
  showToast(`📦 ${def.name} restocked!`);
  saveGame();
}

function reorderAll() {
  const needed = Object.entries(STATE.pantry)
    .filter(([k,v]) => v < CONSUMABLES_DEF[k].maxStock * 0.5);
  const totalCost = needed.reduce((s,[k]) => s + CONSUMABLES_DEF[k].reorderCost, 0);
  if (STATE.bank < totalCost) { showToast(`Need ${fmtR(totalCost)} to reorder everything low.`); return; }
  needed.forEach(([k]) => reorderConsumable(k));
  if (needed.length === 0) showToast('Pantry is already well stocked!');
}

function purchaseLand(id) {
  const lnd = LAND_EXPANSIONS.find(l => l.id === id);
  if (!lnd) return;
  const bought = STATE.landPurchases?.[id] || 0;
  if (bought >= lnd.maxPurchases) {
    showToast('Maximum land for this parcel type already purchased.');
    return;
  }
  if (STATE.bank < lnd.cost) { showToast('Not enough funds.'); return; }
  STATE.bank -= lnd.cost;
  if (!STATE.landPurchases) STATE.landPurchases = {};
  STATE.landPurchases[id] = bought + 1;
  STATE.mapCols += lnd.cols;
  const newTiles = lnd.cols * STATE.mapRows;
  addLog(`Land purchased: ${lnd.name} (+${newTiles} tiles) \uD83C\uDF31`, 'good');
  showToast(`\uD83C\uDF31 ${lnd.name} purchased! Your map is now ${STATE.mapCols}\u00d7${STATE.mapRows}.`);
  saveGame();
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
  saveGame();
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
  guest.personalService = chosen.label;
  STATE.ana.mood = clamp(STATE.ana.mood + 5, 0, 100);
  addLog(`Room ${guest.roomId}: ${chosen.label} 💛`, 'good');
  showToast(`💛 ${chosen.label}! They'll remember this.`);
  saveGame();
}

/* ── STAFF ACTIONS ────────────────────────────────────── */
function recalculateDailyExpenses() {
  let base = 40;
  STAFF_DEF.forEach(s => {
    if (STATE.staff && STATE.staff[s.id]) {
      base += s.dailyCost;
    }
  });
  STATE.dailyExpenses = base;
}

function toggleHireStaff(id) {
  const staff = STAFF_DEF.find(s => s.id === id);
  if (!staff) return;
  if (!STATE.staff) STATE.staff = {};
  if (STATE.staff[id]) {
    // Fire
    STATE.staff[id] = false;
    addLog(`Staff dismissed: ${staff.name} 👥`, 'warn');
    showToast(`${staff.name} dismissed.`);
  } else {
    // Hire
    STATE.staff[id] = true;
    addLog(`Staff hired: ${staff.name} 👥`, 'good');
    showToast(`${staff.name} hired!`);
  }
  recalculateDailyExpenses();
  saveGame();
}

/* ── COOKING SYSTEM ──────────────────────────────────── */
function cookDish(recipe) {
  // Check pantry has enough
  for (const [key, qty] of Object.entries(recipe.ingredients)) {
    if ((STATE.pantry[key] || 0) < qty) {
      showToast(`Not enough ${CONSUMABLES_DEF[key].name} to cook this!`);
      return false;
    }
  }

  // Deduct ingredients
  for (const [key, qty] of Object.entries(recipe.ingredients)) {
    consumePantry(key, qty);
  }

  // Add to kitchen inventory
  if (!STATE.kitchenInventory) STATE.kitchenInventory = {};
  STATE.kitchenInventory[recipe.id] = (STATE.kitchenInventory[recipe.id] || 0) + 1;

  // Ana gets a mood boost from cooking
  STATE.ana.mood = clamp(STATE.ana.mood + (recipe.anaMood || 0), 0, 100);
  setAnaSprite('cooking');

  if (!STATE.stats) STATE.stats = {};
  STATE.stats.dishesCooked = (STATE.stats.dishesCooked || 0) + 1;

  addLog(`Ana cooked: ${recipe.name} ${recipe.icon} — ready to serve!`, 'good');
  showToast(`${recipe.icon} ${recipe.name} is ready!`);
  checkAchievements();
  saveGame();
  return true;
}

function serveDish(recipe) {
  if (!STATE.kitchenInventory || !STATE.kitchenInventory[recipe.id]) {
    showToast(`No ${recipe.name} prepared yet! Cook it first.`);
    return false;
  }
  const guests = activeGuests();
  if (!guests.length) {
    showToast('No guests to serve right now.');
    return false;
  }

  // Boost satisfaction — more to preferred types
  let servedCount = 0;
  guests.forEach(g => {
    const isPreferred = recipe.preferredTypes.includes(g.type);
    const bonus = isPreferred ? recipe.satBonus + 8 : Math.round(recipe.satBonus * 0.6);
    g.sat = clamp(g.sat + bonus, 0, 100);
    if (!g.dishesServed) g.dishesServed = [];
    if (!g.dishesServed.includes(recipe.id)) g.dishesServed.push(recipe.id);
    servedCount++;
  });

  STATE.kitchenInventory[recipe.id]--;
  addLog(`${recipe.name} served to all ${servedCount} guest${servedCount !== 1 ? 's' : ''}! 🍽️`, 'good');
  showToast(`🍽️ ${recipe.name} served — guests loved it!`);
  anaSpeak(`I just brought out the ${recipe.name}. There's something about feeding people well that makes everything feel worthwhile. 🌿`);
  saveGame();
  return true;
}

/* ── ACHIEVEMENT SYSTEM ──────────────────────────────── */
function checkAchievements() {
  if (!STATE.achievements) STATE.achievements = [];
  ACHIEVEMENTS_DEF.forEach(ach => {
    if (!STATE.achievements.includes(ach.id)) {
      try {
        if (ach.check(STATE)) {
          STATE.achievements.push(ach.id);
          if (ach.rewardFn) ach.rewardFn(STATE);
          addLog(`🏆 Achievement unlocked: "${ach.name}"! ${ach.reward}`, 'good');
          showToast(`🏆 Achievement: "${ach.name}" unlocked!`);
        }
      } catch (e) { /* ignore check errors */ }
    }
  });
}

function updateCleanStreak() {
  if (!STATE._cleanStreakDays) STATE._cleanStreakDays = 0;
  if (STATE.facilities.clean >= 80) {
    STATE._cleanStreakDays++;
  } else {
    STATE._cleanStreakDays = 0;
  }
}

/* ── PROCEDURAL REVIEW GENERATION ──────────────────────── */
function generateProceduralReview(g) {
  const RD = (typeof PROCEDURAL_REVIEW_DATA !== 'undefined') ? PROCEDURAL_REVIEW_DATA : null;
  const def = GT[g.type] || GT.budget;
  const room = STATE.rooms.find(r => r.id === g.roomId);
  const roomDef = room ? ROOM_TYPES[room.type] : ROOM_TYPES.standard;

  // Map satisfaction (0–100) to star rating (1–5)
  let stars;
  if (g.sat >= 88) stars = 5;
  else if (g.sat >= 72) stars = 4;
  else if (g.sat >= 55) stars = 3;
  else if (g.sat >= 38) stars = 2;
  else stars = 1;

  // Category scores influenced by facilities + guest experience
  const fClean  = STATE.facilities.clean;
  const fComfort = STATE.facilities.comfort;
  const fAmen   = STATE.facilities.amenities;
  const hasDishes = g.dishesServed && g.dishesServed.length > 0;
  const hasEvents = g.eventsAttended && g.eventsAttended.length > 0;
  const hasService = !!g.personalService;
  const reqOk = g.request && g.request.resolved;

  const catClean   = clamp(stars + (fClean > 80 ? 1 : fClean < 50 ? -1 : 0), 1, 5);
  const catFood    = clamp(stars + (hasDishes ? 1 : 0) + (STATE.staff?.cook ? 1 : 0), 1, 5);
  const catService = clamp(stars + (hasService ? 1 : 0) + (reqOk ? 1 : 0), 1, 5);
  const catComfort = clamp(stars + (fComfort > 75 ? 1 : fComfort < 50 ? -1 : 0), 1, 5);
  const catValue   = clamp(stars + (g.type === 'budget' ? 1 : 0), 1, 5);

  // Pick title
  const titlePool = RD ? (RD.titles[stars] || RD.titles[3]) : [`${stars}-star stay`];
  const title = titlePool[rand(0, titlePool.length - 1)];

  // Pick intro
  const sentiment = stars >= 4 ? 'positive' : stars === 3 ? 'neutral' : 'negative';
  const roomName = roomDef.name;
  const introPool = RD ? (RD.intros[g.type]?.[sentiment] || RD.intros.budget[sentiment]) : [`We stayed in the ${roomName}.`];
  const rawIntro = introPool[rand(0, introPool.length - 1)];
  const intro = rawIntro.replace('{roomName}', roomName);

  // Build review body parts
  const parts = [intro];
  const tags = [];

  // Dish highlights
  if (hasDishes && RD) {
    const dish = g.dishesServed[rand(0, g.dishesServed.length - 1)];
    const dh = RD.dishHighlights[dish];
    if (dh) {
      parts.push(stars >= 4 ? dh.high : dh.neutral);
      tags.push(dh.tag);
    }
  }

  // Event highlights
  if (hasEvents && RD) {
    const ev = g.eventsAttended[rand(0, g.eventsAttended.length - 1)];
    const eh = RD.eventHighlights[ev];
    if (eh) {
      parts.push(stars >= 4 ? eh.high : eh.neutral);
      tags.push(eh.tag);
    }
  }

  // Facility highlights
  if (RD && stars >= 4) {
    const ownedFacils = Object.keys(STATE.upgrades || {}).filter(k => STATE.upgrades[k]);
    const facOpts = Object.entries(RD.facilityHighlights).filter(([k]) => ownedFacils.includes(k));
    if (facOpts.length > 0) {
      const [facId, facData] = facOpts[rand(0, facOpts.length - 1)];
      parts.push(facData.text);
      tags.push(facData.tag);
    }
  }

  // Decor highlights
  const roomDecor = STATE.roomDecor?.[g.roomId] || {};
  const decorIds = Object.keys(roomDecor).filter(k => roomDecor[k]);
  if (decorIds.length > 0 && RD) {
    const decorId = decorIds[rand(0, decorIds.length - 1)];
    const deco = RD.decorHighlights[decorId];
    if (deco) {
      parts.push(deco.text);
      tags.push(deco.tag);
    }
  }

  // Staff highlights
  if (RD) {
    if (STATE.staff?.cleaner) {
      parts.push(fClean >= 75 ? RD.staffHighlights.cleanerGood.text : RD.staffHighlights.cleanerPoor.text);
      tags.push(fClean >= 75 ? RD.staffHighlights.cleanerGood.tag : RD.staffHighlights.cleanerPoor.tag);
    }
    if (STATE.staff?.cook && hasDishes) {
      parts.push(RD.staffHighlights.cook.text);
      tags.push(RD.staffHighlights.cook.tag);
    }
    if (STATE.staff?.guide && hasEvents) {
      parts.push(RD.staffHighlights.guide.text);
      tags.push(RD.staffHighlights.guide.tag);
    }
  }

  // Request / personal service highlight
  if (RD) {
    if (hasService) {
      parts.push(RD.requestHighlights.anaHelped);
    } else if (reqOk) {
      parts.push(RD.requestHighlights.resolved);
    } else if (g.request && !g.request.resolved) {
      parts.push(RD.requestHighlights.unresolved);
    }
  }

  // Condition highlights
  if (RD && stars <= 2) {
    if (fClean < 50)   { parts.push(RD.conditionHighlights.cleanLow); tags.push('#NeedsCleaning'); }
    if (fComfort < 50) { parts.push(RD.conditionHighlights.comfortLow); }
    if (fAmen < 40)    { parts.push(RD.conditionHighlights.amenitiesLow); }
  } else if (RD && stars >= 4) {
    if (fClean >= 80)   { parts.push(RD.conditionHighlights.cleanHigh); }
    if (fComfort >= 75) { parts.push(RD.conditionHighlights.comfortHigh); }
  }

  // Outro
  const outroPool = RD ? (RD.outros[stars] || RD.outros[3]) : ['Thanks for the stay.'];
  parts.push(outroPool[rand(0, outroPool.length - 1)]);

  // Auto Ana response
  const anaPool = RD ? (RD.anaResponses[stars] || RD.anaResponses[3]) : ['Thank you for your stay!'];
  const rawAna = anaPool[rand(0, anaPool.length - 1)];
  const guestName = g.guestName || def.name;
  const anaText = rawAna.replace('{name}', guestName).replace('{roomName}', roomName);

  if (!STATE._reviewId) STATE._reviewId = 200;
  STATE._reviewId++;

  return {
    id: STATE._reviewId,
    guestName,
    guestOrigin: g.guestOrigin || 'Brazil',
    type: g.type,
    stars,
    title,
    text: parts.join(' '),
    tags: [...new Set(tags)],
    day: STATE.day,
    roomId: g.roomId,
    roomTypeName: roomDef.name,
    sat: g.sat,
    categories: {
      cleanliness: catClean,
      food: catFood,
      service: catService,
      comfort: catComfort,
      value: catValue,
    },
    anaResponse: { text: anaText, day: STATE.day, custom: false },
    helpful: 0,
    _voted: false,
  };
}

/* ── REVIEW REPLY ─────────────────────────────────────── */
function replyToReview(reviewId, text) {
  const review = (STATE.reviews || []).find(r => r.id === reviewId);
  if (!review) return;
  review.anaResponse = { text, day: STATE.day, custom: true };
  STATE.ana.trust = clamp((STATE.ana.trust || 0) + 2, 0, 100);
  STATE.reputation = clamp(STATE.reputation + 0.05, 1, 5);
  addLog(`Ana replied to a guest review — trust +2 💛`, 'good');
  showToast('💬 Response posted! Ana\'s trust grows. 🌿');
  renderReviews();
  saveGame();
}

/* ── HELPFUL VOTE ────────────────────────────────────── */
function toggleHelpfulReview(reviewId) {
  const review = (STATE.reviews || []).find(r => r.id === reviewId);
  if (!review) return;
  if (review._voted) {
    review._voted = false;
    review.helpful = Math.max(0, (review.helpful || 1) - 1);
  } else {
    review._voted = true;
    review.helpful = (review.helpful || 0) + 1;
  }
  saveGame();
  renderFilteredReviewsList();
}

/* ═══════════════════════════════════════════════════════════
   SPECIAL VIP STORYLINE GUESTS ENGINE SUBSYSTEM
═══════════════════════════════════════════════════════════ */

function checkSpecialGuestTriggers() {
  if (typeof SPECIAL_GUESTS_DEF === 'undefined') return null;
  if (!STATE.specialGuests) {
    STATE.specialGuests = { currentInquiry: null, activeGuestId: null, completed: [], keepsakes: [], perks: [] };
  }
  // If there's already an active special guest or pending inquiry, don't trigger another
  if (STATE.specialGuests.activeGuestId) {
    const stillActive = STATE.guests.some(g => g.id === STATE.specialGuests.activeGuestId && g.active);
    if (stillActive) return null;
    STATE.specialGuests.activeGuestId = null;
  }
  if (STATE.specialGuests.currentInquiry && STATE.specialGuests.currentInquiry.status === 'pending') {
    return null;
  }

  // Find eligible candidate in order of appearance
  const candidates = Object.values(SPECIAL_GUESTS_DEF).filter(def => {
    if (STATE.specialGuests.completed.includes(def.id)) return false;
    return STATE.day >= def.minDay;
  });

  if (candidates.length > 0) {
    const target = candidates[0];
    STATE.specialGuests.currentInquiry = {
      id: target.id,
      dayReceived: STATE.day,
      status: 'pending'
    };
    addLog(`✉️ A special reservation inquiry arrived from ${target.origin}!`, 'good');
    return target;
  }
  return null;
}

function acceptSpecialInquiry(guestDefId, selectedRoomId) {
  if (typeof SPECIAL_GUESTS_DEF === 'undefined') return false;
  const def = SPECIAL_GUESTS_DEF[guestDefId];
  if (!def) return false;

  const free = freeRooms();
  if (!free.length) {
    showToast("No free rooms currently available!");
    return false;
  }

  let assignedRoom = free.find(r => r.id === selectedRoomId);
  if (!assignedRoom) {
    if (guestDefId === 'elena_bento') {
      assignedRoom = free.find(r => [1, 2, 6].includes(r.id)) || free[0];
    } else {
      assignedRoom = free[0];
    }
  }

  STATE.guestId++;
  STATE.stats.totalGuests++;

  const specialGuest = {
    id: STATE.guestId,
    isSpecial: true,
    specialDefId: def.id,
    type: 'special',
    guestName: def.name,
    guestOrigin: def.origin,
    roomId: assignedRoom.id,
    dur: def.dur,
    daysLeft: def.dur,
    sat: def.baseSat,
    accommodationsMet: {},
    storyStep: 1,
    storyCompletedForDay: false,
    arrivalDay: STATE.day,
    active: true,
  };

  STATE.guests.push(specialGuest);
  STATE.specialGuests.activeGuestId = specialGuest.id;
  STATE.specialGuests.currentInquiry = null;

  addLog(`🌟 VIP Guests ${def.name} checked into Room ${assignedRoom.id}!`, 'good');
  anaSpeak(`Welcome, ${def.name}! We have prepared Room ${assignedRoom.id} with all our love. 🌿`);
  showToast(`🌟 ${def.name} arrived at the Pousada!`);
  saveGame();
  return true;
}

function declineSpecialInquiry() {
  if (STATE.specialGuests && STATE.specialGuests.currentInquiry) {
    const defId = STATE.specialGuests.currentInquiry.id;
    const def = (typeof SPECIAL_GUESTS_DEF !== 'undefined') ? SPECIAL_GUESTS_DEF[defId] : null;
    STATE.specialGuests.currentInquiry = null;
    addLog(`Ana sent a polite note to ${def ? def.name : 'the guest'}. They may contact us again later.`);
    showToast("Inquiry politely deferred.");
    saveGame();
  }
}

function checkGuestAccommodations(guest) {
  if (typeof SPECIAL_GUESTS_DEF === 'undefined') return [];
  const def = SPECIAL_GUESTS_DEF[guest.specialDefId];
  if (!def || !def.accommodations) return [];

  return def.accommodations.map(acc => {
    let isMet = false;
    if (guest.accommodationsMet && guest.accommodationsMet[acc.id]) {
      isMet = true;
    } else if (typeof acc.check === 'function') {
      isMet = !!acc.check(guest);
    }
    return {
      ...acc,
      isMet,
    };
  });
}

function fulfillAccommodation(guest, accId) {
  if (typeof SPECIAL_GUESTS_DEF === 'undefined') return false;
  const def = SPECIAL_GUESTS_DEF[guest.specialDefId];
  if (!def) return false;
  const acc = def.accommodations.find(a => a.id === accId);
  if (!acc) return false;

  if (acc.cost && STATE.bank < acc.cost) {
    showToast(`Need ${fmtR(acc.cost)} to fulfill this accommodation!`);
    return false;
  }
  if (acc.energy && STATE.ana.energy < acc.energy) {
    showToast(`Ana is too tired (needs ${acc.energy} energy)!`);
    return false;
  }

  if (acc.cost) STATE.bank -= acc.cost;
  if (acc.energy) STATE.ana.energy = Math.max(0, STATE.ana.energy - acc.energy);

  if (!guest.accommodationsMet) guest.accommodationsMet = {};
  guest.accommodationsMet[accId] = true;
  guest.sat = clamp(guest.sat + 15, 0, 100);
  STATE.ana.trust = clamp(STATE.ana.trust + 5, 0, 100);

  addLog(`✅ Accommodated ${def.name}: ${acc.label}`, 'good');
  showToast(`Accommodated: ${acc.label} ✨`);
  anaSpeak(`All sorted for ${def.name}! They were so touched by our hospitality. 🌿`);
  saveGame();
  return true;
}

function progressStoryChapter(guest, choiceIdx) {
  if (typeof SPECIAL_GUESTS_DEF === 'undefined') return null;
  const def = SPECIAL_GUESTS_DEF[guest.specialDefId];
  if (!def) return null;
  const chapter = def.storyChapters.find(c => c.step === guest.storyStep);
  if (!chapter) return null;
  const choice = chapter.anaChoices[choiceIdx];
  if (!choice) return null;

  if (choice.satDelta)   guest.sat = clamp(guest.sat + choice.satDelta, 0, 100);
  if (choice.trustDelta) STATE.ana.trust = clamp(STATE.ana.trust + choice.trustDelta, 0, 100);
  if (choice.anaMood)    STATE.ana.mood = clamp(STATE.ana.mood + choice.anaMood, 0, 100);
  if (choice.anaEnergy)  STATE.ana.energy = clamp(STATE.ana.energy + choice.anaEnergy, 0, 100);
  if (choice.anaStress)  STATE.ana.stress = clamp(STATE.ana.stress + choice.anaStress, 0, 100);

  guest.storyCompletedForDay = true;
  guest.storyStep++;

  addLog(`📖 Story chapter shared with ${def.name}: "${chapter.title}"`, 'good');
  anaSpeak(choice.text);
  saveGame();

  return {
    chapter,
    choice,
    reaction: choice.reaction
  };
}

function processSpecialGuestDeparture(guest) {
  if (typeof SPECIAL_GUESTS_DEF === 'undefined') return null;
  const def = SPECIAL_GUESTS_DEF[guest.specialDefId];
  if (!def) return null;

  const fare = def.farewell;
  const isHappy = guest.sat >= 60;

  const totalPay = (def.dailyPay * def.dur) + (isHappy ? fare.bonusCash : 100);
  STATE.bank += totalPay;
  STATE.weekRevenue += totalPay;
  STATE.stats.totalRevenue += totalPay;

  if (isHappy && fare.keepsake) {
    if (!STATE.specialGuests.keepsakes) STATE.specialGuests.keepsakes = [];
    if (!STATE.specialGuests.keepsakes.some(k => k.id === fare.keepsake.id)) {
      STATE.specialGuests.keepsakes.push({
        ...fare.keepsake,
        unlockedDay: STATE.day,
        guestName: def.name,
      });
    }
  }
  if (isHappy && fare.perk) {
    if (!STATE.specialGuests.perks) STATE.specialGuests.perks = [];
    if (!STATE.specialGuests.perks.some(p => p.id === fare.perk.id)) {
      STATE.specialGuests.perks.push({
        ...fare.perk,
        unlockedDay: STATE.day,
        guestName: def.name,
      });
    }
  }

  if (fare.review) {
    const revId = STATE.reviews && STATE.reviews.length ? Math.max(...STATE.reviews.map(r => r.id)) + 1 : 201;
    const newRev = {
      id: revId,
      guestName: fare.review.reviewer,
      guestOrigin: fare.review.origin,
      type: 'special',
      stars: fare.review.stars,
      title: fare.review.title,
      text: fare.review.text,
      tags: fare.review.tags,
      day: STATE.day,
      roomId: guest.roomId,
      roomTypeName: STATE.rooms.find(r => r.id === guest.roomId)?.type || 'Standard Room',
      sat: guest.sat,
      categories: {
        cleanliness: 5,
        food: 5,
        service: 5,
        comfort: 5,
        value: 5,
      },
      anaResponse: {
        text: fare.review.anaResponseText,
        day: STATE.day,
        custom: false,
      },
      helpful: 8,
      isSpecialStory: true,
    };
    if (!STATE.reviews) STATE.reviews = [];
    STATE.reviews.unshift(newRev);
  }

  if (!STATE.specialGuests.completed) STATE.specialGuests.completed = [];
  if (!STATE.specialGuests.completed.includes(def.id)) {
    STATE.specialGuests.completed.push(def.id);
  }
  STATE.specialGuests.activeGuestId = null;
  guest.active = false;

  addLog(`💖 Memorable Departure: ${def.name} left with overflowing gratitude. Received ${fmtR(totalPay)}!`, 'good');
  saveGame();

  return {
    guest,
    def,
    totalPay,
    isHappy,
    farewell: fare,
    keepsake: fare.keepsake,
    perk: fare.perk,
    review: fare.review
  };
}
