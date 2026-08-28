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
  { id:'garden',   name:'Tend the orchard',        icon:'🌱', sprite:'relaxed', energy:+12, mood:+12, stress:-18, cost:0,   time:'2h', note:'Facilities +3' },
  { id:'meditate', name:'Yoga & meditation',       icon:'🧘', sprite:'relaxed', energy:+22, mood:+16, stress:-25, cost:0,   time:'1h' },
  { id:'music',    name:'Play bossa nova',         icon:'🎸', sprite:'party',   energy:+10, mood:+20, stress:-20, cost:0,   time:'2h' },
  { id:'swim',     name:'Swim in the pool',        icon:'🏊', sprite:'relaxed', energy:+20, mood:+10, stress:-12, cost:0,   time:'1h' },
  { id:'spa',      name:'Full spa day',            icon:'💆', sprite:'home',    energy:+38, mood:+24, stress:-40, cost:200, time:'all day' },
  { id:'market',   name:'Visit the local market',  icon:'🛒', sprite:'neutral', energy:+5,  mood:+18, stress:-10, cost:0,   time:'3h', note:'Restocks pantry a little', restockAll: 3 },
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
  happy:   ['Ana-happy_1.png','Ana-happy_2.png','Ana-happy_3.png'],
  neutral: ['Ana-neutral_1.png','Ana-neutral_2.png','Ana-neutral_3.png'],
  stressed:['Ana-stressed_1.png','Ana-stressed_2.png','Ana-stressed_3.png'],
  sad:     ['Ana-sad_1.png','Ana-sad_2.png','Ana-sad_3.png'],
  relaxed: ['Ana-relaxed_1.png','Ana-relaxed_2.png','Ana-relaxed_3.png'],
  cooking: ['Ana-cooking_1.png','Ana-cooking_2.png','Ana-cooking_3.png'],
  party:   ['Ana-party_1.png','Ana-party_2.png','Ana-party_3.png'],
  home:    ['Ana-home_1.png','Ana-home_2.png','Ana-home_3.png'],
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
