# abhilasham ⚡

Welcome to my personal developer portfolio, branded under the trademark **abhilasham** (meaning *ambitious* in Malayalam). This portfolio is designed with a premium, professional developer aesthetic (inspired by Vercel, Linear, and Stripe dashboards) and features a dynamic configuration system, an interactive terminal simulation, a Git-commit career timeline, and a functional contact portal with automated auto-responder email capabilities.

---

## 🚀 Key Features

- **Professional Developer Aesthetic**: High-contrast dark theme, grid backgrounds, clean typography (Outfit & Inter), monospace details, and fluid micro-interactions.
- **Interactive Terminal Shell**: A simulated typing shell on the hero section displaying profile queries, developer toolchain configurations (`flutter doctor`), and future ambitions.
- **Dynamic Configuration (`src/portfolioData.js`)**: **Zero code edits required to scale.** All experiences, projects, skills, contact emails, and socials are mapped dynamically from a single Javascript object file.
- **Filterable Repositories Grid**: Sort projects between Web, Mobile, and DevOps categories.
- **Git Commit Timeline**: An authentic, visual career history designed to look like a Git repository log.
- **Instant Mail Auto-Responder**: Features a Web3Forms submission action and a high-fidelity visual preview of the auto-responder message.

---

## 🛠️ Tech Stack

- **Core Framework**: React (Vite setup)
- **Styling**: Vanilla CSS (CSS Variables, Flexbox, CSS Grid)
- **Icons**: `lucide-react`
- **Form Mailer Service**: Web3Forms API

---

## ⚙️ How to Update and Scale (No Coding Required)

To update your details, add new projects, or change social links, open:
🔗 **[src/portfolioData.js](file:///a:/my%20portfolios/abhilasham/src/portfolioData.js)**

### 1. Modifying Personal Information
Update the `personalInfo` object:
```javascript
personalInfo: {
  name: "Abhilash",
  brandName: "abhilasham",
  email: "dev.abhilashm@gmail.com",
  github: "https://github.com/your-username",
  linkedin: "https://linkedin.com/in/your-username",
  // ...
}
```

### 2. Adding a New Project
To add a new project to the grid, insert an object into the `projects` array:
```javascript
{
  id: 5, // Increment the ID
  title: "My New DevOps Pipeline",
  description: "A description of the project...",
  category: "devops", // Options: 'web', 'mobile', 'devops'
  tech: ["Docker", "AWS", "Bash"],
  githubUrl: "https://github.com/...",
  demoUrl: "https://...",
  featured: true,
  highlights: [
    "Highlight bullet 1",
    "Highlight bullet 2"
  ]
}
```

---

## ✉️ Setting Up the Contact Form & Instant Auto-Reply (100% Free)

The contact form is pre-configured with **FormSubmit.co**—a popular, 100% free form submission helper that supports free automated receipts out of the box. 

### Step 1: Default Mode (No Setup Required)
By default, the form submits to your email `dev.abhilashm@gmail.com` as configured in the code.
1. The **very first time** you submit a test message on your live portfolio, FormSubmit will send a confirmation email to `dev.abhilashm@gmail.com`.
2. Click the **Activate Form** button in that email.
3. Once activated, your form is live! Any messages will go directly to your inbox, and FormSubmit will automatically send the sender a custom "Thank You" receipt email instantly (using the `_autoresponse` field we set up in `App.jsx`).

### Step 2: Hiding Your Email (Optional Security Best Practice)
To prevent your email from being exposed in public code repos or scraped by bots, FormSubmit offers free email encryption:
1. Go to [FormSubmit.co](https://formsubmit.co/).
2. Enter your email (`dev.abhilashm@gmail.com`) under the "Create an account or get a key" section.
3. Copy the random string key provided (e.g. `a1b2c3d4e5...`).
4. Create a `.env` file in the root folder of this project (`a:/my portfolios/abhilasham/`).
5. Add your encrypted key:
   ```text
   VITE_FORMSUBMIT_KEY=your_encrypted_key_here
   ```
6. Save the `.env` file. (Vite will load this automatically, and it is excluded from Git commits by your `.gitignore` file).


---

## 💻 Local Development Setup

To run and edit this project locally, execute the following commands in your terminal:

```bash
# 1. Install dependencies (if not already done)
npm install

# 2. Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser to view the live app.

---

## 📦 Deployment Guides

You can host this static portfolio for free on several popular developer hosting providers:

### Host on Vercel (Recommended)
1. Install the Vercel CLI: `npm install -g vercel`.
2. Run command: `vercel`.
3. Follow the CLI prompts to deploy instantly.

### Host on GitHub Pages
1. Install the gh-pages package: `npm install gh-pages --save-dev`.
2. Add a `homepage` property to your `package.json` pointing to your URL (e.g. `https://username.github.io/abhilasham`).
3. Add these scripts to your `package.json`:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```
4. Run deployment: `npm run deploy`.
