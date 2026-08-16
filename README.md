<div align="center">

# 💰 Finz

**A sleek, modern personal finance tracker built with React**

Track transactions, manage budgets, visualize spending, and stay on top of your money — all in one place.

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38BDF8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/license-MIT-lightgrey)](#license)

</div>

---

## ✨ Features

- **📊 Dashboard** — a live snapshot of your finances, spending trends, and recent activity
- **💸 Transactions** — add, search, and filter income & expenses with ease
- **📅 Budgets** — set category budgets and track progress in real time
- **📈 Analytics** — interactive charts powered by Recharts to visualize spending patterns
- **🌍 Live Currency Conversion** — real-time exchange rates via [exchangerate-api.com](https://www.exchangerate-api.com/)
- **📰 Financial News Feed** — latest finance headlines via the [GNews API](https://gnews.io/)
- **🎨 Smooth UI** — animated interactions with Framer Motion and a clean Tailwind design system

---

## 🛠️ Tech Stack

| Layer            | Technology                          |
| ----------------- | ------------------------------------ |
| Framework         | React 19 + Vite 8                    |
| Styling           | Tailwind CSS 4                       |
| Routing           | React Router 7                       |
| Forms/Validation  | React Hook Form + Yup                |
| Charts            | Recharts                             |
| Animation         | Framer Motion                        |
| HTTP Client       | Axios                                |
| Deployment        | Vercel (serverless API routes)       |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- A free [GNews API](https://gnews.io/) key

### Installation

```bash
# Clone the repository
git clone https://github.com/ayuslharora/finz.git
cd finz

# Install dependencies
npm install
```

### Environment Variables

Copy the example env file and add your API key:

```bash
cp .env.example .env
```

```env
# Server-only secret, used by api/news.js. Never exposed to the client.
GNEWS_API_KEY=your_gnews_api_key_here

# Client-exposed, used only in local dev to call GNews directly from the browser.
VITE_GNEWS_API_KEY=your_gnews_api_key_here
```

> ⚠️ Never commit your `.env` file — it's already covered by `.gitignore`.
>
> Only vars prefixed `VITE_` are inlined into the client bundle by Vite — keep secrets like `GNEWS_API_KEY` unprefixed so they stay server-side only.

### Run locally

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

---

## 📦 Available Scripts

| Command           | Description                        |
| ------------------ | ----------------------------------- |
| `npm run dev`       | Start the local development server  |
| `npm run build`     | Build for production                |
| `npm run preview`   | Preview the production build        |
| `npm run lint`      | Run ESLint                          |

---

## 🗂️ Project Structure

```
src/
├── assets/          # Static assets
├── components/       # Reusable UI components
├── context/          # Global finance state (Context API)
├── hooks/            # Custom hooks (transactions, budget, currency, debounce)
├── pages/            # Route-level pages (Dashboard, Transactions, Budget, Analytics)
├── services/         # API integrations (news, exchange rates)
└── utils/            # Helper utilities

api/
└── news.js           # Vercel serverless function that proxies the GNews API
```

---

## 🔐 API Keys & Security

In production (Vercel), news requests go through the `/api/news` serverless function, which reads the server-only `GNEWS_API_KEY` — this never gets bundled into client-side code since it lacks the `VITE_` prefix. In local development, `src/services/api.js` calls GNews directly from the browser using `VITE_GNEWS_API_KEY`.

---

## ☁️ Deployment

This project is configured for [Vercel](https://vercel.com):

1. Import the repo into Vercel
2. Add `GNEWS_API_KEY` under **Project Settings → Environment Variables** (server-only; only this is required in production)
3. Deploy 🚀

`vercel.json` handles SPA rewrites so client-side routing works correctly on refresh/deep links.

---

## 📄 License

This project is licensed under the MIT License.

<div align="center">

Made with ❤️ and lots of ☕

</div>
