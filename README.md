# OnlyYours

An OnlyFans-inspired creator page that doubles as a browser game. You take over the page of **Ava Voss** (@avavoss), post photo sets, price them, grow subscribers, and reinvest the money in the studio.

> **18+ · Unofficial parody · Not affiliated with OnlyFans.** Every creator, fan and dollar in this project is fictional. All imagery is AI-generated. There are no real payments, subscriptions or payouts.

OnlyYours is a fork of the original OnlyPaws cat game, rebuilt around a mature, non-explicit creator persona and a UI that follows OnlyFans' profile, feed and DM patterns.

## Run it

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

```bash
npm run build     # production build
npx tsc --noEmit  # typecheck
```

## Tech stack

- React 19 + TypeScript + Vite
- Plain CSS (`src/styles.css`), no UI framework
- Game state in `localStorage` (`onlyyours.save.v1`, age gate in `onlyyours.age.v1`)
- 14 AI-generated images in `public/media/`

## Features

- 18+ age gate with a fictional-content disclaimer
- OnlyFans-style creator profile: cover, portrait, stats, Posts / Media / About tabs, photo grid and suggested-creators rail
- Monthly subscription tiers ($4.99–$34.99), an 80/20 creator/platform split, daily payouts
- PPV posts, free posts, fan tips and a DM inbox with unread state and replies
- Studio with 19 upgrades, 12 unlockable photo sets and a freshness system
- Wallet with a reconciled earnings ledger (subscriptions, posts, passive income, tips & bonuses)
- Achievements, insights, creator level and XP
- Responsive layout down to 390px, keyboard-accessible modals

## Project structure

```
src/
  components/   UI: Profile, PostModal, Composer, Studio, Wallet, Messages, Insights, Rail…
  data/         Ava's persona, seed posts, shoots, upgrades, achievements, events
  game/         engine (economics), useGame (state/actions), storage, progress
  hooks/        count-up animation
  lib/          money/number/time formatting
public/media/   avatar, cover and 12 photo-set images
```

## Notes

- The profile is the creator's own page: opened PPV posts show the creator view rather than charging the player.
- Save data is local to the browser. Clearing site data resets the game to Day 1.
- This project is a parody and a game. It is not affiliated with, endorsed by, or connected to OnlyFans.
