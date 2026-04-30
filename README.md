# ⚡ NeonGadgets — Premium Electronics eCommerce

A high-end, futuristic dark + neon themed eCommerce frontend for premium electronics & gadgets, built with **React (Vite)** and **Tailwind CSS v4**. Features a cyberpunk-clean aesthetic with sparkle particles, lightning effects, glassmorphism, and smooth animations.

> **Live Demo:** [neon-gadgets.vercel.app](https://neon-gadgets.vercel.app) *(after deployment)*
> **Repository:** [github.com/ravi-codingcity/neon_gadgets](https://github.com/ravi-codingcity/neon_gadgets)

---

## 📸 Screenshots

### Homepage — Hero & Featured Products
![Homepage](src/assets/screenshot_1.JPG)

### Shop Page — Filters & Product Grid
![Shop Page](src/assets/screenshot_2.JPG)

### Product Details — Gallery & Specs
![Product Details](src/assets/screenshot_3.JPG)

### Cart / Checkout Experience
![Cart](src/assets/screenshot_4.JPG)

---

## ✨ Features

### 🎨 Design & UI
- **Dark + Neon theme** — deep blacks (`#050505`) with neon blue, purple, green, and pink accents
- **Glassmorphism** navbar with scroll-triggered backdrop blur
- **Sparkle particle system** (canvas-based) on hero & product cards
- **Lightning / thunder flash** effects in hero section
- **Neon grid** background overlay
- **Orbitron** futuristic font for headings + Inter / Poppins for body
- Smooth Framer Motion page transitions and micro-interactions
- Fully responsive — mobile, tablet, desktop

### 🛒 eCommerce Functionality
- 12 curated products across 8 categories (Audio, Wearables, Gaming, Drones, Tablets, Laptops, Cameras, Accessories)
- Product grid with category & price filters, sorting, and search
- Detailed product pages with image gallery, specs table, and quantity selector
- Persistent **Cart** with quantity controls, subtotal, tax, and shipping calculations
- Persistent **Wishlist** with neon-pink themed UI
- Toast notifications via `react-hot-toast`
- Zustand-powered state with `localStorage` persistence

### 📄 Pages
- `/` — Home (hero, categories, featured products, testimonials, newsletter)
- `/shop` — Product catalog with filters
- `/product/:id` — Product detail page
- `/cart` — Shopping cart
- `/wishlist` — Saved items
- `/deals` — Discounted products
- `/about` — Brand story, stats, team
- `/contact` — Contact form, info, FAQ
- `/login` — Authentication page

### 🚀 UX Enhancements
- Floating **scroll-to-top** button with neon glow
- Lazy-loaded routes via `React.lazy` + `Suspense`
- Lazy-loaded images with `loading="lazy"`
- Smooth scroll restoration on route change

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | [React 19](https://react.dev) |
| Build Tool | [Vite 8](https://vitejs.dev) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) |
| Routing | [React Router 7](https://reactrouter.com) |
| Animations | [Framer Motion 12](https://www.framer.com/motion/) |
| State | [Zustand 5](https://github.com/pmndrs/zustand) |
| Carousels | [Swiper 12](https://swiperjs.com) |
| Icons | [React Icons 5](https://react-icons.github.io/react-icons/) |
| Notifications | [React Hot Toast](https://react-hot-toast.com) |
| Fonts | Inter, Poppins, Orbitron (`@fontsource`) |

---

## 📂 Project Structure

```
neon_gadgets/
├── public/
├── src/
│   ├── assets/              # Images, screenshots, hero
│   ├── components/          # Reusable UI components
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── ProductCard.jsx
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── Loader.jsx
│   │   ├── SectionHeading.jsx
│   │   ├── ScrollToTop.jsx
│   │   ├── ScrollToTopButton.jsx
│   │   ├── SparkleEffect.jsx
│   │   ├── LightningEffect.jsx
│   │   └── NeonGrid.jsx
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
│   ├── data/products.js     # Mock product data
│   ├── store/useStore.js    # Zustand store
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css            # Tailwind + theme tokens
├── index.html
├── vite.config.js
├── vercel.json              # Vercel SPA rewrites
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** 18 or higher
- **npm** (or pnpm / yarn)

### Installation

```bash
# Clone the repository
git clone https://github.com/ravi-codingcity/neon_gadgets.git
cd neon_gadgets

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server with HMR |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |

---

## 🐙 Push to GitHub

If you cloned the repo, you can skip to "Deploy to Vercel". To push this project to your own GitHub:

```bash
# 1. Initialize git (if not already)
git init
git branch -M main

# 2. Stage and commit
git add .
git commit -m "Initial commit: NeonGadgets eCommerce frontend"

# 3. Add the remote
git remote add origin https://github.com/ravi-codingcity/neon_gadgets.git

# 4. Push
git push -u origin main
```

> If the remote already has commits, you may need:
> ```bash
> git pull origin main --allow-unrelated-histories
> git push -u origin main
> ```

---

## ▲ Deploy to Vercel

This project is **fully Vercel-ready**. The included [`vercel.json`](./vercel.json) handles SPA fallback routing for React Router.

### Option 1 — Vercel Dashboard (Recommended)

1. Go to [vercel.com/new](https://vercel.com/new)
2. **Import** your GitHub repository (`ravi-codingcity/neon_gadgets`)
3. Vercel auto-detects Vite. Verify the settings:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
4. Click **Deploy** ✅

Every push to `main` will trigger an automatic redeploy.

### Option 2 — Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy (preview)
vercel

# Deploy to production
vercel --prod
```

### Why `vercel.json`?

Single-page apps using client-side routing need every URL to fall back to `index.html`. The included config handles this:

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/" }
  ]
}
```

Without this, navigating to `/shop` or `/about` directly (or refreshing the page) would return a 404 on Vercel.

---

## 🎨 Customization

### Theme Tokens (`src/index.css`)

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

Modify these CSS variables to rebrand the entire UI.

### Adding Products

Edit `src/data/products.js` and add a new product object. Local images live in `src/assets/` and are exported from `src/assets/index.js`.

---

## 📦 Production Build

```bash
npm run build
```

Outputs an optimized bundle to `dist/`. Verified build size is small thanks to:
- Code splitting via `React.lazy`
- Tree-shaking
- Tailwind v4 JIT
- Vite asset optimization

---

## 🔐 Environment Variables

No environment variables are required for the frontend — all data is mocked in `src/data/products.js`. When integrating a backend (MERN), add a `.env` file:

```env
VITE_API_URL=https://your-api.com
```

Then access via `import.meta.env.VITE_API_URL`.

---

## 🔮 Future Roadmap

- [ ] MERN backend integration (Express + MongoDB)
- [ ] User authentication (JWT)
- [ ] Stripe checkout
- [ ] Product reviews & ratings
- [ ] Admin dashboard
- [ ] Order tracking
- [ ] PWA / offline support

---

## 📄 License

This project is open source and free to use for learning and personal projects.

---

## 👤 Author

**Ravi Chaudhary**
- GitHub: [@ravi-codingcity](https://github.com/ravi-codingcity)
- Repository: [neon_gadgets](https://github.com/ravi-codingcity/neon_gadgets)

---

<p align="center">
  Built with ⚡ by <strong>Ravi Chaudhary</strong>
</p>
