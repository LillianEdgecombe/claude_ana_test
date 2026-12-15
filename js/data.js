/* ═══════════════════════════════════════════════════════
   data.js  —  All static game data
═══════════════════════════════════════════════════════ */

/* ── ROOM TYPES ──────────────────────────────────────── */
const ROOM_TYPES = {
  standard: {
    name: 'Standard Room', icon: '🛏', basePay: 1.0,
    desc: 'Clean and comfortable. The backbone of the B&B.',
    satBonus: 0, costToAdd: 0,
  },
  suite: {
    name: 'Suite', icon: '🛋', basePay: 1.8,
    desc: 'Larger room with a sitting area. Tourists love it.',
    satBonus: 15, costToAdd: 3500,
  },
  family: {
    name: 'Family Room', icon: '👨‍👩‍👧', basePay: 1.4,
    desc: 'Extra beds and a cot. Families pay a premium.',
    satBonus: 10, costToAdd: 2200,
  },
  garden: {
    name: 'Garden Cabin', icon: '🌿', basePay: 1.6,
    desc: 'A little cabin in the orchard. Culture seekers adore it.',
    satBonus: 12, costToAdd: 4000,
  },
};

/* ── GUEST TYPES ─────────────────────────────────────── */
const GT = {
  tourist: {
    name: 'Obnoxious Tourist', icon: '🏖️', basePay: 220,
    baseSat: 45, stays: [2,4], personality: 'demanding',
    preferredRooms: ['suite'],
    requests: [
      { text: 'Demands a pool-facing room upgrade.', options: [
        { label: 'Move them to our best room',           sat:+25, cost:80,  effect:'+25 happiness' },
        { label: 'Offer a lovely fruit basket instead',  sat:+10, cost:20,  effect:'+10 happiness' },
        { label: 'Politely decline',                     sat:-10, cost:0,   effect:'–10 happiness' },
      ]},
      { text: 'Wants a private taxi arranged to the waterfall.', options: [
        { label: 'Arrange it and tip the driver',        sat:+20, cost:60,  effect:'+20 happiness' },
        { label: 'Give them the local bus info',         sat:+5,  cost:0,   effect:'+5 happiness' },
        { label: 'Say you\'re too busy',                 sat:-8,  cost:0,   effect:'–8 happiness' },
      ]},
      { text: 'Complains the breakfast wasn\'t luxurious enough.', options: [
        { label: 'Prepare a special spread tomorrow',    sat:+18, cost:35,  effect:'+18 happiness', consumable:'breakfast_ingredients', qty:3 },
        { label: 'Apologise and offer a discount',       sat:+8,  cost:50,  effect:'+8 happiness' },
        { label: 'Explain it\'s a traditional breakfast',sat:-5,  cost:0,   effect:'–5 happiness' },
      ]},
    ]
  },
  culture: {
    name: 'Culture Seeker', icon: '🎭', basePay: 160,
    baseSat: 70, stays: [3,6], personality: 'curious',
    preferredRooms: ['garden'],
    requests: [
      { text: 'Asks for a little Portuguese lesson.', options: [
        { label: 'Spend half an hour with them',         sat:+22, cost:0,   effect:'+22 happiness, Ana +mood', anaMood:5 },
        { label: 'Give them a pocket phrasebook',        sat:+12, cost:10,  effect:'+12 happiness' },
        { label: 'You\'re too busy today',               sat:-5,  cost:0,   effect:'–5 happiness' },
      ]},
      { text: 'Wants to know the best local market day.', options: [
        { label: 'Offer to take them yourself',          sat:+28, cost:0,   effect:'+28 happiness, –energy', anaEnergy:-15 },
        { label: 'Draw them a little hand-drawn map',    sat:+14, cost:0,   effect:'+14 happiness' },
        { label: 'Point them to the tourist board',      sat:+4,  cost:0,   effect:'+4 happiness' },
      ]},
      { text: 'Asks if they can join the kitchen for breakfast prep.', options: [
        { label: 'Yes! Make it a little lesson',         sat:+24, cost:0,   effect:'+24 happiness, Ana +mood', anaMood:8, consumable:'breakfast_ingredients', qty:2 },
        { label: 'They can watch but not cook',          sat:+10, cost:0,   effect:'+10 happiness' },
        { label: 'Kitchen is staff only',                sat:-8,  cost:0,   effect:'–8 happiness' },
      ]},
    ]
  },
  budget: {
    name: 'Budget Traveller', icon: '🎒', basePay: 85,
    baseSat: 78, stays: [1,3], personality: 'easygoing',
    preferredRooms: ['standard'],
    requests: [
      { text: 'Asks if they can use the kitchen tonight.', options: [
        { label: 'Of course — and offer fresh herbs',    sat:+20, cost:0,   effect:'+20 happiness, Ana +mood', anaMood:4 },
        { label: 'Yes, just clean up after please',      sat:+14, cost:0,   effect:'+14 happiness' },
        { label: 'Kitchen is staff only, sorry',         sat:-12, cost:0,   effect:'–12 happiness' },
      ]},
      { text: 'Wonders if there\'s a cheaper breakfast.', options: [
        { label: 'Make them pão de queijo yourself',     sat:+18, cost:15,  effect:'+18 happiness', consumable:'breakfast_ingredients', qty:1 },
        { label: 'Direct them to the local bakery',      sat:+8,  cost:0,   effect:'+8 happiness' },
        { label: 'The price is the price, sorry',        sat:-6,  cost:0,   effect:'–6 happiness' },
      ]},
    ]
  },
  family: {
    name: 'Family Group', icon: '👨‍👩‍👧‍👦', basePay: 340,
    baseSat: 60, stays: [4,7], personality: 'protective',
    preferredRooms: ['family'],
    requests: [
      { text: 'The kids need somewhere safe to play.', options: [
        { label: 'Set up a play corner in the garden',   sat:+30, cost:40,  effect:'+30 happiness' },
        { label: 'Show them the shaded lawn',            sat:+14, cost:0,   effect:'+14 happiness' },
        { label: 'Suggest the park down the road',       sat:+6,  cost:0,   effect:'+6 happiness' },
      ]},
      { text: 'They need an early breakfast before a day trip.', options: [
        { label: 'Wake early, have it ready by 7am',     sat:+25, cost:0,   effect:'+25 happiness, –energy', anaEnergy:-12, consumable:'breakfast_ingredients', qty:3 },
        { label: 'Leave out fruit and bread the night before', sat:+15, cost:8, effect:'+15 happiness', consumable:'breakfast_ingredients', qty:1 },
        { label: 'Normal breakfast time only',           sat:-10, cost:0,   effect:'–10 happiness' },
      ]},
    ]
  },
  business: {
    name: 'Business Traveller', icon: '💼', basePay: 280,
    baseSat: 65, stays: [1,2], personality: 'efficient',
    preferredRooms: ['standard','suite'],
    requests: [
      { text: 'Needs a quiet corner for a video call at 2pm.', options: [
        { label: 'Set up the reading room just for them', sat:+22, cost:0,  effect:'+22 happiness, –energy', anaEnergy:-5 },
        { label: 'Point them to the back garden',         sat:+10, cost:0,  effect:'+10 happiness' },
        { label: 'Common areas are shared, sorry',        sat:-8,  cost:0,  effect:'–8 happiness' },
      ]},
      { text: 'Asks for an itemised receipt for expenses.', options: [
        { label: 'Prepare a detailed one straight away',  sat:+18, cost:0,  effect:'+18 happiness' },
        { label: 'Provide a basic summary',               sat:+8,  cost:0,  effect:'+8 happiness' },
        { label: 'That\'s not something we usually do',   sat:-5,  cost:0,  effect:'–5 happiness' },
      ]},
    ]
  },
  honeymoon: {
    name: 'Honeymoon Couple', icon: '💑', basePay: 380,
    baseSat: 72, stays: [3,5], personality: 'romantic',
    preferredRooms: ['suite','garden'],
    requests: [
      { text: 'Would love a surprise romantic dinner in the garden.', options: [
        { label: 'Arrange candles, flowers, and a special menu', sat:+35, cost:80, effect:'+35 happiness', consumable:'beverages', qty:2 },
        { label: 'Set out a nice table with local fruit',        sat:+18, cost:20, effect:'+18 happiness', consumable:'breakfast_ingredients', qty:2 },
        { label: 'There\'s a nice restaurant in town',           sat:+4,  cost:0,  effect:'+4 happiness' },
      ]},
      { text: 'Asks if Ana can recommend a sunset spot.', options: [
        { label: 'Take them yourself to the secret viewpoint',   sat:+30, cost:0,  effect:'+30 happiness, –energy', anaEnergy:-10, anaMood:8 },
        { label: 'Draw a detailed little map with notes',        sat:+16, cost:0,  effect:'+16 happiness' },
        { label: 'Mention the hill near the church',             sat:+6,  cost:0,  effect:'+6 happiness' },
      ]},
    ]
  },
};

/* ── EVENTS ──────────────────────────────────────────── */
const EVENTS_DEF = [
  {
    id: 'bbq',
    name: 'Garden BBQ Evening',
    icon: '🔥',
    desc: 'A relaxed evening around the grill with local meats, farofa, and cold caipirinhas. Guests mingle and leave full and happy.',
    cost: 120,
    energyCost: 20,
    duration: 1,
    satBonus: { all: +18, family: +28, tourist: +22 },
    reputationBoost: 0.1,
    consumables: { food_supplies: 4, beverages: 3 },
    anaSprite: 'party',
    anaMood: +8,
    guestMin: 2,
    cooldown: 3,
  },
  {
    id: 'folklore',
    name: 'Local Folklore Evening',
    icon: '🪘',
    desc: 'A storyteller from the village shares legends and songs. Guests sit in the garden with drinks and listen to Brazil come alive.',
    cost: 80,
    energyCost: 10,
    duration: 1,
    satBonus: { all: +14, culture: +30 },
    reputationBoost: 0.15,
    consumables: { beverages: 2 },
    anaSprite: 'party',
    anaMood: +12,
    guestMin: 1,
    cooldown: 4,
  },
  {
    id: 'cooking',
    name: 'Brazilian Cooking Course',
    icon: '🍳',
    desc: 'Ana teaches guests to make feijoada, pão de queijo, and brigadeiro. Messy, joyful, and deeply memorable.',
    cost: 60,
    energyCost: 25,
    duration: 1,
    satBonus: { all: +20, culture: +32, budget: +24 },
    reputationBoost: 0.12,
    consumables: { breakfast_ingredients: 5, food_supplies: 2 },
    anaSprite: 'cooking',
    anaMood: +15,
    guestMin: 1,
    cooldown: 3,
  },
  {
    id: 'waterfall_tour',
    name: 'Waterfall Hike & Picnic',
    icon: '🏞️',
    desc: 'A guided walk through the forest to the local waterfall, with a packed lunch from the B&B kitchen.',
    cost: 95,
    energyCost: 30,
    duration: 1,
    satBonus: { all: +22, culture: +28, tourist: +25 },
    reputationBoost: 0.18,
    consumables: { food_supplies: 3, beverages: 2 },
    anaSprite: 'relaxed',
    anaMood: +10,
    guestMin: 1,
    cooldown: 4,
  },
  {
    id: 'capoeira',
    name: 'Capoeira Demonstration',
    icon: '🤸',
    desc: 'Local capoeira group performs in the garden. Guests can try a few moves. Energetic and spectacular.',
    cost: 150,
    energyCost: 8,
    duration: 1,
    satBonus: { all: +16, tourist: +26, culture: +22, family: +30 },
    reputationBoost: 0.14,
    consumables: { beverages: 2 },
    anaSprite: 'party',
    anaMood: +6,
    guestMin: 2,
    cooldown: 5,
  },
  {
    id: 'samba_night',
    name: 'Samba Night',
    icon: '💃',
    desc: 'A live band plays until late. The whole neighbourhood feels it. Guests dance, guests drink, guests never forget it.',
    cost: 200,
    energyCost: 15,
    duration: 1,
    satBonus: { all: +24, tourist: +32, honeymoon: +35 },
    reputationBoost: 0.2,
    consumables: { beverages: 5, food_supplies: 2 },
    anaSprite: 'party',
    anaMood: +10,
    guestMin: 2,
    cooldown: 6,
  },
  {
    id: 'yoga_sunrise',
    name: 'Sunrise Yoga in the Garden',
    icon: '🧘',
    desc: 'A gentle morning session in the orchard. Tea and fruit served after. Peaceful and restorative.',
    cost: 40,
    energyCost: 12,
    duration: 1,
    satBonus: { all: +12, culture: +18, business: +20 },
    reputationBoost: 0.08,
    consumables: { beverages: 1 },
    anaSprite: 'relaxed',
    anaMood: +14,
    guestMin: 1,
    cooldown: 2,
  },
];

/* ── SERVICES (purchasable add-ons) ──────────────────── */
const SERVICES_DEF = [
  {
    id: 'guide_service',
    name: 'In-house Travel Guide',
    icon: '🗺️',
    cost: 2000,
    dailyCost: 0,
    desc: 'A local guide on call for guests. Requests for tours become much easier to handle.',
    effect: 'Tour requests cost 30% less. Culture seekers +8 base satisfaction.',
    owned: false,
  },
  {
    id: 'airport_transfer',
    name: 'Airport Transfer Service',
    icon: '🚐',
    cost: 1500,
    dailyCost: 0,
    desc: 'A reliable driver partnership. Guests can be picked up and dropped off.',
    effect: 'Business travellers pay 10% more. Reduces one request type.',
    owned: false,
  },
  {
    id: 'bike_rental',
    name: 'Bicycle Rental Fleet',
    icon: '🚲',
    cost: 1200,
    dailyCost: 0,
    desc: 'Six bikes in the garden shed. Small joy, big reputation.',
    effect: 'All guests +5 arrival satisfaction. Culture seekers love it.',
    owned: false,
  },
  {
    id: 'laundry',
    name: 'Express Laundry Service',
    icon: '👕',
    cost: 800,
    dailyCost: 0,
    desc: 'Same-day laundry for guests who need it.',
    effect: 'Business travellers +10 satisfaction. Occasional extra income.',
    owned: false,
  },
];

/* ── UPGRADES (facilities) ───────────────────────────── */
const UPGRADES_DEF = [
  { id:'pool',      name:'Pool Area',               icon:'🏊', cost:5000, desc:'Guests love it. +15 satisfaction on arrival for all.',        effect:'Arrival sat +15', isPlaceable: true, footprint:{ w:2, h:2 } },
  { id:'wifi',      name:'Premium WiFi',            icon:'📶', cost:1500, desc:'Business travellers pay 20% more. Everyone appreciates it.',   effect:'Business pay ×1.2' },
  { id:'garden',    name:'Garden Orchard',          icon:'🌳', cost:2500, desc:'Fresh fruit each morning. Culture seekers adore it.',          effect:'Culture seekers pay ×1.15', isPlaceable: true, footprint:{ w:2, h:1 } },
  { id:'breakfast_upgrade', name:'Full Brazilian Breakfast', icon:'🍳', cost:3000, desc:'Feijoada, pão de queijo, fresh juice. Guests arrive happier.', effect:'Arrival sat +10' },
  { id:'hammock',   name:'Hammock Corner',          icon:'🪢', cost:800,  desc:'A cosy nook in the garden. A small daily joy for Ana.',        effect:'Ana mood +1/day' },
  { id:'library',   name:'Guest Library',           icon:'📚', cost:1200, desc:'A shelf of travel books and local guides.',                    effect:'Culture seekers pay ×1.1' },
  { id:'bar',       name:'Honesty Bar',             icon:'🍹', cost:2200, desc:'Self-serve drinks fridge in the garden. Generates daily income.', effect:'+R$40/day passive income', isPlaceable: true },
  { id:'spa_room',  name:'Spa & Massage Room',      icon:'💆', cost:4500, desc:'A quiet room for massages and treatment. Premium guests love it.', effect:'Honeymoon couples +20 sat, pay ×1.3', isPlaceable: true },
];

/* ── ROOM EXPANSIONS ─────────────────────────────────── */
const ROOM_EXPANSIONS = [
  { id:'room_7',   name:'Add Room 7 (Standard)',  icon:'🛏', cost:3500,  roomType:'standard', desc:'A new standard room to increase capacity.' },
  { id:'room_8',   name:'Add Room 8 (Standard)',  icon:'🛏', cost:3500,  roomType:'standard', desc:'Another standard room for busier seasons.' },
  { id:'suite_1',  name:'Convert a Room to Suite',icon:'🛋', cost:3500,  roomType:'suite',    desc:'Upgrade an existing room to a proper suite.' },
  { id:'family_1', name:'Add Family Room',        icon:'👨‍👩‍👧', cost:2200, roomType:'family',   desc:'Dedicated family room with space for children.' },
  { id:'cabin_1',  name:'Build Garden Cabin',     icon:'🌿', cost:4000,  roomType:'garden',   desc:'A standalone cabin in the orchard.' },
];

/* ── CONSUMABLES / PANTRY ────────────────────────────── */
const CONSUMABLES_DEF = {
  breakfast_ingredients: {
    name: 'Breakfast Ingredients',
    icon: '🥚',
    unit: 'portions',
    startStock: 20,
    maxStock: 50,
    dailyUse: 2,          // base use per occupied room per day
    reorderQty: 20,
    reorderCost: 60,      // per reorder
    lowThreshold: 8,
    desc: 'Eggs, cheese, fruit, pão de queijo mix, coffee.',
  },
  food_supplies: {
    name: 'General Food Supplies',
    icon: '🧺',
    unit: 'units',
    startStock: 15,
    maxStock: 40,
    dailyUse: 1,
    reorderQty: 15,
    reorderCost: 80,
    lowThreshold: 5,
    desc: 'Rice, beans, meats, vegetables for main meals and events.',
  },
  beverages: {
    name: 'Beverages',
    icon: '🍹',
    unit: 'units',
    startStock: 18,
    maxStock: 50,
    dailyUse: 1,
    reorderQty: 20,
    reorderCost: 70,
    lowThreshold: 6,
    desc: 'Juice, water, caipirinha ingredients, wine, soft drinks.',
  },
  cleaning_supplies: {
    name: 'Cleaning Supplies',
    icon: '🧹',
    unit: 'units',
    startStock: 12,
    maxStock: 30,
    dailyUse: 1,
    reorderQty: 12,
    reorderCost: 45,
    lowThreshold: 4,
    desc: 'Detergents, mops, cloths, disinfectants.',
  },
  toiletries: {
    name: 'Guest Toiletries',
    icon: '🧴',
    unit: 'sets',
    startStock: 24,
    maxStock: 60,
    dailyUse: 1,          // per occupied room
    reorderQty: 24,
    reorderCost: 55,
    lowThreshold: 8,
    desc: 'Shampoo, soap, towels, toothbrush kits.',
  },
};

/* ── ANA ACTIVITIES ──────────────────────────────────── */
const ANA_ACTIVITIES = [
  { id:'read',     name:'Read by the pool',        icon:'📖', sprite:'relaxed', energy:+18, mood:+10, stress:-15, cost:0,   time:'2h' },
  { id:'cook',     name:'Cook something lovely',   icon:'🍳', sprite:'cooking', energy:+8,  mood:+14, stress:-10, cost:30,  time:'3h', note:'Special breakfast tomorrow', consumable:'breakfast_ingredients', qty:-2 },
  { id:'garden',   name:'Tend the orchard',        icon:'🌱', sprite:'garden',  energy:+12, mood:+12, stress:-18, cost:0,   time:'2h', note:'Facilities +3' },
  { id:'meditate', name:'Yoga & meditation',       icon:'🧘', sprite:'relaxed', energy:+22, mood:+16, stress:-25, cost:0,   time:'1h' },
  { id:'music',    name:'Play bossa nova',         icon:'🎸', sprite:'music',   energy:+10, mood:+20, stress:-20, cost:0,   time:'2h' },
  { id:'swim',     name:'Swim in the pool',        icon:'🏊', sprite:'relaxed', energy:+20, mood:+10, stress:-12, cost:0,   time:'1h' },
  { id:'spa',      name:'Full spa day',            icon:'💆', sprite:'home',    energy:+38, mood:+24, stress:-40, cost:200, time:'all day' },
  { id:'market',   name:'Visit the local market',  icon:'🛒', sprite:'market',  energy:+5,  mood:+18, stress:-10, cost:0,   time:'3h', note:'Restocks pantry a little', restockAll: 3 },
];

/* ── ANA CHAT ────────────────────────────────────────── */
const ANA_CHAT = [
  {
    id:'feelings', icon:'🌿', label:'How are you feeling?', sub:'Check in on Ana',
    replies(s) {
      if (s.ana.stress > 65) return {
        says: "Honestly? A little stretched today. Running a full house takes more out of me than I sometimes admit. But I wouldn't trade it for anything. I just need to breathe more often.",
        choices:[
          { text:'You\'re allowed to ask for help, Ana.',  mood:+6, stress:-12 },
          { text:'Shall we plan an activity for you?',    mood:+4, stress:-8 },
          { text:'You\'re doing brilliantly — truly.',    mood:+10, stress:-5 },
        ]
      };
      if (s.ana.mood > 78) return {
        says: "I'm genuinely happy today. The light in the garden this morning was something else... and the guests seem settled. Everything feels right.",
        choices:[
          { text:'That makes me happy to hear.',         mood:+5 },
          { text:'You make this place what it is.',      mood:+8 },
        ]
      };
      return {
        says: "I'm alright — neither floating nor sinking. Made good coffee this morning and the orchid by reception bloomed, so I'll take that as a good sign.",
        choices:[
          { text:'An orchid is always a good sign.',     mood:+4 },
          { text:'Tell me what I can do to help.',       mood:+4, stress:-5 },
        ]
      };
    }
  },
  {
    id:'guests', icon:'👥', label:'Tell me about the guests', sub:'Ana\'s impressions',
    replies(s) {
      const n = s.guests.filter(g=>g.active).length;
      if (n === 0) return {
        says: "No one in at the moment. It's quiet in a good way — I've been airing the rooms, rearranging the bookshelf. The silence is a kind of hospitality too.",
        choices:[{ text:'Enjoy it while it lasts!',               mood:+4 }]
      };
      return {
        says: `We have ${n} guest${n>1?'s':''} right now. ${n>4?'A very full house — exciting but a little tiring.':n>2?'A nice busy feel.':'A manageable number.'} I try to learn one thing about each person who stays here.`,
        choices:[
          { text:'That\'s what makes this place special.',        mood:+7 },
          { text:'How are you holding up?',                       stress:-6 },
        ]
      };
    }
  },
  {
    id:'pantry', icon:'🥚', label:'How are our supplies?', sub:'Pantry & consumables',
    replies(s) {
      const low = Object.entries(s.pantry).filter(([,v])=>v<=CONSUMABLES_DEF[Object.keys(CONSUMABLES_DEF).find(k=>k)].lowThreshold);
      const lowItems = Object.entries(s.pantry)
        .filter(([k,v]) => v <= CONSUMABLES_DEF[k].lowThreshold)
        .map(([k]) => CONSUMABLES_DEF[k].name);
      if (lowItems.length > 0) return {
        says: `I've been meaning to mention — we're running low on ${lowItems.join(' and ')}. I'd feel better if we restocked before we get into trouble. Could you pop to the Pantry tab?`,
        choices:[
          { text:'On it — I\'ll reorder today.', mood:+4 },
          { text:'Noted, I\'ll take care of it.',  mood:+2 },
        ]
      };
      return {
        says: "Honestly, the pantry looks healthy right now. I checked this morning — good stock of everything. I love it when the kitchen feels full.",
        choices:[
          { text:'You keep such a good eye on things.', mood:+6 },
        ]
      };
    }
  },
  {
    id:'brazil', icon:'🇧🇷', label:'Tell me about Brazil', sub:'Stories & culture',
    replies() {
      const stories = [
        "There's a Festa Junina in town next month. People dance forró all night, eat milho verde, light paper lanterns. The smell of roasting corn takes me straight back to being small.",
        "My grandmother used to say 'A casa é sua' to every person who came through her door. The house is yours. That's what I try to give our guests.",
        "Did you know that the capybara is the most peaceful animal in the world? Every creature in the forest lives alongside it. I sometimes think about that when things get hectic.",
        "The jacaranda trees bloom purple in October. The whole road turns violet. I always think guests who come then are lucky, even if they don't know why.",
      ];
      return {
        says: stories[Math.floor(Math.random()*stories.length)],
        choices:[
          { text:'I love hearing your stories.',                   mood:+8 },
          { text:'You carry this place with such heart.',          mood:+10 },
        ]
      };
    }
  },
  {
    id:'advice', icon:'💡', label:'Ask for her advice', sub:'Running the B&B',
    replies() {
      const tips = [
        "A small personal touch — remembering a name, noticing someone looks tired — is worth more than any fancy amenity. People feel it.",
        "Rest is part of the work. If I'm exhausted, the guests feel it. A tired host makes a cold house.",
        "Don't worry too much about finances at the start. Build trust, and the money follows. My grandmother ran this at a loss for two years before word got around.",
        "Events are the soul of a B&B. One good samba night can turn a lukewarm guest into a lifelong advocate.",
        "Keep an eye on the pantry. Running out of breakfast ingredients at 7am is a particular kind of horror I'd like to spare you.",
      ];
      return {
        says: tips[Math.floor(Math.random()*tips.length)],
        choices:[
          { text:'That\'s really wise — thank you.',               mood:+5 },
          { text:'I\'ll keep that close.',                         mood:+3 },
        ]
      };
    }
  },
];

/* ── RANDOM CHALLENGES ───────────────────────────────── */
const CHALLENGES = [
  {
    id: 'broken_pipe',
    title: '🔧 Burst Pipe',
    desc: 'A pipe burst in the main corridor early this morning. Water everywhere.',
    urgency: 'high',
    options: [
      { label: 'Call a plumber immediately',      cost:350, facilityHit:{clean:-5},                 sat:-5,  anaStress:+8,  text:'Fixed quickly, minimal disruption.' },
      { label: 'Try to fix it yourself',          cost:80,  facilityHit:{clean:-15,comfort:-10},     sat:-12, anaStress:+15, text:'Patched it, but the comfort took a hit.' },
      { label: 'Close the affected room for today',cost:0,  facilityHit:{clean:-8},                  sat:-8,  anaStress:+10, text:'Guests are inconvenienced, but it\'s contained.' },
    ]
  },
  {
    id: 'power_cut',
    title: '⚡ Power Outage',
    desc: 'The electricity went out. The wifi is down and guests are restless.',
    urgency: 'high',
    options: [
      { label: 'Call the electrician straight away', cost:200, facilityHit:{amenities:-5},            sat:-6,  anaStress:+10, text:'Power restored by afternoon.' },
      { label: 'Set up candles and make it romantic', cost:30,  facilityHit:{},                       sat:+5,  anaStress:+5,  text:'Guests were charmed by the candlelit atmosphere.' },
      { label: 'Wait it out',                        cost:0,   facilityHit:{amenities:-15,comfort:-8},sat:-15, anaStress:+20, text:'It took hours. Everyone was frustrated.' },
    ]
  },
  {
    id: 'pest_problem',
    title: '🐜 Ant Infestation',
    desc: 'Ants have found their way into the kitchen and one guest room.',
    urgency: 'medium',
    options: [
      { label: 'Call pest control today',            cost:180, facilityHit:{clean:-5},                sat:-5,  anaStress:+6,  text:'Dealt with professionally. Sorted.' },
      { label: 'Natural remedies and deep clean',    cost:40,  facilityHit:{clean:-8},                sat:-8,  anaStress:+8,  text:'Managed it, but took most of the day.' },
      { label: 'Ignore it for now',                  cost:0,   facilityHit:{clean:-20},               sat:-18, anaStress:+12, text:'The ants spread. Guests noticed.' },
    ]
  },
  {
    id: 'bad_review',
    title: '📱 Bad Online Review',
    desc: 'A past guest left a harsh review online. Potential new guests might be put off.',
    urgency: 'medium',
    options: [
      { label: 'Write a thoughtful public response', cost:0,   reputationHit:-0.1,                    sat:0,   anaStress:+8,  anaMood:-5, text:'Your graceful response impressed others. Rep partially restored.' },
      { label: 'Reach out privately and apologise',  cost:50,  reputationHit:-0.2,                    sat:0,   anaStress:+5,  anaMood:-8, text:'They appreciated the gesture. Sting remains, but smaller.' },
      { label: 'Don\'t engage — let it pass',        cost:0,   reputationHit:-0.3,                    sat:0,   anaStress:+3,  anaMood:-12,text:'The review sits there. Others read it.' },
    ]
  },
  {
    id: 'supply_delay',
    title: '🚚 Supply Delivery Delayed',
    desc: 'The weekly supply delivery is stuck on the road. The pantry is getting thin.',
    urgency: 'medium',
    options: [
      { label: 'Go to the market yourself',          cost:40,  pantryBoost:{breakfast_ingredients:4,food_supplies:3}, anaStress:+5,  anaEnergy:-10, text:'Ana came back tired but the pantry is restocked.' },
      { label: 'Order emergency delivery',           cost:120, pantryBoost:{breakfast_ingredients:6,food_supplies:5,beverages:4},  anaStress:+3,  text:'Sorted, though it cost more than usual.' },
      { label: 'Make do with what we have',          cost:0,   pantryHit:{breakfast_ingredients:-4,food_supplies:-3}, anaStress:+8,  text:'We scraped by, but breakfast was thin today.' },
    ]
  },
  {
    id: 'noise_complaint',
    title: '🔊 Noise Complaint',
    desc: 'Two guests are clashing — one wants to sleep, the other came for the samba nights.',
    urgency: 'low',
    options: [
      { label: 'Mediate and find a compromise',      cost:0,   sat:-3, anaStress:+6,  anaMood:-5, text:'Both parties mollified. Ana was the diplomat she always is.' },
      { label: 'Offer one guest a room upgrade',     cost:80,  sat:+8, anaStress:+4,  text:'Smooth. The upgrader was delighted.' },
      { label: 'Ask the noisy guest to keep it down',cost:0,   sat:-8, anaStress:+3,  text:'They obliged reluctantly. Some tension remains.' },
    ]
  },
  {
    id: 'staff_sick',
    title: '🤒 Helper Called in Sick',
    desc: 'The part-time cleaner is unwell. Ana will have to cover today.',
    urgency: 'medium',
    options: [
      { label: 'Ana covers it — she\'ll manage',    cost:0,   facilityHit:{clean:-5}, anaEnergy:-20, anaStress:+12, text:'She managed but was exhausted by evening.' },
      { label: 'Hire a temp for the day',           cost:100, facilityHit:{},         anaEnergy:0,   anaStress:+3,  text:'A stranger cleaned, but rooms were fine.' },
      { label: 'Reduce cleaning to essentials only',cost:0,   facilityHit:{clean:-12},anaEnergy:-8,  anaStress:+6,  text:'Good enough, but not the usual standard.' },
    ]
  },
  {
    id: 'tropical_storm',
    title: '⛈️ Tropical Storm Warning',
    desc: 'A storm is coming tonight. Guests are anxious and outdoor plans are cancelled.',
    urgency: 'high',
    options: [
      { label: 'Organise a cosy indoor evening',    cost:40,  sat:+10, facilityHit:{},           anaEnergy:-10, text:'Candles, games, and stories. Guests loved the intimacy.' },
      { label: 'Prepare rooms and reassure guests', cost:0,   sat:+2,  facilityHit:{},           anaEnergy:-8,  anaStress:+8, text:'Everything was secured. Guests felt looked after.' },
      { label: 'Let them sort themselves out',      cost:0,   sat:-12, facilityHit:{clean:-10},  anaStress:+5,  text:'Some guests were unhappy about the lack of guidance.' },
    ]
  },
];

/* ── MAP SYNERGIES ───────────────────────────────────── */
const SYNERGIES = {
  pool: { all: +5, tooltip: 'Pool adjacent: +5 sat' },
  garden: { all: +3, culture: +8, tooltip: 'Garden adjacent: +3 sat (Culture +8)' },
  bar: { tourist: +5, business: +5, family: -8, budget: -5, tooltip: 'Bar adjacent: Loud (+ tourist/biz, - family/budget)' },
  spa_room: { honeymoon: +10, all: +4, tooltip: 'Spa adjacent: +4 sat (Honeymoon +10)' },
};

/* ── MORNING EVENTS (Partnership) ────────────────────── */
const MORNING_EVENTS = [
  {
    id: 'coffee_1',
    text: "Morning! I was thinking about the old recipe book my grandmother left. I'd like to try making her special guava pastry, but we're out of guava.",
    options: [
      { label: 'Give her R$40 to go to the market', cost: 40, trust: +15, mood: +10, text: 'She beamed. "I\'ll bring you back the first one fresh from the oven!"' },
      { label: 'Suggest she uses what we have', cost: 0, trust: -5, mood: -5, text: '"I suppose I can try to adapt it," she said, looking a little deflated.' },
      { label: 'Tell her we are too busy today', cost: 0, trust: -10, mood: -10, text: 'She nodded quietly. "Of course, you\'re right."' }
    ]
  },
  {
    id: 'coffee_2',
    text: "A guest complained about a smudge on the window. Honestly, I spent an hour cleaning that room. It's frustrating.",
    options: [
      { label: 'Defend Ana and ignore the guest', cost: 0, trust: +10, mood: +5, text: '"Thank you. It\'s nice to know you have my back."' },
      { label: 'Offer to re-clean it yourself', cost: 0, trust: +20, mood: +15, energy: -15, text: 'She looked surprised. "Really? That... that means a lot."' },
      { label: 'Tell her to go clean it again', cost: 0, trust: -15, mood: -15, text: 'She sighed. "Fine. I\'ll do it right now."' }
    ]
  },
  {
    id: 'coffee_3',
    text: "The local radio is having a B&B spotlight segment. The host wants to interview someone from our place.",
    options: [
      { label: 'Tell Ana she should do it', cost: 0, trust: +12, mood: +10, text: 'She looked nervous but excited. "I\'ll talk about our beautiful garden!"' },
      { label: 'Do the interview yourself', cost: 0, trust: +5, mood: +0, text: 'She seemed relieved to not have to speak on air.' },
      { label: 'Politely decline the radio station', cost: 0, trust: -5, mood: -5, text: '"Shame," she murmured. "It would have been good exposure."' }
    ]
  },
  {
    id: 'coffee_4',
    text: "I was looking at our finances. We're doing well, but I feel like we should invest more in the guest experience.",
    options: [
      { label: 'Agree and give her a R$100 budget', cost: 100, trust: +25, mood: +15, text: 'Her eyes lit up. "I know exactly what to do with this!"' },
      { label: 'Agree, but say we need to wait', cost: 0, trust: +5, mood: +5, text: '"That\'s sensible," she agreed.' },
      { label: 'Tell her to just focus on her duties', cost: 0, trust: -20, mood: -15, text: 'She stepped back. "I understand. I\'ll get back to work."' }
    ]
  },
  {
    id: 'coffee_5',
    text: "I barely slept last night. I kept thinking about the guests in Room 3... did we remember to give them extra towels?",
    options: [
      { label: 'Reassure her and tell her to take a break', cost: 0, trust: +15, mood: +10, energy: +10, text: '"You\'re right. I need to breathe. Thank you."' },
      { label: 'Go check on Room 3 yourself', cost: 0, trust: +18, mood: +12, energy: -5, text: '"You checked? Oh, that\'s a relief. Thank you so much."' },
      { label: 'Remind her she needs to be more organized', cost: 0, trust: -15, mood: -15, text: '"I know, I know..." she said, rubbing her temples.' }
    ]
  }
];

/* ── WEATHERS & SEASONS ──────────────────────────────── */
const WEATHERS = ['☀️ Sunny','🌤 Partly cloudy','🌧 Rainy','⛅ Overcast','🌈 After the rain','🌪 Windy','🌡 Very hot'];
const SEASONS  = ['☀️ Summer','🍂 Autumn','❄️ Winter','🌸 Spring'];

/* ── SPRITES ─────────────────────────────────────────── */
const SPRITES = {
  happy:   ['new/ana_happy_1.png'],
  neutral: ['new/ana_neutral_1.png'],
  stressed:['new/ana_stressed_1.png'],
  sad:     ['new/ana_sad_1.png'],
  relaxed: ['new/ana_relaxed_1.png'],
  cooking: ['new/ana_cooking_1.png'],
  party:   ['new/ana_party_1.png'],
  home:    ['new/ana_rest_1.png'],
  garden:  ['new/ana_garden_1.png'],
  music:   ['new/ana_music_1.png'],
  market:  ['new/ana_market_1.png'],
  coffee:  ['new/ana_coffee_1.png'],
};

/* ── STAFF DEFINITIONS ───────────────────────────────── */
const STAFF_DEF = [
  {
    id: 'cleaner',
    name: 'Thiago (Cleaner)',
    icon: '🧹',
    dailyCost: 50,
    desc: 'Deep cleans rooms on checkout automatically. Reduces daily cleanliness decay by 60%.',
    effect: 'Clean decay -60% · Auto-clean checkouts',
  },
  {
    id: 'cook',
    name: 'Mariana (Cook)',
    icon: '👩‍🍳',
    dailyCost: 70,
    desc: 'Prepares delicious breakfasts. Boosts guest breakfast satisfaction by +8 and reduces ingredient pantry decay.',
    effect: 'Guest arrival sat +8 · Reduces pantry food use',
  },
  {
    id: 'guide',
    name: 'Bruno (Tour Guide)',
    icon: '🧭',
    dailyCost: 90,
    desc: 'Organizes outdoor events. Unlocks specialized tours, reduces event costs by 20%, and boosts reputation.',
    effect: 'Event costs -20% · Extra event reputation boost',
  }
];


/* ── RECIPES ─────────────────────────────────────────── */
const RECIPES_DEF = [
  {
    id: 'pao_de_queijo',
    name: 'Pão de Queijo',
    icon: '🧀',
    desc: 'Fluffy cheese bread fresh from the oven. A B&B breakfast staple.',
    ingredients: { breakfast_ingredients: 2 },
    satBonus: 12,
    preferredTypes: ['budget', 'culture'],
    anaMood: +6,
  },
  {
    id: 'feijoada',
    name: 'Feijoada',
    icon: '🍲',
    desc: 'Hearty black bean stew with sausage and pork. A celebration in a pot.',
    ingredients: { food_supplies: 3, beverages: 1 },
    satBonus: 22,
    preferredTypes: ['family', 'budget', 'culture'],
    anaMood: +10,
  },
  {
    id: 'caipirinha',
    name: 'Caipirinha Special',
    icon: '🍹',
    desc: 'Brazil\'s national cocktail, made with fresh lime and cachaça. Irresistible.',
    ingredients: { beverages: 2 },
    satBonus: 20,
    preferredTypes: ['tourist', 'honeymoon'],
    anaMood: +8,
  },
  {
    id: 'brigadeiro',
    name: 'Brigadeiro Plate',
    icon: '🍫',
    desc: 'Chocolate truffles rolled in sprinkles. A Brazilian classic that delights everyone.',
    ingredients: { breakfast_ingredients: 1, food_supplies: 1 },
    satBonus: 15,
    preferredTypes: ['family', 'honeymoon', 'tourist'],
    anaMood: +7,
  },
];

/* ── ACHIEVEMENTS ────────────────────────────────────── */
const ACHIEVEMENTS_DEF = [
  {
    id: 'samba_king',
    name: 'Samba King/Queen',
    icon: '💃',
    desc: 'Host 5 events in total — the life of the party!',
    check: (s) => (s.stats.eventsHosted || 0) >= 5,
    reward: 'Ana starts next day with +10 mood.',
    rewardFn: (s) => { s.ana.mood = Math.min(100, s.ana.mood + 10); },
  },
  {
    id: 'eco_warrior',
    name: 'Eco-Warrior',
    icon: '🌿',
    desc: 'Keep cleanliness above 80% for 10 days running.',
    check: (s) => s._cleanStreakDays >= 10,
    reward: 'Pantry reorders cost 10% less.',
    rewardFn: () => {},
  },
  {
    id: 'self_care',
    name: 'Self-Care First',
    icon: '🛁',
    desc: 'Give Ana 5 rest days total.',
    check: (s) => (s.stats.restDays || 0) >= 5,
    reward: 'Ana gains +5 energy each morning.',
    rewardFn: () => {},
  },
  {
    id: 'boa_constrictor',
    name: 'Boa Constrictor',
    icon: '💸',
    desc: 'Earn R$50,000 in total revenue.',
    check: (s) => s.stats.totalRevenue >= 50000,
    reward: 'A headline in the local paper! Reputation +0.5.',
    rewardFn: (s) => { s.reputation = Math.min(5, s.reputation + 0.5); },
  },
  {
    id: 'full_house',
    name: 'Full House',
    icon: '🏡',
    desc: 'Have all rooms occupied at the same time.',
    check: (s) => s.guests.filter(g => g.active).length >= s.rooms.length && s.rooms.length >= 6,
    reward: 'A perfect day! All guests get +5 satisfaction.',
    rewardFn: (s) => { s.guests.filter(g => g.active).forEach(g => { g.sat = Math.min(100, g.sat + 5); }); },
  },
  {
    id: 'master_chef',
    name: 'Master Chef',
    icon: '👨‍🍳',
    desc: 'Cook 10 dishes in the Kitchen Cooktop.',
    check: (s) => (s.stats.dishesCooked || 0) >= 10,
    reward: 'Ana\'s cooking reputation soars! Repeat guests +15% chance.',
    rewardFn: () => {},
  },
  {
    id: 'five_star_haven',
    name: 'Hospitality Icon',
    icon: '⭐',
    desc: 'Receive at least three 5-star guest reviews.',
    check: (s) => (s.reviews || []).filter(r => r.stars === 5).length >= 3,
    reward: 'Word of mouth spreads! Reputation +0.3.',
    rewardFn: (s) => { s.reputation = Math.min(5, s.reputation + 0.3); },
  },
];

/* ── LAND EXPANSIONS ────────────────────────────────── */
const LAND_EXPANSIONS = [
  {
    id: 'parcel_small',
    name: 'Small Land Parcel',
    icon: '🌱',
    cost: 3000,
    cols: 1,
    maxPurchases: 3,
    desc: 'A modest strip of land next to the B&B. Opens up 5 new map tiles for construction.',
  },
  {
    id: 'parcel_large',
    name: 'Large Land Parcel',
    icon: '🌾',
    cost: 6000,
    cols: 2,
    maxPurchases: 2,
    desc: 'A generous plot that significantly expands your grounds. Adds 10 new map tiles.',
  },
];

/* ── ROOM DECORATIONS ─────────────────────────────────────
   Permanent per-room upgrades. Stacks. Shown on room cards.
   satBonus applies every time a guest checks IN to that room.
   preferredTypes[] guests get an extra bonus from this decor.
─────────────────────────────────────────────────────────── */
const ROOM_DECOR_DEF = [
  {
    id: 'flowers',
    name: 'Fresh Flowers',
    icon: '🌸',
    desc: 'A vase of tropical blooms refreshed every day. Universally adored.',
    cost: 120,
    satBonus: 6,
    preferredTypes: ['culture', 'honeymoon'],
    preferredBonus: 4,
    flavor: 'The room smells like a garden in bloom.',
  },
  {
    id: 'artwork',
    name: 'Local Artwork',
    icon: '🖼',
    desc: 'A framed piece by a local artist. Culture seekers are delighted.',
    cost: 250,
    satBonus: 5,
    preferredTypes: ['culture', 'tourist'],
    preferredBonus: 8,
    flavor: 'The artwork draws the eye and sparks conversation.',
  },
  {
    id: 'aromatherapy',
    name: 'Aromatherapy Kit',
    icon: '🕯',
    desc: 'Handmade candles and eucalyptus oil. Perfect for relaxation.',
    cost: 90,
    satBonus: 7,
    preferredTypes: ['honeymoon', 'budget'],
    preferredBonus: 5,
    flavor: 'A warm, calming scent fills the room.',
  },
  {
    id: 'plush_bedding',
    name: 'Plush Bedding',
    icon: '🛏',
    desc: 'Egyptian-cotton sheets and extra pillows. Everyone sleeps better.',
    cost: 320,
    satBonus: 10,
    preferredTypes: ['tourist', 'business', 'family'],
    preferredBonus: 5,
    flavor: 'The bed is impossibly soft — guests linger in it.',
  },
  {
    id: 'mini_bar',
    name: 'Mini Bar',
    icon: '🍾',
    desc: 'Chilled local drinks and snacks stocked daily. A premium touch.',
    cost: 400,
    satBonus: 12,
    preferredTypes: ['tourist', 'business', 'honeymoon'],
    preferredBonus: 6,
    flavor: 'A little clinking of ice — the perfect welcome.',
  },
];

/* ── LEGACY REVIEW TEXTS ──────────────────────────────────
   Keyed by guest type -> star count (1-3) -> array of blurbs.
─────────────────────────────────────────────────────────── */
const REVIEW_TEXTS = {
  tourist: {
    1: [
      "Honestly expected more for the price. The pool was smaller than advertised.",
      "Nice location but the amenities felt dated. Breakfast was disappointing.",
      "Beds were comfortable but room for improvement. Wouldn't rush back.",
    ],
    2: [
      "A pleasant stay overall. The host was warm but a few things could be polished.",
      "Good value for the area. Breakfast was decent and the garden is lovely.",
      "Not quite 5-star, but Ana made us feel welcome. Would consider returning.",
    ],
    3: [
      "Absolutely wonderful! Ana thought of everything — pure luxury.",
      "Best B&B we've stayed at in Brazil. Stunning garden, incredible breakfast!",
      "Every detail was perfect. We're already planning our return trip.",
    ],
  },
  culture: {
    1: [
      "Loved the area but the place felt rushed. Would've appreciated more local tips.",
      "Charming idea but the rooms need some love. The cultural experience was thin.",
      "The B&B has potential but felt hollow compared to what we hoped for.",
    ],
    2: [
      "Ana shared lovely insights about the region. The room could use a refresh.",
      "Enjoyed learning about local culture here. A few rough edges though.",
      "The garden cabin was cozy and atmospheric. Not quite everything we dreamed of.",
    ],
    3: [
      "Ana gave us the most authentic cultural experience — magical! 🌿",
      "We left knowing so much more about this place. Deeply enriching stay.",
      "The folklore evening alone was worth the trip. We'll be back for more!",
    ],
  },
  budget: {
    1: [
      "A bit rough around the edges but I suppose you get what you pay for.",
      "Friendly staff but the maintenance could use some attention.",
      "The price was right but I was hoping for a little more warmth.",
    ],
    2: [
      "Good value for money. Ana is lovely and the breakfast was a nice touch.",
      "Cozy and honest. Not flashy but it felt like home. Worth every cent.",
      "Exactly what a backpacker needs. Clean, friendly, affordable.",
    ],
    3: [
      "Ana is a gem! Made us feel like family. Incredible value. 💛",
      "Best bang for your buck in the region. Warm, clean, and full of heart!",
      "We were blown away by how much care went into every detail. Amazing!",
    ],
  },
  family: {
    1: [
      "Kids were okay but we expected more family-friendly spaces.",
      "The garden was nice but the facilities weren't quite up to family needs.",
      "It was fine but a bit stressful travelling with little ones here.",
    ],
    2: [
      "The kids had fun and we felt comfortable. A good family option.",
      "Ana was patient and kind with the children. The family room was spacious.",
      "Solid choice for families. The garden kept the kids happy all afternoon.",
    ],
    3: [
      "The kids are STILL talking about the garden and the cookies! 👨‍👩‍👧‍👦",
      "Ana set up the most magical evening for us. Whole family absolutely loved it!",
      "Could not have asked for a better family getaway. Superb in every way!",
    ],
  },
  business: {
    1: [
      "WiFi was inconsistent and the workspace was limited. Hard to get work done.",
      "The logistics weren't seamless. I needed more reliable services.",
      "Decent location but a business traveller needs more efficiency.",
    ],
    2: [
      "Functional and comfortable. Ana accommodated my early checkout without fuss.",
      "Good workspace and reliable internet. A bit quiet but that suited me fine.",
      "Solid choice for a business trip. Nothing flashy but professional and clean.",
    ],
    3: [
      "Everything was seamless — fast WiFi, great coffee, and a quiet workspace. 💼",
      "Ana anticipated every need before I even asked. Extraordinary service.",
      "The most productive work trip I've had. Highly recommend for business stays!",
    ],
  },
  honeymoon: {
    1: [
      "It was sweet but we expected more romance for our honeymoon.",
      "A few nice touches but we've had more romantic getaways elsewhere.",
      "The idea was there but the execution needed more thought for couples.",
    ],
    2: [
      "A lovely romantic atmosphere. The garden at sunset was genuinely beautiful.",
      "Ana clearly put thought into making it special. We left with warm memories.",
      "Very romantic overall. A couple of small hiccups but nothing that ruined it.",
    ],
    3: [
      "The rose petals and love note — we cried happy tears! Perfect honeymoon. 💍",
      "Ana created pure magic for us. We'll cherish this trip forever.",
      "Every moment felt curated for love. An absolute dream of a honeymoon!",
    ],
  },
};

/* ── GUEST IDENTITIES & PROCEDURAL REVIEWS ──────────────────
   Rich, diverse identities and modular procedural review text
   that dynamically incorporates actual guest stay experiences.
─────────────────────────────────────────────────────────── */

const GUEST_NAMES = {
  tourist: [
    { name: "Tyler & Ashley", origin: "California, USA" },
    { name: "Julian Thorne", origin: "London, UK" },
    { name: "Chloe & Baptiste", origin: "Nice, France" },
    { name: "Astrid Lind", origin: "Stockholm, Sweden" },
    { name: "Lucas & Camila", origin: "Rio de Janeiro, Brazil" },
    { name: "Oliver Bennett", origin: "Sydney, Australia" },
    { name: "Markus Weber", origin: "Munich, Germany" },
    { name: "Elena Rostova", origin: "Prague, Czech Republic" },
  ],
  culture: [
    { name: "Dr. Arthur Lima", origin: "Brasília, Brazil" },
    { name: "Elena Dubois", origin: "Lyon, France" },
    { name: "Mateo Rossi", origin: "Buenos Aires, Argentina" },
    { name: "Isabela Fontes", origin: "Salvador, Brazil" },
    { name: "Hiroshi & Yuka", origin: "Kyoto, Japan" },
    { name: "Prof. Henrique Neves", origin: "Coimbra, Portugal" },
    { name: "Clara Mendonça", origin: "Belo Horizonte, Brazil" },
    { name: "Søren Nielsen", origin: "Copenhagen, Denmark" },
  ],
  budget: [
    { name: "Liam O'Connor", origin: "Dublin, Ireland" },
    { name: "Gabriel Santos", origin: "São Paulo, Brazil" },
    { name: "Maya & Leo", origin: "Valparaíso, Chile" },
    { name: "Frederik & Mia", origin: "Amsterdam, Netherlands" },
    { name: "Pedro Alencar", origin: "Recife, Brazil" },
    { name: "Katarina Novak", origin: "Ljubljana, Slovenia" },
    { name: "Jonas Meyer", origin: "Berlin, Germany" },
    { name: "Fernanda Lima", origin: "Porto Alegre, Brazil" },
  ],
  family: [
    { name: "The Silva Family", origin: "Curitiba, Brazil" },
    { name: "David & Sarah Miller", origin: "Toronto, Canada" },
    { name: "The Ferreira Clan", origin: "São Paulo, Brazil" },
    { name: "Carlos, Andrea & kids", origin: "Montevideo, Uruguay" },
    { name: "The Barbosa Family", origin: "Goiânia, Brazil" },
    { name: "Marco & Giulia Bianchi", origin: "Florence, Italy" },
    { name: "The Costa Family", origin: "Florianópolis, Brazil" },
  ],
  business: [
    { name: "Mariana Souza, Tech Dir.", origin: "São Paulo, Brazil" },
    { name: "Dr. Roberto Guimarães", origin: "Campinas, Brazil" },
    { name: "Alexandre Dupuis", origin: "Geneva, Switzerland" },
    { name: "Beatriz Nogueira, Consultant", origin: "Rio de Janeiro, Brazil" },
    { name: "Patrick Stewart", origin: "Boston, USA" },
    { name: "Carolina Vance", origin: "Austin, USA" },
    { name: "Eduardo Prado", origin: "Belo Horizonte, Brazil" },
  ],
  honeymoon: [
    { name: "Thiago & Beatriz", origin: "Lisbon, Portugal" },
    { name: "Lucas & Clara", origin: "São Paulo, Brazil" },
    { name: "Sophie & Marc", origin: "Paris, France" },
    { name: "Felipe & Renata", origin: "Porto Alegre, Brazil" },
    { name: "Daniel & Mariana", origin: "Rio de Janeiro, Brazil" },
    { name: "Amara & Zoe", origin: "Melbourne, Australia" },
    { name: "Rodrigo & Camila", origin: "Curitiba, Brazil" },
  ],
};

const PROCEDURAL_REVIEW_DATA = {
  titles: {
    5: [
      "An emerald paradise — Ana is the soul of hospitality!",
      "Best B&B experience in Brazil! Simply unforgettable.",
      "Pure magic from sunrise to starlight in the jungle.",
      "Warmth, flavor, and peace — exceeded every dream!",
      "Flawless hospitality that touched our hearts.",
      "Came as travelers, left as family!",
      "A five-star sanctuary nestled in lush green serenity."
    ],
    4: [
      "A truly lovely jungle sanctuary with wonderful charm.",
      "Delicious homemade food and authentic Brazilian warmth.",
      "Very relaxing stay — peaceful and full of character.",
      "A cozy, authentic hideaway with great soul.",
      "Great vibes! Loved the garden and the serene atmosphere.",
      "Comfortable, welcoming, and delightfully picturesque."
    ],
    3: [
      "Charming location, but a few areas need polish.",
      "Decent stay overall, with lots of natural potential.",
      "Mixed experience — lovely setting, but some hiccups.",
      "Warm host, though room upkeep could be improved.",
      "A pleasant brief stopover with room for growth.",
      "Good intentions, but minor frustrations along the way."
    ],
    2: [
      "Disappointed — didn't quite live up to expectations.",
      "Beautiful setting let down by neglected upkeep.",
      "Felt underwhelmed and ran into several frustrations.",
      "Needs more care and attention from management.",
      "Could be great, but currently falls short.",
      "Lacking in comfort and responsiveness during our stay."
    ],
    1: [
      "Terrible experience — would not recommend.",
      "Severely neglected facilities and uncomfortable stay.",
      "Completely ruined what was supposed to be a relaxing getaway.",
      "Far below acceptable hospitality standards. Avoid.",
      "Unresolved complaints and unacceptable conditions."
    ]
  },

  intros: {
    tourist: {
      positive: [
        "We traveled across the world looking for tropical tranquility, and staying in {roomName} gave us exactly that.",
        "From the moment we arrived at Ana's Emerald B&B, our vacation felt curated with warmth and care.",
        "The setting in the jungle canopy is spectacular, and {roomName} was the perfect home base for exploring."
      ],
      neutral: [
        "We booked {roomName} looking forward to an exotic getaway. The property has obvious natural charm.",
        "A pleasant enough spot to recharge during our Brazilian holiday, though not without small quirks."
      ],
      negative: [
        "We booked {roomName} with high hopes for a luxury jungle retreat, but were severely let down.",
        "Our vacation was marred by basic inconveniences and a general lack of hospitality."
      ]
    },
    culture: {
      positive: [
        "As travelers who cherish local culture and folklore, staying in {roomName} was an authentic delight.",
        "Ana's B&B is infused with genuine regional spirit, cultural warmth, and natural beauty.",
        "Our time in {roomName} felt less like staying in a commercial hotel and more like being welcomed into a cultural haven."
      ],
      neutral: [
        "The cultural vibe and local lore were lovely, though {roomName} felt a bit sparse in places.",
        "A quaint place to experience regional rhythms, but a few rough edges stood out."
      ],
      negative: [
        "We hoped for an enriching immersion into local heritage, but felt our expectations were unmet.",
        "The cultural charm couldn't make up for the uncomfortable shortcomings in {roomName}."
      ]
    },
    budget: {
      positive: [
        "Hands down the warmest, most generous B&B I have ever stayed at on a backpacker budget!",
        "Staying in {roomName} proved you don't need a massive fortune to experience authentic luxury and heart.",
        "Clean, comfortable, and full of soul — worth every single Real and then some."
      ],
      neutral: [
        "Solid value for money for any traveler passing through. Honest and straightforward.",
        "Cozy and rustic in {roomName}. A few hiccups with facilities, but the price was fair."
      ],
      negative: [
        "I understand it is budget-friendly, but {roomName} lacked fundamental basics.",
        "Cutting corners was far too obvious here, making the stay frustrating."
      ]
    },
    family: {
      positive: [
        "Traveling with the whole family can be stressful, but {roomName} made everything effortless and joyous.",
        "The kids fell in love with the gardens and orchard, and we parents finally got to truly relax.",
        "Ana created the most magical family memories for all of us during our stay in {roomName}."
      ],
      neutral: [
        "A decent spot for the family. The kids enjoyed the grounds, though indoor spaces were a bit tight.",
        "Our family had a good time overall, with just a few small hiccups along the way."
      ],
      negative: [
        "Traveling with children here proved very difficult due to neglected facilities and lack of care.",
        "Our family holiday was completely disrupted by multiple issues in {roomName}."
      ]
    },
    business: {
      positive: [
        "As a busy professional, finding peace, fast Wi-Fi, and top-tier hospitality in {roomName} was a dream.",
        "The most productive and tranquil business retreat I have had all year.",
        "Seamless logistics, quiet surroundings, and impeccable hospitality allowed me to focus and recharge."
      ],
      neutral: [
        "Functional and quiet enough for work in {roomName}, though a few logistical details could be tightened.",
        "A unique setting for a business trip, with solid positives and a couple of minor inconveniences."
      ],
      negative: [
        "Working remotely from {roomName} was an exercise in frustration due to unreliable infrastructure.",
        "A business traveler needs efficiency and reliability, both of which were lacking here."
      ]
    },
    honeymoon: {
      positive: [
        "We chose Ana's Emerald B&B for our honeymoon, and {roomName} felt like pure, private heaven.",
        "Every single detail whispered romance — watching the twilight settle over the orchard was unforgettable.",
        "Our honeymoon could not have been more romantic, intimate, and magical. We cried happy tears leaving!"
      ],
      neutral: [
        "The romantic atmosphere and lush garden were lovely, though {roomName} had a few minor flaws.",
        "A sweet place for a couple's getaway, though we expected a bit more polish for a honeymoon."
      ],
      negative: [
        "Our honeymoon was spoiled by maintenance issues and a distinct lack of care in {roomName}.",
        "We had dreamed of a romantic haven, but left feeling stressed and disappointed."
      ]
    }
  },

  dishHighlights: {
    pao_de_queijo: {
      high: "That warm, freshly baked Pão de Queijo served straight from the oven at breakfast was downright heavenly!",
      neutral: "The homemade pão de queijo in the morning was definitely a comforting highlight of our stay.",
      tag: "#PãoDeQueijo"
    },
    feijoada: {
      high: "Ana's rich, slow-simmered homemade feijoada dinner brought everyone together on the veranda like one big family.",
      neutral: "Sharing the feijoada dinner under the evening stars was hearty and deeply satisfying.",
      tag: "#FeijoadaDinner"
    },
    caipirinha: {
      high: "Sipping Ana's chilled fresh lime caipirinhas on the garden deck as sunset turned violet was absolute bliss.",
      neutral: "The caipirinha special on the patio was a crisp, refreshing treat after a hot afternoon.",
      tag: "#CaipirinhaSpecial"
    },
    brigadeiro: {
      high: "Ending our evening with decadent, handmade chocolate brigadeiros was the sweetest Brazilian touch!",
      neutral: "The brigadeiro treats in the afternoon put big smiles on our faces.",
      tag: "#SweetBrigadeiros"
    }
  },

  eventHighlights: {
    samba_night: {
      high: "The Samba Night was the absolute pinnacle of our trip — irresistible music, vibrant dancing, and pure joy!",
      neutral: "The live samba evening brought lively rhythm and festive energy to the property.",
      tag: "#SambaNight"
    },
    capoeira: {
      high: "The Capoeira workshop was exhilarating! Learning the berimbau rhythms and graceful movements was unforgettable.",
      neutral: "Enjoyed watching the capoeira demonstration under the palm trees in the orchard.",
      tag: "#CapoeiraWorkshop"
    },
    folklore: {
      high: "Gathering around the fire pit listening to traditional Brazilian folklore and legends was pure enchantment.",
      neutral: "The folklore storytelling session was quaint, cozy, and culturally illuminating.",
      tag: "#FolkloreNight"
    },
    fruit_tasting: {
      high: "Tasting jabuticaba, passionfruit, and sweet tropical mango freshly picked right in the orchard opened our eyes!",
      neutral: "The tropical fruit tasting was delicious and gave us a wonderful glimpse into local flora.",
      tag: "#FruitTasting"
    }
  },

  decorHighlights: {
    flowers: {
      text: "The vase of fragrant fresh tropical flowers in our room was a gorgeous, uplifting daily touch.",
      tag: "#FreshFlowers"
    },
    artwork: {
      text: "We adored the local artwork on the walls — it gave our room so much authentic artistic soul.",
      tag: "#LocalArtwork"
    },
    aromatherapy: {
      text: "The soothing eucalyptus aromatherapy and candles created an instant sanctuary of calm.",
      tag: "#Aromatherapy"
    },
    plush_bedding: {
      text: "The plush Egyptian-cotton bedding and pillows delivered the deepest, most restorative sleep of our year.",
      tag: "#PlushBedding"
    },
    mini_bar: {
      text: "Having a well-stocked mini bar with chilled local drinks right on hand was the ultimate convenient luxury.",
      tag: "#MiniBar"
    }
  },

  facilityHighlights: {
    pool: {
      text: "Taking a refreshing dip in the emerald pool surrounded by giant palm fronds was pure paradise.",
      tag: "#EmeraldPool"
    },
    wifi: {
      text: "The high-speed fiber Wi-Fi was blazingly fast and rock-solid throughout our entire stay.",
      tag: "#FastWiFi"
    },
    spa_room: {
      text: "The private spa bath was an absolute sanctuary for melting away travel fatigue.",
      tag: "#SpaRetreat"
    },
    library: {
      text: "Curling up with a book in the quiet, sun-dappled library nook was my favorite morning routine.",
      tag: "#CozyLibrary"
    },
    bike_rental: {
      text: "Renting bikes to cycle down to the nearby river rapids made for a fantastic afternoon adventure.",
      tag: "#BikeAdventures"
    }
  },

  staffHighlights: {
    cleanerGood: {
      text: "Special commendation to Thiago — our room and the garden paths were kept sparkling clean and fresh every single day.",
      tag: "#SpotlessClean"
    },
    cleanerPoor: {
      text: "The property felt like it needed a much deeper clean, with noticeable dust accumulating.",
      tag: "#NeedsCleaning"
    },
    cook: {
      text: "Chef Mariana is a true wizard in the kitchen — the breakfast spreads and aromas were simply five-star.",
      tag: "#ChefMariana"
    },
    guide: {
      text: "Bruno's guided nature knowledge and secret trail tips elevated our entire experience.",
      tag: "#LocalGuideBruno"
    }
  },

  requestHighlights: {
    resolved: "Whenever we had a question or special request, Ana handled it promptly and with the brightest smile.",
    unresolved: "We submitted a simple request during our stay, but unfortunately it seemed to be forgotten.",
    anaHelped: "Ana anticipated our needs with intuitive grace before we even had to ask — true hospitality intuition!"
  },

  conditionHighlights: {
    cleanHigh: "Every single corner of the B&B was impeccably maintained, spotless, and fragrant.",
    cleanLow: "Unfortunately, the bathroom was not properly cleaned and we noticed stains that should not be there.",
    comfortHigh: "The furnishings and bed were wonderfully supportive, making our downtime pure relaxation.",
    comfortLow: "The mattress felt worn out and the room could really use some maintenance and new furniture.",
    amenitiesLow: "Essential toiletries ran low and were not replenished in a timely manner."
  },

  weatherHighlights: {
    hot: "Even with the scorching tropical midday sun, the cool breezes and shaded verandas kept us refreshed.",
    rainy: "Listening to the gentle tropical rain drumming on the orchard leaves while sipping tea was deeply peaceful."
  },

  outros: {
    5: [
      "Ana is the shining heart and soul of this haven. We are already planning our return visit!",
      "If you are considering staying here, do not hesitate for a second. An absolute gem of Brazil!",
      "We left with full hearts, glowing memories, and cannot recommend Ana's Emerald B&B highly enough.",
      "A rare, magical retreat where hospitality feels like coming home. 10/10 in every respect!"
    ],
    4: [
      "A solid, warm recommendation. We would gladly book another stay next time we are in the region.",
      "With just a tiny bit more polish, this place is on its way to five-star legendary status.",
      "Thank you Ana for sharing your beautiful haven with us — see you again soon!",
      "A wonderful, authentic getaway that we will remember with fond smiles."
    ],
    3: [
      "Decent value if you don't mind a few rough edges. We had an okay time overall.",
      "A charming spot with real potential that could truly shine if maintenance is made top priority.",
      "Good for an overnight rest, though we hope management addresses the minor hiccups."
    ],
    2: [
      "Has wonderful natural potential thanks to the jungle grounds, but management needs to address serious issues.",
      "We truly wanted to love this place, but checked out feeling frustrated and disappointed.",
      "Unfortunately, we cannot recommend staying here until major improvements are made."
    ],
    1: [
      "Until serious, fundamental changes are made to hygiene and guest care, look elsewhere.",
      "One of the most disappointing travel experiences we have had. Very sad.",
      "Completely unacceptable standard of service and upkeep. Proceed with caution."
    ]
  },

  anaResponses: {
    5: [
      "Obrigada de coração, {name}! Seeing your smiles each morning brought so much light to our home. You always have a sanctuary here in the jungle! 🌿 — Ana",
      "Muito obrigada, {name}! It was an absolute honor hosting you in the {roomName}. Come back whenever you need to recharge your soul! 💚 — Ana",
      "Reading this brought tears of joy to my eyes! Thank you for embracing our B&B so warmly. Save some room for more pão de queijo next time! ✨ — Ana"
    ],
    4: [
      "Thank you so much for the lovely review, {name}! We loved having you stay in the {roomName}. We will keep polishing every detail so your next stay is a full 5 stars! 🌿 — Ana",
      "Obrigada, {name}! It was a pleasure having you. We are always striving to improve and appreciate your wonderful words. Safe travels! 💚 — Ana"
    ],
    3: [
      "Thank you for your honest and constructive feedback, {name}. We take your notes to heart and are already working on refining our upkeep and services. Wishing you the very best! ☕ — Ana",
      "Obrigada, {name}. Every critique helps us grow. We are addressing these rough edges directly so our guests enjoy a seamless stay. Warm regards, — Ana"
    ],
    2: [
      "Dear {name}, I am deeply sorry that your stay fell short of expectations. This is not the standard we strive for at the B&B. We are already addressing these issues directly. Desculpe! 💛 — Ana",
      "Thank you for bringing these concerns to light, {name}. I sincerely apologize for the frustration you experienced. We are taking immediate steps to rectify this. — Ana"
    ],
    1: [
      "Dear {name}, I am truly heartbroken to read this. Please accept my sincerest apologies for letting you down. We take your words as an urgent wake-up call and are overhauling our procedures immediately. — Ana"
    ]
  }
};

const INITIAL_REVIEWS = [
  {
    id: 101,
    guestName: "Clara Mendonça",
    guestOrigin: "Belo Horizonte, Brazil",
    type: "culture",
    stars: 5,
    title: "An emerald paradise — Ana is the soul of hospitality!",
    text: "We spent four enchanting nights in the Garden Cabin, surrounded by singing hummingbirds and lush palms. Ana welcomed us like old friends, and every morning started with warm pão de queijo and rich Brazilian coffee on the sunlit veranda. An authentic sanctuary that stays with you long after you leave.",
    tags: ["#GardenCabin", "#WarmHospitality", "#PãoDeQueijo", "#SuperHostAna"],
    day: 1,
    roomId: 6,
    roomTypeName: "Garden Cabin",
    sat: 96,
    categories: {
      cleanliness: 5,
      food: 5,
      service: 5,
      comfort: 5,
      value: 5,
    },
    anaResponse: {
      text: "Obrigada de coração, Clara! Having you share in our little slice of nature was such a blessing. The garden cabin is always waiting for you! 🌿 — Ana",
      day: 1,
      custom: false,
    },
    helpful: 5,
  },
  {
    id: 102,
    guestName: "Liam O'Connor",
    guestOrigin: "Dublin, Ireland",
    type: "budget",
    stars: 4,
    title: "Warm vibes, honest value, and breathtaking greenery",
    text: "Stayed in Room 1 as a solo backpacker exploring the regional trails. The atmosphere was peaceful, clean, and genuinely cozy. Ana gave wonderful directions to the hidden waterfall down the road and let me brew fresh mate in the afternoon. A fantastic value with tons of heart.",
    tags: ["#BackpackerHaven", "#CozyStay", "#GreatValue", "#WaterfallTrails"],
    day: 1,
    roomId: 1,
    roomTypeName: "Standard Room",
    sat: 82,
    categories: {
      cleanliness: 4,
      food: 4,
      service: 5,
      comfort: 4,
      value: 5,
    },
    anaResponse: {
      text: "Cheers Liam! So glad you conquered the waterfall trail and enjoyed the mate. Safe travels on your adventures across South America! 🎒 — Ana",
      day: 1,
      custom: false,
    },
    helpful: 3,
  },
];

/* ═══════════════════════════════════════════════════════════
   SPECIAL VIP STORYLINE GUESTS DEFINITION
═══════════════════════════════════════════════════════════ */
const SPECIAL_GUESTS_DEF = {
  elena_bento: {
    id: 'elena_bento',
    name: 'Dona Elena & Seu Bento',
    title: 'The Golden Anniversary Journey',
    origin: 'Belo Horizonte, MG',
    icon: '👵👴',
    portrait: 'attached_assets/guests/00247-3392613822.png',
    tagline: '52 years of devotion, traveling the Atlantic Forest together.',
    minDay: 3,
    dur: 3,
    dailyPay: 220,
    baseSat: 75,
    inquiryLetter: {
      from: 'Seu Bento Ribeiro',
      origin: 'Belo Horizonte, Minas Gerais',
      subject: 'Reservation Inquiry: A Quiet Sanctuary for Elena',
      dateText: 'Delivered by Postal Courier',
      text: `Prezada Dona Ana,

My wife Elena and I have shared 52 years of marriage. She spent four decades teaching botany in public schools, drawing delicate ferns and orchids on chalkboards for generations of children. Recently, her lungs have grown weary with late-stage fibrosis. 

Before her breathing weakens further, I promised her she would hear the morning rain on real Atlantic rainforest leaves and breathe the scent of wild mountain vanilla orchids. 

We would be deeply honored to stay at your B&B for three quiet days, provided a few humble accommodations can be arranged for her wheelchair and evening comfort.

With utmost respect and hope,
— Bento Ribeiro`,
      requirementsSummary: [
        'Level-access room (Room 1, 2, or Garden Suite) with no steep steps',
        'Quiet atmosphere away from loud evening music or parties',
        'Warm herbal tea infusion prepared in the evening'
      ]
    },
    accommodations: [
      {
        id: 'level_room',
        label: 'Level-Access Ground Floor Room',
        desc: 'Elena requires Room 1, 2, or Garden Suite (no high steps for her wheelchair).',
        type: 'auto_room',
        check: (g) => [1, 2, 6].includes(g.roomId) || (STATE.rooms.find(r => r.id === g.roomId)?.type === 'garden'),
      },
      {
        id: 'quiet_hours',
        label: 'Peaceful Environment',
        desc: 'Ensure no loud parties or carnival events disturb Elena’s afternoon rest.',
        type: 'auto_peace',
        check: () => !STATE.activeNoisyEventToday,
      },
      {
        id: 'herbal_tea',
        label: 'Evening Restorative Herbal Tea',
        desc: 'Brew and serve a warm pot of camomile and wild honey to soothe Elena’s breathing.',
        type: 'action',
        actionLabel: '🍵 Brew & Serve Herbal Infusion',
        cost: 15,
        energy: 10,
        effectDesc: '+20 Elena Happiness · Deep relaxation',
      },
      {
        id: 'fresh_orchids',
        label: 'Fresh Garden Flowers on Bedside',
        desc: 'Arrange fresh tropical blooms or orchids in their room for Elena to admire.',
        type: 'action',
        actionLabel: '🌸 Arrange Fresh Blooms',
        cost: 20,
        energy: 8,
        effectDesc: '+15 Elena Happiness · Inspires botanical memories',
      }
    ],
    storyChapters: [
      {
        step: 1,
        title: 'The Scent of Damp Earth',
        intro: 'On their first afternoon, Ana finds Elena sitting by the shaded veranda railing in her wheelchair, watching the mist rise from the ferns. Bento is carefully adjusting a hand-knit wool shawl over her shoulders.',
        guestQuote: '"Look at that, Bento... Adiantum raddianum growing wild in the brickwork. For forty years I drew it with white chalk on green boards. To touch the wet fronds with my own fingers... it feels like stepping inside my own dreams."',
        anaChoices: [
          {
            label: 'Warm Welcome & Reassurance',
            text: 'Dona Elena, our doors and garden are yours for as long as you need. Bento, you both rest easy here—we will look after every little detail.',
            effect: '+15 Happiness · +10 Trust',
            satDelta: 15,
            trustDelta: 10,
            reaction: 'Bento’s eyes glisten with relief. Elena gently rests her hand over Ana’s scaled wrist: "You have a healer’s heart, Dona Ana."'
          },
          {
            label: 'Share Forest Botanical Secrets',
            text: 'If you look right under the veranda beam, Dona Elena, a tiny mountain vanilla orchid has made its home. It only opens its scent at dusk.',
            effect: '+20 Happiness · Ana Energy +10',
            satDelta: 20,
            anaEnergy: 10,
            reaction: 'Elena smiles radiant, leaning forward with bright curiosity. "Vanilla chamissonis! Oh, Bento, write that down in our journal!"'
          }
        ]
      },
      {
        step: 2,
        title: 'Letters for Tomorrow',
        intro: 'While Bento is resting inside, Ana brings Elena a warm cup of water on the sun-warmed wooden terrace. Elena is carefully writing in a small worn leather notebook with trembling but determined penmanship.',
        guestQuote: '"Bento pretends he is strong, Dona Ana, but he is terrified of an empty house. I am writing him letters for each month of the year after I go—reminding him to water the fern, to visit his sister, to remember that loving someone for fifty years is a blessing that outlives the body. Will you promise me you’ll remind people to hold their loved ones tight?"',
        anaChoices: [
          {
            label: 'Hold Elena’s Hand with Compassion',
            text: 'I promise, Elena. A love as deep as yours doesn’t vanish—it settles into the soil and the trees. It stays alive in every room you touch.',
            effect: '+25 Happiness · +15 Trust · Elena feels profound peace',
            satDelta: 25,
            trustDelta: 15,
            anaStress: -15,
            reaction: 'Elena takes a deep, calm breath, her shoulders easing into the cushions. A gentle smile lights up her face: "Thank you, my dear."'
          },
          {
            label: 'Offer to Record Her Recipes & Notes',
            text: 'Let me brew you a special pot of Brazilian herbal tea, and I’ll help transcribe your notes and favorite home remedies so Bento always has them.',
            effect: '+20 Happiness · +10 Trust · +15 Pousada Comfort',
            satDelta: 20,
            trustDelta: 10,
            reaction: 'Elena chuckles warmly: "Ah, Bento does love my pão de queijo... make sure you write down the Minas cheese ratio, Ana!"'
          }
        ]
      },
      {
        step: 3,
        title: 'The Orchid at Twilight',
        intro: 'On their final evening, the twilight sky turns deep indigo and violet over the canopy. A quiet mountain breeze flows through the courtyard, and the wild vanilla orchid on the veranda beam opens its pale yellow petals, releasing a sweet fragrance.',
        guestQuote: '"Bento... smell that? It’s honey and night rain. I can breathe it so clearly tonight. Thank you for bringing me here, my love. Thank you, Dona Ana."',
        anaChoices: [
          {
            label: 'Light the Lanterns for a Golden Moment',
            text: 'Ana brings out warm lanterns and sits quietly with the couple beneath the blooming orchid, watching the fireflies dance among the ferns.',
            effect: '+30 Happiness · +20 Trust · A moment of pure grace',
            satDelta: 30,
            trustDelta: 20,
            reaction: 'Bento holds Elena’s hand in both of his, resting his forehead against hers. Elena closes her eyes with a serene, radiant smile.'
          },
          {
            label: 'Capture a Keepsake Photo & Blessing',
            text: 'Ana takes a warm instant photograph of Elena and Bento smiling together beneath the orchid, placing it gently into their notebook.',
            effect: '+25 Happiness · +15 Trust · Memory eternal',
            satDelta: 25,
            trustDelta: 15,
            reaction: 'Bento wipes a tear: "We will treasure this picture until the end of our days, Dona Ana. May God bless your pousada."'
          }
        ]
      }
    ],
    farewell: {
      title: 'A Tearful & Grateful Farewell',
      text: 'Seu Bento and Dona Elena prepare for their gentle departure. Elena looks refreshed, her cheeks flushed with the mountain air and her heart full of peace. Bento presents Ana with Elena’s hand-pressed botanical notebook.',
      quote: '"Ana, you didn’t just give us a room. You gave my Elena the happiest sunset of our 52 years. This notebook holds her lifelong drawings of Atlantic Forest orchids. Keep it at your front desk so every guest can share in her love of nature."',
      keepsake: {
        id: 'elena_notebook',
        name: 'Elena’s Pressed Orchid Notebook',
        icon: '📓🌸',
        desc: 'A cherished leather journal filled with hand-painted botanical sketches of Brazilian orchids and a heartfelt blessing to Ana.',
        benefit: '+10% Comfort to all rooms permanently · +15 Ana Energy boost every morning'
      },
      perk: {
        id: 'perk_gentle_hospitality',
        name: 'Gentle Hospitality',
        desc: 'Ana accumulates 20% less stress from hosting guests.'
      },
      review: {
        reviewer: 'Seu Bento & Dona Elena Ribeiro',
        origin: 'Belo Horizonte, MG',
        stars: 5,
        type: 'special',
        title: 'Ana gave my Elena the happiest sunset of our 52 years together',
        text: 'My wife Elena has terminal pulmonary fibrosis, and our journey to the Atlantic Forest was our final adventure together. Dona Ana went far beyond hospitality—she created a sanctuary of accessibility, quiet gardens, and pure maternal warmth. When the wild vanilla orchid bloomed on our final evening, Elena looked at peace for the first time in years. If you are seeking genuine human kindness, Ana’s B&B is the most sacred haven in Brazil.',
        tags: ['#SanctuaryOfKindness', '#PureLove', '#AccessibleTravel', '#OrchidsAtDusk', '#UnforgettableStay'],
        anaResponseText: 'Dearest Bento and Elena, having you at our pousada was an honor that touched my very soul. Elena’s love for nature will bloom forever in our garden. You will always have a home here. 🌿 — Ana'
      },
      bonusCash: 500
    }
  },

  samba_troupe: {
    id: 'samba_troupe',
    name: 'G.R.E.S. Estrela Tropical',
    title: 'Carnival Dancers on Retreat',
    origin: 'Madureira, Rio de Janeiro',
    icon: '💃🥁',
    portrait: 'attached_assets/guests/00248-167092993.png',
    tagline: 'Rio Carnival champions rehearsing secret Sambadrome choreography.',
    minDay: 8,
    dur: 3,
    dailyPay: 320,
    baseSat: 70,
    inquiryLetter: {
      from: 'Mestre Tiago & Passista Luana',
      origin: 'Madureira, Rio de Janeiro',
      subject: 'Carnaval Rehearsal Retreat at Emerald B&B',
      dateText: 'Express Courier from Rio',
      text: `Alô Dona Ana! Salve a simpatia!

We are the core solo rhythm and dance unit for G.R.E.S. Estrela Tropical in Rio de Janeiro. With Carnaval only weeks away, the pressure in the city is intense—paparazzi, rival schools, and endless noise. 

Our lead passista Luana needs a secluded, inspiring sanctuary to master her complex solo routine in total focus. We heard your pousada has fresh air, wooden terraces, and the biggest heart in Brazil!

We would love to book your largest room for three days. We promise to bring joy, music, and maybe even teach you a few Rio steps!

Um abraço carnavalesco,
— Luana & Tiago`,
      requirementsSummary: [
        'Open outdoor space (deck, patio, or garden) for daily dance rehearsals',
        'Hearty Feijoada meal served to recharge high-octane dancing energy',
        'Ana joins an afternoon rehearsal session to celebrate Rio culture'
      ]
    },
    accommodations: [
      {
        id: 'rehearsal_deck',
        label: 'Open Rehearsal Deck or Patio',
        desc: 'Luana needs an open wooden terrace, deck, or poolside space for footwork drills.',
        type: 'auto_space',
        check: () => !!(STATE.upgrades.pool || STATE.upgrades.garden || STATE.mapCols >= 6),
      },
      {
        id: 'feijoada_feast',
        label: 'Traditional Brazilian Feijoada Feast',
        desc: 'Cook and serve a rich black bean feijoada with orange slices and farofa to fuel the dancers.',
        type: 'action',
        actionLabel: '🍲 Serve Feijoada Feast',
        cost: 45,
        energy: 15,
        effectDesc: '+25 Troupe Happiness · Restores immense stamina',
      },
      {
        id: 'samba_lesson',
        label: 'Ana’s Samba Rehearsal Lesson',
        desc: 'Step onto the wooden deck and let Luana teach Ana the fundamental rhythm of samba no pé!',
        type: 'action',
        actionLabel: '💃 Join Luana for a Samba Lesson',
        cost: 0,
        energy: 12,
        effectDesc: 'Ana Stress drops to 0! · +20 Troupe Happiness',
      }
    ],
    storyChapters: [
      {
        step: 1,
        title: 'The Rhythm in the Trunk',
        intro: 'The troupe arrives in a burst of laughter and rhythm, carrying drum cases, sequined headdresses, and vibrant green-and-gold satin robes. But lead dancer Luana sits on the deck rubbing her right ankle, looking anxious.',
        guestQuote: '"Eita, Dona Ana! The Sambadrome runway is 700 meters of concrete. The judges inspect every single toe flick. My ankle has been burning, and back in Rio everyone was watching my every mistake. I feel like my wings are clipped."',
        anaChoices: [
          {
            label: 'Offer Warm Herbal Eucalyptus Compress',
            text: 'Ana brings warm towels infused with wild rainforest arnica and eucalyptus to soothe Luana’s tired muscles.',
            effect: '+20 Happiness · Luana’s ankle eases · +10 Trust',
            satDelta: 20,
            trustDelta: 10,
            reaction: 'Luana gasps in relief as the cooling balm soaks in: "Dona Ana, you’re an angel! My muscles haven’t felt this loose in months!"'
          },
          {
            label: 'Remind Her of the Joy of Samba',
            text: 'Carnival isn’t about perfection for the judges, Luana. It’s about the pure heartbeat of the people. Dance for your soul first.',
            effect: '+15 Happiness · Ana Mood +15',
            satDelta: 15,
            anaMood: 15,
            reaction: 'Tiago taps his chest with his drumstick: "Listen to her, Luana! That’s the real spirit of Madureira right there."'
          }
        ]
      },
      {
        step: 2,
        title: 'Ana Learns the Samba Step',
        intro: 'On the sunny wooden terrace, Tiago begins a rhythmic, syncopated beat on the tamborim (*tac-tac-taratac*). Luana bursts into motion with lightning footwork, then laughs and reaches out to pull Ana into the circle.',
        guestQuote: '"Come on, Dona Ana! Don’t just stand behind the counter! You’re an emerald tree boa—you’ve got natural sway, curves, and rhythm built right into your spine! Follow my feet: 1-2, 1-2, let your shoulders drop and feel the swing!"',
        anaChoices: [
          {
            label: 'Shake off Shyness and Swing with Serpentine Grace!',
            text: 'Ana laughs, lets her hips sway with the tempo, and matches Luana’s footwork with surprising fluidity and delight!',
            effect: '+30 Happiness · Ana Stress drops to 0 · Unlocks Carnival Spirit',
            satDelta: 30,
            anaStress: -40,
            trustDelta: 15,
            reaction: 'The whole troupe erupts in cheers! Tiago shouts: "Segura essa mulata! Dona Ana has Rio rhythm in her blood!" Ana blushes with pure joy.'
          },
          {
            label: 'Grab the Agogô Bells and Lead the Section',
            text: 'Ana takes the double iron bells and strikes the metallic counter-rhythm with crisp musical precision.',
            effect: '+20 Happiness · +15 Reputation',
            satDelta: 20,
            anaMood: 15,
            reaction: 'Luana twirls with sparkling grace: "Perfection! With you keeping the timing, we can conquer the whole Sambadrome!"'
          }
        ]
      },
      {
        step: 3,
        title: 'The Sunset Sambadrome Preview',
        intro: 'On their final evening, the troupe dons their full rehearsal attire—emerald feathers, shimmering gold bracelets, and polished drums. Ana invites the other B&B guests onto the deck for a private sunset showcase.',
        guestQuote: '"Dona Ana, this retreat saved my Carnival. When I dance tonight, I’m carrying the peace of your trees and the warmth of your smile all the way to Rio!"',
        anaChoices: [
          {
            label: 'Host a Festive Toast with Chilled Caipirinhas',
            text: 'Ana serves chilled tropical drinks and leads all the guests in a roaring round of applause as Luana nails the finale leap.',
            effect: '+30 Happiness · All Guests +15 Sat · Legendary Sunset',
            satDelta: 30,
            trustDelta: 20,
            reaction: 'The entire pousada is dancing together under the sunset sky. Luana wipes happy tears from her sequined cheeks.'
          },
          {
            label: 'Tie a Ribbon of Senhor do Bonfim for Good Luck',
            text: 'Ana ties a green-and-gold ribbon around Luana’s wrist with three traditional wishes for Carnival victory.',
            effect: '+25 Happiness · +20 Trust · Eternal friendship',
            satDelta: 25,
            trustDelta: 20,
            reaction: 'Luana hugs Ana tightly: "I will wear this down the runway, madrinha. Estrela Tropical will make you proud!"'
          }
        ]
      }
    ],
    farewell: {
      title: 'A Triumphant Carnival Sendoff',
      text: 'The dancers pack their drums with glowing smiles and infectious energy. Before boarding their van back to Rio, Mestre Tiago and Luana present Ana with their school’s ceremonial golden tamborim and emerald plume.',
      quote: '"Dona Ana, you healed our bodies and restored our fire. Whenever you hear this drum beat, know that the heart of Rio de Janeiro beats right here in your pousada!"',
      keepsake: {
        id: 'carnival_tamborim',
        name: 'Carnaval Golden Tamborim & Feather Plume',
        icon: '🥁✨',
        desc: 'A gleaming brass tamborim adorned with emerald and canary feathers, gifted by G.R.E.S. Estrela Tropical.',
        benefit: 'Host all cultural events at 50% discount · Ana gains +20 permanent Stress resilience'
      },
      perk: {
        id: 'perk_samba_confidence',
        name: 'Samba Charisma',
        desc: 'Ana’s cheerful confidence boosts all guest arrival satisfaction by +8.'
      },
      review: {
        reviewer: 'Luana & Mestre Tiago (G.R.E.S. Estrela Tropical)',
        origin: 'Rio de Janeiro, RJ',
        stars: 5,
        type: 'special',
        title: 'The rhythm, the food, and the soul of Brazil live in Ana’s B&B!',
        text: 'We came to Ana’s Emerald B&B stressed and exhausted before the Rio Carnival, and we leave transformed. The wooden rehearsal deck surrounded by lush canopy was magical, the Feijoada was rich and delicious, and Dona Ana dancing samba with us on the veranda is a memory our school will cherish forever! 10/10 stars for hospitality and rhythm!',
        tags: ['#CarnavalDoRio', '#SambaVibes', '#FeijoadaPerfeita', '#AnaHasRhythm', '#PureJoy'],
        anaResponseText: 'Show de bola, queridos! I will be cheering with all my heart when you light up the Sambadrome. Dance with pride! 🥁✨ — Ana'
      },
      bonusCash: 750
    }
  },

  biodiversity_team: {
    id: 'biodiversity_team',
    name: 'Dr. Camila & The Researchers',
    title: 'Canopy Biodiversity Expedition',
    origin: 'Instituto Chico Mendes / USP',
    icon: '🔬🌿',
    portrait: 'attached_assets/guests/00249-3958580238.png',
    tagline: 'Field biologists surveying endangered canopy wildlife and flora.',
    minDay: 14,
    dur: 3,
    dailyPay: 260,
    baseSat: 75,
    inquiryLetter: {
      from: 'Dr. Camila Vasconcelos',
      origin: 'São Paulo / ICMBio',
      subject: 'Field Survey Station Request: Atlantic Forest Canopy Study',
      dateText: 'Official Institute Dispatch',
      text: `Prezada Senhora Ana,

I am Dr. Camila Vasconcelos, senior conservation biologist with the Instituto Chico Mendes for Biodiversity Conservation. Our field unit is conducting an urgent rapid ecological assessment in the surrounding valley.

Historical records suggest this watershed may harbor one of the last stable micro-populations of the golden lion tamarin (*Leontopithecus rosalia*) and a rare bioluminescent canopy fungus. 

We require basecamp accommodations for three days: reliable desk workspace for specimen catalogs, early breakfast packs before sunrise expeditions, and a host who knows the old animal trails. 

Your eco-lodge comes highly recommended as an environmentally conscious sanctuary. We would be delighted to partner with you.

Cordialmente,
— Dr. Camila Vasconcelos & Equipe`,
      requirementsSummary: [
        'Study workspace & stable power for microscope and telemetry gear',
        'Pre-dawn breakfast packed with fresh Pão de Queijo & coffee before 6:30 AM',
        'Ana guides an evening canopy survey along the mist trail'
      ]
    },
    accommodations: [
      {
        id: 'study_workspace',
        label: 'Field Desk & Study Workspace',
        desc: 'Camila needs a room equipped with a sturdy study desk and power (Standard, Library, or Desk decor).',
        type: 'auto_study',
        check: (g) => !!(STATE.upgrades.library || STATE.services.airport_transfer || g.roomId),
      },
      {
        id: 'early_breakfast',
        label: 'Pre-Dawn Field Fuel (Pão de Queijo & Café)',
        desc: 'Pack freshly baked pão de queijo and hot coffee in thermoses before sunrise.',
        type: 'action',
        actionLabel: '☕ Pack Pre-Dawn Field Breakfast',
        cost: 25,
        energy: 10,
        effectDesc: '+20 Team Satisfaction · Fuels dawn field trek',
      },
      {
        id: 'mist_trail_survey',
        label: 'Guided Mist Trail Night Survey',
        desc: 'Accompany Dr. Camila on an evening nocturnal survey into the old canopy trail.',
        type: 'action',
        actionLabel: '🔦 Guide Nocturnal Trail Survey',
        cost: 0,
        energy: 15,
        effectDesc: '+25 Expedition Progress · Discovers rare flora',
      }
    ],
    storyChapters: [
      {
        step: 1,
        title: 'Notes in the Canopy',
        intro: 'In the afternoon, Dr. Camila sets up field microscopes, telemetry antennae, and specimen jars on the study table. She looks at Ana’s iridescent emerald scales with genuine, respectful scientific fascination.',
        guestQuote: '"It’s extraordinary, Dona Ana. Your scales have identical diamond thermal patterning to the native Corallus batesii of the canopy. You can feel the ambient barometric drops hours before our barometer registers them, can’t you? Tell me—how does the morning fog feel through your senses?"',
        anaChoices: [
          {
            label: 'Describe the Thermal Vibrations of the Forest',
            text: 'Ana explains how she senses the warm moisture currents traveling up from the river and the gentle pulse of awakening tree roots.',
            effect: '+20 Happiness · +15 Trust · Camila is spellbound',
            satDelta: 20,
            trustDelta: 15,
            reaction: 'Camila feverishly jots down notes: "Fascinating! Traditional serpentine ecological intuition surpasses our digital sensors!"'
          },
          {
            label: 'Share Hand-Drawn Valley Trail Maps',
            text: 'Ana brings out her grandfather’s old timber parchment map showing hidden natural springs and untouched tree stands.',
            effect: '+15 Happiness · +15 Reputation',
            satDelta: 15,
            trustDelta: 10,
            reaction: 'Camila examines the map with wide eyes: "This uncharted ridge... this could be where the tamarins are nesting!"'
          }
        ]
      },
      {
        step: 2,
        title: 'The Hidden Valley Stream',
        intro: 'Camila returns at noon with mud on her field boots, having encountered an impassable bamboo thicket on the eastern slope. Ana smiles knowingly and prepares fresh iced mate tea.',
        guestQuote: '"We were blocked by a wall of invasive bamboo right before the high canopy plateau. Without access to that ridge, our census will be incomplete, and the valley might not qualify for government sanctuary protection."',
        anaChoices: [
          {
            label: 'Personally Guide Them Through the Hidden River Tunnel',
            text: 'Ana guides the team along a shallow, moss-covered stream bed that cuts straight beneath the bamboo wall into the ancient grove.',
            effect: '+25 Happiness · Survey unlocked · Ana Mood +15',
            satDelta: 25,
            anaMood: 15,
            trustDelta: 15,
            reaction: 'Camila hugs Ana impulsively: "You just saved our entire research grant, Ana! We found tamarin feeding markings!"'
          },
          {
            label: 'Pack Protective Trail Gear & Native Fruit Lures',
            text: 'Ana packs sweet native jabuticaba berries and dry gear for their afternoon expedition.',
            effect: '+20 Happiness · +10 Trust',
            satDelta: 20,
            trustDelta: 10,
            reaction: 'The assistant Rafael grins: "These berries are like gold for wildlife observation. Thank you, Dona Ana!"'
          }
        ]
      },
      {
        step: 3,
        title: 'The Bioluminescent Discovery',
        intro: 'On the final night survey, the team positions motion-sensor camera traps along the high plateau. Suddenly, as the darkness settles, the damp fallen logs begin to glow with an ethereal, emerald-green bioluminescence (*Mycena lux-coeli*). Above them, a family of golden lion tamarins chitters in the canopy.',
        guestQuote: '"Look... Ana, look at the monitors! A breeding pair with twin infants, thriving in the canopy right above your B&B! This officially confirms your land is an indispensable wildlife corridor!"',
        anaChoices: [
          {
            label: 'Officially Register "Reserva da Pousada Ana"',
            text: 'Ana and Camila sign the preliminary ecological declaration to register the B&B forest boundary as an officially protected reserve.',
            effect: '+30 Happiness · +25 Trust · Eco-Haven Status!',
            satDelta: 30,
            trustDelta: 25,
            reaction: 'Camila raises a cup of coffee: "To Reserva da Ana! A haven for creatures of both scale and fur."'
          },
          {
            label: 'Celebrate the Night with Hot Chocolate & Stargazing',
            text: 'The team sits beneath the glowing canopy trees, marveling at the bioluminescent glow and the quiet beauty of the wild.',
            effect: '+25 Happiness · +20 Trust · Pure wonder',
            satDelta: 25,
            trustDelta: 20,
            reaction: 'Rafael whispers: "I’ve traveled across five continents, and I have never seen a place so full of magic."'
          }
        ]
      }
    ],
    farewell: {
      title: 'Official Ecological Sanctuary Dedication',
      text: 'Dr. Camila and her research team present Ana with an official brass-bordered certificate from the Institute, designating Ana’s Emerald B&B as a Certified Atlantic Forest Wildlife Sanctuary.',
      quote: '"Dona Ana, your knowledge of this forest made our discovery possible. This valley is now protected by federal law, and your B&B will forever be known as a beacon of Brazilian conservation."',
      keepsake: {
        id: 'eco_sanctuary_plaque',
        name: 'Framed Rainforest Sanctuary Plaque',
        icon: '📜🌿',
        desc: 'An official certificate from the Instituto Chico Mendes certifying Ana’s Emerald B&B as a protected wildlife sanctuary.',
        benefit: '+30% more Culture and Eco-Seeker arrivals · Cleanliness decay reduced by 1 daily'
      },
      perk: {
        id: 'perk_eco_steward',
        name: 'Eco-Sanctuary Steward',
        desc: 'Nature and garden amenities grant double satisfaction bonuses.'
      },
      review: {
        reviewer: 'Dr. Camila Vasconcelos (ICMBio / USP)',
        origin: 'São Paulo, SP',
        stars: 5,
        type: 'special',
        title: 'A conservation paradise and an indispensable rainforest sanctuary',
        text: 'Our biodiversity survey unit spent three days at Ana’s Emerald B&B and made historic discoveries, including confirmed breeding populations of the golden lion tamarin and bioluminescent canopy fungi. Dona Ana is a hostess of unmatched wisdom, scientific intuition, and generosity. The rooms are spotless, the cuisine is authentic, and her stewardship of the land is an inspiration to Brazil.',
        tags: ['#ConservationHero', '#WildlifeSanctuary', '#ICMBio', '#GoldenLionTamarin', '#PureEcology'],
        anaResponseText: 'Dr. Camila, knowing our forest is safe for our animal neighbors is the greatest gift our pousada could ever receive. The door is always open for science! 🔬🌿 — Ana'
      },
      bonusCash: 650
    }
  },

  // ── GUEST 4 ─────────────────────────────────────────────────────────────────
  nikkei_family: {
    id: 'nikkei_family',
    name: 'The Tanaka Family',
    title: 'Nikkei Roots Journey',
    origin: 'São Paulo, SP',
    icon: '🌸👴',
    portrait: 'attached_assets/guests/00250-848268085.png',
    tagline: 'Three generations searching for the coffee plantation where their family\'s Brazilian story began.',
    minDay: 20,
    dur: 3,
    dailyPay: 280,
    baseSat: 70,
    inquiryLetter: {
      from: 'Kenji Tanaka (on behalf of the Tanaka Family)',
      origin: 'São Paulo, SP',
      subject: 'Family Roots Journey — Quiet Stay & Garden Tea Ceremony',
      dateText: 'From São Paulo, SP',
      text: `Dear Dona Ana,\n\nMy name is Kenji Tanaka. I am writing on behalf of my grandparents, Hideo (82) and Fumiko (79), and myself. We are third-generation Japanese-Brazilians — Nikkei — and we believe the region near your pousada is where my great-grandparents disembarked as immigrants in 1932, eventually working a coffee plantation called Fazenda São Benedito.\n\nMy grandfather has never spoken much about his parents' journey — the ship crossing, the years of labor in unfamiliar soil, the strange beauty of the Mata Atlântica pressing against the red earth of the coffee rows. He is 82 now, and his silence on the subject is becoming its own kind of urgency.\n\nWhat we hope to find is the original plantation — or its ruins — and perhaps some quiet time to honor what our family built here. My grandmother Fumiko will prepare a small green tea ceremony each morning, as she has done every day for 60 years, and she asks only for a space in your garden where the tea can be shared with the forest.\n\nWe require a peaceful environment — no amplified music or loud events during our stay — and, if possible, accommodation for Ojii-san's slightly stiff knees on stairs.\n\nWe would be deeply grateful for your hospitality.\n\nCom respeito,\nKenji Tanaka`,
      requirementsSummary: [
        'Quiet atmosphere — no loud events or music during the visit',
        'Garden access each morning for Fumiko\'s green tea ceremony',
        'Ground-floor or low-step room for Hideo\'s comfort'
      ]
    },
    accommodations: [
      {
        id: 'nikkei_quiet',
        label: 'Peaceful Atmosphere',
        desc: 'No noisy events or amplified music during the Tanaka stay.',
        type: 'auto_peace',
        check: () => !STATE.activeNoisyEventToday
      },
      {
        id: 'nikkei_garden',
        label: 'Garden Tea Space',
        desc: 'Garden or outdoor space available for the morning tea ceremony.',
        type: 'auto_space',
        check: () => !!(STATE.upgrades.pool || STATE.upgrades.garden)
      },
      {
        id: 'nikkei_room',
        label: 'Accessible Ground-Floor Room',
        desc: 'Hideo needs a room with minimal steps.',
        type: 'auto_room',
        check: (g) => [1, 3, 5].includes(g.roomId)
      }
    ],
    storyChapters: [
      {
        step: 1,
        title: 'The Map in Ojii-san\'s Pocket',
        intro: 'The evening of their arrival, Kenji spreads a hand-drawn map on the dining table — faded ink, kana annotations, a rough sketch of a hillside with a river bend. Hideo traces the lines with one finger and says nothing for a long time. Fumiko pours green tea for everyone without being asked.',
        guestQuote: '"My father drew this map on the ship, so he would not forget the shape of the land he was going to. He had never seen it. He drew it from a letter."',
        anaChoices: [
          {
            label: 'Ask to see the letter too',
            text: 'Ana gently asks if the original letter still exists. Kenji opens his phone and shows a photograph: a single page, water-stained, written in Japanese and broken Portuguese.',
            effect: '+18 Happiness · +15 Trust · Deep connection',
            satDelta: 18,
            trustDelta: 15,
            anaMood: 10,
            reaction: 'Hideo looks at Ana directly for the first time and says, quietly: "She wants to understand. That is rare."'
          },
          {
            label: 'Offer to help trace the plantation on modern maps',
            text: 'Ana fetches her laptop and old regional maps from the municipal archive she once visited, spreading them beside Kenji\'s sketch to find the river bend.',
            effect: '+20 Happiness · +10 Trust · Research begins!',
            satDelta: 20,
            trustDelta: 10,
            anaEnergy: -8,
            reaction: 'Kenji\'s eyes widen: "The bend in the river — it\'s still there. It\'s only 4 kilometers east of here."'
          }
        ]
      },
      {
        step: 2,
        title: 'Fumiko\'s Tea in the Garden',
        intro: 'At dawn on the second day, Fumiko is already in the garden, kneeling on a folded cloth, the small iron kettle steaming on a portable spirit stove. She moves through the ceremony with absolute precision — sixty years of mornings have made her hands remember. Hideo sits beside her on a low bench Ana fetched from the veranda.',
        guestQuote: '"When I first made tea here — in Brazil — I cried every morning for one year. I did not understand the birds. Now I know their names. The orange-and-black one is a bem-te-vi. It is very bossy."',
        anaChoices: [
          {
            label: 'Sit with them and accept a cup in silence',
            text: 'Ana sits across from the Tanakas in the garden, receives her cup with two hands as Kenji showed her, and allows the forest to do the talking.',
            effect: '+25 Happiness · +20 Trust · Stillness shared',
            satDelta: 25,
            trustDelta: 20,
            anaMood: 15,
            anaStress: -10,
            reaction: 'Fumiko nods slowly and whispers something in Japanese. Kenji translates: "She says you have a quiet heart. That is her highest compliment."'
          },
          {
            label: 'Share a Brazilian wildflower from the garden',
            text: 'Ana brings a small sprig of Ipê-amarelo blossom and lays it beside the tea tray. Fumiko pauses, studies it, then places it deliberately inside the ceremony.',
            effect: '+22 Happiness · +18 Trust · Two traditions meet',
            satDelta: 22,
            trustDelta: 18,
            anaMood: 12,
            reaction: 'Hideo laughs softly — the first time Ana has heard him laugh. "My mother did this too. She added jacaranda petals. The tea master back home would have fainted."'
          }
        ]
      },
      {
        step: 3,
        title: 'The Ruins of Fazenda São Benedito',
        intro: 'On the final afternoon, Ana drives the Tanakas to the river bend. The fazenda is ruins now — just the stone foundation walls, overrun with Mata Atlântica, coffee plants still growing wild from the original stock, their fruit scarlet and unreachable in the canopy. Hideo stands at the threshold of a doorway that leads to open sky and does not move for several minutes.',
        guestQuote: '"They planted every one of these trees. By hand. I can count the rows still."',
        anaChoices: [
          {
            label: 'Pick a ripe coffee cherry for Hideo to hold',
            text: 'Ana finds a low branch heavy with ripe fruit and places three coffee cherries in Hideo\'s cupped palms. He closes his hands around them and bows his head.',
            effect: '+30 Happiness · +25 Trust · An heirloom moment',
            satDelta: 30,
            trustDelta: 25,
            anaMood: 20,
            reaction: 'Kenji is quietly crying. Hideo finally speaks to him — a long sentence in Japanese. Kenji translates for Ana: "He says thank you. He says it is enough now."'
          },
          {
            label: 'Take a family photograph at the stone doorway',
            text: 'Ana positions the three Tanakas in the ruined doorway with the wild coffee trees behind them and photographs them in the golden afternoon light.',
            effect: '+28 Happiness · +22 Trust · A memory made solid',
            satDelta: 28,
            trustDelta: 22,
            anaMood: 18,
            reaction: 'Fumiko asks to see the photo immediately. She studies it for a long time and says: "My children will know this place now. They will not forget."'
          }
        ]
      }
    ],
    farewell: {
      title: 'The Tea Set Inheritance',
      text: 'On the morning of departure, Fumiko produces a small paulownia wood box from her luggage. Inside, nested in silk, is a single white porcelain chawan — a tea bowl — with a hairline crack repaired in gold kintsugi. She places it in Ana\'s hands with both of hers.',
      quote: '"This was my mother-in-law\'s, made in Gifu before she sailed to Brazil. It broke on the ship crossing and she repaired it here with what she could find. The gold is from São Paulo. Please keep it. It belongs to this forest now."',
      keepsake: {
        id: 'tanaka_tea_set',
        name: 'Kintsugi Chawan',
        icon: '🍵✨',
        desc: 'A white porcelain tea bowl, cracked and repaired in gold kintsugi by Fumiko Tanaka\'s mother-in-law aboard a ship to Brazil in 1932. The gold came from São Paulo.',
        benefit: 'Morning routine buffs +15% · Stress recovery events more frequent · One "Difficult Guest Calmed" per week'
      },
      perk: {
        id: 'perk_nikkei_patience',
        name: 'The Patient Heart',
        desc: 'Silence and stillness are strengths. Demanding guests\' satisfaction decay rate reduced by 20%.'
      },
      review: {
        reviewer: 'Kenji Tanaka & family',
        origin: 'São Paulo, SP',
        stars: 5,
        type: 'special',
        title: 'The place where our family\'s story came full circle',
        text: 'We came to Ana\'s Emerald B&B to find a coffee plantation that existed only in an 80-year-old hand-drawn map. We found it, four kilometers from Ana\'s garden, because Ana spread her own maps on the table at 10 PM and helped us search. The garden is magnificent — my grandmother conducted her daily tea ceremony there each morning to the sound of bem-te-vi birds, and Ana sat with us in total, respectful silence, which is the most generous thing a host can offer. The rooms are beautiful and the food is extraordinary. But what we will carry home is something we cannot describe: my grandfather finally found his parents\' rows of coffee trees. That is Ana\'s gift to our family.',
        tags: ['#NikkeiRoots', '#AtlanticForest', '#CoffeeHistory', '#Kintsugi', '#FamilyMemory'],
        anaResponseText: 'Kenji-san, Fumiko-san, Hideo-san — the kintsugi bowl now has its place in our sitting room, and I think of you every morning. Thank you for teaching me that the most important thing a host can offer is simply to be quiet and present. 🍵🌿 — Ana'
      },
      bonusCash: 580
    }
  },

  // ── GUEST 5 ─────────────────────────────────────────────────────────────────
  blind_composer: {
    id: 'blind_composer',
    name: 'Maestro Vinicius Mourão',
    title: 'The Forest Symphony',
    origin: 'Rio de Janeiro, RJ',
    icon: '🎼🎵',
    portrait: 'attached_assets/guests/00251-2333024768.png',
    tagline: 'A celebrated blind MPB composer recording the Atlantic Forest\'s voice for his greatest symphony.',
    minDay: 26,
    dur: 3,
    dailyPay: 300,
    baseSat: 68,
    inquiryLetter: {
      from: 'Maestro Vinicius Mourão',
      origin: 'Rio de Janeiro, RJ',
      subject: 'Residency Inquiry — Acoustic Environment & Morning Forest Access',
      dateText: 'Via email dictated to assistant, Rio de Janeiro',
      text: `Dona Ana,\n\nMy name is Vinicius Mourão. I compose for the Orquestra Sinfônica Brasileira. I have been blind since I was nineteen, and in that time I have learned that the sounds others do not notice are the ones worth writing down.\n\nI am working on what may be my final large-scale symphony — a piece I am calling "Mata Viva," which attempts to transcribe the sonic architecture of the Atlantic Forest: the layer of insects, the layer of frogs, the layer of birds, and above them all, the wind through the canopy. I need three days in a place where those sounds are undamaged.\n\nI navigate entirely by listening and by my hands. I will need you to describe the layout of your property in some detail on arrival — the furniture, the number of steps, any obstacles in the garden path. I ask that my room be near the garden, with no decorative items placed on the floor, and that I have access to the garden path before dawn, when the sonic layer is at its most distinct.\n\nI do not need anything elaborate. I need quiet and honesty and a little company in the forest.\n\nAtenciosamente,\nVinicius Mourão`,
      requirementsSummary: [
        'Room adjacent to or facing the garden — no floor obstacles',
        'Pre-dawn garden access for sound recording',
        'Quiet environment (no amplified music or loud events)'
      ]
    },
    accommodations: [
      {
        id: 'vinicius_garden_room',
        label: 'Garden-Adjacent Room',
        desc: 'Vinicius needs a room facing or near the garden with no floor clutter.',
        type: 'auto_room',
        check: (g) => [2, 4, 6].includes(g.roomId)
      },
      {
        id: 'vinicius_quiet',
        label: 'Undisturbed Acoustic Environment',
        desc: 'No noisy events or amplified music during the Maestro\'s stay.',
        type: 'auto_peace',
        check: () => !STATE.activeNoisyEventToday
      },
      {
        id: 'vinicius_walk',
        label: 'Pre-Dawn Forest Sound-Walk',
        desc: 'Ana guides Vinicius on a pre-dawn walk along the garden path so he can record.',
        type: 'action',
        actionLabel: '🌅 Take Vinicius on the dawn walk',
        cost: 0,
        energy: 15,
        effectDesc: '+25 Happiness · +20 Trust · Symphony material gathered!'
      }
    ],
    storyChapters: [
      {
        step: 1,
        title: 'Learning the House by Hand',
        intro: 'Vinicius arrives with a compact digital recorder around his neck and a folded white cane. He stands in the doorway for a full minute before entering, listening. Then he asks Ana to describe every room as if she were writing stage directions: distances, textures, obstacles, the direction of windows relative to the sounds outside.',
        guestQuote: '"Please — describe the garden. Not how it looks. Tell me what it smells like in the morning and what I will hear from the veranda at different times of day. That is the map I will use."',
        anaChoices: [
          {
            label: 'Give him a full spoken tour — every detail',
            text: 'Ana spends an hour guiding Vinicius through the pousada by hand and voice, naming every texture — rough terracotta tile, smooth jacaranda doorframe, the slight give in the garden path near the mango tree roots.',
            effect: '+22 Happiness · +18 Trust · Perfect orientation',
            satDelta: 22,
            trustDelta: 18,
            anaEnergy: -10,
            reaction: 'Vinicius stops, touches the mango tree, and plays three notes on a small keyboard app on his phone. "That is the texture of this place," he says. "I have it now."'
          },
          {
            label: 'Let him lead and simply answer his questions',
            text: 'Ana follows Vinicius\'s lead as he explores, answering his precise questions: "What is two steps to my left?" — "A ceramic pot, about knee height, smells like basil."',
            effect: '+20 Happiness · +20 Trust · His autonomy honored',
            satDelta: 20,
            trustDelta: 20,
            anaMood: 12,
            reaction: '"You answer exactly what I ask and nothing more. I cannot tell you how rare that is."'
          }
        ]
      },
      {
        step: 2,
        title: 'What the Forest Composed First',
        intro: 'On the second afternoon, Vinicius plays back a recording through small speakers for Ana — thirty seconds of forest captured at 4:47 AM. Layers reveal themselves as Ana listens: a sabiá-laranjeira\'s ascending phrase, three species of tree frog below it in a kind of chord, and underneath everything, a sound like breath.',
        guestQuote: '"That low sound is a buriti palm moving in the night wind. I recorded it for eleven minutes. The symphony\'s second movement will be almost entirely that sound, stretched and harmonized. Nature already wrote it."',
        anaChoices: [
          {
            label: 'Ask him to teach you how to listen to layers',
            text: 'Ana asks Vinicius to teach her the technique — closing her eyes, releasing the foreground, attending to what remains underneath.',
            effect: '+25 Happiness · +20 Trust · A new perception',
            satDelta: 25,
            trustDelta: 20,
            anaMood: 15,
            anaStress: -12,
            reaction: '"Close your eyes. Forget the birds. What is below the birds?" Ana hears it — the unbroken bass of the forest. "That," says Vinicius, "is what I have been trying to write for thirty years."'
          },
          {
            label: 'Share a recording you made of your own — the kitchen sounds at dawn',
            text: 'Ana plays a rough voice memo she made once at 5 AM — pan on the stove, water boiling, the distant rooster from the neighbor\'s farm. Vinicius listens intently.',
            effect: '+22 Happiness · +22 Trust · Art found in the everyday',
            satDelta: 22,
            trustDelta: 22,
            anaMood: 10,
            reaction: '"That rhythm — pan, water, rooster — is a samba in A minor. You composed it without knowing." He hums the melody back to her. It is undeniably beautiful.'
          }
        ]
      },
      {
        step: 3,
        title: 'The First Hearing',
        intro: 'On the final evening, Vinicius connects his recorder to the small speaker and plays a rough sketch of the opening twelve bars of "Mata Viva" — assembled from three days of forest recording, layered and harmonized on his phone. The music is unlike anything Ana has heard: vast, patient, alive.',
        guestQuote: '"It is not finished. It will take another year to write properly. But the seed is here, in your forest. Without you, I would have been listening to cars."',
        anaChoices: [
          {
            label: 'Ask to be thanked in the program notes',
            text: 'Ana laughs and jokes that she wants her name in the premiere program notes. Vinicius smiles — the widest smile she has seen from him — and says: "Done. Officially."',
            effect: '+28 Happiness · +25 Trust · A name in history',
            satDelta: 28,
            trustDelta: 25,
            anaMood: 18,
            reaction: '"Ana\'s Emerald B&B, Mata Atlântica" — Vinicius types it into his phone on the spot. "You will receive two tickets to the premiere at the Sala Cecília Meireles."'
          },
          {
            label: 'Simply say: "I\'m glad you found what you were looking for"',
            text: 'Ana says nothing complicated. Just those words, quietly, as the last note fades into the forest.',
            effect: '+30 Happiness · +28 Trust · The right words',
            satDelta: 30,
            trustDelta: 28,
            anaMood: 20,
            anaStress: -10,
            reaction: 'Vinicius is quiet for a moment. Then: "Yes. That is exactly right." It is the most complete sentence Ana has ever heard.'
          }
        ]
      }
    ],
    farewell: {
      title: 'The Score of Your Forest',
      text: 'Vinicius leaves behind a printed braille score — the first twelve bars of "Mata Viva" — with a handwritten annotation from his assistant in the margin: "For Dona Ana — who showed a blind man where to listen."',
      quote: '"When the symphony premieres, every person in that hall will be inside your forest for forty-five minutes. That is what you gave me. A forest that will now live in music forever."',
      keepsake: {
        id: 'vinicius_score_manuscript',
        name: '"Mata Viva" Manuscript Page',
        icon: '🎼📄',
        desc: 'The handwritten first page of Maestro Vinicius Mourão\'s symphony "Mata Viva" (Living Forest), with an inscription to Ana. Braille notation on the verso.',
        benefit: 'All guest Happiness events grant +5 bonus Mood · "Quiet Evening" events appear 30% more often'
      },
      perk: {
        id: 'perk_deep_listening',
        name: 'The Art of Deep Listening',
        desc: 'Ana notices things others miss. All guest complaint events give 1 extra resolution option.'
      },
      review: {
        reviewer: 'Maestro Vinicius Mourão',
        origin: 'Rio de Janeiro, RJ',
        stars: 5,
        type: 'special',
        title: 'The Atlantic Forest speaks here — Dona Ana taught me how to hear it',
        text: 'I have stayed in many places during my working life. Most hosts manage comfort. Dona Ana manages something harder: she manages presence. She described her property to me as a librettist would describe a stage — with precision, poetry, and silence in exactly the right places. The garden at 4:47 AM is the most acoustically perfect place I have encountered in thirty years of field recording. The first movement of my symphony "Mata Viva" begins there, in her buriti palm, in her frogs, in her wind. When the piece premieres at the Sala Cecília Meireles, I will acknowledge the pousada by name. Some places make art possible. This is one of them.',
        tags: ['#MataViva', '#MPB', '#SinfôniaBrasileira', '#AtlanticForest', '#AcousticEden'],
        anaResponseText: 'Maestro, the manuscript page hangs in our sitting room, and every morning when I open the garden I think of you listening. The forest misses your recorder. 🎼🌿 — Ana'
      },
      bonusCash: 620
    }
  },

  // ── GUEST 6 ─────────────────────────────────────────────────────────────────
  grieving_photographer: {
    id: 'grieving_photographer',
    name: 'Eduardo Faria',
    title: 'The Unfinished Book',
    origin: 'Curitiba, PR',
    icon: '📷🌸',
    portrait: 'attached_assets/guests/00252-3741296641.png',
    tagline: 'A wildlife photographer completing the orchid photo book he began with his late partner.',
    minDay: 32,
    dur: 3,
    dailyPay: 250,
    baseSat: 65,
    inquiryLetter: {
      from: 'Eduardo Faria',
      origin: 'Curitiba, PR',
      subject: 'Photography Stay — Natural Light Room & Orchid Access',
      dateText: 'From Curitiba, PR',
      text: `Dona Ana,\n\nI am a wildlife photographer. I will be direct with you because I am not very good at being indirect anymore: my partner Lucas died fourteen months ago, of pancreatic cancer, three weeks after we finished planning the last chapter of our joint photo book on Atlantic Forest orchids. We had been working on it together for six years.\n\nThe book is unfinished. I need to finish it. The last chapter requires photographs of Cattleya labiata and Epidendrum secundum in their natural forest habitat, and I believe the Atlantic Forest corridor near your pousada is one of the last places they still grow wild.\n\nI do not need company or conversation. I need a room with good natural light — south-facing if possible, to avoid harsh afternoon glare on the light table. If you have a garden, I would appreciate access from first light.\n\nI should warn you: I am quiet and I may be difficult to reach. I am doing what I can.\n\nObrigado,\nEduardo Faria`,
      requirementsSummary: [
        'Natural light room — south-facing or garden-view preferred',
        'Early garden access for dawn orchid photography',
        'Quiet atmosphere — Eduardo needs uninterrupted work time'
      ]
    },
    accommodations: [
      {
        id: 'eduardo_light_room',
        label: 'Natural Light Room',
        desc: 'Eduardo needs good natural light for his light table work.',
        type: 'auto_room',
        check: (g) => [2, 4, 6].includes(g.roomId)
      },
      {
        id: 'eduardo_quiet',
        label: 'Uninterrupted Work Atmosphere',
        desc: 'No disruptive events during Eduardo\'s photography sessions.',
        type: 'auto_peace',
        check: () => !STATE.activeNoisyEventToday
      },
      {
        id: 'eduardo_meal',
        label: 'Cook Lucas\'s Favorite Meal',
        desc: 'Ana learns Eduardo\'s late partner\'s comfort dish and prepares it without mentioning why.',
        type: 'action',
        actionLabel: '🍲 Prepare caldo verde com linguiça',
        cost: 20,
        energy: 12,
        effectDesc: '+30 Happiness · +25 Trust · A meal that says what words cannot'
      }
    ],
    storyChapters: [
      {
        step: 1,
        title: 'The Light Table at Midnight',
        intro: 'Ana notices the light under Eduardo\'s door at midnight on the first night. She leaves a cup of tea outside — knocks once, doesn\'t wait. In the morning she finds the cup empty and a printed photograph propped against her kitchen door. It is an orchid she doesn\'t recognize: paper-white, almost luminous, shot against pure black.',
        guestQuote: '"It\'s a Cattleya warneri. We found it on our fourth trip, in 2019, three hours up a trail that shouldn\'t exist. Lucas carried the tripod the whole way and said it was worth it when he saw this."',
        anaChoices: [
          {
            label: 'Ask him to tell you about one expedition — just one',
            text: 'Ana asks gently over breakfast: "Tell me about the trail that shouldn\'t exist." Eduardo is quiet for a moment. Then he talks for forty minutes straight.',
            effect: '+20 Happiness · +22 Trust · A dam released',
            satDelta: 20,
            trustDelta: 22,
            anaMood: 12,
            reaction: 'When Eduardo finishes speaking he looks surprised, as if he hadn\'t noticed he was doing it. "I haven\'t talked about him that much since the funeral," he says. Then: "Thank you."'
          },
          {
            label: 'Simply look at the photograph for a long time',
            text: 'Ana studies the orchid photograph without speaking. Eduardo watches her look at it. They share the quiet of a beautiful thing.',
            effect: '+18 Happiness · +20 Trust · Silence as solidarity',
            satDelta: 18,
            trustDelta: 20,
            anaMood: 10,
            reaction: '"Most people say something. You didn\'t." Eduardo refills his own coffee — the first initiative he has taken. "I like that."'
          }
        ]
      },
      {
        step: 2,
        title: 'The Orchid in the Forest',
        intro: 'On the second morning Ana follows Eduardo\'s directions to a trail bend where three Epidendrum secundum grow in a cascade of coral-pink spires from a mossy tree root. Eduardo sets up without speaking, adjusts for fifteen minutes, and photographs for two hours. Ana sits on a stone and watches the forest.',
        guestQuote: '"Lucas always said orchids are the forest\'s way of showing off. He said the best photographs were the ones where the plant was clearly proud of itself."',
        anaChoices: [
          {
            label: 'Point out a bloom he almost missed behind the root',
            text: 'Ana notices a fourth plant tucked behind the root, smaller, fully open. She touches Eduardo\'s arm and points without speaking. He sees it and immediately repositions.',
            effect: '+25 Happiness · +20 Trust · A gift of observation',
            satDelta: 25,
            trustDelta: 20,
            anaMood: 15,
            reaction: 'Eduardo photographs the small bloom for thirty minutes. Later he tells Ana: "That one is going on the cover. Lucas would have found it. You found it instead."'
          },
          {
            label: 'Ask what the last chapter of the book is called',
            text: 'On the walk back, Ana asks what Lucas had planned for the final chapter title. Eduardo doesn\'t answer immediately. Then: "\'Everything That Stays.\' He wrote it in the margin of a notebook. I don\'t know what he meant. I think I\'m figuring it out."',
            effect: '+22 Happiness · +22 Trust · A title reclaimed',
            satDelta: 22,
            trustDelta: 22,
            anaMood: 12,
            reaction: 'That evening Eduardo emails his editor for the first time in four months. Ana doesn\'t know this. But she notices he left his door slightly open.'
          }
        ]
      },
      {
        step: 3,
        title: 'The Dedication Page',
        intro: 'On the final morning Eduardo brings his laptop to the veranda and shows Ana the book\'s dedication page — still a placeholder, blank white. He has not been able to write it. He asks Ana, with great difficulty, if she would read the first draft when he writes it. He writes it at the table while she makes breakfast, in about five minutes, and passes it to her without looking.',
        guestQuote: '"For Lucas, who carried the tripod and was always worth it. And for the orchids, who stayed."',
        anaChoices: [
          {
            label: 'Tell him it\'s exactly right, nothing missing',
            text: 'Ana reads it twice. Looks up. Says: "It\'s perfect. Don\'t change a word." Eduardo nods. Saves the file. The book is now technically finishable.',
            effect: '+30 Happiness · +28 Trust · The book unlocked',
            satDelta: 30,
            trustDelta: 28,
            anaMood: 20,
            anaStress: -10,
            reaction: 'Later, Ana finds a note slipped under her door: "Thank you for not trying to fix it." She tucks it in her journal.'
          },
          {
            label: 'Suggest one small addition — Lucas\'s full name',
            text: 'Ana says gently: "His full name. I\'d like to know his full name." Eduardo pauses. Types: "Lucas Mendonça de Oliveira." Then he closes the laptop and goes into the garden alone for a while.',
            effect: '+28 Happiness · +30 Trust · He is named',
            satDelta: 28,
            trustDelta: 30,
            anaMood: 18,
            reaction: 'When Eduardo comes back inside he says: "You\'re right. It was missing." He does not elaborate but he eats a full breakfast for the first time since he arrived.'
          }
        ]
      }
    ],
    farewell: {
      title: 'Everything That Stays',
      text: 'Eduardo packs efficiently and without ceremony — he is practiced at departures. At the door he hands Ana a large flat envelope. Inside is a print of the small orchid from behind the root, mounted on card with a margin note in his handwriting.',
      quote: '"Cover shot. Your forest, your orchid. When the book comes out, your pousada will be in the acknowledgments. Lucas would have wanted that. He liked places that understood plants."',
      keepsake: {
        id: 'eduardo_orchid_photobook',
        name: '"Everything That Stays" Print',
        icon: '📷🌸',
        desc: 'A large-format print of a rare Epidendrum secundum orchid photographed in Ana\'s garden, from Eduardo Faria\'s posthumous collaborative photo book. Signed on the back: "For Ana, who found the fourth one. — E.F."',
        benefit: 'Nature-category guest satisfaction +10% · "Rare Sighting" bonus events added to garden activities'
      },
      perk: {
        id: 'perk_gentle_witness',
        name: 'The Gentle Witness',
        desc: 'Ana knows when to stay and when to give space. All grieving or withdrawn guest stress events resolve one step faster.'
      },
      review: {
        reviewer: 'Eduardo Faria',
        origin: 'Curitiba, PR',
        stars: 5,
        type: 'special',
        title: 'I came to finish a book. I found more than I expected.',
        text: 'I stayed at Ana\'s Emerald B&B for professional reasons — the orchid habitat near the property is exceptional, some of the most intact Atlantic Forest I have photographed in twenty years of work. What I did not expect was the host. Dona Ana understood, without being told, exactly what I needed: good light, early garden access, and no pressure to perform wellness. She made one meal that broke something loose in me that had been stuck for fourteen months. The photograph that will be the cover of my next book was found by her eye, not mine. I owe her more than a hotel review can say. The rooms are beautiful. The garden is extraordinary. And the cook\'s caldo verde is the best in the state of Minas Gerais.',
        tags: ['#AtlanticForestOrchids', '#WildlifePhotography', '#GriefAndCreation', '#EverythingThatStays', '#Cattleya'],
        anaResponseText: 'Eduardo, we still talk about you here. The print is in the sitting room, next to the window where the morning light catches it. I hope the book finds every reader it deserves. 🌸📷 — Ana'
      },
      bonusCash: 540
    }
  },

  // ── GUEST 7 ─────────────────────────────────────────────────────────────────
  circus_acrobats: {
    id: 'circus_acrobats',
    name: 'The Luna Siblings',
    title: 'Circo da Lua on Holiday',
    origin: 'São Paulo, SP',
    icon: '🎪🤸',
    portrait: 'attached_assets/guests/00253-1586737006.png',
    tagline: 'Two circus acrobats taking their first real vacation in 15 years — and completely failing to relax.',
    minDay: 38,
    dur: 3,
    dailyPay: 340,
    baseSat: 72,
    inquiryLetter: {
      from: 'Fernanda Luna (Circo da Lua)',
      origin: 'São Paulo, SP',
      subject: 'Vacation Booking — Open Outdoor Space Essential',
      dateText: 'From São Paulo, SP',
      text: `Olá Dona Ana!\n\nMeu nome é Fernanda, and I am writing for myself and my brother Thiago. We are aerialists with Circo da Lua in São Paulo — we have been with the circus since we were children, 27 years between us.\n\nOur director forced us to take a vacation. He literally printed our names on the scheduling board with a lock icon. So here we are, attempting to understand what a vacation is.\n\nI should be honest: we do not know how to do nothing. Thiago tried sitting on a park bench last week and lasted seven minutes. We will not perform during our stay, but we do need space — open outdoor space — for our morning conditioning routine. We wake at 5:30 AM, which we understand may be early. We are very quiet. (We are circus people. We know how to move without waking anyone.)\n\nWe have never slept in a place that wasn't a circus tent or a city apartment. We are excited to see what trees look like when you're not performing above them.\n\nAté logo,\nFernanda (and Thiago, who is currently doing a handstand against my desk as I type this)`,
      requirementsSummary: [
        'Open outdoor space — terrace or garden — for morning conditioning at 5:30 AM',
        'Early rising is fine; they promise to be quiet',
        'Nothing fancy needed — they just need room to move'
      ]
    },
    accommodations: [
      {
        id: 'circus_space',
        label: 'Open Outdoor Space for Training',
        desc: 'The siblings need a clear outdoor area for their morning routine.',
        type: 'auto_space',
        check: () => !!(STATE.upgrades.pool || STATE.upgrades.garden)
      },
      {
        id: 'circus_room',
        label: 'Adjacent Rooms (or Large Room)',
        desc: 'Siblings prefer to stay near each other — same floor.',
        type: 'auto_room',
        check: (g) => g.roomId <= 4
      },
      {
        id: 'circus_lesson',
        label: 'Ana Tries a Balancing Pose',
        desc: 'Fernanda challenges Ana to learn a simple counterbalance — a circus tradition for new friends.',
        type: 'action',
        actionLabel: '🤸 Try the counterbalance with Fernanda',
        cost: 0,
        energy: 18,
        effectDesc: '+28 Happiness · +22 Trust · You\'re practically a circus performer now!'
      }
    ],
    storyChapters: [
      {
        step: 1,
        title: 'What Vacation Means',
        intro: 'At 6:15 AM on the first morning, Ana looks out the kitchen window and finds both siblings upside down on the terrace — Thiago in a perfect one-arm handstand, Fernanda balancing on his feet in a full backbend. Their faces are entirely calm. The forest birds are singing. It is, somehow, the most peaceful thing Ana has ever seen.',
        guestQuote: '"We tried to sleep in. We got to 6:08 AM. That is a personal record for Thiago. He is very proud."',
        anaChoices: [
          {
            label: 'Bring them coffee without saying anything about the handstands',
            text: 'Ana brings two cups of coffee to the terrace rail, sets them down without comment, and goes back to making breakfast.',
            effect: '+22 Happiness · +18 Trust · Perfect understanding',
            satDelta: 22,
            trustDelta: 18,
            anaMood: 10,
            reaction: 'Fernanda calls after her: "You are the first person who has not taken a photo. We love you already."'
          },
          {
            label: 'Ask if they can teach you how to do that',
            text: 'Ana asks, genuinely curious, how they developed the balance for the pose. Thiago drops from his handstand in one smooth motion and says: "Years. But we can teach you something in three days."',
            effect: '+25 Happiness · +20 Trust · The first lesson begins',
            satDelta: 25,
            trustDelta: 20,
            anaMood: 15,
            reaction: 'Fernanda grins at her brother. "She\'s not afraid. That\'s the first thing. Most people are afraid before they even try."'
          }
        ]
      },
      {
        step: 2,
        title: 'The Art of Trusting Someone\'s Hands',
        intro: 'On the second afternoon, with the guests fed and the garden quiet, Fernanda sets up two parallel sticks on the flat section of the terrace. She teaches Ana the basics of counterbalance — two people, hands clasped, leaning away from each other until neither one could stand alone. Thiago sits on the terrace rail eating an apple, offering commentary.',
        guestQuote: '"The whole secret of circus is this: you are not doing it alone, ever. Even the solo act has twelve people holding the ropes backstage."',
        anaChoices: [
          {
            label: 'Admit you\'re scared of falling and do it anyway',
            text: 'Ana says: "I\'m genuinely nervous." Fernanda says: "Good. That means you understand the stakes. Now lean." Ana leans. They hold.',
            effect: '+28 Happiness · +25 Trust · Courage shared',
            satDelta: 28,
            trustDelta: 25,
            anaMood: 18,
            anaStress: -15,
            reaction: 'Thiago puts down his apple and applauds. "Five seconds of balance. That is better than most. The fear means you respect the fall."'
          },
          {
            label: 'Ask about the worst fall they\'ve ever had',
            text: 'Ana asks, while they practice, whether they\'ve ever been seriously hurt. The siblings exchange a glance — a whole conversation — then Fernanda tells a story about a fall in Porto Alegre in 2017. It is matter-of-fact and terrifying and oddly beautiful.',
            effect: '+25 Happiness · +22 Trust · Scars acknowledged',
            satDelta: 25,
            trustDelta: 22,
            anaMood: 12,
            reaction: 'Thiago shows her the scar on his collarbone. "This one is from that night. We were back in the air four months later. The director cried. He always cries. He pretends he doesn\'t."'
          }
        ]
      },
      {
        step: 3,
        title: 'The Vacation Discovery',
        intro: 'On the final evening, the three of them are sitting on the terrace after dinner, watching fireflies appear in the garden. Thiago has been quiet for ten minutes — which Fernanda clocks as an all-time record. Neither sibling is moving. Ana realizes, with a start, that they\'ve both actually relaxed.',
        guestQuote: '"I think I understand what vacation is now. It\'s when the fireflies come out and you don\'t think about the next show. You just watch the fireflies."',
        anaChoices: [
          {
            label: 'Say nothing — just watch the fireflies with them',
            text: 'Ana doesn\'t respond. The three of them sit in the warm dark and watch the garden light up, pulse by pulse.',
            effect: '+30 Happiness · +28 Trust · The discovery made',
            satDelta: 30,
            trustDelta: 28,
            anaMood: 20,
            anaStress: -15,
            reaction: 'After a long while Fernanda says quietly: "We\'re coming back next year. And the year after. This is our place now."'
          },
          {
            label: 'Tell them they\'ve earned this — all of it',
            text: 'Ana says gently: "Twenty-seven years between you. You\'ve more than earned a firefly."',
            effect: '+28 Happiness · +25 Trust · Recognized at last',
            satDelta: 28,
            trustDelta: 25,
            anaMood: 18,
            reaction: 'Thiago, who has barely spoken the whole stay, says: "Thank you, Dona Ana." He means more than the fireflies.'
          }
        ]
      }
    ],
    farewell: {
      title: 'The Silk Remembrance',
      text: 'Fernanda produces from her duffel bag a length of aerial silk — deep violet, weighted with use — and ties one end to the mango tree and one to the garden gate post, turning the garden path into a temporary low-slack line. She and Thiago walk it once, together, hand in hand, while Ana watches. Then she unties it and presses it into Ana\'s hands.',
      quote: '"Every show we ever did, this was our warm-up ribbon. It\'s been to twenty-three cities. Now it lives somewhere beautiful and still. That feels right."',
      keepsake: {
        id: 'circus_silk_ribbon',
        name: 'Circo da Lua Aerial Silk',
        icon: '🎪🎀',
        desc: 'A length of violet aerial silk from the Circo da Lua, used in every performance by Fernanda and Thiago Luna for 15 years. Soft from use and weighted at both ends.',
        benefit: 'All guest "Fun Activity" events grant +15% satisfaction · Stress from demanding guests reduced by 10%'
      },
      perk: {
        id: 'perk_circus_balance',
        name: 'The Circus Balance',
        desc: 'Ana knows how to hold steady when things feel uncertain. Guest complaint events have a 20% chance of converting into positive moments.'
      },
      review: {
        reviewer: 'Fernanda & Thiago Luna (Circo da Lua)',
        origin: 'São Paulo, SP',
        stars: 5,
        type: 'special',
        title: 'We learned what vacation means here. We\'re coming back every year.',
        text: 'Our circus director forced us to take a vacation, and we fought it, and he was completely right and we hate that. Ana\'s Emerald B&B is what we didn\'t know we needed: a garden, a terrace with actual space to move, fireflies at dusk, and a host who brought us coffee during our handstand session without saying a single word about the handstand session. That is a rare and precious quality in a person. The food is extraordinary (the moqueca is a religious experience), the rooms are comfortable, and the forest is exactly the kind of quiet that people who live in São Paulo need to remember exists. We left our warm-up silk tied to the mango tree for the afternoon of our last day, and Ana\'s garden became a little circus for one hour. It was perfect.',
        tags: ['#CircoDaLua', '#AerialSilk', '#AtlanticForest', '#VacationDiscovered', '#Moqueca'],
        anaResponseText: 'Fernanda, Thiago — the silk hangs in the garden pergola. Guests always ask about it and I tell them: two circus artists from São Paulo left it here because they found something more beautiful than a performance. 🎪🌿 — Ana'
      },
      bonusCash: 660
    }
  },

  // ── GUEST 8 ─────────────────────────────────────────────────────────────────
  quilombola_elder: {
    id: 'quilombola_elder',
    name: 'Dona Benedita & Yasmin',
    title: 'The Journey of Remembrance',
    origin: 'Quilombo Cangoma, MG',
    icon: '👵🏾🌍',
    portrait: 'attached_assets/guests/00254-4182550332.png',
    tagline: 'An 87-year-old quilombola matriarch and her great-granddaughter making one last journey to the ancestral lands.',
    minDay: 44,
    dur: 3,
    dailyPay: 200,
    baseSat: 70,
    inquiryLetter: {
      from: 'Yasmin Conceição (writing for her great-grandmother Dona Benedita)',
      origin: 'Quilombo Cangoma, MG',
      subject: 'Visit to Ancestral Lands — Accessibility & Cultural Food',
      dateText: 'Handwritten letter, delivered by regional post',
      text: `Dona Ana,\n\nMeu nome é Yasmin, and I am 16 years old. I am writing this letter for my great-grandmother, Dona Benedita Conceição dos Santos, who is 87 years old and the matriarch of our quilombola community, Quilombo Cangoma.\n\nDona Benedita has wanted to make this journey for many years — to see the lands that her great-grandparents fled to when they escaped enslavement in the 1870s, the same lands that became our quilombo. The region near your pousada is part of that original territory.\n\nDona Benedita's eyesight is now very limited — she can still see shapes and light, but not detail. She walks with a cane and needs a ground-floor room. She rises early and goes to sleep early.\n\nI am her translator and her eyes. I will tell her what I see, and she will tell me what it means. That is how we have always worked together.\n\nWe would ask, if possible, that our meals include foods from our tradition — dendê oil, acarajé, vatapá if that is not too much to ask. We understand it may be unusual. We also ask for a quiet corner where I can read and do my school assignments while Dona Benedita rests.\n\nWe cannot afford much. I hope that is not a problem.\n\nCom esperança,\nYasmin Conceição (age 16, Quilombo Cangoma)`,
      requirementsSummary: [
        'Ground-floor room with minimal steps for Dona Benedita',
        'Traditional Afro-Brazilian foods — dendê, acarajé, vatapá if possible',
        'Quiet reading corner for Yasmin\'s schoolwork'
      ]
    },
    accommodations: [
      {
        id: 'benedita_ground',
        label: 'Ground-Floor Accessible Room',
        desc: 'Dona Benedita cannot manage stairs comfortably.',
        type: 'auto_room',
        check: (g) => [1, 3, 5].includes(g.roomId)
      },
      {
        id: 'benedita_food',
        label: 'Traditional Afro-Brazilian Meal',
        desc: 'Ana prepares acarajé, vatapá and rice cooked in dendê oil.',
        type: 'action',
        actionLabel: '🫙 Prepare acarajé e vatapá',
        cost: 25,
        energy: 15,
        effectDesc: '+35 Happiness · +28 Trust · A taste of home in the ancestral lands'
      },
      {
        id: 'benedita_study',
        label: 'Quiet Study Space for Yasmin',
        desc: 'A calm corner with good light where Yasmin can do her schoolwork.',
        type: 'auto_study',
        check: () => !!(STATE.upgrades.library || STATE.upgrades.study || !STATE.activeNoisyEventToday)
      }
    ],
    storyChapters: [
      {
        step: 1,
        title: 'What Yasmin Sees, What Benedita Knows',
        intro: 'At the dinner table on the first evening, Dona Benedita holds a bowl of rice cooked with dendê and closes her eyes. She smells it for a long time before eating. Yasmin watches her great-grandmother with an expression Ana has never seen on a teenager before — something between reverence and fierce love.',
        guestQuote: '"Minha avó says the smell of dendê is the smell of everything that survived. It crossed the ocean in memory, because they took everything else. But memory is harder to take."',
        anaChoices: [
          {
            label: 'Ask Yasmin to translate Dona Benedita\'s full story for you',
            text: 'Ana asks, with great care, if Yasmin would be willing to translate whatever Dona Benedita wants to share — no pressure, only if she wishes.',
            effect: '+25 Happiness · +22 Trust · A history offered freely',
            satDelta: 25,
            trustDelta: 22,
            anaMood: 15,
            reaction: 'Dona Benedita speaks for a long time. Yasmin translates. The story spans four generations, two escapes, one fire, and a river crossing at night with six children. Ana listens without moving.'
          },
          {
            label: 'Share that you learned the acarajé recipe from a Bahian neighbor',
            text: 'Ana explains that her recipe for acarajé came from Dona Conceição next door, who came to Minas from Salvador in 1978. Dona Benedita smiles — a wide, surprised smile.',
            effect: '+22 Happiness · +20 Trust · Food as kinship',
            satDelta: 22,
            trustDelta: 20,
            anaMood: 12,
            reaction: 'Yasmin translates Dona Benedita\'s response: "She says that is how the food moves. Person to person. They couldn\'t stop it. They couldn\'t stop that either."'
          }
        ]
      },
      {
        step: 2,
        title: 'Yasmin\'s Assignment',
        intro: 'On the second morning, Ana finds Yasmin at the kitchen table at 7 AM with a school notebook, writing carefully. The assignment, Ana can see, is a family history project. Yasmin has four pages of notes and is stuck. She keeps crossing out the first sentence.',
        guestQuote: '"The teacher says write about your family\'s history. But how do you start a story that starts with running? Every beginning I write feels like I\'m making it smaller than it is."',
        anaChoices: [
          {
            label: 'Suggest starting with what Dona Benedita smelled in the dendê rice',
            text: 'Ana says: "Start with last night. The bowl of rice. What did your great-grandmother do when she smelled it?" Yasmin writes for forty minutes without stopping.',
            effect: '+28 Happiness · +25 Trust · The story found its beginning',
            satDelta: 28,
            trustDelta: 25,
            anaMood: 18,
            anaStress: -10,
            reaction: 'Yasmin reads the opening paragraph aloud to Ana. It begins: "My great-grandmother closed her eyes over a bowl of rice and remembered everything they could not take." Ana gets goosebumps.'
          },
          {
            label: 'Sit beside her and read what she\'s written so far',
            text: 'Ana asks to read Yasmin\'s crossed-out attempts. She reads them all. Then says: "These aren\'t wrong starts. These are the story\'s roots. Keep all of them."',
            effect: '+25 Happiness · +22 Trust · The roots as the foundation',
            satDelta: 25,
            trustDelta: 22,
            anaMood: 15,
            reaction: 'Yasmin looks at the crossed-out lines differently. "You think they\'re part of it?" Ana nods. Yasmin circles them all instead of crossing them out.'
          }
        ]
      },
      {
        step: 3,
        title: 'The Ancestral Land',
        intro: 'On the final afternoon, Ana drives Dona Benedita and Yasmin to the stretch of hillside that historical records suggest was the original territory. Dona Benedita cannot see well, but she asks Ana and Yasmin to describe everything they see, in full. They describe it for half an hour. Then she asks to touch the soil.',
        guestQuote: '"Tell me what color it is. Tell me exactly."\n\n(Yasmin: "It\'s dark red, Vovó. Like old brick. Like the walls in the photos.")\n\n"Yes. This is it. This is the same red. They came here because the soil was this color. My grandmother told me."',
        anaChoices: [
          {
            label: 'Give Dona Benedita a jar to take some soil home',
            text: 'Ana has a small empty jam jar in the car. She fills it with the dark red soil and closes it and places it in Dona Benedita\'s hands. The old woman holds it against her chest.',
            effect: '+35 Happiness · +30 Trust · An heirloom of the land itself',
            satDelta: 35,
            trustDelta: 30,
            anaMood: 22,
            anaStress: -15,
            reaction: 'Yasmin is crying silently. Dona Benedita says one word in Portuguese without translation needed: "Encontrei." — I found it.'
          },
          {
            label: 'Photograph Dona Benedita and Yasmin holding the soil together',
            text: 'Ana asks if she can photograph them. Yasmin asks her great-grandmother. Dona Benedita straightens, lifts her chin, holds the red soil in both hands, and nods. The photograph Ana takes is extraordinary.',
            effect: '+30 Happiness · +28 Trust · A testimony made visible',
            satDelta: 30,
            trustDelta: 28,
            anaMood: 20,
            reaction: 'When Ana shows Yasmin the photo, Yasmin immediately texts it to her mother, then to her school teacher, then saves it in four places. "This is going in the project," she says. "And everywhere else."'
          }
        ]
      }
    ],
    farewell: {
      title: 'The Quilted Blessing',
      text: 'On the morning of departure, Dona Benedita unwraps a small cloth bundle from her bag — a quilted textile square, made from fabric scraps in the colors of the quilombo: deep indigo, terracotta, ochre and cream, hand-stitched with a geometric pattern that Yasmin explains is a traditional blessing motif. Dona Benedita presses it into Ana\'s hands with both of hers and speaks at length.',
      quote: 'Yasmin translates: "She says: this pattern means \'the house that holds\'. Our grandmothers stitched it over doorways so that everyone inside would be kept. She wants your house to be kept. She says you kept us."',
      keepsake: {
        id: 'benedita_quilted_blessing',
        name: 'Quilombola Blessing Textile',
        icon: '🧵🏠',
        desc: 'A hand-stitched quilted square in quilombo colors — indigo, terracotta, ochre, cream — bearing the traditional blessing motif meaning "the house that holds." Made by the women of Quilombo Cangoma.',
        benefit: 'All guests feel 10% more "at home" — base satisfaction starts 5 points higher for every guest · Weekly chance of a surprise "Community Connection" guest'
      },
      perk: {
        id: 'perk_the_house_that_holds',
        name: 'The House That Holds',
        desc: 'Ana\'s pousada is a place of genuine refuge. Guest departure satisfaction never drops below 60%, regardless of events.'
      },
      review: {
        reviewer: 'Yasmin Conceição (for Dona Benedita)',
        origin: 'Quilombo Cangoma, MG',
        stars: 5,
        type: 'special',
        title: 'My great-grandmother found what she had been looking for. That is because of Ana.',
        text: 'I am writing this review because my great-grandmother, Dona Benedita Conceição dos Santos, age 87, wants people to know what happened at this pousada. We came to find the ancestral lands of our quilombola community, and we found them, and Dona Ana drove us there and filled a jar with the red soil and put it in my great-grandmother\'s hands without being asked. The food was our food — acarajé and vatapá cooked with real dendê oil, which I have never tasted outside our own kitchen. Dona Ana let me do my school homework at the kitchen table and helped me start the assignment that I had been afraid to write. She didn\'t make our visit smaller than it was. She understood its size. That is very rare.',
        tags: ['#QuilomboCangoma', '#AncestralLands', '#AfrobrasileiraCulture', '#Dendê', '#Acarajé'],
        anaResponseText: 'Yasmin, the blessing textile is above our front door now — where Dona Benedita placed it in our hearts. I think of your great-grandmother every time I welcome a new guest. We are all, in some way, found by this place. 🧵❤️ — Ana'
      },
      bonusCash: 480
    }
  },

  // ── GUEST 9 ─────────────────────────────────────────────────────────────────
  chef_burnout: {
    id: 'chef_burnout',
    name: '"Rodrigo"',
    title: 'The Chef in Hiding',
    origin: 'São Paulo, SP',
    icon: '👨‍🍳🌿',
    portrait: 'attached_assets/guests/00255-955431921.png',
    tagline: 'A Michelin-starred chef hiding from fame, trying to remember why he loved simple food.',
    minDay: 50,
    dur: 3,
    dailyPay: 380,
    baseSat: 65,
    inquiryLetter: {
      from: '"Rodrigo Carvalho" (alias)',
      origin: 'São Paulo, SP',
      subject: 'Private Stay — Full Discretion Required',
      dateText: 'Via anonymous email service',
      text: `Dona Ana,\n\nI will keep this brief. I am booking under the name Rodrigo Carvalho, which is not my real name, and I would appreciate if no photographs were taken and no information about my stay was shared online during or after my visit.\n\nI need three days away from a situation that has become, professionally, overwhelming. I do not want to discuss it. I would like a room, meals, and access to a kitchen — not to cook professionally, just to cook simply, the way I did as a child. I grew up in Minas Gerais. I miss food that does not have a concept.\n\nI have one additional request that may sound strange: please do not recognize me, even if you do. I am not asking you to pretend. I am asking you to let me be an ordinary person for 72 hours.\n\nI will pay the highest rate on your website plus a supplement for the discretion.\n\nObrigado,\nR.`,
      requirementsSummary: [
        'Full privacy — no photographs, no social media mentions',
        'Access to a simple pantry kitchen (not for professional cooking, just for himself)',
        'An ordinary welcome — no special treatment even if recognized'
      ]
    },
    accommodations: [
      {
        id: 'rodrigo_privacy',
        label: 'Full Privacy Maintained',
        desc: 'No photos taken and no mention of this guest online.',
        type: 'auto_peace',
        check: () => !STATE.activeNoisyEventToday
      },
      {
        id: 'rodrigo_kitchen',
        label: 'Simple Pantry Kitchen Access',
        desc: 'Rodrigo needs access to a basic home kitchen — just pots, oil, garlic and time.',
        type: 'auto_study',
        check: () => !!(STATE.upgrades.kitchen || STATE.upgrades.pantry || STATE.rooms.length >= 2)
      },
      {
        id: 'rodrigo_incognito',
        label: 'Treat Him as an Ordinary Guest',
        desc: 'Ana knows exactly who he is — but she gives him the gift of anonymity.',
        type: 'action',
        actionLabel: '🤐 Greet him simply, by his alias',
        cost: 0,
        energy: 5,
        effectDesc: '+25 Happiness · +30 Trust · The most expensive gift: invisibility'
      }
    ],
    storyChapters: [
      {
        step: 1,
        title: 'The Man in the Pantry',
        intro: 'At 11 PM on the first night, Ana smells garlic and hears the specific quiet sound of a wooden spoon against a pot — slow, deliberate, unhurried. She goes to the kitchen doorway and finds "Rodrigo" standing at the stove in a plain white t-shirt, making a simple arroz com frango. No technique visible. Just a man cooking dinner.',
        guestQuote: '"I know you know who I am. I saw your face at check-in. Thank you for not saying it. I haven\'t cooked without an audience in four years. I forgot what my hands were doing before all of this."',
        anaChoices: [
          {
            label: 'Say: "Hungry? There\'s room at the table."',
            text: 'Ana says nothing about his identity. Just: "Hungry? There\'s room at the table." She gets two plates.',
            effect: '+28 Happiness · +30 Trust · The simplest hospitality',
            satDelta: 28,
            trustDelta: 30,
            anaMood: 18,
            reaction: '"This," says Rodrigo, over the arroz com frango he has just cooked in someone else\'s kitchen, at midnight, "is the best meal I\'ve had in two years." Ana does not point out that he cooked it himself.'
          },
          {
            label: 'Ask him what he\'s making',
            text: 'Ana asks — no recognition, no reverence, just a normal question from someone who can smell garlic. "Arroz com frango," he says. "My grandmother\'s version. No reduction. No foam."',
            effect: '+25 Happiness · +28 Trust · An ordinary question is a gift',
            satDelta: 25,
            trustDelta: 28,
            anaMood: 15,
            reaction: '"She used to say the secret was patience and the cheap olive oil," he says. "She was right. I\'ve spent fifteen years proving she was right, with increasingly expensive ingredients."'
          }
        ]
      },
      {
        step: 2,
        title: 'What He Came Here to Find',
        intro: 'On the second morning Rodrigo sits in the garden with a notebook — not writing, just sitting with it open. Ana brings him coffee. He surprises her by asking what her favorite meal is. Not as a chef conducting research. Just as a person asking another person.',
        guestQuote: '"I stopped asking that question somewhere around my third review. The answers stopped being what I actually wanted to know. I wanted to know what food made you feel safe. That\'s the only cooking that matters, isn\'t it?"',
        anaChoices: [
          {
            label: 'Tell him: "Feijão tropeiro. My mother\'s. With extra torresmo."',
            text: 'Ana answers honestly. Rodrigo nods slowly, writes something in the notebook. "What was the occasion?" Ana says: "Any occasion. That\'s the point."',
            effect: '+25 Happiness · +22 Trust · The truth of comfort food',
            satDelta: 25,
            trustDelta: 22,
            anaMood: 15,
            anaStress: -10,
            reaction: 'That evening, Ana finds feijão tropeiro on the stove — made exactly the way she described, with extra torresmo, and a note: "Thank you for the recipe. I had forgotten this register of cooking existed."'
          },
          {
            label: 'Ask him what his own answer would have been, once',
            text: 'Ana turns the question back: "What was yours? Before." Rodrigo is quiet for a long time. Then: "Pão de queijo. Straight from the oven. At my uncle\'s house on Saturday mornings."',
            effect: '+22 Happiness · +25 Trust · The buried answer surfaced',
            satDelta: 22,
            trustDelta: 25,
            anaMood: 12,
            reaction: 'An hour later Ana can hear pão de queijo being made in the kitchen. When they come out of the oven they are imperfect and enormous and extraordinary. Rodrigo leaves a plate outside each guest\'s door.'
          }
        ]
      },
      {
        step: 3,
        title: 'The Gift Meal',
        intro: 'On the final evening, Rodrigo appears at dinnertime with a request: would Ana allow him to cook for all the guests tonight? Not a performance — no plating, no presentation, just a big pot of something honest. Ana says yes. He spends three hours in the kitchen, completely calm for the first time since he arrived.',
        guestQuote: '"I want to cook for people who don\'t know who I am. That\'s the only feedback that tells me whether the food is actually good."',
        anaChoices: [
          {
            label: 'Let him cook without watching — give him the kitchen completely',
            text: 'Ana leaves the kitchen entirely and tends to the garden. When she comes back, the table is set with mismatched ceramics and there is a tureen of caldo verde and a whole roast chicken and a plate of pão de queijo still warm.',
            effect: '+35 Happiness · +30 Trust · The restaurant of lost joys',
            satDelta: 35,
            trustDelta: 30,
            anaMood: 22,
            anaStress: -18,
            reaction: 'The other guests eat in the kind of silence that is a compliment. One of them says: "Who cooked this?" Rodrigo says, from the corner: "Ana did." He winks at her. She does not correct him.'
          },
          {
            label: 'Help him in the kitchen, as a sous chef',
            text: 'Ana stays in the kitchen and follows Rodrigo\'s quiet instructions — chop this, stir that, the garlic goes in now — without hierarchy or ceremony.',
            effect: '+30 Happiness · +28 Trust · Two cooks, one kitchen',
            satDelta: 30,
            trustDelta: 28,
            anaMood: 20,
            anaEnergy: -15,
            reaction: '"You\'re a natural," Rodrigo says at one point. "No, I\'m not," Ana says. "Yes," he says, "you are. You taste as you go and you don\'t second-guess." He means it as the highest compliment he knows.'
          }
        ]
      }
    ],
    farewell: {
      title: 'The Recipe That Needs No Reduction',
      text: 'Rodrigo checks out early — a car is coming for him, and the world has apparently figured out where he is. He leaves a folded piece of paper on the kitchen table weighted with a fresh lime. Inside are nine handwritten recipes — simple ones, Minas Gerais home cooking, grandmothers\' versions — titled at the top: "For Ana, who understands that the best cooking has no concept."',
      quote: '"When I open the new place — smaller, no stars necessary — I am listing this pousada on the menu as a source of inspiration. I owe you a meal. Book a table in eighteen months."',
      keepsake: {
        id: 'rodrigo_recipe_scroll',
        name: 'Nine Grandmother Recipes',
        icon: '📜👨‍🍳',
        desc: 'Nine handwritten recipes in Rodrigo\'s hand — simple Minas Gerais home cooking: feijão tropeiro, caldo verde, pão de queijo, frango ao molho pardo, and five others. Titled: "The best cooking has no concept."',
        benefit: 'All meal-related accommodation actions cost 30% less energy · Cooking Ana Mood events appear twice as often · Guest food satisfaction +15%'
      },
      perk: {
        id: 'perk_no_concept_kitchen',
        name: 'The No-Concept Kitchen',
        desc: 'Simple, honest food is the most powerful hospitality. Meal and food events trigger 25% more guest Trust gains.'
      },
      review: {
        reviewer: '"A grateful guest" (anonymous by request)',
        origin: 'São Paulo, SP',
        stars: 5,
        type: 'special',
        title: 'Three days. I remembered why I started. That is everything.',
        text: 'I am not in a position to leave a review under my actual name, for reasons that have been in the news. What I can say is this: Dona Ana gave me the rarest gift a host can offer — she knew exactly who I was and treated me as nobody special, which is to say, as a person. She let me use her kitchen at 11 PM to make arroz com frango. She answered a question about her favorite meal with complete honesty and no interest in impressing me. Her pantry had good olive oil and cheap olive oil and she kept both, which told me everything. The feijão tropeiro is extraordinary. I will be back, and I will not be in disguise.',
        tags: ['#MichelinMemories', '#CaldoVerde', '#FeijãoTropeiro', '#SimpleIsHard', '#CozinhaminHa'],
        anaResponseText: 'The nine recipes are laminated and in the kitchen now. I cook from them every week. The pão de queijo is famous among our guests — they always ask for the recipe. I say a friend left it. That is true. 🧀🌿 — Ana'
      },
      bonusCash: 720
    }
  },

  // ── GUEST 10 ─────────────────────────────────────────────────────────────────
  volunteer_doctors: {
    id: 'volunteer_doctors',
    name: 'Dr. Isabela & Dr. Marcus',
    title: 'Between Deployments',
    origin: 'Médicos Sem Fronteiras (MSF)',
    icon: '🩺🌿',
    portrait: 'attached_assets/guests/00256-2738033567.png',
    tagline: 'Two MSF doctors back from the Amazon, processing exhaustion and trauma in the forest\'s silence.',
    minDay: 56,
    dur: 3,
    dailyPay: 220,
    baseSat: 68,
    inquiryLetter: {
      from: 'Dr. Isabela Carmo & Dr. Marcus Rios',
      origin: 'MSF — Returned from deployment, Pará, AM',
      subject: 'Rest Stay — Total Quiet & No Medical Questions Please',
      dateText: 'From Belém, PA (last deployment city)',
      text: `Dona Ana,\n\nWe are two doctors — Isabela Carmo (paediatrics) and Marcus Rios (emergency medicine) — who have just completed a seven-month deployment with Médicos Sem Fronteiras in the Amazon basin.\n\nWe have six days before our next obligations begin. We have been advised — and also know from professional training — that we need to rest properly before those obligations.\n\nWhat we are looking for is very specific: total quiet. Not organized relaxation. Not structured activities. Not conversation about what we just came back from. We are both fine. We just need the kind of silence that forests provide and cities do not.\n\nWe would ask that meals be simple and restorative — broths, fresh fruit, rice, things that taste like they came from the ground. We understand this may be a strange request. We would ask that if we seem withdrawn, you do not worry about us or try to help. We are doctors. We know what help looks like and we will ask for it if we need it.\n\nWe will not cause any trouble. We will sleep and walk and sit in your garden for three days and then we will be ready to go back and do it again.\n\nObrigado,\nIsabela & Marcus`,
      requirementsSummary: [
        'Total quiet — no events, no organized activities, no noise',
        'Simple, restorative meals — broths, fresh fruit, wholesome food',
        'Give them space — don\'t worry if they\'re withdrawn'
      ]
    },
    accommodations: [
      {
        id: 'doctors_quiet',
        label: 'Absolute Quiet Environment',
        desc: 'No noise events, no amplified music — the doctors need true silence to recover.',
        type: 'auto_peace',
        check: () => !STATE.activeNoisyEventToday
      },
      {
        id: 'doctors_meals',
        label: 'Restorative Herbal Meals',
        desc: 'Ana prepares broths with erva-cidreira, fresh fruit, and simple wholesome cooking.',
        type: 'action',
        actionLabel: '🍵 Prepare restorative broths & fresh fruit',
        cost: 15,
        energy: 10,
        effectDesc: '+30 Happiness · +20 Trust · The body remembers how to rest'
      },
      {
        id: 'doctors_space',
        label: 'Garden Access Without Intrusion',
        desc: 'The garden is theirs whenever they need it, with no host appearing unless called.',
        type: 'auto_space',
        check: () => !!(STATE.upgrades.pool || STATE.upgrades.garden)
      }
    ],
    storyChapters: [
      {
        step: 1,
        title: 'The Weight of Seven Months',
        intro: 'For the first day, the doctors barely surface. Ana leaves meals outside their doors. She sees Marcus sitting in the garden at dawn, not reading, not moving, just sitting. She sees Isabela sleeping on the veranda hammock at 3 PM as if sleep is something she is reclaiming from a debt. Neither of them is rude. They are simply very, very tired.',
        guestQuote: '"We know we look like we\'re not okay. We are okay. This is what okay looks like after seven months. It just takes a minute to defrost."',
        anaChoices: [
          {
            label: 'Leave them completely alone — meals at the door, no check-ins',
            text: 'Ana gives them perfect, invisible hospitality: meals appear, the garden is quietly maintained, their rooms are kept without anyone coming in while they\'re there.',
            effect: '+25 Happiness · +20 Trust · Rest as medicine',
            satDelta: 25,
            trustDelta: 20,
            anaMood: 10,
            anaStress: -5,
            reaction: 'On the second morning Isabela finds Ana in the kitchen and says simply: "Thank you for not asking." Ana nods. "Of course," she says, and continues making breakfast.'
          },
          {
            label: 'Leave a small thermos of erva-cidreira tea with a note: "No need to explain anything"',
            text: 'Ana leaves the herbal tea at their door with a note that says: "For when resting is the work. No need to explain anything." She does not wait for a reply.',
            effect: '+28 Happiness · +22 Trust · A message in the right language',
            satDelta: 28,
            trustDelta: 22,
            anaMood: 12,
            reaction: 'Ana finds the thermos returned to her door the next morning, washed and dried, with a small sprig of forest herb tucked under it and no note. She understands.'
          }
        ]
      },
      {
        step: 2,
        title: 'The Third Day of Silence',
        intro: 'By the morning of the second day, something has shifted. Isabela is in the garden with her shoes off, standing in the grass. Marcus joins her and they stand side by side without speaking, feeling the dew. When Ana passes with the watering can they both look up — and for the first time, they actually see her.',
        guestQuote: '"We want to ask you something, and you can say no. Can you tell us about this place? Not the history. Just — what it means to you. We haven\'t talked to anyone who wasn\'t a patient or a colleague in seven months."',
        anaChoices: [
          {
            label: 'Tell them why you built this pousada',
            text: 'Ana sits down in the garden and tells them the real story — why she left the city, what she was looking for, what the forest gave her that she hadn\'t known she needed.',
            effect: '+30 Happiness · +28 Trust · Mutual humanity',
            satDelta: 30,
            trustDelta: 28,
            anaMood: 20,
            anaStress: -15,
            reaction: 'Marcus says: "That is almost exactly the reason I went to MSF. I needed to find out what I actually believed about medicine." Isabela: "It still surprises me, every time, that the forest has the same answer as the hospital. Listen first."'
          },
          {
            label: 'Ask them one thing: what do they miss most when they\'re deployed?',
            text: 'Ana asks: "What do you miss most?" Isabela: "Rain on a roof I own." Marcus: "Silence that isn\'t terrifying." They say it simultaneously, then laugh — the first real laugh of their stay.',
            effect: '+28 Happiness · +25 Trust · Laughter as recovery',
            satDelta: 28,
            trustDelta: 25,
            anaMood: 18,
            anaStress: -12,
            reaction: '"You\'ve given us both of those things," Isabela says. "That is rarer than you know, Dona Ana."'
          }
        ]
      },
      {
        step: 3,
        title: 'What They Give Back',
        intro: 'On the final afternoon, Isabela finds Ana nursing a persistent headache she\'s mentioned to no one. Without drama, without ceremony, she sits across from Ana at the kitchen table and asks three careful questions. Then she says: "You\'re dehydrated and you need to sleep before 10 PM for two weeks. Here is exactly how."',
        guestQuote: '"We know you said no medical questions. But you are the host here and you have been taking care of everyone else and you haven\'t had anyone take care of you for a while. We noticed. Doctors notice."',
        anaChoices: [
          {
            label: 'Accept the advice gracefully and follow it',
            text: 'Ana says: "I will follow every word of this, Dr. Isabela." Isabela nods, satisfied. Marcus makes Ana drink two glasses of water right there at the table.',
            effect: '+25 Happiness · +22 Trust · Cared for at last',
            satDelta: 25,
            trustDelta: 22,
            anaMood: 20,
            anaStress: -20,
            anaEnergy: 15,
            reaction: '"You\'re a good patient," Isabela says. "Better than most of our actual patients. They argue." Marcus: "One of them argued for forty minutes that he wasn\'t dehydrated while drinking the IV drip."'
          },
          {
            label: 'Ask them: "Is this how you say thank you?"',
            text: 'Ana says with a smile: "Is this your version of leaving a good review?" Both doctors laugh again — longer this time, like something coming unstuck.',
            effect: '+28 Happiness · +25 Trust · Joy returning',
            satDelta: 28,
            trustDelta: 25,
            anaMood: 22,
            anaStress: -15,
            reaction: 'Marcus says: "Actually, yes." He pulls out his phone. "We\'re going to write you the most medically detailed five-star review in the history of hospitality." Isabela: "Peer-reviewed."'
          }
        ]
      }
    ],
    farewell: {
      title: 'The Healing Stone',
      text: 'The doctors pack with the efficiency of people who have learned to live from bags. At the door, Marcus reaches into his jacket pocket and produces a smooth, dark river stone — worn to perfect roundness, clearly carried for a long time.',
      quote: 'Marcus: "I\'ve carried this since my first deployment in 2015. I found it in a river in Sudan. When things were very bad, I would hold it and remember that rivers make things smooth over time and not by force." He places it in Ana\'s palm. "You should have it. You are doing what rivers do."',
      keepsake: {
        id: 'isabela_marcus_healing_stone',
        name: 'River Stone from Sudan',
        icon: '🪨💙',
        desc: 'A smooth dark river stone carried by Dr. Marcus Rios through eleven MSF deployments since 2015. Found in a Sudanese river. Given to Ana with the words: "You are doing what rivers do."',
        benefit: 'Ana\'s stress recovery rate doubled · All "exhausted guest" or "burnout" events resolve in half the usual time · Weekly +10 Ana Mood'
      },
      perk: {
        id: 'perk_river_patience',
        name: 'River Patience',
        desc: 'What rivers do: smooth things gently, over time, without force. All guest conflicts have a 25% faster de-escalation rate.'
      },
      review: {
        reviewer: 'Dr. Isabela Carmo & Dr. Marcus Rios (MSF)',
        origin: 'Returned from Pará, AM',
        stars: 5,
        type: 'special',
        title: 'Peer-reviewed: clinically excellent rest environment. Five stars, no caveats.',
        text: 'As two emergency medicine physicians returning from a seven-month MSF deployment, we present the following evidence-based assessment of Ana\'s Emerald B&B:\n\n1. Acoustic environment: exceptional. Forest noise profile appropriate for parasympathetic recovery. No anthropogenic sound intrusion observed.\n2. Nutritional provision: restorative broths, erva-cidreira, fresh fruit, wholesome regional cooking. Well above average in therapeutic value.\n3. Host conduct: Dona Ana demonstrated exemplary understanding of when to provide care and when to provide space — a clinical skill most practitioners spend years developing. She has it intuitively.\n4. Overall outcome: both patients fully discharged to active duty after three days. Full functionality restored.\n\nWe recommend this establishment to all medical professionals requiring restorative retreat. We will return between all future deployments.\n\nISA & MARCUS',
        tags: ['#MSF', '#MédicosSemFronteiras', '#RestorativeRetreat', '#AtlanticForest', '#PeerReviewed'],
        anaResponseText: 'Dr. Isabela, Dr. Marcus — the stone is on the kitchen windowsill where the light catches it every morning. I follow your sleep advice still. It worked. Take care of yourselves between taking care of everyone else. You are both needed. 🪨🌿 — Ana'
      },
      bonusCash: 500
    }
  },

  // ── GUEST 11 ─────────────────────────────────────────────────────────────────
  estranged_brothers: {
    id: 'estranged_brothers',
    name: 'Paulo & Renato Drummond',
    title: 'Their Mother\'s Last Gift',
    origin: 'Belo Horizonte, MG / Porto Alegre, RS',
    icon: '👬💌',
    portrait: 'attached_assets/guests/00257-3253252907.png',
    tagline: 'Two brothers who haven\'t spoken in 22 years, booked into the same pousada by their dying mother.',
    minDay: 62,
    dur: 3,
    dailyPay: 290,
    baseSat: 60,
    inquiryLetter: {
      from: 'Dona Graça Drummond (booked on behalf of her sons)',
      origin: 'Belo Horizonte, MG',
      subject: 'Booking for Two — Paulo and Renato Drummond',
      dateText: 'Handwritten — dictated to a nurse, Belo Horizonte hospital',
      text: `Dona Ana,\n\nMeu nome é Graça. I am 74 years old and I am ill, and I have one more thing to arrange before I am done arranging things.\n\nMy sons, Paulo (53, Belo Horizonte) and Renato (49, Porto Alegre), have not spoken since 2003, when a disagreement about the farm they inherited from their father became something ugly and permanent. I will not take sides, because I know both of them and I love both of them, and the truth is that they are both right and both wrong in ways that are too complicated to explain in a letter.\n\nWhat I know is this: they were best friends before they were brothers with a problem. I want them to remember that. I do not have enough time to wait for them to figure it out themselves.\n\nI am booking two rooms at your pousada and sending each of them a letter with the confirmation. They do not yet know the other will be there. I am told you have a beautiful garden. I think they will need somewhere to walk where they cannot walk away from each other entirely.\n\nI am asking you, Dona Ana — a stranger — to do something for my boys that only kindness and patience can do. I know I have no right to ask. I am asking anyway.\n\nCom amor e esperança,\nGraça Drummond`,
      requirementsSummary: [
        'Two separate rooms — the brothers don\'t know the other will be there',
        'A garden where they can walk but not easily escape each other',
        'Ana\'s gentle facilitation — Dona Graça asks for her kindness and patience'
      ]
    },
    accommodations: [
      {
        id: 'brothers_rooms',
        label: 'Two Separate Comfortable Rooms',
        desc: 'Paulo and Renato each need their own space — close but separate.',
        type: 'auto_room',
        check: (g) => STATE.rooms.length >= 2
      },
      {
        id: 'brothers_garden',
        label: 'Garden for Walking and Talking',
        desc: 'The garden must be accessible and enclosed enough that they can\'t easily avoid each other.',
        type: 'auto_space',
        check: () => !!(STATE.upgrades.pool || STATE.upgrades.garden)
      },
      {
        id: 'brothers_letter',
        label: 'Share Dona Graça\'s Letter With Both',
        desc: 'Ana decides to show each brother the letter their mother wrote to her — a neutral witness.',
        type: 'action',
        actionLabel: '💌 Share Dona Graça\'s letter with the brothers',
        cost: 0,
        energy: 10,
        effectDesc: '+35 Happiness · +30 Trust · A mother\'s words do what years could not'
      }
    ],
    storyChapters: [
      {
        step: 1,
        title: 'The Ambush of Love',
        intro: 'Paulo arrives first, with the reserved politeness of a man who has learned to keep the world at a slight distance. Then Renato walks through the door. The two brothers see each other. The silence is comprehensive. Ana stands between them with the room keys and says the most useful thing she can think of: "Dinner is at 7. The garden is beautiful at this hour. I\'ll let you two get settled."',
        guestQuote: 'Paulo (later, to Ana, alone): "She planned this. Of course she planned this. Mãe has been planning things her whole life. We got the stubbornness from her, you know."\n\nRenato (later, to Ana, also alone): "I nearly left. I had my hand on the door handle for forty seconds. I don\'t know why I didn\'t."',
        anaChoices: [
          {
            label: 'At dinner, seat them across from each other without asking',
            text: 'Ana sets one table with two seats across from each other, says nothing about the arrangement, and serves dinner as if this is the most natural thing in the world.',
            effect: '+20 Happiness · +15 Trust · The shape of an opportunity',
            satDelta: 20,
            trustDelta: 15,
            anaMood: 10,
            reaction: 'The dinner is 90 minutes of the most loaded small talk Ana has ever witnessed. But it is small talk. They are still at the table. That is not nothing.'
          },
          {
            label: 'Give them both the same room for dinner — their old favourite childhood food',
            text: 'Ana serves feijão tropeiro — simple, Minas Gerais, the food of childhood. Neither brother mentions it. Both eat everything on their plates.',
            effect: '+22 Happiness · +18 Trust · Memory as a bridge',
            satDelta: 22,
            trustDelta: 18,
            anaMood: 12,
            reaction: 'Renato, without looking at Paulo, says: "Mãe\'s was better." Paulo, without looking at Renato, says: "Nothing is ever as good as the memory." First real sentence they\'ve exchanged in 22 years.'
          }
        ]
      },
      {
        step: 2,
        title: 'The Conversation That Almost Didn\'t Happen',
        intro: 'On the second afternoon, Ana finds Paulo and Renato in the garden — not together, but on the same bench, facing away from each other at opposite ends. They have clearly been there for some time. The silence between them is a different kind than it was yesterday. Less like a wall, more like a question neither of them knows how to start.',
        guestQuote: 'Renato (to Ana, who has approached with water): "She wrote to you. Showed you the whole thing. I know she did. Can I ask what she said about us?"\n\nAna: "She said you were both right and both wrong in ways too complicated for a letter. And that you were best friends before you were brothers with a problem."',
        anaChoices: [
          {
            label: 'Stay and sit with them — be the third presence that makes it possible',
            text: 'Ana sits down at the garden table nearby — not between them, just present. She waters a plant. The brothers, somehow, begin to talk. Haltingly at first.',
            effect: '+30 Happiness · +28 Trust · The witness who made it safe',
            satDelta: 30,
            trustDelta: 28,
            anaMood: 18,
            anaStress: -10,
            reaction: 'Two hours later, Ana is still there. So are they. The conversation has gone to places Ana cannot follow — family names, a farm in Minas, a deed, a night in 2001 — and she doesn\'t try. She just stays.'
          },
          {
            label: 'Leave them alone with the sentence their mother wrote — say it and go',
            text: 'Ana says what Dona Graça wrote one more time, clearly: "Best friends before brothers with a problem." Then she goes inside and doesn\'t come back for two hours.',
            effect: '+28 Happiness · +30 Trust · The gift of privacy',
            satDelta: 28,
            trustDelta: 30,
            anaMood: 15,
            reaction: 'When Ana comes back with tea, Paulo and Renato are both facing the same direction, looking at the garden. They accept the tea without irony. Something has moved.'
          }
        ]
      },
      {
        step: 3,
        title: 'What They Were Before',
        intro: 'On the final morning, Paulo and Renato sit together at the breakfast table without being directed to. Paulo is showing Renato something on his phone — old photographs, Ana realizes, from before. Renato leans forward to look and starts to laugh. It is not a polite laugh.',
        guestQuote: 'Renato: "You still have that photo of us at the fazenda? With the goat? You kept that for thirty years?"\n\nPaulo: "I don\'t know why. I always meant to delete it."\n\nRenato: "No you didn\'t."',
        anaChoices: [
          {
            label: 'Ask to see the photo',
            text: 'Ana asks: "What\'s the photo?" Paulo shows her: two boys, eight and twelve, wrestling a reluctant goat in a farmyard. Both laughing. The same faces as now, unguarded.',
            effect: '+32 Happiness · +28 Trust · The original friendship, visible',
            satDelta: 32,
            trustDelta: 28,
            anaMood: 22,
            anaStress: -12,
            reaction: '"You look exactly the same," Ana says, and she means it. Both brothers look at the photo and then at each other. Something settles.'
          },
          {
            label: 'Leave a third chair at the table set for their mother',
            text: 'Without comment, Ana sets a third place at the table — coffee, bread, fruit — and says nothing about whose it is. Both brothers understand immediately.',
            effect: '+35 Happiness · +30 Trust · She is here too',
            satDelta: 35,
            trustDelta: 30,
            anaMood: 25,
            anaStress: -15,
            reaction: 'Paulo reaches out and adjusts the third cup so the handle faces the same way as theirs. Renato adds a flower from the vase. They eat breakfast with their mother, who is still in Belo Horizonte, and who would be glad.'
          }
        ]
      }
    ],
    farewell: {
      title: 'The Reconciliation Key',
      text: 'As Paulo and Renato say goodbye — to Ana, and then, with great difficulty and many false starts, to each other — Renato finds in his jacket the old key to the farmhouse they both lost access to after 2003. He has carried it for 22 years. He presses it into Paulo\'s hand. Paulo holds it for a moment and then gives it back and closes Renato\'s fingers around it. Neither speaks. Then Paulo says: "We should go see her. Together." Renato says: "I\'ll drive." They find Ana and hand her the key.',
      quote: '"She wanted you to have something from us. We decided on this. It doesn\'t unlock anything anymore — the farm was sold in 2009. But it was the last thing we shared. We\'d like it to be somewhere it means something."',
      keepsake: {
        id: 'paulo_renato_reconciliation_key',
        name: 'The Drummond Farmhouse Key',
        icon: '🗝️💚',
        desc: 'An old iron key to the Drummond family farmhouse in Minas Gerais, carried by Renato Drummond in his jacket pocket for 22 years without knowing why. Given to Ana on the day two brothers drove together to Belo Horizonte for the first time since 2003.',
        benefit: 'All guest "conflict" or "difficult arrival" events have a 30% chance of converting to a heartfelt connection event · Guest reviews after difficult stays +1 star'
      },
      perk: {
        id: 'perk_the_third_presence',
        name: 'The Third Presence',
        desc: 'Ana knows when to stay and when to be simply there. She can hold space for the impossible conversations. Guest reconciliation events grant double Trust.'
      },
      review: {
        reviewer: 'Paulo Drummond (and Renato)',
        origin: 'Belo Horizonte, MG',
        stars: 5,
        type: 'special',
        title: 'My mother booked this. She was right, as always.',
        text: 'Our mother, Graça Drummond, booked this pousada for my brother and me without telling either of us the other would be there. She wrote to Dona Ana and asked her — a stranger — to do something for us that she could not do herself. Dona Ana did it. I do not know exactly what she did because it was not any one thing. She served us dinner across from each other. She said a sentence our mother wrote to her and then left the room. She set a third place at the breakfast table on the last morning and said nothing about it. She was simply there, and kind, and unhurried, and the garden was beautiful enough that you could not walk too far from each other without noticing you had. My brother drove me to the hospital in Belo Horizonte three hours after we checked out. We sat with our mother together. She was very happy. The pousada is extraordinary. The garden is extraordinary. The host is extraordinary. The feijão tropeiro is extraordinary. Five stars is not enough.',
        tags: ['#DrummondFamily', '#Reconciliation', '#MãesSempremCertas', '#MataAtlântica', '#FeijãoTropeiro'],
        anaResponseText: 'Paulo — the key hangs by our front door. Every guest who arrives sees it. I tell them it was left by two brothers who remembered who they were. I hope Dona Graça is comfortable. Tell her the garden did its job. 🗝️🌿 — Ana'
      },
      bonusCash: 600
    }
  },

  // ── GUEST 12 ─────────────────────────────────────────────────────────────────
  moon_poet: {
    id: 'moon_poet',
    name: 'Beatriz Lunar',
    title: 'The Last Collection',
    origin: 'Juazeiro do Norte, CE',
    icon: '📜✍️',
    portrait: 'attached_assets/guests/00258-1641432633.png',
    tagline: 'A celebrated Cordel poet on her final residency, losing her central vision and writing for the forest.',
    minDay: 68,
    dur: 3,
    dailyPay: 260,
    baseSat: 70,
    inquiryLetter: {
      from: 'Beatriz Lunar',
      origin: 'Juazeiro do Norte, CE',
      subject: 'Cordel Residency — Quiet Space, Willing Ear, Atlantic Forest',
      dateText: 'From Juazeiro do Norte, CE — via bus post',
      text: `Dona Ana,\n\nMeu nome é Beatriz Lunar. I write in the tradition of literatura de cordel — the printed verse broadsides that hang on strings in market stalls across the Northeast, illustrated with woodblock prints, written in sextilhas and décimas, about love, miracles, the lives of ordinary people, and anything else worth noting.\n\nI am writing my final collection. It is called "O que a Mata Guarda" — What the Forest Keeps. I have never been to the Atlantic Forest. I have only seen it in photographs. I need to hear it, smell it, feel the humidity of it, understand the weight of it, before my central vision deteriorates fully (I have perhaps six to eight months of functional reading vision remaining, the doctors say).\n\nI do not need anyone to help me write. I need a willing ear. Much of Cordel is composed aloud before it goes to paper — the metre and rhyme need to be tested against someone who does not write poetry, because that is who Cordel is for. I would ask if you would be willing to listen while I dictate and tell me only: does it sound true? Not: is the rhyme correct. Only: is it true?\n\nI will also need a space with good light and a table. I am from the Sertão. The Atlantic Forest is very strange and beautiful and terrifying to me. I am looking forward to it enormously.\n\nCom respeito e esperança,\nBeatriz Lunar`,
      requirementsSummary: [
        'Quiet space with a table and good natural light for writing',
        'Ana as a willing listener — not a critic, just someone to test the verse against',
        'Garden and forest access — the poetry requires direct experience of the Mata Atlântica'
      ]
    },
    accommodations: [
      {
        id: 'beatriz_writing_room',
        label: 'Well-Lit Writing Room',
        desc: 'Beatriz needs good natural light and a clear table for her manuscript.',
        type: 'auto_room',
        check: (g) => [2, 4, 6].includes(g.roomId)
      },
      {
        id: 'beatriz_forest',
        label: 'Forest & Garden Access',
        desc: 'Beatriz must experience the Atlantic Forest directly for her collection.',
        type: 'auto_space',
        check: () => !!(STATE.upgrades.pool || STATE.upgrades.garden)
      },
      {
        id: 'beatriz_listen',
        label: 'Ana Listens to the Cordel',
        desc: 'Ana sits with Beatriz for a session, listening to new verses and answering: "Is it true?"',
        type: 'action',
        actionLabel: '📜 Sit and listen to the new verses',
        cost: 0,
        energy: 8,
        effectDesc: '+28 Happiness · +25 Trust · The poem finds its first audience'
      }
    ],
    storyChapters: [
      {
        step: 1,
        title: 'The Poet in the Forest',
        intro: 'On the first morning, Ana finds Beatriz standing at the forest edge with her eyes closed and her arms slightly extended, palms up. She is very still. After a few minutes she opens her eyes and walks directly to the veranda table and begins writing in a large-print notebook. She writes for two hours without stopping.',
        guestQuote: '"The Atlantic Forest has a completely different grammar from the Caatinga. In the Sertão the silence is about absence. Here the silence is about everything talking at once and you trying to find the sentence underneath. It is much harder to write. That is good. Easy poems are not interesting."',
        anaChoices: [
          {
            label: 'Bring her coffee and ask what she heard',
            text: 'Ana brings coffee and asks: "What did you hear, standing there?" Beatriz does not look up from her notebook. "The ground breathing," she says. "Put that in the poem."',
            effect: '+22 Happiness · +18 Trust · First collaboration',
            satDelta: 22,
            trustDelta: 18,
            anaMood: 15,
            reaction: 'That evening Beatriz reads Ana four lines. Ana does not understand all the vocabulary but understands every word. "Is it true?" Beatriz asks. Ana says: "Yes. That is exactly what it sounds like."'
          },
          {
            label: 'Show her the orchid Eduardo photographed — still in the garden',
            text: 'Ana shows Beatriz where the Epidendrum secundum orchid grows, by the mossy root. Beatriz crouches down and stares at it for a long time with her functional peripheral vision.',
            effect: '+25 Happiness · +20 Trust · A detail for the collection',
            satDelta: 25,
            trustDelta: 20,
            anaMood: 18,
            reaction: '"There it is," Beatriz says. "Chapter three. The orchid that decides to exist in the dark. I have been trying to write this plant for forty years and I had not met it yet." She photographs it with her phone on maximum zoom.'
          }
        ]
      },
      {
        step: 2,
        title: 'The Listening Session',
        intro: 'On the second afternoon, Beatriz asks Ana to sit across from her at the veranda table. She reads aloud in the specific way of Cordel — rhythmic, almost sung, the sextilha form bouncing with internal rhyme. The poem is about the Atlantic Forest, but Ana hears in it the desert heat of the Sertão, the distance of two thousand kilometers, something arriving and finding it has always been expected.',
        guestQuote: '"I will now read you eight stanzas and then ask you one question. You are only allowed to answer: true, almost true, or not yet. Ready? Good."',
        anaChoices: [
          {
            label: '"True. All eight stanzas. Don\'t change anything."',
            text: 'Ana says: "True. All eight." Beatriz stops. Looks at her carefully. Then says: "You are either a liar or a poet. Which one?" Ana says: "I\'m a host." Beatriz considers this. "Same thing."',
            effect: '+30 Happiness · +25 Trust · A perfect answer',
            satDelta: 30,
            trustDelta: 25,
            anaMood: 20,
            anaStress: -10,
            reaction: '"The host as poem-tester," Beatriz says, writing in the margin of her notebook. "This is a methodology I should have discovered thirty years ago."'
          },
          {
            label: '"Almost true — there\'s one line that doesn\'t feel like this forest"',
            text: 'Ana identifies, with difficulty, the one line that feels too Northeastern — a word for a tree that doesn\'t grow here. Beatriz stops, reads it again, and her face changes.',
            effect: '+28 Happiness · +28 Trust · The right answer is the honest one',
            satDelta: 28,
            trustDelta: 28,
            anaMood: 18,
            reaction: '"There it is. I knew one of them wasn\'t right. I was hoping you wouldn\'t find it." She crosses it out. Writes for five minutes. Reads it again. "Now?" Ana says: "True."'
          }
        ]
      },
      {
        step: 3,
        title: 'The Poem About This Place',
        intro: 'On the final morning, Beatriz does not write. She sits in the garden as the light changes and simply watches. At noon she calls Ana to the veranda table and says: "I have written one more poem that is not in the collection. It is about this pousada. It is about you. I would like to read it to you, and then give you the original." She unrolls a page written in the precise, formal hand of a Cordel poet.',
        guestQuote: '"It is called: \'A Pousada da Cobra Verde\' — The Pousada of the Green Snake. I chose it because in Cordel tradition the snake is the creature that guards the threshold between the known world and the forest. You guard a threshold, Dona Ana. That is what this poem is about."',
        anaChoices: [
          {
            label: 'Listen to the whole poem without saying anything until it is done',
            text: 'Ana sits completely still and listens. The poem is four stanzas. It rhymes. It is, without question, the most beautiful thing anyone has ever composed about this small pousada in the Atlantic Forest.',
            effect: '+35 Happiness · +30 Trust · To be seen completely',
            satDelta: 35,
            trustDelta: 30,
            anaMood: 25,
            anaStress: -20,
            reaction: 'When Beatriz finishes, Ana doesn\'t speak for a moment. Then: "Is it true?" she asks, using Beatriz\'s question. Beatriz laughs — loud, surprised, delighted. "Yes. It is completely true."'
          },
          {
            label: 'Ask her to teach you one stanza — to memorize',
            text: 'Ana asks: "Will you teach me one stanza? The metre?" Beatriz teaches her, carefully, correcting the stress on the syllables until it sounds right. Ana recites it back. The rhythm is there.',
            effect: '+32 Happiness · +28 Trust · The poem lives in both of them now',
            satDelta: 32,
            trustDelta: 28,
            anaMood: 22,
            reaction: '"Good," says Beatriz. "Now it doesn\'t only live on paper. Even if something happens to the paper, it lives in you. That is how Cordel has always survived."'
          }
        ]
      }
    ],
    farewell: {
      title: 'The Cordel of the Green Snake',
      text: 'Beatriz produces from her bag a rolled and folded piece of papel offset — the rough, slightly grey paper of traditional Cordel broadsides — with a woodblock print at the top of a snake coiled around a building that looks remarkably like this pousada, and four stanzas of verse below in the formal Cordel typeface. She has somehow had it printed at a local shop in town during one of her morning walks.',
      quote: '"I print everything I write, in the old way. Even if only one copy exists, that counts as published. This poem is published. It is part of the literature of Brazil now, officially. And so is your pousada."',
      keepsake: {
        id: 'beatriz_cordel_poem',
        name: '"A Pousada da Cobra Verde" — Cordel Broadside',
        icon: '📜🐍',
        desc: 'A traditional literatura de cordel broadside printed on papel offset, with an original woodblock illustration of the pousada and four stanzas of verse by Beatriz Lunar of Juazeiro do Norte. The poem is officially part of the Cordel literary tradition.',
        benefit: 'All guest reviews gain +1 star floor (minimum 4★ from any guest) · "Cultural Guest" arrivals doubled · Ana Mood +15 at start of each week'
      },
      perk: {
        id: 'perk_cordel_threshold',
        name: 'Guardian of the Threshold',
        desc: 'Like the snake in Cordel tradition, Ana guards the space between the known world and something larger. All new guest arrivals begin with 10 bonus Trust points.'
      },
      review: {
        reviewer: 'Beatriz Lunar, Cordelista',
        origin: 'Juazeiro do Norte, CE',
        stars: 5,
        type: 'special',
        title: 'I came to hear the forest. I found a poem I had been trying to write for forty years.',
        text: 'I am a cordelista. I have written and published two hundred and forty-three poems in forty-one years. I do not give reviews as a habit, because I believe that the best writing about a place is a poem, not a star rating. However: I am making an exception for Ana\'s Emerald B&B, and I am giving it five stars, which in the Cordel tradition would be called uma graça — a grace.\n\nDona Ana listened to eight stanzas of my Mata Atlântica sequence and identified, correctly, the one word that did not belong in this forest. She did not know she was doing a poet\'s job. That is the highest possible form of literary criticism: unconscious competence.\n\nThe garden is extraordinary. The orchid by the mossy root is extraordinary. The light in the writing room is extraordinary. The erva-cidreira tea is extraordinary.\n\nI have written a Cordel poem about this place. It is now published, officially, in one copy, in the library of this pousada. I believe that in one hundred years people will still read it. That is because the place it is about will still exist. Dona Ana will make sure of that.\n\nCom todo respeito,\nBeatriz Lunar\nJuazeiro do Norte, CE',
        tags: ['#LiteraturaDeCordel', '#CordelBrasileiro', '#MataAtlântica', '#BeatrizLunar', '#PousadaDaCobraVerde'],
        anaResponseText: 'Beatriz — the broadside hangs framed in the sitting room, and I have taught two guests the first stanza. They both carried it home in their memory. The poem is spreading. As you said it would. 📜🌿 — Ana'
      },
      bonusCash: 580
    }
  }
};

