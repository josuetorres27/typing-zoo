# Typing Zoo

[![Live Site](https://img.shields.io/badge/Live_Site-typing.josuetorressibaja.com-3b82f6?style=flat-square&logo=firebase&logoColor=white)](https://typing.josuetorressibaja.com/)
[![Language](https://img.shields.io/badge/Language-TypeScript-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![UI](https://img.shields.io/badge/UI-React%2018-61dafb?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Build-Vite-646cff?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Audio](https://img.shields.io/badge/Audio-Web%20Audio%20API-orange?style=flat-square)](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)
[![i18n](https://img.shields.io/badge/i18n-ES%20%7C%20EN-purple?style=flat-square)](#languages-and-keyboard-layouts)
[![CI](https://img.shields.io/github/actions/workflow/status/josuetorres27/typing-zoo/ci.yml?style=flat-square&logo=githubactions&logoColor=white&label=CI)](https://github.com/josuetorres27/typing-zoo/actions/workflows/ci.yml)
[![Tests](https://img.shields.io/badge/Tests-185%20Passing-success?style=flat-square&logo=vitest&logoColor=white)](#test)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)](https://opensource.org/licenses/MIT)

A gamified touch typing game where the student travels across a zoo map, one world at a time, learning the keyboard row by row. Every stage teaches a few new keys, and every world has its own animal companion.

The game is written in Spanish with a full English translation, supports the Latin American Spanish, Spain Spanish and US English keyboard layouts, and keeps progress on the player's own device. Players can also sign in with Google to save their progress in the cloud and continue on any device.

---

## The Zoo Map

The zoo has nine worlds with 35 stages, plus a secret tenth one. Each world has its own biome and animal, and ends with a boss stage that opens the next world and unlocks its animal. The map shows one world at a time, with a tab per world.

1. **Backyard:** The home row, from the bumps on `F` and `J` to `G` and `H`. Played with the Turtle, the starter.
2. **Tropical Jungle:** The top row. Unlocks the Toucan.
3. **Outback Scrubland:** The bottom row. Unlocks the Kangaroo.
4. **Egyptian Desert:** Capitals with the opposite `Shift`, and `?`, `!` and `;`. Unlocks the Lion.
5. **Night Tundra:** Accents, quotes and hyphens. Unlocks the Owl.
6. **Savanna:** The number row and `$`, `%` and `/`. Unlocks the Zebra.
7. **Swamp:** Letter pairs and common words. Unlocks the Crocodile.
8. **Forest:** Rhythm and sentences. Unlocks the Bear.
9. **River & Pond:** Long texts and speed, ending with the final boss. Unlocks the Hippo.
10. **Secret Arctic:** Hidden until the game is finished. Linux commands and code among the ice and the computers, with Tux.

Every stage is one of three types:

- **Standard:** Type the exercises above the minimum accuracy.
- **Time Trial:** Finish before the countdown reaches `00:00`.
- **Boss:** A timed stage that closes the world.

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
- **Achievements:** Eleven achievements, such as Laser Accuracy (98%+), Unstoppable x50 Combo, Jurassic Speed (65+ WPM), King of the Zoo and Arctic Hacker.
- **Stats View:** Session history, best WPM, average accuracy and the eight weakest keys.

### Animal Companions

Thirteen companions:

- **One per world:** the Turtle (starter), Toucan, Kangaroo, Lion, Owl, Zebra, Crocodile, Bear and Hippo. Each one unlocks when the world before it is cleared.
- **Tux:** unlocks when the game is finished and opens the secret Arctic.
- **Cheetah and T-Rex:** for speed on any boss stage, 45+ WPM for the Cheetah and 65+ WPM for the T-Rex.
- **Panda:** the Bear's black-and-white cousin, unlocked by opening the sprite editor for the first time.

### Look and Sound

- **Retro Pixel Style:** Pixel fonts (Press Start 2P, Silkscreen), animated sprites and confetti when a stage is cleared.
- **Themes:** Midnight (dark) and Light.
- **Key Sounds:** Mechanical, retro or soft keystroke sounds generated live with the Web Audio API, or off.

### Sprite Editor

A small Piskel-style pixel editor for drawing and tweaking the game's sprites, at `/#editor` (for example `http://localhost:5173/#editor`), linked from the brush button at the end of the companion bar. It loads as its own chunk, so players who never open it never download it.

- Open any companion, scenery piece or icon, or start a blank 16×16 canvas (4 to 32 pixels per side).
- Pencil, eraser, bucket fill and color picker, a mirror mode for symmetric animals, flip, and undo/redo (`B`, `E`, `G`, `I`, `M`, `Ctrl+Z`, `Ctrl+Y`).
- Edit the palette with a color picker or the zoo colors. It warns when a sprite goes over the four-color style rule, counting the outline.
- Preview the sprite at its in-game size on day and night backgrounds, and as a locked silhouette.
- Save drafts in the browser under "My sprites", copy the code ready to paste into `PIXEL_GRIDS`, `SCENERY` or `ICONS`, paste code back in, or download a PNG.
- **Save to the game:** while running `npm run dev`, this button writes the sprite straight back into `AnimalSprite.tsx` or `PixelArt.tsx`, and the game reloads with it. The change is a normal code change you can review and commit. It does nothing in the production build.

### Languages and Keyboard Layouts

- **Interface and course language:** Spanish or English, chosen separately, so a Spanish speaker can practice English texts and the other way around.
- **Keyboard layouts:** Spanish (Latin America), Spanish (Spain) and English (US), with the `Ñ` and accented letters where the layout has them. Accents can be made optional.

---

## Project Structure

```text
typing-zoo/
├── .github/workflows/ci.yml     # Tests, type check and build, then the deploy from main
├── index.html                   # Page shell: title, description, link previews and icons
├── public/                      # Copied as is into dist/
│   ├── favicon.ico, favicon.svg # The pixel-art turtle, plus apple-touch-icon and 192/512 px icons
│   ├── og-image.png             # Link preview image (1200×630)
│   ├── site.webmanifest
│   └── robots.txt, sitemap.xml  # Search engine files for typing.josuetorressibaja.com
├── src/
│   ├── main.tsx                 # Entry point, opens the sprite editor at #editor
│   ├── App.tsx                  # Game flow: title, onboarding, map, lessons, stats
│   ├── index.css                # Global styles and themes
│   ├── types.ts                 # Shared types (lessons, progress, settings)
│   ├── components/
│   │   ├── TitleScreen.tsx
│   │   ├── OnboardingPrologue.tsx
│   │   ├── OverworldMap.tsx     # The zoo map, one world at a time
│   │   ├── worldScenes.ts       # Scenery and landmarks for each world
│   │   ├── LessonTutorialView.tsx
│   │   ├── TypingArena.tsx      # Typing engine, timer, combo and results
│   │   ├── VisualKeyboard.tsx   # On-screen keyboard and finger guide
│   │   ├── AnimalSprite.tsx     # Companion pixel sprites
│   │   ├── PixelArt.tsx         # Pixel renderer, scenery and icons
│   │   ├── SpriteEditor.tsx     # Pixel editor at #editor
│   │   ├── CharacterSelectorBar.tsx
│   │   ├── StatsView.tsx
│   │   ├── SettingsDialog.tsx
│   │   ├── AccountPanel.tsx     # Sign in with Google, inside the settings dialog
│   │   └── LanguageSwitch.tsx
│   ├── data/
│   │   ├── curriculum.ts        # Worlds, stages and exercises (ES/EN)
│   │   ├── data.test.ts         # Curriculum, keyboard, animal and translation checks
│   │   ├── tutorials.ts
│   │   ├── keyboards.ts         # ES-LATAM, ES-Spain and EN-US layouts
│   │   └── animals.ts           # Companions and how each one unlocks
│   ├── utils/
│   │   ├── gamification.ts      # Stars, XP, ranks, achievements, saved profile
│   │   ├── gamification.test.ts
│   │   ├── account.ts           # Guest or Google account, synced to Firestore
│   │   ├── account.test.ts      # Accounts against a fake Firebase backend
│   │   ├── profileMerge.ts      # Joins guest progress into an account
│   │   ├── adaptive.ts          # Weak key analysis, Smart Drill, free practice
│   │   ├── adaptive.test.ts
│   │   ├── spriteEditor.ts      # Painting, fill, resize and code export for the editor
│   │   ├── spriteEditor.test.ts # Editor helpers and checks over every sprite
│   │   ├── spriteSource.ts      # Writes an edited sprite back into its source file
│   │   ├── spriteSource.test.ts
│   │   └── sound.ts             # Web Audio key sounds
│   ├── firebase/
│   │   └── config.ts            # Firebase web settings (null = guest mode only)
│   └── i18n/
│       ├── index.ts
│       └── translations.ts
├── .firebaserc                  # Links the repo to the typing-zoo-e6e40 Firebase project
├── firebase.json                # Firebase Hosting config for dist/ and its cache headers
├── firestore.rules              # Each player can read and write only their own document
├── package.json
├── tsconfig.json
└── vite.config.ts             # Vite build, Vitest settings and the dev-only sprite save endpoint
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

Run the 185 unit tests once, or keep them running while you edit:

```bash
npm test
npm run test:watch
```

They cover the game logic in `src/utils` (ranks, stage grading, achievements, the saved profile, accounts and how guest progress joins an account, the adaptive drills and the sprite editor) and the data in `src/data` (curriculum, keyboard layouts, animals and translations). They also check the page's search and preview tags, the icons and the search engine files, and that every sprite paints only colors from its palette, and that every animal is 16×16 with at most four colors. GitHub Actions runs them, together with the type check and the build, on every push and pull request.

---

## Deployment

Every push to `main` runs the tests, the type check and the build in GitHub Actions and, if they pass, deploys `dist/` to Firebase Hosting, served at [https://typing.josuetorressibaja.com/](https://typing.josuetorressibaja.com/) (the default `typing-zoo-e6e40.web.app` address keeps working too). The deploy job needs the `FIREBASE_SERVICE_ACCOUNT_TYPING_ZOO_E6E40` repository secret, which `firebase init hosting:github` creates; without it the job skips the deploy and leaves a notice.

To deploy by hand:

```bash
npm run build
firebase deploy --only hosting
```

The hashed files under `/assets` are cached for a year, and the page is revalidated on every visit.

### Optional Firebase Accounts

Guests keep their progress in `localStorage`. Signed-in players keep it in Firestore at `users/{uid}`, and on sign-in whatever they played as a guest is added to the account, keeping the best result of every stage. Signing out leaves the device as a fresh guest, with its settings. To turn accounts on:

1. In the Firebase console, add a Web app to the project and paste its config into `src/firebase/config.ts`.
2. Enable Google in Authentication > Sign-in method.
3. Create the Firestore database and deploy the rules: `npx firebase-tools deploy --only firestore:rules`.
4. Add `typing.josuetorressibaja.com` to Authentication > Settings > Authorized domains.

While the config is `null`, the game runs in guest mode only and the Firebase SDK is left out of the build.

---

## License

This project is licensed under the [MIT License](LICENSE).

---

Created by **Josue Torres Sibaja** · [Portfolio](https://josuetorressibaja.com/) · [LinkedIn](https://www.linkedin.com/in/josue-torres-sibaja/) · [Email](mailto:dev.josue.torres@gmail.com)
