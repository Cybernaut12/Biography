# 🧠 Nobel Laureate Biography SPA

A Single Page Application (SPA) built using **React.js**, this project highlights the life, work, and achievements of **Dr. Abdus Salam**, the first Pakistani Nobel Laureate in Physics. This project is built for the **Aptech School eProject**.

---

## 📌 Project Overview

- **Responsive** and browser-compatible (Chrome, Firefox, Safari, Edge)
- **Informational**: Dr. Salam's biography, career, research, awards, and more
- Built with **React + JSON**, animations, and utility features (visitor count, date/time, geolocation, ticker)

---

## 🎯 Project Objectives

- Simulate a real-world professional SPA environment
- Structure content in a real-world biography format
- Demonstrate mastery of frontend technologies
- Practice modular, component-based web development

---

## 🔍 Problem Statement

A biography is more than a CV — it includes personal experiences, struggles, and success stories. This SPA represents the full life journey of a Nobel laureate including:
- Personal background
- Educational journey
- Major contributions
- Nobel-winning research
- Books and galleries

---

## 🛠️ Tech Stack

**Frontend**
- React.js (Vite)
- HTML5 / CSS3
- JavaScript (ES6+)
- Bootstrap

**Data & Media**
- JSON for structured data
- Static assets (JPG, PNG, etc.)

---

## 📂 Project Structure

```bash
eProjectAptechfs/
└── Nobel-prize/
    ├── public/
    │   ├── favicon-icon.png
    │   └── index.html
    ├── src/
    │   ├── assets/
    │   │   ├── aao-S.jpg
    │   │   ├── aaz-L.jpg
    │   │   ├── abc-S.jpg
    │   │   ├── news-read.webp
    │   │   ├── queen.jpg
    │   │   └── selfie.jpg
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── Footer.jsx
    │   │   ├── Layout.jsx
    │   │   ├── Ticker.jsx
    │   │   ├── GalleryCard.jsx
    │   │   ├── GeolocationTicker.jsx
    │   │   ├── ThemeContext.jsx
    │   │   ├── VisitorCounter.jsx
    │   │   └── BacktoTop.jsx
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── Biography.jsx
    │   │   ├── Contributions.jsx
    │   │   ├── Awards.jsx
    │   │   ├── Gallery.jsx
    │   │   ├── Timeline.jsx
    │   │   ├── About.jsx
    │   │   └── Work.jsx
    │   ├── routes/
    │   │   └── AppRoutes.jsx
    │   ├── utils/
    │   │   └── helpers.js
    │   ├── styles/
    │   │   ├── main.css
    │   │   ├── GeolocationTicker.css
    │   │   └── Timeline.css
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── data/
    │       └── salam.json
    ├── README.md
    ├── package.json
    ├── package-lock.json
    ├── vite.config.js
    └── eslint.config.js
```
│
├── data/                          # JSON biography content
│   └── salam.json                 # Database information
│
├── README.md                      # Project instructions
├── package.json                   # NPM config
└── vite.config.js                 # Vite configuration
```
│   │   └── helpers.js
│   │
│   ├── styles/                   # Custom CSS or Tailwind config
│   │   └── main.css
│   │
│   ├── App.jsx                   # Root component
│   └── main.jsx                  # React DOM entry
│
├── README.md                     # Project instructions
├── package.json                  # NPM config
├── data/                         # JSON biography content
│   └── salam.json                #Database information
└── vite.config.js                # Vite configuration

>>>>>>> 99d3d5cc9bfada25378615be156d0efba40f3e7f
