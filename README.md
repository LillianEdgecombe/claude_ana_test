<p align="center">
  <img src="./attached_assets/anas_bb_logo.png" alt="Ana's Emerald B&amp;B Logo" width="320" />
</p>

<h1 align="center">Ana's Emerald B&amp;B — Pousada Tropical</h1>

<p align="center">
  A cozy, narrative-driven Brazilian rainforest bed-and-breakfast management game built in vanilla HTML, CSS, and JavaScript.
</p>

<p align="center">
  <img src="./screen_redesign_gameplay.png" alt="Ana's Emerald B&amp;B Gameplay" width="820" />
</p>

---

## ✨ What's New in Version 2

- **Hand-Crafted Brazilian Lodge UI:** Warm teak wood framing, folk embroidery accents, parchment cards, an interactive Front Desk Wall Calendar, and a live treasury/guest header.
- **12 Special Storyline Guests:** Multi-day VIP travelers — from an elderly couple's dream trip and a Rio samba troupe to conservation biologists, a blind MPB composer, a hidden chef, and a cordel poet — each with postal inquiry letters, tailored accommodations, 3 interactive dialogue chapters, heartfelt farewells, permanent **Keepsakes**, and passive **Perks**.
- **24+ Custom Illustrations:** All-new comic-ink portraits for Ana across 12 moods and activities (cooking, gardening, playing bossa nova, market runs, coffee breaks, resting, and more) plus custom portraits for all 12 special guests.
- **Gentle Idle Check-Ins:** Leave the pousada open too long and Ana will peek in to ask how you're doing and share a quiet cup of tea.
- **Guest Reviews & Ana's Replies:** Read guest feedback across cleanliness, breakfast, charm, comfort, and value — and reply directly as Ana to build trust.

---

## 🌿 Core Features

| Feature | Description |
| :--- | :--- |
| **Cozy B&amp;B Management** | Balance daily revenue, expenses, pantry stock, room cleanliness, and upgrades starting from `R$ 3.000`. |
| **Dynamic &amp; VIP Guests** | Host everyday travelers alongside 12 multi-chapter special guests with unique needs and backstories. |
| **Traditional Brazilian Kitchen** | Cook and serve *pão de queijo*, *feijoada*, *caipirinha*, and *brigadeiro* to delight guests. |
| **Custom Pousada Map** | Expand rooms, buy neighboring rainforest parcels, and place pools, gardens, bars, and spa rooms. |
| **Ana's Wellbeing** | Keep Ana's mood high and stress low through rest days, orchard tending, bossa nova, and heartfelt chats. |

---

## 📸 Screenshots

| Rooms &amp; Layout | Chat with Ana | Guest Reviews |
| :---: | :---: | :---: |
| ![Rooms &amp; Map](./screen_redesign_rooms.png) | ![Chat with Ana](./screen_redesign_chat.png) | ![Guest Reviews](./screen_redesign_reviews.png) |

---

## 🚀 Getting Started

No build step or server required:

1. Clone or download this repository.
2. Open [`index.html`](./index.html) directly in any modern web browser.
3. Click **✦ Start New Game ✦** (or **Load Saved Game** to resume your `localStorage` save).

---

## 📁 Project Structure

```text
.
├── index.html          # Main layout, splash screen, header, and modals
├── css/
│   └── main.css        # Brazilian rainforest lodge theme & UI styling
├── js/
│   ├── data.js         # Rooms, guests, 12 special storylines, recipes, events & sprites
│   ├── state.js        # Save/load state, perks, keepsakes & currency formatting
│   ├── engine.js       # Day progression, economy, special guest triggers & actions
│   ├── ana.js          # Ana's mood/sprite controller & 1-hour idle check-in system
│   ├── render.js       # Tab views, VIP cards, story/farewell/welcome modals
│   ├── templates.js    # Tab panel HTML templates
│   ├── ui.js           # Toasts, logs, challenge & morning coffee modals
│   └── main.js         # App initialization & event bindings
└── attached_assets/    # Logo, Ana sprites, special guest portraits & SVG motifs
```

---

<p align="center">
  Enjoy your stay at <strong>Ana's Emerald B&amp;B</strong>! 🌿
</p>
