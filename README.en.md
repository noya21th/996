<div align="center">

<img src="docs/banner.png" alt="996 — Your AI coworkers are working overtime" width="800" />

<br/>

**Every line of code you write, they're working overtime.**

A VS Code / Cursor extension — a pixel-art Chinese-style office where your AI Agents become coworkers who walk around, complain, and slack off.

<br/>

[![Version](https://img.shields.io/badge/version-0.2.0-dc3232?style=flat-square)](https://github.com/noya21th/996/releases)
[![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](LICENSE)
[![VS Code](https://img.shields.io/badge/VS%20Code-1.105+-5c2d91?style=flat-square&logo=visual-studio-code)](https://code.visualstudio.com/)
[![Cursor](https://img.shields.io/badge/Cursor-Supported-00d4aa?style=flat-square)](https://cursor.com)

[中文](README.md) · **English** · [日本語](README.ja.md) · [Français](README.fr.md) · [العربية](README.ar.md) · [Русский](README.ru.md)

</div>

---

## What Is This?

Every time you launch a Claude Code session in the terminal, a new "employee" joins the office. They automatically take a seat at a desk and perform real-time animations based on whatever the Agent is doing (reading files, writing code, running commands...), occasionally letting out a snarky remark.

**Not a wallpaper, not a toy — it's a visual dashboard for your AI workflow.**

<br/>

<div align="center">
<table>
<tr>
<td align="center"><img src="docs/screenshot-office-overview.jpg" width="400" /><br/><sub>Panoramic view · Everyone's working overtime in the cubicles</sub></td>
<td align="center"><img src="docs/screenshot-character-card.jpg" width="280" /><br/><sub>Click a character · View their desk card</sub></td>
</tr>
<tr>
<td align="center"><img src="docs/screenshot-open-workspace.jpg" width="400" /><br/><sub>Open workspace · High-density desk layout</sub></td>
<td align="center"><img src="docs/screenshot-lounge-area.jpg" width="280" /><br/><sub>Lounge area · The designated slacking corner</sub></td>
</tr>
</table>
</div>

---

## Six Coworkers

> Each coworker has a distinct personality, unique catchphrases, and their own work style.  
> More than 6 Agents? The system auto-assigns new skins with hue shifts — no two look alike.

|  Character   |           Role            |     Personality     | Catchphrase                                      |
| :----------: | :-----------------------: | :-----------------: | :----------------------------------------------- |
| **比比拉布** |   Frontend Dev · 3 yrs    | Clueless · Pushover | _"It's always just me doing the work..."_        |
| **八嘎呀路** | Backend Architect · 5 yrs | Hot-headed · Blunt  | _"Who wrote this code?!!"_                       |
| **我的刀盾** |  DevOps Engineer · 4 yrs  |  Zen · Checked out  | _"Whatever. It's fine."_                         |
| **巴巴博一** |    UI Designer · 2 yrs    | Soft · Overachiever | _"I have to make it perfect."_                   |
| **歪比巴卜** |  Tech Director · 35 yrs   | Hardcore · Veteran  | _"Kid, let me show you how it's done."_          |
| **咕咕嘎嘎** |    QA Engineer · 3 yrs    | Snarky · Nitpicker  | _"I could find bugs in this code with my feet."_ |

---

## Core Features

### Real-time Agent Visualization

- Each Claude Code terminal = one office character, **bound 1:1**
- Parses JSONL session files in real time; character animations follow Agent actions
  - `Write` / `Edit` / `Bash` → typing animation
  - `Read` / `Grep` / `Glob` → reading animation
  - Idle → wandering / slacking off / zoning out
- Sub-tasks (Sub-agents) automatically spawn child characters seated next to their parent
- Matrix-style digital rain effect for onboarding / offboarding animations

### Day-Night Cycle

The office lighting shifts with your system clock — 5 phases with seamless transitions:

|  Phase  |  Time   | Atmosphere          |
| :-----: | :-----: | :------------------ |
|  Dawn   | 06 – 08 | Warm orange sunrise |
|   Day   | 08 – 17 | Normal lighting     |
|  Dusk   | 17 – 19 | Golden sunset glow  |
| Evening | 19 – 21 | Lights dimming      |
|  Night  | 21 – 06 | Overtime mode       |

### Overhead Status Bubbles

- **100+ work statuses**: reading source code, rapid iteration, aligning objectives, checking granularity...
- **Corporate buzzwords**: closing the loop, synergizing verticals, empowering stakeholders...
- **Personalized quips**: 30% chance of triggering a character-specific one-liner

### Camera Controls

Three preset views, switchable with one click:

|   Mode    | Description                          |
| :-------: | :----------------------------------- |
| Panoramic | Bird's eye view of the full office   |
|  Follow   | Camera locks onto selected character |
| Close-up  | 8x zoom — see every pixel            |

### Office Editor

Design your office layout freely:

- 7 floor materials + auto-tiling walls
- 40+ furniture items: cubicle desks, water coolers, folding cots, red lanterns, corporate slogans, takeout bags, bubble tea...
- Rotate (R) / toggle state (T) / HSB tinting / surface placement
- Drag to move, Ctrl+Z undo (50 levels), auto-expanding grid (up to 64x64)
- Import / export JSON layouts, auto-sync across windows

### Floorplan to JSON

Snap a photo of an office floorplan → select the image → auto-calls Claude → outputs a usable layout JSON.

### Hook Integration

Receives event pushes directly via Claude Code Hooks — faster and more accurate than JSONL polling:

- Turn complete → character immediately enters idle state
- Awaiting permission → amber prompt bubble appears overhead
- Sound notifications supported (ascending two-note chime, can be disabled)

---

## Quick Start

### Requirements

- **Editor**: VS Code >= 1.105 or Cursor
- **AI**: [Claude Code CLI](https://docs.anthropic.com/en/docs/claude-code) installed

### Build from Source

```bash
git clone https://github.com/noya21th/996.git
cd 996

# Install dependencies
npm install
cd webview-ui && npm install && cd ..
cd server && npm install && cd ..

# Build
npm run build

# Package VSIX
npx vsce package --no-dependencies
```

### Install

```bash
# VS Code
code --install-extension 996-0.2.0.vsix --force

# Cursor (macOS)
/Applications/Cursor.app/Contents/Resources/app/bin/code \
  --install-extension 996-0.2.0.vsix --force
```

### Usage

1. Command Palette → `996: Show Panel`
2. Click `+ Agent` → choose a launch mode
3. A Claude Code terminal and a pixel character appear simultaneously
4. Assign Claude a task and watch your coworkers get busy

---

## Architecture

```
┌──────────────────────────────────────────────────┐
│  VS Code Extension Host                          │
│  ┌──────────┐  ┌──────────┐  ┌───────────────┐  │
│  │ Terminal  │  │  JSONL   │  │   Hook HTTP   │  │
│  │ Manager   │→│  Watcher  │←│    Server      │  │
│  └──────────┘  └────┬─────┘  └───────┬───────┘  │
│                     │ postMessage     │           │
│              ┌──────▼────────────────▼────────┐  │
│              │     React Webview (Canvas 2D)   │  │
│              │  ┌────────┐ ┌────────┐ ┌─────┐ │  │
│              │  │ Office │ │ Editor │ │ UI  │ │  │
│              │  │ Engine │ │ System │ │     │ │  │
│              │  └────────┘ └────────┘ └─────┘ │  │
│              └────────────────────────────────┘  │
└──────────────────────────────────────────────────┘
```

| Module            | Technology                                                              |
| :---------------- | :---------------------------------------------------------------------- |
| Extension backend | TypeScript · VS Code Extension API · esbuild                            |
| Visual frontend   | React 19 · TypeScript · Vite · Canvas 2D                                |
| Hook service      | Node.js HTTP · Auto-discovery (`~/.pixel-agents/server.json`)           |
| Asset pipeline    | Custom 7-stage extraction toolchain (crop → detect → metadata → export) |
| Testing           | Vitest · Playwright E2E · Node Test Runner                              |

---

## Project Structure

```
src/                 Extension backend (terminal management, file watching, message dispatch)
webview-ui/          React frontend (Canvas rendering, character engine, editor)
  public/assets/       Pixel assets (characters, furniture, floors, walls)
server/              Hook event receiver service
scripts/             Asset extraction pipeline (7 stages)
PIC-JSON/            Floorplan → layout JSON conversion tool
docs/                Documentation assets
```

---

## Acknowledgments

This project is built on [pixel-agents](https://github.com/pablodelucca/pixel-agents). We redesigned it around a Chinese office theme and added character personality systems, day-night cycling, NPC pathfinding, status bubbles, floorplan conversion, and more. Thanks to the original author [Pablo De Lucca](https://github.com/pablodelucca) for the excellent foundation.

---

## License

[MIT](LICENSE)

---

<div align="center">

<sub>

_"996.ICU — Work 9am to 9pm, 6 days a week, and you'll end up in the ICU."_

_But in this office, nobody gets sick. Because they're pixels._

</sub>

</div>
