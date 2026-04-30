<div align="center">

# ⚡ NeonGadgets

### *A premium, futuristic eCommerce experience for next-gen electronics*

[![Live Demo](https://img.shields.io/badge/▲_Live_Demo-neon--gadgets.vercel.app-00f0ff?style=for-the-badge&labelColor=0a0a0a)](https://neon-gadgets.vercel.app/)
[![GitHub Repo](https://img.shields.io/badge/GitHub-neon__gadgets-8b5cf6?style=for-the-badge&logo=github&labelColor=0a0a0a)](https://github.com/ravi-codingcity/neon_gadgets)
[![License](https://img.shields.io/badge/License-MIT-00ff9f?style=for-the-badge&labelColor=0a0a0a)](#-license)

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white&labelColor=0a0a0a)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white&labelColor=0a0a0a)](https://vitejs.dev)
[![Tailwind](https://img.shields.io/badge/Tailwind-v4-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white&labelColor=0a0a0a)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-FF0080?style=flat-square&logo=framer&logoColor=white&labelColor=0a0a0a)](https://www.framer.com/motion/)
[![Zustand](https://img.shields.io/badge/Zustand-5-FFB100?style=flat-square&labelColor=0a0a0a)](https://github.com/pmndrs/zustand)

<br/>

**🌐 [Visit Live Site →](https://neon-gadgets.vercel.app/)**

<br/>

</div>

---

## 🎬 Preview

<div align="center">

### 🏠 Homepage — Cinematic Hero with Sparkles & Lightning
<img src="src/assets/screenshot_1.JPG" alt="NeonGadgets Homepage" width="100%" />

<br/><br/>

### 🛍️ Shop — Smart Filters & Product Grid
<img src="src/assets/screenshot_2.JPG" alt="Shop Page" width="100%" />

<br/><br/>

### 🔍 Product Details — Gallery, Specs & Quick Add
<img src="src/assets/screenshot_3.JPG" alt="Product Details" width="100%" />

<br/><br/>

### 🛒 Cart Experience — Glassmorphism Summary
<img src="src/assets/screenshot_4.JPG" alt="Cart" width="100%" />

</div>

---

## 🌟 Overview

**NeonGadgets** is a high-end, futuristic eCommerce frontend designed for premium electronics. It blends a **cyberpunk-clean aesthetic** with the polish of brands like Apple and Tesla — dark backdrops, neon accents, sparkle particles, and subtle lightning flashes that make every interaction feel alive.

> Built as a complete, production-ready frontend with mock data — ready for MERN backend integration.

---

## ✨ Highlights

<table>
  <tr>
    <td width="50%" valign="top">

### 🎨 Premium Design
- Deep dark theme `#050505` with neon accents
- **Sparkle particle system** (canvas-based)
- **Lightning flash** animations
- Glassmorphism navbar with scroll blur
- Neon grid background overlay
- Orbitron + Inter + Poppins typography
- Smooth Framer Motion micro-interactions

  </td>
    <td width="50%" valign="top">

### 🛒 Full Commerce Flow
- 12 curated products · 8 categories
- Smart filters (category, price, search, sort)
- Persistent **Cart** with tax & shipping
- Persistent **Wishlist**
- Detailed product gallery with zoom
- Toast notifications
- Newsletter & contact forms

  </td>
  </tr>
  <tr>
    <td width="50%" valign="top">

### 📱 Pages
- 🏠 Home · 🛍️ Shop · 🔍 Product Details
- 🛒 Cart · ❤️ Wishlist · 🔥 Deals
- 📖 About · 📞 Contact · 🔐 Login

  </td>
    <td width="50%" valign="top">

### 🚀 UX Polish
- Floating neon **scroll-to-top** button
- Lazy-loaded routes & images
- Smooth scroll restoration
- Fully responsive (mobile → 4K)
- Code-split bundles for fast loads

  </td>
  </tr>
</table>

---

## 🛠️ Tech Stack

<div align="center">

| Layer | Technology |
|:---:|:---:|
| **Framework** | React 19 |
| **Build Tool** | Vite 8 |
| **Styling** | Tailwind CSS v4 |
| **Routing** | React Router 7 |
| **Animations** | Framer Motion 12 |
| **State** | Zustand 5 (with `localStorage` persist) |
| **Carousels** | Swiper 12 |
| **Icons** | React Icons 5 |
| **Notifications** | React Hot Toast |
| **Fonts** | Inter · Poppins · Orbitron |
| **Hosting** | Vercel |

</div>

---

## 🎨 Color Palette

<div align="center">

| Color | Hex | Usage |
|:---:|:---:|:---|
| 🔵 Neon Blue | `#00f0ff` | Primary accent, links, CTAs |
| 🟣 Neon Purple | `#8b5cf6` | Secondary accent, gradients |
| 🟢 Neon Green | `#00ff9f` | Success, cart, prices |
| 🩷 Neon Pink | `#ff00ff` | Wishlist, highlights, deals |
| ⚫ Dark | `#050505` | Background |
| ⬛ Dark Card | `#0c0c0c` | Cards & surfaces |

</div>

---

## 📂 Project Structure

```
neon_gadgets/
├── public/
├── src/
│   ├── assets/                  # Images, hero, screenshots
│   │   └── index.js             # Asset barrel exports
│   ├── components/              # Reusable UI
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── ProductCard.jsx
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── Loader.jsx
│   │   ├── SectionHeading.jsx
│   │   ├── ScrollToTop.jsx
│   │   ├── ScrollToTopButton.jsx
│   │   ├── SparkleEffect.jsx    ✨
│   │   ├── LightningEffect.jsx  ⚡
│   │   └── NeonGrid.jsx         🟦
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Shop.jsx
│   │   ├── ProductDetails.jsx
│   │   ├── Cart.jsx
│   │   ├── Wishlist.jsx
│   │   ├── Deals.jsx
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   └── Login.jsx
│   ├── data/products.js         # Mock product data
│   ├── store/useStore.js        # Zustand store
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css                # Tailwind v4 + theme tokens
├── index.html
├── vite.config.js
├── vercel.json                  # SPA rewrites for Vercel
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** `18+`
- **npm** (or `pnpm` / `yarn`)

### Quick Start

```bash
# 1️⃣ Clone the repository
git clone https://github.com/ravi-codingcity/neon_gadgets.git
cd neon_gadgets

# 2️⃣ Install dependencies
npm install

# 3️⃣ Start the dev server
npm run dev
```

> 🌐 Open [http://localhost:5173](http://localhost:5173) and enjoy the show.

### 📜 Available Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start dev server with HMR |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint checks |

---

## 🐙 Push to GitHub

```bash
# Initialize and commit
git init
git branch -M main
git add .
git commit -m "🚀 Initial commit: NeonGadgets eCommerce"

# Connect remote and push
git remote add origin https://github.com/ravi-codingcity/neon_gadgets.git
git push -u origin main
```

> 💡 If the remote already has commits:
> ```bash
> git pull origin main --allow-unrelated-histories
> git push -u origin main
> ```

---

## ▲ Deploy to Vercel

This project is **fully Vercel-ready** — the included [`vercel.json`](./vercel.json) handles SPA fallback routing for React Router.

### 🎯 Method 1 — Dashboard (Recommended)

1. Go to **[vercel.com/new](https://vercel.com/new)**
2. **Import** `ravi-codingcity/neon_gadgets`
3. Vercel auto-detects Vite. Confirm:

   | Setting | Value |
   |---|---|
   | Framework Preset | `Vite` |
   | Build Command | `npm run build` |
   | Output Directory | `dist` |
   | Install Command | `npm install` |

4. Click **Deploy** ✅

> Every push to `main` auto-deploys. ✨

### 🎯 Method 2 — Vercel CLI

```bash
npm i -g vercel       # Install once
vercel login          # Authenticate
vercel                # Preview deploy
vercel --prod         # Production deploy
```

### 🤔 Why `vercel.json`?

Single-page apps need every URL to fall back to `index.html` so client-side routing works:

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/" }
  ]
}
```

Without it, hitting `/shop` directly (or refreshing on any route) would return a 404.

---

## 🎨 Customization

### Theme Tokens — `src/index.css`

```css
@theme {
  --color-neon-blue: #00f0ff;
  --color-neon-purple: #8b5cf6;
  --color-neon-green: #00ff9f;
  --color-neon-pink: #ff00ff;
  --color-dark: #050505;
  --color-dark-card: #0c0c0c;
  --font-futuristic: "Orbitron", sans-serif;
}
```

Change these CSS variables to instantly rebrand the entire UI.

### Adding Products

Edit [`src/data/products.js`](src/data/products.js) and append a new product object. Local images are exported from [`src/assets/index.js`](src/assets/index.js).

---

## 🔐 Environment Variables

No env vars required — all data is mocked. When integrating a backend, add a `.env`:

```env
VITE_API_URL=https://your-api.com
VITE_STRIPE_KEY=pk_xxx
```

Access via `import.meta.env.VITE_API_URL`.

> ⚠️ Don't forget to add the same vars in **Vercel → Project Settings → Environment Variables**.

---

## 🔮 Roadmap

- [ ] 🔌 MERN backend (Express + MongoDB)
- [ ] 🔐 JWT authentication & user profiles
- [ ] 💳 Stripe checkout integration
- [ ] ⭐ Product reviews & ratings
- [ ] 🛡️ Admin dashboard
- [ ] 📦 Order tracking
- [ ] 📱 PWA / offline support
- [ ] 🌍 Multi-language (i18n)

---

## 🤝 Contributing

Contributions, issues and feature requests are welcome! Feel free to check the [issues page](https://github.com/ravi-codingcity/neon_gadgets/issues).

```bash
# Fork the project
# Create your feature branch
git checkout -b feature/AmazingFeature

# Commit your changes
git commit -m "✨ Add AmazingFeature"

# Push to the branch
git push origin feature/AmazingFeature

# Open a Pull Request
```

---

## 📄 License

This project is open source under the **MIT License** — free for personal & learning use.

---

## 👤 Author

<div align="center">

### **Ravi Chaudhary**

[![GitHub](https://img.shields.io/badge/GitHub-ravi--codingcity-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/ravi-codingcity)
[![Repository](https://img.shields.io/badge/Repo-neon__gadgets-8b5cf6?style=for-the-badge&logo=github&logoColor=white)](https://github.com/ravi-codingcity/neon_gadgets)
[![Live Site](https://img.shields.io/badge/Live-neon--gadgets.vercel.app-00f0ff?style=for-the-badge&logo=vercel&logoColor=white)](https://neon-gadgets.vercel.app/)

</div>

---

<div align="center">

### ⭐ If you like this project, give it a star!

**Built with ⚡ neon, 💜 passion, and ☕ caffeine by [Ravi Chaudhary](https://github.com/ravi-codingcity)**

<sub>© 2026 NeonGadgets · All rights reserved</sub>

</div>
