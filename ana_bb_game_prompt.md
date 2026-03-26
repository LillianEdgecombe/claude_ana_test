# Ana's Emerald B&B - Game Development Prompt

Create a single-player web-based simulation game featuring Ana, a friendly fat anthropomorphic emerald tree boa lady who runs a bed & breakfast in Brazil with her partner.

## Core Game Concept
- **Genre**: Business simulation with narrative choices and guest management
- **Setting**: A cozy B&B in Brazil run by Ana (emerald tree boa) and her partner
- **Gameplay**: Manage daily operations, satisfy guests, make story choices, and grow the business

## Key Characters
- **Ana**: The main character - a warm, entrepreneurial emerald tree boa lady
- **Partner**: Ana's business and romantic partner (design as you see fit)
- **Guests**: Variety of characters including obnoxious tourists, locals seeking experiences, families, etc.

## Core Gameplay Systems

### 1. Guest Management System
- Different guest types with unique needs and personalities:
  - Obnoxious tourists (demanding, high-paying but difficult)
  - Culture seekers (want authentic Brazilian experiences)
  - Budget travelers (low maintenance, modest payment)
  - Families (need kid-friendly activities)
  - Business travelers (need quiet, wifi, efficiency)
- Guest satisfaction affects reviews, repeat customers, and income
- Choice system: satisfy difficult guests or politely decline/remove them

### 2. Dashboard & Management Interface
Display key metrics:
- **Bank account balance** (currency: Brazilian Real)
- **Current guest count** and capacity
- **Guest satisfaction ratings**
- **Staff energy/mood levels**
- **Facility condition** (rooms, common areas, amenities)
- **Reputation score** (affects new guest attraction)
- **Daily/weekly revenue tracking**

### 3. Interactive Choice System
Present Ana with decisions like:
- How to handle complaint from obnoxious guest
- Whether to organize special cultural events
- Investment choices (new amenities, room upgrades, marketing)
- Staff hiring and management decisions
- Pricing strategies for different seasons

### 4. Visual Design Requirements
- **Art Style**: Simple, charming 2D illustrations with warm Brazilian colors
- **Character Art**: A few key illustrations of Ana in different scenarios (greeting guests, working, relaxing)
- **Scene Illustrations**: 4-6 key locations (reception, guest room, common area, garden/pool area, kitchen)
- **UI Design**: Clean, friendly dashboard with intuitive icons and Brazilian-inspired color palette (greens, yellows, warm earth tones)

## Technical Requirements

### Technology Stack
- HTML5, CSS3, JavaScript (vanilla or lightweight framework)
- Responsive design for desktop and mobile
- Local storage for save games
- JSON-based data structure for guests, events, and game state

### Game Structure
```
Main Game Loop:
1. Morning briefing (new guests, departures, special events)
2. Guest interaction phase (handle requests, complaints, special needs)
3. Management phase (assign tasks, make upgrades, review finances)
4. Evening wrap-up (guest satisfaction summary, income calculation)
5. Story events/choices (random events, partner conversations, expansion opportunities)
```

### Data Models Needed
- Guest profiles (type, satisfaction, payment, special requests, duration of stay)
- Room status (occupancy, cleanliness, amenities)
- Financial tracking (income, expenses, investments)
- Reputation system (reviews, word-of-mouth, social media presence)
- Upgrade/expansion options (new rooms, amenities, services)

## Gameplay Features to Implement

### Phase 1 (Core Game)
- Basic guest check-in/check-out system
- Simple choice dialogues with consequences
- Dashboard with essential metrics
- 3-4 guest types with distinct behaviors
- Basic room management
- Save/load functionality

### Phase 2 (Enhanced Features)
- Seasonal events and Brazilian holidays
- Staff hiring system (cleaners, cooks, tour guides)
- Expanded facility management (pool, restaurant, tour services)
- More complex guest personalities and storylines
- Achievement system
- Random events (weather, local festivals, supply issues)

### Phase 3 (Advanced Systems)
- Multiplayer elements (compete with other B&Bs)
- Social media management mini-game
- Cooking system for traditional Brazilian meals
- Local partnership system (tour operators, restaurants, cultural sites)
- Advanced analytics and business intelligence

## Specific Implementation Notes

### Guest Interaction System
Create branching dialogue trees where Ana can:
- Be accommodating vs. firm with boundaries
- Offer cultural experiences vs. standard service
- Handle conflicts diplomatically or decisively
- Each choice affects guest satisfaction, reputation, and story progression

### Brazilian Cultural Elements
Incorporate authentic details:
- Traditional Brazilian breakfast items
- Local festivals and celebrations
- Regional music and cultural references
- Environmental considerations (rainforest conservation themes)
- Portuguese language elements (with English translations)

### Economic Balance
- Start with modest funds and basic facilities
- Guests pay different rates based on room type and services
- Expenses include supplies, maintenance, staff wages, utilities
- Growth requires strategic investment decisions
- Seasonal fluctuations in tourism

## Art and Asset Requirements
- Character sprite: Ana in 4-5 different poses/expressions
- Background scenes: 6 key locations with day/night variants
- UI elements: Brazilian-inspired icons and decorative elements
- Guest portraits: Simple illustrations for major guest types
- Item/amenity icons for upgrades and management

## Success Metrics for Game
- Player engagement: Average session length, return visits
- Progression satisfaction: Balanced difficulty curve
- Narrative engagement: Memorable character interactions
- Replay value: Different strategies and outcomes

## Technical Specifications
- Target: Modern web browsers (Chrome, Firefox, Safari, Edge)
- Performance: Smooth on mobile devices and older computers
- File size: Optimized for web delivery (<50MB total assets)
- Accessibility: Keyboard navigation, screen reader friendly
- Languages: Start with English, plan for Portuguese localization

Build this as a Progressive Web App (PWA) so players can install it locally and play offline after initial download.