# PokéSearch

A fast, modern Pokédex web app built with React, TypeScript, and Tailwind CSS v4. Search any Pokémon by name or ID to view its artwork, base stats, and calculated dual-type defensive relations (weaknesses, resistances, and immunities).

---

## Features

- **Search by name or ID** — look up any of the 1025+ Pokémon from Gen 1–9
- **Random Pokémon** — instantly load a random Pokémon with one click
- **Base Stats** — visual stat bars for HP, Attack, Defense, Sp. Attack, Sp. Defense, and Speed
- **Dual-type effectiveness** — accurate multiplier calculations (4x / 2x weaknesses, 0.5x / 0.25x resistances, 0x immunities)
- **Official artwork** — high-quality sprites from the PokeAPI official-artwork endpoint
- **Offline fallback** — automatically falls back to the GitHub PokeAPI mirror if the primary API is unreachable
- **Type caching** — in-memory cache prevents redundant API calls for type details
- **Animated UI** — fade-in, scale-in, float, and slow-spin animations for a polished feel
- **Responsive layout** — mobile-first design that adapts to all screen sizes

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 |
| Language | TypeScript 6 |
| Build Tool | Vite 8 |
| Styling | Tailwind CSS v4 (via `@tailwindcss/vite`) |
| Icons | Lucide React |
| Data Source | [PokeAPI](https://pokeapi.co/) + GitHub mirror fallback |

---

## Project Structure

```
src/
├── components/
│   ├── PokemonCard.tsx   # Main card displaying artwork, stats, and defensive relations
│   └── SearchBar.tsx     # Search input with submit and randomize buttons
├── types/
│   └── pokemon.ts        # All TypeScript interfaces (Pokemon, types, stats, sprites)
├── utils/
│   ├── api.ts            # PokeAPI fetching with automatic mirror fallback
│   └── weakness.ts       # Dual-type effectiveness calculator with in-memory cache
├── App.tsx               # Root component — state management and layout
├── main.tsx              # React entry point
└── index.css             # Tailwind import + custom animations
```

---

## Getting Started

**Prerequisites:** Node.js 18+

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build

# Preview the production build
npm run preview
```

The app runs at `http://localhost:5173` by default.

---

## How Type Effectiveness Works

When a Pokémon is loaded, its types are fetched from PokeAPI. The `calculateTypeEffectiveness` utility:

1. Fetches `damage_relations` for each of the Pokémon's types (cached after first fetch)
2. Multiplies damage modifiers across all 18 types — correctly handling dual-type interactions
3. Categorises the results:
   - **4x / 2x** → Weaknesses
   - **0.5x / 0.25x** → Resistances
   - **0x** → Immunities

---

## API & Offline Fallback

Primary requests go to `https://pokeapi.co/api/v2`. If a network error occurs (e.g., API blocked or offline), the app automatically switches to the raw GitHub mirror at `https://raw.githubusercontent.com/PokeAPI/api-data/master/data/api/v2` for the remainder of the session. A name-to-ID index is loaded from the mirror on first use to support name-based lookups.
