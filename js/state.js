/* ═══════════════════════════════════════════════════════
   state.js  —  Game state + helpers
═══════════════════════════════════════════════════════ */

const STATE = {
  day: 1,
  season: 0,
  weather: '☀️ Sunny',
  bank: 6000,
  weekRevenue: 0,
  dailyExpenses: 40,
  reputation: 3.0,
  facilities: { clean: 85, comfort: 70, amenities: 60 },
  upgrades: {},
  services: {},
  rooms: [
    { id:1, type:'standard' },
    { id:2, type:'standard' },
    { id:3, type:'standard' },
    { id:4, type:'standard' },
    { id:5, type:'family'   },
    { id:6, type:'garden'   },
  ],
  guests: [],
  guestId: 0,
  ana: { mood: 75, energy: 100, stress: 10 },
  pantry: {},          // keyed by consumable id → stock level
  eventCooldowns: {},  // event id → days remaining
  activeChallenge: null,
  log: [],
  stats: {
    totalGuests: 0,
    totalRevenue: 0,
    eventsHosted: 0,
    challengesSolved: 0,
    daysPlayed: 0,
  },
};

/* Initialise pantry from data */
function initPantry() {
  Object.entries(CONSUMABLES_DEF).forEach(([k, def]) => {
    STATE.pantry[k] = def.startStock;
  });
}

/* ── HELPERS ─────────────────────────────────────────── */
function rand(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; }
function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
function fmtR(n) { return 'R$ ' + Math.round(n).toLocaleString('pt-BR'); }
function satCol(s) { return s >= 75 ? '#40916c' : s >= 50 ? '#c9973a' : '#b94040'; }

function occupiedRoomIds() {
  return STATE.guests.filter(g => g.active).map(g => g.roomId);
}

function freeRooms() {
  const occ = occupiedRoomIds();
  return STATE.rooms.filter(r => !occ.includes(r.id));
}

function activeGuests() {
  return STATE.guests.filter(g => g.active);
}

/* Consume pantry items; returns false if out of stock */
function consumePantry(key, qty) {
  if (!STATE.pantry[key] && STATE.pantry[key] !== 0) return true; // not tracked
  STATE.pantry[key] = clamp(STATE.pantry[key] - qty, 0, 999);
  return true;
}

function restockPantry(key, qty) {
  const def = CONSUMABLES_DEF[key];
  if (!def) return;
  STATE.pantry[key] = clamp((STATE.pantry[key] || 0) + qty, 0, def.maxStock);
}

function isPantryLow(key) {
  return STATE.pantry[key] <= CONSUMABLES_DEF[key].lowThreshold;
}

function anyPantryLow() {
  return Object.keys(CONSUMABLES_DEF).some(k => isPantryLow(k));
}
