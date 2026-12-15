const TEMPLATES = {
  guests: `<div id="guests-grid"></div>`,
  rooms: `<div id="rooms-grid"></div>`,
  map: `
    <div class="map-controls">
      <p id="map-instructions">Welcome to the layout map! Your B&B arrangement affects guest satisfaction.</p>
    </div>
    <div id="map-grid"></div>
  `,
  events: `<div id="events-grid"></div>`,
  pantry: `
    <div class="pantry-header-row">
      <h2>Pantry &amp; Supplies</h2>
      <button id="btn-reorder-all">📦 Reorder All Low Items</button>
    </div>
    <div id="pantry-grid"></div>

    <div class="kitchen-cooktop-section" style="margin-top: var(--s8);">
      <div class="pantry-header-row" style="border-bottom: 1.5px solid var(--sand); padding-bottom: var(--s2); margin-bottom: var(--s4);">
        <h2 style="font-family: var(--serif); font-size: 1.1rem; font-weight: 600; color: var(--sepia);">🍳 Kitchen Cooktop &amp; Recipes</h2>
        <div id="kitchen-inventory-display" style="font-family: var(--sans); font-size: 0.85rem; color: var(--sepia); font-weight: bold;"></div>
      </div>
      <p style="font-size: 0.82rem; color: var(--faded); margin-bottom: var(--s4); font-family: var(--sans);">Combine pantry ingredients to cook traditional Brazilian delicacies and serve them to active guests to instantly boost their satisfaction!</p>
      <div class="purchase-grid" id="recipes-grid"></div>
    </div>
  `,
  purchase: `
    <div class="purchase-section">
      <div class="purchase-section-title">👥 Hire Staff</div>
      <div class="purchase-grid" id="staff-grid"></div>
    </div>
    <div class="purchase-section">
      <div class="purchase-section-title">🏗 Facility Upgrades</div>
      <div class="purchase-grid" id="upgrades-grid"></div>
    </div>
    <div class="purchase-section">
      <div class="purchase-section-title">🛎 Services</div>
      <div class="purchase-grid" id="services-grid"></div>
    </div>
    <div class="purchase-section">
      <div class="purchase-section-title">🏠 Room Expansions</div>
      <div class="purchase-grid" id="rooms-expand-grid"></div>
    </div>
    <div class="purchase-section">
      <div class="purchase-section-title">🌱 Land Expansions</div>
      <p style="font-size:.82rem;color:var(--faded);font-family:var(--sans);margin-bottom:var(--s4);">
        Your B&B map has finite space. Build a pool, garden, or extra rooms and you'll need more land.
        Each parcel adds new columns of tiles to your layout.
      </p>
      <div class="purchase-grid" id="land-grid"></div>
    </div>
  `,
  finances: `
    <div id="finances-panel">
      <div class="fin-sec">
        <h3>Balance</h3>
        <div class="fin-row"><span class="fin-label">Bank balance</span><span class="fin-val big" id="fin-balance">R$ 0</span></div>
        <div class="fin-row"><span class="fin-label">Revenue this week</span><span class="fin-val" id="fin-revenue">R$ 0</span></div>
        <div class="fin-row"><span class="fin-label">Daily expenses</span><span class="fin-val neg" id="fin-expenses">&ndash;R$ 0</span></div>
      </div>
      <div class="fin-sec">
        <h3>Reputation &amp; Occupancy</h3>
        <div class="fin-row"><span class="fin-label">Star rating</span><span class="rep-stars" id="fin-rep">&#11088;&#11088;&#11088;</span></div>
        <div class="fin-row"><span class="fin-label">Occupancy</span><span class="fin-val" id="fin-occ">0%</span></div>
      </div>
      <div class="fin-sec">
        <h3>All-time Stats</h3>
        <div class="fin-row"><span class="fin-label">Total guests hosted</span><span class="fin-val" id="fin-total-guests">0</span></div>
        <div class="fin-row"><span class="fin-label">Total revenue earned</span><span class="fin-val" id="fin-total-revenue">R$ 0</span></div>
        <div class="fin-row"><span class="fin-label">Events hosted</span><span class="fin-val" id="fin-events">0</span></div>
      </div>
      <div class="fin-sec">
        <h3>Facilities</h3>
        <div class="fac-row"><span class="fac-name">Cleanliness</span><div class="fac-bar"><div class="fac-fill" id="fac-clean" style="width:85%"></div></div><span class="fac-pct" id="fac-clean-p">85%</span></div>
        <div class="fac-row"><span class="fac-name">Comfort</span><div class="fac-bar"><div class="fac-fill" id="fac-comfort" style="width:70%"></div></div><span class="fac-pct" id="fac-comfort-p">70%</span></div>
        <div class="fac-row"><span class="fac-name">Amenities</span><div class="fac-bar"><div class="fac-fill" id="fac-amenities" style="width:60%"></div></div><span class="fac-pct" id="fac-amenities-p">60%</span></div>
      </div>
      <div class="fin-sec" id="sec-keepsakes">
        <h3>🏆 Pousada Keepsakes &amp; Story Treasures</h3>
        <p style="font-size:0.8rem;color:var(--faded);margin-bottom:var(--s3);">Precious mementos gifted by special guests, granting permanent bonuses to Ana and the B&amp;B.</p>
        <div id="keepsakes-display"></div>
      </div>
      <div class="fin-sec">
        <h3>Game Options</h3>
        <div class="fin-row" style="border-bottom: none; display: flex; gap: var(--s2); margin-top: var(--s2);">
          <button id="btn-save-game" class="gcf-btn gcf-primary" style="padding: var(--s2) var(--s4); font-size: 0.75rem;">&#128190; Save Game</button>
          <button id="btn-reset-game" class="gcf-btn gcf-secondary" style="padding: var(--s2) var(--s4); font-size: 0.75rem; border-color: var(--danger); color: var(--danger);">&#9888; Reset Progress</button>
        </div>
      </div>
    </div>
  `,
  reviews: `
    <div id="reviews-panel">
      <div id="reviews-summary"></div>
      <div id="reviews-controls" class="rv-controls">
        <div class="rv-filter-group" id="rv-star-filters">
          <button class="rv-filter-btn active" data-stars="all">All Stars</button>
          <button class="rv-filter-btn" data-stars="5">5 ★</button>
          <button class="rv-filter-btn" data-stars="4">4 ★</button>
          <button class="rv-filter-btn" data-stars="3">3 ★</button>
          <button class="rv-filter-btn" data-stars="1-2">1–2 ★</button>
        </div>
        <div class="rv-filter-group rv-filter-right">
          <select id="rv-type-filter" class="rv-select">
            <option value="all">👥 All Guest Types</option>
            <option value="tourist">🏖️ Tourists</option>
            <option value="culture">🎭 Culture Seekers</option>
            <option value="budget">🎒 Budget Travellers</option>
            <option value="family">👨‍👩‍👧 Families</option>
            <option value="business">💼 Business</option>
            <option value="honeymoon">💍 Honeymooners</option>
          </select>
          <div class="rv-search-wrapper">
            <input type="text" id="rv-search-input" class="rv-search" placeholder="🔍 Search reviews, tags, guests...">
            <button id="rv-search-clear" class="rv-search-clear" title="Clear search" style="display:none;">✕</button>
          </div>
        </div>
      </div>
      <div id="reviews-list"></div>
    </div>
  `
};

function injectTemplates() {
  document.getElementById('tab-guests').innerHTML = TEMPLATES.guests;
  document.getElementById('tab-rooms').innerHTML = TEMPLATES.rooms;
  document.getElementById('tab-map').innerHTML = TEMPLATES.map;
  document.getElementById('tab-events').innerHTML = TEMPLATES.events;
  document.getElementById('tab-pantry').innerHTML = TEMPLATES.pantry;
  document.getElementById('tab-purchase').innerHTML = TEMPLATES.purchase;
  document.getElementById('tab-finances').innerHTML = TEMPLATES.finances;
  document.getElementById('tab-reviews').innerHTML  = TEMPLATES.reviews;
}
