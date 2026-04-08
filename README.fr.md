<div align="center">

<img src="docs/banner.png" alt="996 — Vos collègues IA font des heures sup'" width="800" />

<br/>

**« Chaque ligne de code que vous écrivez, ils font des heures sup'. »**

Une extension VS Code / Cursor — un bureau chinois en pixel art où vos AI Agents deviennent des collègues qui marchent, râlent et procrastinent.

<br/>

[![Version](https://img.shields.io/badge/version-0.2.0-dc3232?style=flat-square)](https://github.com/noya21th/996/releases)
[![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](LICENSE)
[![VS Code](https://img.shields.io/badge/VS%20Code-1.105+-5c2d91?style=flat-square&logo=visual-studio-code)](https://code.visualstudio.com/)
[![Cursor](https://img.shields.io/badge/Cursor-compatible-00d4aa?style=flat-square)](https://cursor.com)

[中文](README.md) · [English](README.en.md) · [日本語](README.ja.md) · **Français** · [العربية](README.ar.md) · [Русский](README.ru.md)

</div>

---

## C'est quoi ?

Chaque fois que vous lancez un Claude Code dans le terminal, un nouveau collègue « prend son poste » dans le bureau. Il s'installe automatiquement à son espace de travail et joue des animations en temps réel selon les opérations de l'Agent (lire un fichier, écrire du code, exécuter une commande...), avec parfois un commentaire bien senti.

**Ce n'est pas un fond d'écran, ni un jouet — c'est le tableau de bord visuel de votre workflow IA.**

<br/>

<div align="center">
<table>
<tr>
<td align="center"><img src="docs/screenshot-office-overview.jpg" width="400" /><br/><sub>Vue panoramique · Tout le bureau en heures sup'</sub></td>
<td align="center"><img src="docs/screenshot-character-card.jpg" width="280" /><br/><sub>Clic sur un personnage · Fiche de poste</sub></td>
</tr>
<tr>
<td align="center"><img src="docs/screenshot-open-workspace.jpg" width="400" /><br/><sub>Espace ouvert · Postes de travail en open space</sub></td>
<td align="center"><img src="docs/screenshot-lounge-area.jpg" width="280" /><br/><sub>Coin détente · Le repaire des tire-au-flanc</sub></td>
</tr>
</table>
</div>

---

## Six collègues

> Chaque collègue possède sa propre personnalité, ses répliques et son style de travail.  
> Plus de 6 Agents ? Le système change automatiquement de skin avec un décalage de teinte — pas de doublons.

|  Personnage  |         Poste          |     Caractère      | Réplique fétiche                                    |
| :----------: | :--------------------: | :----------------: | :-------------------------------------------------- |
| **比比拉布** | Dev front-end · 3 ans  | Naïf · Bonne poire | _"Encore moi qui fais tout..."_                     |
| **八嘎呀路** | Archi back-end · 5 ans |  Colérique · Cash  | _"C'est QUI qui a écrit ce code !!"_                |
| **我的刀盾** |      Ops · 4 ans       |    Zen · Flemme    | _"Bof, ça me va"_                                   |
| **巴巴博一** |  Designer UI · 2 ans   | Doux · Bosseur né  | _"Je veux que ce soit parfait"_                     |
| **歪比巴卜** |      CTO · 35 ans      | Hardcore · Mentor  | _"Petit, viens, je vais t'apprendre"_               |
| **咕咕嘎嘎** |    Testeur · 3 ans     | Acerbe · Chipoteur | _"Ton code, je trouverais des bugs avec les pieds"_ |

---

## Fonctionnalités principales

### Visualisation des Agents en temps réel

- Chaque terminal Claude Code = un personnage dans le bureau, **liaison 1:1**
- Analyse en temps réel des fichiers de session JSONL, les animations suivent les opérations de l'Agent
  - `Write` / `Edit` / `Bash` → animation de frappe
  - `Read` / `Grep` / `Glob` → animation de lecture
  - Inactif → déambulation / procrastination / rêvasserie
- Les sous-tâches (Sub-agent) génèrent automatiquement un personnage enfant, assis à côté du principal
- Effet pluie numérique style Matrix : animation d'arrivée / départ

### Cycle jour-nuit

Le bureau suit l'heure système pour l'éclairage — 6 périodes en transition fluide :

|  Période   | Horaire | Ambiance                 |
| :--------: | :-----: | :----------------------- |
|    Aube    | 06 – 08 | Lumière matinale orangée |
|    Jour    | 08 – 17 | Éclairage normal         |
| Crépuscule | 17 – 19 | Lueurs du couchant       |
|   Soirée   | 19 – 21 | Lumières tamisées        |
|    Nuit    | 21 – 06 | Mode heures sup'         |

### Bulles de statut au-dessus de la tête

- **100+ messages d'activité** : lecture du code source, itération rapide, alignement des objectifs, vérification de la granularité...
- **Jargon corporate** : synergie transversale, apport de valeur, montée en compétence...
- **Répliques personnalisées** : 30 % de chance de déclencher une ligne propre au personnage

### Contrôle de caméra

Trois vues prédéfinies accessibles en un clic :

|    Mode     | Description                                  |
| :---------: | :------------------------------------------- |
| Panoramique | Vue d'ensemble du bureau                     |
|    Suivi    | Caméra centrée sur le personnage sélectionné |
|  Gros plan  | Zoom 8x, chaque pixel est visible            |

### Éditeur de bureau

Concevez librement l'agencement de votre bureau :

- 7 types de sol + assemblage automatique des murs (auto-tile)
- 40+ meubles : postes en open space, fontaine à eau, lit de camp, lanternes rouges, slogans d'entreprise, sacs de livraison, bubble tea...
- Rotation (R) / état on/off (T) / coloration HSB / placement en surface
- Déplacement par glisser-déposer, Ctrl+Z pour annuler (50 niveaux), extension automatique de la grille (max 64x64)
- Import / export de layouts JSON, synchronisation automatique entre fenêtres

### Plan d'étage vers JSON

Prenez une photo du plan du bureau → sélectionnez l'image → appel automatique à Claude → génération d'un layout JSON utilisable.

### Intégration par Hooks

Réception directe d'événements via les Claude Code Hooks, plus rapide et plus fiable que le polling JSONL :

- Fin de tour → le personnage passe immédiatement en inactif
- Attente d'autorisation → bulle ambrée au-dessus de la tête
- Notifications sonores (deux notes ascendantes, désactivables)

---

## Démarrage rapide

### Prérequis

- **Éditeur** : VS Code >= 1.105 ou Cursor
- **IA** : [Claude Code CLI](https://docs.anthropic.com/en/docs/claude-code) installé

### Compilation depuis les sources

```bash
git clone https://github.com/noya21th/996.git
cd 996

# Installer les dépendances
npm install
cd webview-ui && npm install && cd ..
cd server && npm install && cd ..

# Compiler
npm run build

# Empaqueter en VSIX
npx vsce package --no-dependencies
```

### Installation

```bash
# VS Code
code --install-extension 996-0.2.0.vsix --force

# Cursor (macOS)
/Applications/Cursor.app/Contents/Resources/app/bin/code \
  --install-extension 996-0.2.0.vsix --force
```

### Utilisation

1. Palette de commandes → `996: Afficher le panneau`
2. Cliquez sur `+ Agent` → choisissez le mode de lancement
3. Un terminal Claude Code + un personnage pixel apparaissent simultanément
4. Confiez une tâche à Claude et regardez vos collègues s'activer

---

## Architecture technique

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

| Module            | Technologies                                                                        |
| :---------------- | :---------------------------------------------------------------------------------- |
| Backend extension | TypeScript · VS Code Extension API · esbuild                                        |
| Frontend visuel   | React 19 · TypeScript · Vite · Canvas 2D                                            |
| Service Hook      | Node.js HTTP · Auto-découverte (`~/.pixel-agents/server.json`)                      |
| Pipeline d'assets | Chaîne d'extraction maison en 7 étapes (découpe → détection → métadonnées → export) |
| Tests             | Vitest · Playwright E2E · Node Test Runner                                          |

---

## Structure du projet

```
src/                 Backend extension (gestion des terminaux, surveillance de fichiers, dispatch de messages)
webview-ui/          Frontend React (rendu Canvas, moteur de personnages, éditeur)
  public/assets/       Assets pixel (personnages, meubles, sols, murs)
server/              Service de réception des événements Hook
scripts/             Pipeline d'extraction d'assets (7 étapes)
PIC-JSON/            Outil de conversion plan d'étage → layout JSON
docs/                Ressources documentaires
```

---

## Remerciements

Ce projet est basé sur [pixel-agents](https://github.com/pablodelucca/pixel-agents). Sur cette base, nous avons repensé le thème autour du bureau chinois et ajouté le système de personnalités, le cycle jour-nuit, le pathfinding NPC, les bulles de statut, la conversion de plans d'étage et bien plus. Merci à l'auteur original [Pablo De Lucca](https://github.com/pablodelucca) pour son excellent travail.

---

## Licence

[MIT](LICENSE)

---

<div align="center">

<sub>

_"996.ICU — Travailler en 996, finir en soins intensifs."_

_Mais dans ce bureau, personne ne tombe malade. Parce qu'ils sont en pixels._

</sub>

</div>
