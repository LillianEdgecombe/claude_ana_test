/* ═══════════════════════════════════════════════════════
   state.js  —  Game state + helpers
═══════════════════════════════════════════════════════ */

const STATE = {
  day: 1,
  season: 0,
  weather: '☀️ Sunny',
  bank: 3000,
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
  ana: { mood: 75, energy: 100, stress: 10, trust: 0 },
  map: {},             // 'x,y' -> { type: 'room'|'facility'|'extension', id: 1|'pool' }
  mapCols: 6,          // current map width in tiles
  mapRows: 5,          // current map height in tiles
  landPurchases: {},   // parcel_id -> number of times bought
  pantry: {},          // keyed by consumable id → stock level
  eventCooldowns: {},  // event id → days remaining
  activeChallenge: null,
  log: [],
  staff: { cleaner: false, cook: false, guide: false },
  kitchenInventory: { pao_de_queijo: 0, feijoada: 0, caipirinha: 0, brigadeiro: 0 },
  achievements: [],
  reviews: (typeof INITIAL_REVIEWS !== 'undefined') ? JSON.parse(JSON.stringify(INITIAL_REVIEWS)) : [],
  specialGuests: {
    currentInquiry: null,   // { id, dayReceived, status: 'pending' }
    activeGuestId: null,    // ID of active special guest in STATE.guests
    completed: [],          // array of completed defIds
    keepsakes: [],          // array of unlocked keepsake objects
    perks: [],              // array of unlocked perk objects
  },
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

/* Auto-place default rooms if map is empty */
function initMap() {
  if (Object.keys(STATE.map).length > 0) return; // already initialized
  // Place the first 6 rooms in a simple layout, e.g. row 0 and 1
  let x = 0, y = 0;
  STATE.rooms.forEach(room => {
    STATE.map[`${x},${y}`] = { type: 'room', id: room.id };
    room.x = x;
    room.y = y;
    x++;
    if (x > 2) { x = 0; y++; } // 3 columns for rooms
  });
  
  // Auto-place any already owned facilities (e.g. from loaded save before this update)
  x = 3; y = 0;
  Object.keys(STATE.upgrades).forEach(upId => {
    const upDef = UPGRADES_DEF.find(u => u.id === upId);
    if (upDef && upDef.isPlaceable) {
      STATE.map[`${x},${y}`] = { type: 'facility', id: upId };
      x++;
      if (x > 5) { x = 3; y++; }
    }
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

/* ── MAP SPACE HELPERS ─────────────────────────────── */
function totalMapTiles() {
  return (STATE.mapCols || 6) * (STATE.mapRows || 5);
}
function usedTiles() {
  return Object.keys(STATE.map).length;
}
function freeTileCount() {
  return totalMapTiles() - usedTiles();
}

/** Return all tile positions for an item placed at (x,y) with footprint {w,h}. */
function getTilePositions(x, y, footprint) {
  const fp = footprint || { w:1, h:1 };
  const tiles = [];
  for (let dy = 0; dy < fp.h; dy++) {
    for (let dx = 0; dx < fp.w; dx++) {
      tiles.push({ x: x + dx, y: y + dy });
    }
  }
  return tiles;
}

/** True if all footprint tiles at (x,y) are within bounds AND empty. */
function canPlaceAt(x, y, footprint) {
  const cols = STATE.mapCols || 6;
  const rows = STATE.mapRows || 5;
  return getTilePositions(x, y, footprint).every(({x:tx, y:ty}) => {
    if (tx >= cols || ty >= rows || tx < 0 || ty < 0) return false;
    return !STATE.map[`${tx},${ty}`];
  });
}

/** True if ANY valid placement exists on the map for the given footprint. */
function hasRoomFor(footprint) {
  const cols = STATE.mapCols || 6;
  const rows = STATE.mapRows || 5;
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      if (canPlaceAt(x, y, footprint)) return true;
    }
  }
  return false;
}

/* ── SAVE / LOAD SYSTEM ──────────────────────────────── */
const SAVE_KEY = "anas_emerald_bb_save";

function saveGame() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(STATE));
  } catch (e) {
    console.error("Failed to save game:", e);
  }
}

function loadGame() {
  try {
    const saved = localStorage.getItem(SAVE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      Object.keys(parsed).forEach(key => {
        if (typeof parsed[key] === 'object' && parsed[key] !== null && !Array.isArray(parsed[key])) {
          STATE[key] = { ...STATE[key], ...parsed[key] };
        } else {
          STATE[key] = parsed[key];
        }
      });
      // Backward-compat defaults for new fields
      if (!STATE.mapCols)       STATE.mapCols = 6;
      if (!STATE.mapRows)       STATE.mapRows = 5;
      if (!STATE.reviews || STATE.reviews.length === 0) {
        STATE.reviews = (typeof INITIAL_REVIEWS !== 'undefined') ? JSON.parse(JSON.stringify(INITIAL_REVIEWS)) : [];
      }
      if (!STATE.roomDecor)     STATE.roomDecor = {};
      if (!STATE.specialGuests) {
        STATE.specialGuests = {
          currentInquiry: null,
          activeGuestId: null,
          completed: [],
          keepsakes: [],
          perks: [],
        };
      }
      initMap(); // Ensure map is initialized even on old saves
      return true;
    }
  } catch (e) {
    console.error("Failed to load game:", e);
  }
  return false;
}

function hasPerk(perkId) {
  if (!STATE.specialGuests || !STATE.specialGuests.perks) return false;
  return STATE.specialGuests.perks.some(p => p.id === perkId);
}

function hasKeepsake(keepsakeId) {
  if (!STATE.specialGuests || !STATE.specialGuests.keepsakes) return false;
  return STATE.specialGuests.keepsakes.some(k => k.id === keepsakeId);
}

function getSpecialGuestDef(defId) {
  return (typeof SPECIAL_GUESTS_DEF !== 'undefined') ? SPECIAL_GUESTS_DEF[defId] : null;
}

function resetGame() {
  if (confirm("Are you sure you want to reset the B&B? This will clear all progress.")) {
    try {
      localStorage.removeItem(SAVE_KEY);
    } catch (e) {
      console.error("Failed to clear save:", e);
    }
    window.location.reload();
  }
}

