<div align="center">

# 🍳 Mr. Cheffy
**A Smart Pantry-to-Recipe Matcher Web Application**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-black?style=for-the-badge&logo=vercel)](https://mr-cheffy.vercel.app)
[![API Status](https://img.shields.io/badge/Backend_API-Render-46E3B7?style=for-the-badge&logo=render&logoColor=white)](https://mr-cheffy.onrender.com/recipes)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

<p align="center">
  Turn ingredients sitting in your fridge into delicious meals with an intelligent weighted matching algorithm.
</p>

[View Live Demo 🚀](https://mr-cheffy.vercel.app) · [Report Bug](https://github.com/Poonmeemana/Mr.cheffy/issues) · [Request Feature](https://github.com/Poonmeemana/Mr.cheffy/issues)

</div>

---

## 📸 Preview

<p align="center">
  <img src="./docs/demo.gif" alt="Mr. Cheffy Demo Preview" width="850" />
</p>

---

## 💡 The Problem & Solution

**The Problem:** Many people have random ingredients in their fridge but don't know what to cook, leading to food waste and repetitive meal choices.

**The Solution:** **Mr. Cheffy** allows users to input the ingredients they currently have. Instead of doing a simple naive search, our backend calculates a **Weighted Match Score** and identifies **Missing Ingredients** to give practical, realistic cooking suggestions.

---

## ✨ Key Features

- 🧠 **Weighted Recipe Matching Algorithm:** Prioritizes recipes where key ingredients (e.g., proteins, carbs) carry higher significance over common seasonings.
- 💡 **Autocomplete & Input Validation:** Interactive dropdown suggesting 80+ ingredients directly from the database with duplicate detection and full keyboard navigation.
- 📖 **Full Recipe Catalog & Instant Search:** Browse all available recipes by default or match your pantry items with a single click.
- 🛒 **Missing Ingredient Detection:** Clearly highlights which ingredients you still need to buy for a specific recipe.
- ⏱️ **Cooking Guide & Instructions:** Step-by-step preparation guides with estimated cooking times and ingredient weight proportions.
- 💾 **Local State Persistence:** Uses `localStorage` to save your fridge ingredients even after refreshing the page.
- 🖼️ **Graceful Image Fallbacks:** Built-in fallback image handling ensuring seamless UI even if external recipe image hosts go down.
- 📱 **Fully Responsive UI:** Built with Tailwind CSS for seamless experience across mobile, tablet, and desktop screens.


---

## 🛠️ Tech Stack

### Frontend
- **Framework:** [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Routing:** [React Router v7](https://reactrouter.com/)
- **Icons:** [FontAwesome](https://fontawesome.com/)
- **Hosting:** [Vercel](https://vercel.com/) (Single Page Application configuration)

### Backend & Database
- **Runtime:** [Node.js](https://nodejs.org/)
- **Framework:** [Express.js](https://expressjs.com/)
- **ODM:** [Mongoose](https://mongoosejs.com/)
- **Database:** [MongoDB Atlas](https://www.mongodb.com/atlas) (Cloud Hosted)
- **Hosting:** [Render](https://render.com/) (Web Service)

---

## 📁 Project Structure

```text
mr.cheffy/
├── backend/                  # Express.js REST API (MVC Architecture)
│   ├── controllers/          # Business logic & request handling
│   │   └── recipeController.js
│   ├── models/               # Mongoose schemas & data models
│   │   └── Recipe.js
│   ├── routes/               # API endpoint route definitions
│   │   └── recipeRoutes.js
│   ├── utils/                # Helper functions & algorithm
│   │   └── matching.js       # Weighted matching logic
│   ├── data/                 # Seed data
│   │   └── recipes.js
│   ├── seed.js               # Database seeder script
│   ├── server.js             # Express app entry & DB connection
│   └── package.json
│
├── frontend/                 # React 19 Client (Vite SPA)
│   ├── api/                  # API client service (Fetch requests)
│   │   └── recipes.js
│   └── src/
│       ├── assets/           # Static images & branding assets
│       ├── component/        # React UI components
│       │   ├── Header.jsx    # Navbar & branding
│       │   ├── Main.jsx      # Main layout & recipe search container
│       │   ├── Ingredient.jsx# Ingredient input, validation & autocomplete
│       │   ├── Recipe.jsx    # Matched recipes card grid
│       │   └── RecipePage.jsx# Recipe details, cooking guide & missing items
│       ├── data/             # Master ingredients list for autocomplete
│       │   └── ingredients.js
│       ├── App.jsx           # React Router route definitions
│       ├── index.css         # Tailwind CSS styling
│       └── index.jsx         # Application entry point
│
├── vercel.json               # Vercel SPA routing rewrite rules
├── vite.config.js            # Vite bundler configuration
└── package.json              # Root project dependencies & scripts
```

---

## 🧠 Behind the Scenes: The Matching Algorithm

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

---

## 🚀 Getting Started (Local Development)

Follow these steps to run the project locally:

### 1. Clone the repository
```bash
git clone https://github.com/Poonmeemana/Mr.cheffy.git
cd Mr.cheffy
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file inside `/backend`:
```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
```

Start the backend server:
```bash
npm run dev
# Server will run on http://localhost:3000
```

### 3. Frontend Setup
In a new terminal window at the project root:
```bash
npm install
npm run dev
# Frontend will run on http://localhost:5173
```

---

## 📡 API Endpoints

### 📖 Recipe Management (CRUD)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/recipes` | Retrieve all recipes from database |
| `GET` | `/recipes/:id` | Retrieve a single recipe by its ID |
| `POST` | `/recipes` | Create a new recipe |
| `PATCH` | `/recipes/:id` | Update an existing recipe by its ID |
| `DELETE` | `/recipes/:id` | Delete a recipe from database by its ID |

### 🔍 Smart Matching Engine
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/recipes/match` | Send user's ingredients, returns matched recipes sorted by score |
| `POST` | `/recipes/match/:id` | Calculate match score and missing items for a specific recipe |

---

## 🔮 Future Roadmap

- [x] **Smart Autocomplete & Input Validation:** Interactive dropdown suggesting database ingredients and preventing duplicates.
- [x] **Default Recipe Catalog:** Instant browsing of all recipes with a one-click reset button.
- [x] **MVC Architecture Refactor:** Decoupled routes, controllers, and models on backend.
- [ ] **Dietary & Nutrition Filters:** Vegetarian, Halal, Keto, and Allergy filtering.
- [ ] **MongoDB Aggregation:** Optimize query performance with database-level aggregation for large-scale datasets.
- [ ] **User Accounts & Favorites:** Allow users to save their favorite recipes and custom ingredient inventories.

---

## 👨‍💻 Author

**Poonmeemana**
- GitHub: [@Poonmeemana](https://github.com/Poonmeemana)
- Email: poonmeemana@gmail.com
