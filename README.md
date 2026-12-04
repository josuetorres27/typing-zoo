# Typing Zoo

[![Language](https://img.shields.io/badge/Language-TypeScript-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![UI](https://img.shields.io/badge/UI-React%2018-61dafb?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Build-Vite-646cff?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Audio](https://img.shields.io/badge/Audio-Web%20Audio%20API-orange?style=flat-square)](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)
[![i18n](https://img.shields.io/badge/i18n-ES%20%7C%20EN-purple?style=flat-square)](#languages-and-keyboard-layouts)
[![CI](https://img.shields.io/github/actions/workflow/status/josuetorres27/typing-zoo/ci.yml?style=flat-square&logo=githubactions&logoColor=white&label=CI)](https://github.com/josuetorres27/typing-zoo/actions/workflows/ci.yml)
[![Tests](https://img.shields.io/badge/Tests-125%20Passing-success?style=flat-square&logo=vitest&logoColor=white)](#test)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)](https://opensource.org/licenses/MIT)

A gamified touch typing game where the student travels across a zoo map, one habitat at a time, learning the keyboard row by row. Every stage teaches a few new keys, and clearing a habitat unlocks a new animal companion.

The game is written in Spanish with a full English translation, supports the Latin American Spanish, Spain Spanish and US English keyboard layouts, and keeps all progress on the player's own device with no account or backend.

---

## The Zoo Map

The overworld map has four habitats with 16 stages. Each habitat ends with a boss stage that unlocks the next one and its animal.

- **Habitat 1 · Emerald Forest:** The home row, starting with the bumps on `F` and `J` and finishing with `G` and `H` against the Guardian Oak. Unlocks the Toucan.
- **Habitat 2 · Tropical Jungle:** The top row (`E`, `I`, `R`, `U`, `W`, `O`, then `Q`, `P`, `T`, `Y` at the Jungle Temple). Unlocks the Kangaroo.
- **Habitat 3 · Golden Desert:** The bottom row and punctuation, capitals with the opposite `Shift`, and accents and symbols at the Golden Pyramid. Unlocks the Penguin.
- **Habitat 4 · Glacial South Pole:** The number row, a fluency run and the Polar Citadel grandmaster stage. Unlocks the Golden Lion.

Every stage is one of three types:

- **Standard:** Type the exercises above the minimum accuracy.
- **Time Trial:** Finish before the countdown reaches `00:00`.
- **Boss:** A timed stage that closes the habitat.

Each stage has a target speed (from 16 WPM in the first stage upward) and a minimum accuracy (88% to 91%+). Clearing it gives one to three stars depending on speed and accuracy, plus XP and coins.

---

## Features

### Learning

- **Guided Tutorials:** Before each lesson, a short tutorial shows the new keys, which finger presses them and where the hand rests.
- **On-Screen Keyboard and Hands:** A visual keyboard for the selected layout, colored by finger, that highlights the next key and the wrong key when the player misses.
- **Onboarding Prologue:** A story intro for new players that explains the game and lets them pick their keyboard layout.
- **Strict Backspace (optional):** Forces the player to fix every mistake before moving on.

### Practice Modes

- **Smart Drill:** Ranks every key by error rate and average latency (keys slower than 220 ms are penalized) and builds a drill around the four weakest ones.
- **Free Practice:** 25 or 50 words, famous quotes, or code snippets for programmers.

### Progress

- **XP and Ranks:** Seven ranks, from Beginner to Grand Legend.
- **Streaks and Daily Goal:** Days in a row and minutes typed today.
- **Achievements:** Ten achievements, such as Laser Accuracy (98%+), Unstoppable x50 Combo, Glacial Glide (65+ WPM) and King of the Zoo.
- **Stats View:** Session history, best WPM, average accuracy and the eight weakest keys.

### Animal Companions

Seven companions: the Turtle (starter), the Toucan, the Kangaroo, the Penguin and the Golden Lion (one per habitat), plus two secret ones: the Pixel T-Rex for reaching 40+ WPM and the Owl for clearing a stage with 98%+ accuracy.

### Look and Sound

- **Retro Pixel Style:** Pixel fonts (Press Start 2P, Silkscreen), animated sprites and confetti when a stage is cleared.
- **Themes:** Midnight (dark) and Light.
- **Key Sounds:** Mechanical, retro or soft keystroke sounds generated live with the Web Audio API, or off.

### Sprite Editor

A small Piskel-style pixel editor for drawing and tweaking the game's sprites, at `/#editor` (for example `http://localhost:5173/#editor`). It is not linked from the game yet and loads as its own chunk, so players never download it.

- Open any companion, sketch, scenery piece or icon, or start a blank 16×16 canvas (4 to 32 pixels per side).
- Pencil, eraser, bucket fill and color picker, a mirror mode for symmetric animals, flip, and undo/redo (`B`, `E`, `G`, `I`, `M`, `Ctrl+Z`, `Ctrl+Y`).
- Edit the palette with a color picker or the zoo colors. It warns when a sprite goes over the four-color style rule, counting the outline.
- Preview the sprite at its in-game size on day and night backgrounds, and as a locked silhouette.
- Save drafts in the browser under "My sprites", copy the code ready to paste into `PIXEL_GRIDS`, `SCENERY` or `ICONS`, paste code back in, or download a PNG.

### Languages and Keyboard Layouts

- **Interface and course language:** Spanish or English, chosen separately, so a Spanish speaker can practice English texts and the other way around.
- **Keyboard layouts:** Spanish (Latin America), Spanish (Spain) and English (US), with the `Ñ` and accented letters where the layout has them. Accents can be made optional.

---

## Project Structure

```text
typing-zoo/
├── .github/workflows/ci.yml     # Tests, type check and build on every push and pull request
├── index.html
├── src/
│   ├── main.tsx                 # Entry point, opens the sprite editor at #editor
│   ├── App.tsx                  # Game flow: title, onboarding, map, lessons, stats
│   ├── index.css                # Global styles and themes
│   ├── types.ts                 # Shared types (lessons, progress, settings)
│   ├── components/
│   │   ├── TitleScreen.tsx
│   │   ├── OnboardingPrologue.tsx
│   │   ├── OverworldMap.tsx     # The zoo map with the four habitats
│   │   ├── LessonTutorialView.tsx
│   │   ├── TypingArena.tsx      # Typing engine, timer, combo and results
│   │   ├── VisualKeyboard.tsx   # On-screen keyboard and finger guide
│   │   ├── AnimalSprite.tsx     # Companion pixel sprites
│   │   ├── PixelArt.tsx         # Pixel renderer, scenery and icons
│   │   ├── SpriteEditor.tsx     # Pixel editor at #editor
│   │   ├── CharacterSelectorBar.tsx
│   │   ├── StatsView.tsx
│   │   ├── SettingsDialog.tsx
│   │   └── LanguageSwitch.tsx
│   ├── data/
│   │   ├── curriculum.ts        # Habitats, stages and exercises (ES/EN)
│   │   ├── data.test.ts         # Curriculum, keyboard, animal and translation checks
│   │   ├── tutorials.ts
│   │   ├── keyboards.ts         # ES-LATAM, ES-Spain and EN-US layouts
│   │   ├── animals.ts
│   │   └── spriteDrafts.ts      # Animal sketches not in the game yet
│   ├── utils/
│   │   ├── gamification.ts      # Stars, XP, ranks, achievements, saved profile
│   │   ├── gamification.test.ts
│   │   ├── adaptive.ts          # Weak key analysis, Smart Drill, free practice
│   │   ├── adaptive.test.ts
│   │   ├── spriteEditor.ts      # Painting, fill, resize and code export for the editor
│   │   ├── spriteEditor.test.ts # Editor helpers and checks over every sprite
│   │   └── sound.ts             # Web Audio key sounds
│   └── i18n/
│       ├── index.ts
│       └── translations.ts
├── firebase.json                # Firebase Hosting config for dist/ (no project linked yet)
├── package.json
├── tsconfig.json
└── vite.config.ts             # Vite build and Vitest settings
```

---

## Getting Started

### Prerequisites

- **Node.js** 18 or newer and **npm** (CI uses Node.js 22).

### Install

```bash
npm install
```

### Run

Start the development server and open the URL it prints (usually `http://localhost:5173`):

```bash
npm run dev
```

### Build

Type check with TypeScript and build the production files into `dist/`:

```bash
npm run build
npm run preview
```

### Test

Run the 125 unit tests once, or keep them running while you edit:

```bash
npm test
npm run test:watch
```

They cover the game logic in `src/utils` (ranks, stage grading, achievements, the saved profile, the adaptive drills and the sprite editor) and the data in `src/data` (curriculum, keyboard layouts, animals and translations). They also check that every sprite paints only colors from its palette, and that every animal is 16×16 with at most four colors. GitHub Actions runs them, together with the type check and the build, on every push and pull request.

---

## License

This project is licensed under the [MIT License](LICENSE).

---

Created by **Josue Torres Sibaja** · [Portfolio](https://josuetorressibaja.com/) · [LinkedIn](https://www.linkedin.com/in/josue-torres-sibaja/) · [Email](mailto:dev.josue.torres@gmail.com)
