<p align="center">
  <img width="300" align="center" src=".github/logo.webp">
  <br>
  <div align="center">
    <img alt="Visitor Badge" src="https://api.visitorbadge.io/api/visitors?path=https://github.com/gokulvasanthgv/GoHoot/edit/main/README.md&countColor=%23FF9900">
  </div>
</p>

## 🧩 What is this project?

GoHoot is a straightforward and open-source quiz platform, allowing users to host it on their own server for smaller events.

> [!CAUTION]
> **100% VIBECODED! Use at your own risk.**
> GoHoot is built on top of [Razzia](https://github.com/Ralex91/Razzia) by adding highly customized visual enhancements, persistent session mechanics, and gameplay configurations. It is essentially forked from Razzia. Feel free to use it, but expect things to work based entirely on vibes!

> **Disclaimer**: GoHoot is an independent, open-source software project. It is not affiliated with, endorsed by, or sponsored by any third-party quiz platform or service. Any resemblance to other quiz platforms is purely incidental.

<p align="center">
  <img width="30%" src=".github/previews/1.png" alt="Login">
  <img width="30%" src=".github/previews/2.png" alt="Manager Room">
  <img width="30%" src=".github/previews/3.png" alt="Question Screen">
</p>

## Features

### Play and present

- Use the navy, ice-blue and orange theme in system, light or dark appearance. A quiet static abstract vector is the default background, and custom quiz wallpapers remain available.

- Join a live room from the browser or Android using a PIN or invite link. Play as a guest or sign in, join a game in progress, and reconnect with your score.
- Play single-answer, multi-select, true/false, and drag-to-reorder rounds. Use slides for information between questions. Question-type cues and matching answer colors and shapes keep the player and presenter screens in sync.
- Host with QR invites and participant controls. Choose Classic or Accuracy scoring, shuffle questions or answers, double answer time, and hide question and answer text on player devices.
- Use the responsive web Conductor or Android landscape presenter to show questions, images, timers, response counts, leaderboards, and the podium.
- Control background music separately from sound effects and question audio. Android players start muted and can enable either channel in Quiz settings.
- Review attendance and replay eligible quizzes in solo mode when signed in.

### Create and manage

- Create quizzes or import JSON, reorder questions, crop and upload images, and attach audio, video, or YouTube links. Set quiz and game defaults, including wallpaper and music.
- Move quizzes to trash and restore them. Review game reports and export results to Excel (.xlsx).
- Use role-based access for hosting, playing, analyzing reports, managing users, and handling password reset requests.

### Native Android app

[Download GoHoot Android v0.1.1](https://github.com/gokulvasanthgv/GoHoot/releases/tag/android-v0.1.1) for Android 8.0 or later. This preview is a debug-signed APK.

1. Install the APK on your phone.
2. Select **Set server** and enter your GoHoot server's HTTPS address or reachable LAN HTTP address, including its port when required.
3. Join a room using its PIN or invite link. Android and browser players can join the same game.

The Kotlin and Jetpack Compose client has Material You styling, light and dark themes, and optional wallpaper colors on Android 12 and later. It caches images and direct media, preloads sound cues, uses native animations and touch feedback, and supports accessible puzzle controls. It also uses Android's file picker for imports and uploads and its save dialog for Excel exports.

See the [Android project guide](android/README.md) for Android Studio setup, local builds, and performance checks.

## ⚙️ Prerequisites

Choose one of the following deployment methods:

### Without Docker

- Node.js: 24 LTS (`.nvmrc` pins the tested patch version)
- PNPM: 11.28.7 (the version in `packageManager`) (learn more [here](https://pnpm.io/))

### With Docker

- Docker and Docker Compose

## 📖 Getting Started

Choose your deployment method:

### 🐳 Using Docker (Recommended)

Using Docker Compose (recommended):
You can find the docker compose configuration in the repository:
[docker-compose.yml](/compose.yml)

Copy `.env.example` to `.env`, set `MANAGER_PASSWORD` (at least 8 characters), and set a persistent random `JWT_SECRET` (at least 32 characters). Then build this checkout:

```bash
docker compose up -d --build
```

See [the security upgrade guide](docs/SECURITY-UPGRADE.md) before upgrading an existing instance.

Or using Docker directly:

```bash
docker run -d \
  --env-file .env \
  -e TRUST_PROXY=true \
  -p 3000:3000 \
  -v ./config:/app/config \
  gokulvasanthd/gohoot:latest
```

**Configuration Volume:**
The `-v ./config:/app/config` option mounts a local `config` folder to persist your game settings and quizzes. This allows you to:

- Edit your configuration files directly on your host machine
- Keep your settings when updating the container
- Easily backup your quizzes and game configuration

The folder will be created automatically on first run with an example quiz to get you started.

The application will be available at http://localhost:3000

### 🛠️ Without Docker

1. Clone the repository:

```bash
git clone https://github.com/gokulvasanthgv/GoHoot.git
cd ./GoHoot
```

2. Copy `.env.example` to `.env` and set `MANAGER_PASSWORD` and `JWT_SECRET`. Install dependencies:

```bash
npm install -g pnpm@11.28.7
pnpm install --frozen-lockfile
```

3. Build and start the application:

```bash
# Development mode
pnpm run dev

# Production mode
pnpm run build
pnpm start
```

## ⚙️ Configuration

The configuration is split into two main parts:

### 1. Accounts and game settings

`MANAGER_PASSWORD` initializes the `admin` account on a new install and replaces the old built-in `admin/admin` credential during migration. Existing custom account passwords remain valid and are upgraded to scrypt after a successful login. Change existing account passwords in the UI. New or reset passwords require at least 8 characters.

`JWT_SECRET` signs sessions and join tickets. Set a persistent random value of at least 32 characters to keep sessions valid across restarts. Without it, a random secret is generated at startup. Running games remain in memory and end on a server restart.

`ALLOW_SIGNUP=false` disables registration. Signup remains enabled by default to preserve GoHoot's account workflow; new accounts have the quizmaster role. Administrators can assign the quizzer or analyst roles.

`config/game.json` stores `defaultWallpaper` and `defaultAudio`. Account hashes, quizzes, results, trash, media ownership, and session revocations are stored in the same persistent `config` directory. Do not publish or commit this directory. Legacy plaintext manager passwords are removed once an administrator account exists.

### 2. Quiz Configuration (`config/quizz/*.json`)

Quizzes can be created in two ways:

- **Via the Quiz Editor** — use the built-in editor available in the manager dashboard (recommended)
- **Via JSON files** — manually create files in the `config/quizz/` directory

You can have multiple quiz files and select which one to use when starting a game.

Example quiz configuration (`config/quizz/example.json`):

```json
{
  "subject": "Example Quiz",
  "questions": [
    {
      "type": "quiz",
      "question": "What is the correct answer?",
      "answers": ["No", "Yes", "No", "No"],
      "solutions": [1],
      "cooldown": 5,
      "time": 15
    },
    {
      "type": "quiz",
      "question": "Which of these are primary colors with a YouTube video?",
      "answers": ["Red", "Green", "Blue", "Yellow"],
      "media": {
        "type": "video",
        "url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
      },
      "solutions": [0, 2, 3],
      "cooldown": 5,
      "time": 20
    },
    {
      "type": "slide",
      "question": "Welcome to GoHoot!",
      "text": "This is an informational slide. It displays text content side-by-side with optional media.",
      "media": {
        "type": "image",
        "url": "https://placehold.co/600x400.png"
      },
      "cooldown": 5
    },
    {
      "type": "puzzle",
      "question": "Arrange the following numbers from smallest to largest:",
      "answers": ["10", "20", "30", "40"],
      "cooldown": 5,
      "time": 30
    }
  ]
}
```

Quiz Options:

- `subject`: Title/topic of the quiz
- `questions`: Array of question objects containing:
  - `type`: Optional. Question type: `"quiz"` (standard multiple choice, default), `"slide"` (informational presentation slide), `"puzzle"` (drag-and-drop ordering game), or `"true_or_false"`
  - `question`: The question/slide title text
  - `text`: Optional body text (used for `"slide"` type questions)
  - `answers`: Array of possible options (2-7 options for `"quiz"`; up to 7 options for `"puzzle"` to sort)
  - `media`: Optional media object displayed with the question:
    - `type`: `"image"`, `"video"`, or `"audio"`
    - `url`: URL of the media (supports direct file URLs and YouTube video links)
  - `solutions`: Array of correct answer indices (0-based, applicable to `"quiz"` type). Use multiple indices for multi-answer questions. For `"puzzle"` type questions, the correct order is determined by the order of elements defined in the `"answers"` array, so `"solutions"` is not used.
  - `cooldown`: Time in seconds before answers are revealed (3-15)
  - `time`: Time in seconds allowed to answer (5-120)

## 🎮 How to Play

1. Access the manager interface at http://localhost:3000/manager
2. Sign in with username `admin` and your configured password, or an existing account
3. Share the game URL (http://localhost:3000) and room code with participants
4. Wait for players to join
5. Click the start button to begin the game

## Development checks

Use Node 24 and install dependencies with pnpm. You can invoke the root scripts through npm (`npm run dev`, `npm run build`, `npm test`); these scripts still use pnpm for workspace orchestration. `npm install` does not support this repository's workspace and catalog dependency syntax.

```bash
pnpm types
pnpm lint
pnpm format
pnpm test
pnpm --filter @razzia/e2e exec playwright install chromium
pnpm test:e2e
```

Browser tests build the application and use isolated temporary accounts/data on ports 18855 and 18856. See [the architecture and upstream integration notes](docs/SECURITY-UPGRADE.md) for the API, trust boundaries, migration behavior, and preserved fork features.
