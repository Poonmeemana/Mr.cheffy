<div align="center">

# 🍳 Mr. Cheffy
**A Smart Pantry-to-Recipe Matcher with an AI Chef**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-black?style=for-the-badge&logo=vercel)](https://mr-cheffy.vercel.app)
[![API Status](https://img.shields.io/badge/Backend_API-Render-46E3B7?style=for-the-badge&logo=render&logoColor=white)](https://mr-cheffy.onrender.com/recipes)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

<p align="center">
  Turn the ingredients sitting in your fridge into delicious meals — match them against a curated recipe database, or let AI invent a brand-new dish for you.
</p>

[View Live Demo 🚀](https://mr-cheffy.vercel.app) · [Report Bug](https://github.com/Poonmeemana/Mr.cheffy/issues) · [Request Feature](https://github.com/Poonmeemana/Mr.cheffy/issues)

</div>

---

## 📸 Preview

<p align="center">
  <img src="./docs/demo.gif" alt="Mr. Cheffy Demo Preview" width="850" />
</p>

<table>
  <tr>
    <td width="50%">
      <b>1. Add your ingredients</b><br/>
      <img src="./docs/screenshots/home.png" alt="Home page with ingredient list and the Find Recipe and Create with AI buttons" />
    </td>
    <td width="50%">
      <b>2. Find matching recipes</b><br/>
      <img src="./docs/screenshots/match-results.png" alt="Search results sorted by match score" />
    </td>
  </tr>
  <tr>
    <td width="50%">
      <b>3. Or create a new recipe with AI</b><br/>
      <img src="./docs/screenshots/ai-recipe.png" alt="AI-generated recipe card with photo, match score, ingredients and steps" />
    </td>
    <td width="50%">
      <b>4. Cook step by step</b><br/>
      <img src="./docs/screenshots/recipe-page.png" alt="Recipe detail page with match score, cooking time and ingredients" />
    </td>
  </tr>
</table>

### 🔐 Admin Dashboard

<table>
  <tr>
    <td width="50%">
      <b>Admin login</b><br/>
      <img src="./docs/screenshots/admin-login.png" alt="Admin login page with email and password fields" />
    </td>
    <td width="50%">
      <b>Manage recipes (create, view, edit, delete)</b><br/>
      <img src="./docs/screenshots/admin-dashboard.png" alt="Admin dashboard listing recipes with View, Edit and Delete actions" />
    </td>
  </tr>
</table>

---

## 💡 The Problem & Solution

**The Problem:** Many people have random ingredients in their fridge but don't know what to cook, leading to food waste and repetitive meal choices.

**The Solution:** **Mr. Cheffy** lets users enter the ingredients they currently have. Instead of a simple naive search, the backend calculates a **Weighted Match Score** and identifies **Missing Ingredients** to give practical, realistic cooking suggestions. When nothing in the database fits, **Create with AI** invents a new recipe from exactly what you have.

---

## ✨ Key Features

- 🤖 **Create Recipes with AI:** Generates a brand-new recipe from your ingredients (via [Groq](https://groq.com/), with [Hugging Face](https://huggingface.co/) as an alternative), complete with a matching food photo from [Unsplash](https://unsplash.com/), cooking time, match score, and the extra ingredients you'll need.
- 🧠 **Weighted Recipe Matching Algorithm:** Prioritizes recipes where key ingredients (e.g., proteins, carbs) carry higher significance than common seasonings.
- 🛒 **Missing Ingredient Detection:** Clearly highlights which ingredients you still need to buy — for database recipes and AI recipes alike.
- 💡 **Autocomplete & Input Validation:** Interactive dropdown suggesting 100+ ingredients from the database, with duplicate detection and full keyboard navigation.
- 📖 **Full Recipe Catalog & Instant Search:** Browse all recipes by default or match your pantry with a single click. Your ingredient list is remembered between visits.
- 🔐 **Admin Dashboard:** Session-based admin login with full recipe CRUD. Admins can also **save an AI-generated recipe** to the database after reviewing and editing it.
- ⚡ **Smart Data Fetching:** [TanStack Query](https://tanstack.com/query) handles caching, loading and error states, and retries when the free Render server is waking up.

---

## 🛠️ Tech Stack

### Frontend
- **Framework:** [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Data fetching:** [TanStack Query v5](https://tanstack.com/query)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Routing:** [React Router v7](https://reactrouter.com/)
- **Icons:** [FontAwesome](https://fontawesome.com/)
- **Hosting:** [Vercel](https://vercel.com/) (Single Page Application configuration)

### Backend & Database
- **Runtime:** [Node.js](https://nodejs.org/) (20.19+)
- **Framework:** [Express 5](https://expressjs.com/)
- **ODM:** [Mongoose](https://mongoosejs.com/)
- **Database:** [MongoDB Atlas](https://www.mongodb.com/atlas) (Cloud Hosted)
- **Auth:** [express-session](https://github.com/expressjs/session) + [connect-mongo](https://github.com/jdesboeufs/connect-mongo) + bcrypt, rate-limited with [express-rate-limit](https://github.com/express-rate-limit/express-rate-limit)
- **Hosting:** [Render](https://render.com/) (Web Service)

### AI & Images
- **AI model:** [Groq](https://groq.com/) running `openai/gpt-oss-20b` (default) or [Hugging Face](https://huggingface.co/) running `Qwen/Qwen2.5-72B-Instruct`
- **Food photos:** [Unsplash API](https://unsplash.com/developers)

---

## 🏗️ Architecture

Mr. Cheffy is a classic three-tier app: a **React SPA** on Vercel talks to an **Express REST API** on Render, which stores data in **MongoDB Atlas** and calls external **AI** and **image** services. API keys never reach the browser — every external call goes through the backend.

```mermaid
flowchart LR
    User(["👤 User / Admin"])

    subgraph Vercel["☁️ Vercel"]
        SPA["React 19 SPA<br/>React Router · TanStack Query<br/>Tailwind CSS"]
    end

    subgraph Render["☁️ Render"]
        direction TB
        Routes["Routes<br/>/recipes · /auth"]
        MW["Middleware<br/>CORS · trusted origin<br/>rate limit · session · admin check"]
        Ctrl["Controllers<br/>recipe · ai · auth"]
        Svc["Services & Utils<br/>aiService · unsplashService<br/>weighted matching"]
        Routes --> MW --> Ctrl --> Svc
    end

    subgraph Atlas["🍃 MongoDB Atlas"]
        DB[("recipes<br/>users<br/>sessions")]
    end

    Groq["🤖 Groq<br/>(or Hugging Face)"]
    Unsplash["📷 Unsplash API"]

    User --> SPA
    SPA -- "fetch JSON<br/>+ session cookie" --> Routes
    Ctrl -- Mongoose --> DB
    MW -. "session store" .-> DB
    Svc -- "recipe prompt" --> Groq
    Svc -- "photo search" --> Unsplash
```

### Layers

| Layer | Responsibility |
| :--- | :--- |
| **Frontend** (`frontend/`) | UI and routing. `api/` holds the fetch helpers; `hooks/` wraps them in TanStack Query for caching, loading/error states and retries. The ingredient list is kept in `localStorage`. |
| **Routes** (`backend/routes/`) | Map URLs to controllers and attach the right middleware to each endpoint. |
| **Middleware** (`server.js`, `backend/middleware/`, `backend/routes/`) | Security gates: CORS and sessions (set up in `server.js`), trusted-origin check, login and admin role checks, and per-IP rate limits for login and AI (defined in the routes). |
| **Controllers** (`backend/controllers/`) | Validate input, run the business logic, and shape the JSON response. |
| **Services & Utils** (`backend/services/`, `backend/utils/`) | External API calls (AI, Unsplash) and the weighted matching algorithm, kept separate so controllers stay small and providers are easy to swap. |
| **Database** (MongoDB Atlas) | `recipes` and `users` via Mongoose models, plus `sessions` for login state (connect-mongo). |

### Request flows

- **Find Recipe:** `POST /recipes/match` → load recipes from MongoDB → weighted matching → recipes sorted by score with missing ingredients.
- **Create with AI:** `POST /recipes/generate` → origin check & rate limit → `aiService` asks Groq for a recipe as JSON → clean up & fix weights → `unsplashService` finds a photo → match score → response (nothing is saved).
- **Admin changes:** `POST / PATCH / DELETE /recipes` → trusted origin → session login → admin role → validate with the Mongoose schema → save → frontend refreshes its cached lists.

---

## 📁 Project Structure

```text
mr.cheffy/
├── backend/                      # Express REST API (MVC Architecture)
│   ├── controllers/
│   │   ├── recipeController.js   # Recipe CRUD & matching
│   │   ├── aiController.js       # AI recipe generation
│   │   └── authController.js     # Login / logout / current user
│   ├── services/
│   │   ├── aiService.js          # Groq / Hugging Face calls & answer cleanup
│   │   └── unsplashService.js    # Food photo search
│   ├── middleware/
│   │   ├── authMiddleware.js     # requireLogin / requireAdmin
│   │   └── requireTrustedOrigin.js
│   ├── models/                   # Mongoose schemas (Recipe, User)
│   ├── routes/                   # recipeRoutes.js, authRoutes.js
│   ├── utils/matching.js         # Weighted matching logic
│   ├── data/recipes.js           # Seed data
│   ├── seed.js                   # Database seeder script
│   ├── createAdmin.js            # Creates the admin account
│   └── server.js                 # Express app entry & DB connection
│
├── frontend/
│   ├── api/                      # Fetch helpers (recipes.js, auth.js)
│   └── src/
│       ├── component/
│       │   ├── Header.jsx        # Logo & branding
│       │   ├── Main.jsx          # Home: ingredients, search & AI
│       │   ├── Ingredient.jsx    # Ingredient input & autocomplete
│       │   ├── Recipe.jsx        # Recipe card grid
│       │   ├── AiRecipe.jsx      # AI-generated recipe card
│       │   ├── RecipePage.jsx    # Recipe details & missing items
│       │   ├── LoginPage.jsx     # Admin login
│       │   ├── AdminPage.jsx     # Admin dashboard
│       │   ├── AdminRecipeList.jsx # Admin recipe table (edit / delete)
│       │   └── RecipeForm.jsx    # Create / edit recipe form
│       ├── hooks/                # TanStack Query hooks (useRecipes, useAuth)
│       ├── data/ingredients.js   # Master ingredient list for autocomplete
│       ├── queryClient.js        # TanStack Query settings
│       ├── App.jsx               # Route definitions
│       └── index.jsx             # Application entry point
│
├── docs/                         # Demo GIF, screenshots, deployment notes
├── render.yaml                   # Render service blueprint
├── vercel.json                   # Vercel SPA routing rewrite rules
└── vite.config.js
```

---

## 🧠 Behind the Scenes

### The Matching Algorithm

Instead of boolean matching ($A \cap B$), recipes in Mr. Cheffy assign a **weight percentage** ($\sum w_i = 100$) to each ingredient based on its culinary importance:

```javascript
// Example: Omelet Rice
ingredients: [
  { name: "egg", weight: 35 },
  { name: "rice", weight: 35 },
  { name: "green onion", weight: 15 },
  { name: "fish sauce", weight: 10 },
  { name: "oil", weight: 5 }
]
```

- If you have only `egg` and `rice`, the score is **$35 + 35 = 70\%$ Match**.
- The algorithm filters recipes with `score > 0`, sorts them descending by score, and compiles a `missing` list for items you lack.

### How "Create with AI" Works

```text
Your ingredients ──► POST /recipes/generate ──► Groq (or Hugging Face) ──► recipe JSON
                                   │                                            │
                                   │            clean & validate, fix weights ◄─┘
                                   ▼
                     Unsplash photo + match score + missing items ──► recipe card
```

1. The backend asks the model for **one recipe as JSON**, in the same shape as the `Recipe` database model, reusing your ingredient names exactly so matching works.
2. The answer is cleaned up: duplicate ingredients removed, step numbers stripped, and the **ingredient weights corrected to whole numbers that total exactly 100**, so the recipe is always valid to save.
3. A food photo is found on Unsplash (with photographer credit), and the existing matching algorithm calculates the score and missing ingredients.
4. Nothing is saved automatically. A logged-in admin sees **Save to recipes**, which opens the recipe form pre-filled so they can review it before publishing.

The endpoint is public but **rate-limited per IP** (5 requests per minute by default) and only accepts requests from the frontend's origin.

---

## 🚀 Getting Started (Local Development)

**Requirements:** Node.js **20.19+** (or 22.12+), a [MongoDB Atlas](https://www.mongodb.com/atlas) database, and a free [Groq API key](https://console.groq.com/keys) for AI recipes.

### 1. Clone the repository
```bash
git clone https://github.com/Poonmeemana/Mr.cheffy.git
cd Mr.cheffy
```

### 2. Backend setup
```bash
cd backend
npm install
```

Create `backend/.env`:
```env
# Required
MONGODB_URI=your_mongodb_connection_string
SESSION_SECRET=a_long_random_string
FRONTEND_URL=http://localhost:5173
NODE_ENV=development          # use "production" only on the deployed server
PORT=3000

# AI recipes (get a free key at https://console.groq.com/keys)
AI_PROVIDER=groq              # or "huggingface"
GROQ_API_KEY=your_groq_key
# HF_API_KEY=your_hugging_face_token   # only if AI_PROVIDER=huggingface
# AI_MODEL=openai/gpt-oss-20b          # optional: override the default model

# Food photos for AI recipes (optional — https://unsplash.com/developers)
UNSPLASH_ACCESS_KEY=your_unsplash_access_key

# AI rate limit (optional): requests per window, per IP
# AI_RATE_LIMIT=5
# AI_RATE_WINDOW_MINUTES=1

# Optional: custom DNS servers if MongoDB Atlas hostnames won't resolve
# DNS_SERVERS=8.8.8.8,1.1.1.1

# Used once by createAdmin.js
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=a_strong_password
```

Fill the database and create the admin account (run inside `backend/`):
```bash
node seed.js          # ⚠️ replaces ALL recipes with the sample data
node createAdmin.js   # creates the admin from ADMIN_EMAIL / ADMIN_PASSWORD
```

Start the backend:
```bash
npm run dev
# API runs on http://localhost:3000
```

> **Note:** Keep `NODE_ENV=development` locally. In production mode the login cookie is HTTPS-only, so admin login won't work on `http://localhost`.

### 3. Frontend setup
In a new terminal at the project root:
```bash
npm install
npm run dev
# App runs on http://localhost:5173
```

The frontend calls `http://localhost:3000` by default. To use another API URL, create a `.env` at the project root with `VITE_API_URL=https://your-api.example.com`.

> **Port 3000 conflict?** If another dev server (e.g. Next.js) is also on port 3000, the browser may reach it instead of the API and show CORS / 404 errors. Stop the other server or change `PORT`.

---

## 📡 API Endpoints

### 🔍 Smart Matching & AI (public)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/recipes` | Retrieve all recipes |
| `GET` | `/recipes/:id` | Retrieve a single recipe by its ID |
| `POST` | `/recipes/match` | Send `{ ingredients }`, returns matched recipes sorted by score |
| `POST` | `/recipes/match/:id` | Match score and missing items for one recipe |
| `POST` | `/recipes/generate` | Send `{ ingredients }`, returns `{ recipe, imageCredit, score, missing }` from AI (rate-limited, not saved) |

### 📖 Recipe Management (admin only)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/recipes` | Create a new recipe |
| `PATCH` | `/recipes/:id` | Update an existing recipe |
| `DELETE` | `/recipes/:id` | Delete a recipe |

### 🔐 Authentication
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/auth/login` | Log in with `{ email, password }` (rate-limited) |
| `POST` | `/auth/logout` | End the session |
| `GET` | `/auth/me` | Current account, or `401` if not logged in |

---

## ☁️ Deployment

- **Backend (Render):** see [`docs/backend-deployment.md`](./docs/backend-deployment.md). The local `.env` is never uploaded, so add these in Render's **Environment** settings:
  - `MONGODB_URI`, `SESSION_SECRET`, `GROQ_API_KEY`, `UNSPLASH_ACCESS_KEY`
  - `NODE_ENV=production` (secure cross-site login cookie)
  - `FRONTEND_URL` = your exact Vercel URL, with no trailing slash (used for CORS and the trusted-origin check)
  - Leave `PORT` unset — Render provides it.
- **Frontend (Vercel):** set `VITE_API_URL` to your Render URL.

---

## 🔮 Future Roadmap

- [x] **Smart Autocomplete & Input Validation:** Interactive dropdown suggesting database ingredients and preventing duplicates.
- [x] **Default Recipe Catalog:** Instant browsing of all recipes with a one-click reset button.
- [x] **MVC Architecture Refactor:** Decoupled routes, controllers, and models on backend.
- [x] **Admin Dashboard:** Secure session login with full recipe CRUD.
- [x] **AI Recipe Generator:** Create new recipes from your ingredients, with photos and admin publishing.
- [ ] **Dietary & Nutrition Filters:** Vegetarian, Halal, Keto, and Allergy filtering.
- [ ] **MongoDB Aggregation:** Optimize query performance with database-level aggregation for large-scale datasets.
- [ ] **User Accounts & Favorites:** Allow users to save their favorite recipes and custom ingredient inventories.

---

## 👨‍💻 Author

**Poonmeemana**
- GitHub: [@Poonmeemana](https://github.com/Poonmeemana)
- Email: poonmeemana@gmail.com
