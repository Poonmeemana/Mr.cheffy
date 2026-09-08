import React from "react";
import Ingredient from "./Ingredient";
import Recipe from "./Recipe.jsx";
import { findMatchingRecipe } from "../../api/recipes.js";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWandMagicSparkles } from "@fortawesome/free-solid-svg-icons";

export default function Main({ recipe, setRecipe }) {
  const [ingredient, setIngredient] = React.useState(() => {
    return JSON.parse(localStorage.getItem("ingredient")) || [];
  });
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    localStorage.setItem("ingredient", JSON.stringify(ingredient));
  }, [ingredient]);

  async function findRecipe() {
    if (!ingredient || ingredient.length === 0) return;
    setLoading(true);
    try {
      const result = await findMatchingRecipe(ingredient);
      setRecipe(result);
    } catch (err) {
      console.error("Error finding recipes:", err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6">
      {/* จัดการรายการวัตถุดิบ */}
      <Ingredient
        ingredient={ingredient}
        setIngredient={setIngredient}
      />

      {/* ปุ่มค้นหาสูตรอาหาร */}
      <div className="flex justify-center px-4">
        <button
          onClick={findRecipe}
          disabled={loading || ingredient.length === 0}
          className="mt-6 flex w-full max-w-md items-center justify-center gap-3 rounded-2xl bg-green-600 py-4 text-lg font-semibold text-white shadow-lg transition hover:bg-green-700 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed disabled:active:scale-100 cursor-pointer md:max-w-xl lg:max-w-2xl"
        >
          <FontAwesomeIcon icon={faWandMagicSparkles} />
          {loading ? "Finding..." : "Find Recipe"}
        </button>
      </div>

      {/* แสดงผลการค้นหาสูตรอาหาร */}
      <Recipe recipe={recipe} />
    </main>
  );
}