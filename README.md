# Kammara Bhavitha — Portfolio

A modern, production-ready personal portfolio built with **React + Vite + Tailwind CSS + Framer Motion**.

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Run development server
```bash
npm run dev
```
Opens at `http://localhost:3000`

### 3. Build for production
```bash
npm run build
```

### 4. Preview production build
```bash
npm run preview
```

---

## 📁 Project Structure

```
portfolio/
├── public/
│   └── resume.pdf          ← Replace with your actual resume PDF
├── src/
│   ├── assets/
│   │   ├── profile.jpg     ← Profile photo
│   │   └── project-images/ ← Project screenshots
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Achievements.jsx
│   │   ├── Education.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── portfolioData.js  ← All content lives here
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

---

## ✏️ Customization

All portfolio content is centralized in **`src/data/portfolioData.js`**.
To update your info, just edit that file — no need to touch components.

### Add your Resume PDF
Replace `public/resume.pdf` with your actual resume file.
The download button in the Hero section links to `/resume.pdf` automatically.

---

## ☁️ Deploy to Vercel

### Option A — Vercel CLI
```bash
npm install -g vercel
vercel
```

### Option B — Vercel Dashboard
1. Push this project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repository
4. Framework: **Vite** (auto-detected)
5. Click **Deploy**

---

## 🛠️ Tech Stack

| Layer      | Technology                  |
|------------|-----------------------------|
| Framework  | React 18                    |
| Build tool | Vite 5                      |
| Styling    | Tailwind CSS 3              |
| Animations | Framer Motion 11            |
| Icons      | React Icons 5               |
| Fonts      | Poppins + Inter (Google)    |
| Deployment | Vercel                      |

---

© 2026 Kammara Bhavitha. All Rights Reserved.
