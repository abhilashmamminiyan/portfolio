# Sugborg ⚡

Welcome to my personal developer portfolio, branded under the trademark **Sugborg** (where ambitious design meets backend logic). This project features a 100% dynamic projects section, an interactive details screen showing repository documentation, a simulated hero terminal, a Git-log timeline, and automated email receipt auto-responders.

---

## 📸 Screenshots

### Portfolio Landing Page
![Portfolio Landing Page Mockup](https://raw.githubusercontent.com/abhilashmamminiyan/Shop-Co/main/public/favicon.svg)

---

## 📝 Description

This application serves as a high-fidelity developer portfolio built with React and Vite. It utilizes HSL dark and light themes, Outfit & Inter fonts, Fira Code monospace highlights, and subtle micro-interactions to create a premium, stripe/vercel-inspired dashboard experience.

---

## 💡 Problem it Solves

Traditional portfolios suffer from developer overhead: adding new projects requires manual code updates, editing details, adding tags, and uploading screenshots repeatedly.

**Sugborg** solves this by creating a 100% automated projects engine:
- It fetches your public repositories directly from the GitHub API.
- It parses each repository's raw `README.md` on-the-fly.
- It extracts screenshots, key problems solved, learnings, features added, future roadmaps, and setup instructions.
- It renders everything in a beautiful, dedicated project details view with zero coding or manual configurations.

---

## 🛠️ Features

- **Dynamic Projects Grid**: Loads and merges repository metadata from the GitHub API on startup.
- **Dedicated Details Screen**: Toggles in place of the landing page, automatically resetting the scroll viewport.
- **Dynamic README Parser**: Extracts images and specific section headers case-insensitively using regex rules.
- **Blueprint Mock Wireframes**: Automatically draws mobile, browser, or terminal schematics for projects without screenshots.
- **Simulated Setup Terminal**: Renders a bash console showing setup commands with a copy-to-clipboard button.
- **Git Commit timeline**: Integrates a visual career history designed to look like a Git repository commit log.

---

## 🎓 What I Learned

- **API Merging Strategies**: Merging live GitHub API metrics into custom experience items, sorting repositories by active push times.
- **Dynamic Content Extraction**: Designing RegExp patterns to search Markdown structures and extract sections between variable headers.
- **Markdown Compilers**: Integrating the `marked` library to transform raw Markdown strings into clean, safe HTML layouts.
- **Viewport Management**: Resolving viewport scroll issues by dynamically managing window scrolling upon page-to-page layout toggles.

---

## ⚙️ Setup Instructions

To configure and run this project locally, execute the following commands in your shell:

### 1. Clone the Repository
```bash
git clone https://github.com/abhilashmamminiyan/abhilasham.git
cd abhilasham
```

### 2. Configure Environment Variables
If you want to hide your email contact destination, create a `.env` file in the root:
```text
VITE_FORMSUBMIT_KEY=your_encrypted_key_here
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Run Development Server
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser to view the live app.

---

## 🔮 Future Scopes

- Integrate WakaTime analytics graphs directly into the technical stack grid.
- Implement an automated PDF resume generator that pulls data from `portfolioData.js`.
- Add an interactive visual theme customizer allowing users to toggle between HSL color accents.
