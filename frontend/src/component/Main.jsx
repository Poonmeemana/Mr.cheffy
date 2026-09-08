import React, { useState, useEffect } from "react";
import Ingredient from "./Ingredient";
import Recipe from "./Recipe.jsx";
import { findMatchingRecipe, getAllRecipes } from "../../api/recipes.js";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWandMagicSparkles } from "@fortawesome/free-solid-svg-icons";

export default function Main({ recipe, setRecipe }) {
  const [ingredient, setIngredient] = useState(() => {
    return JSON.parse(localStorage.getItem("ingredient")) || [];
  });
  const [loading, setLoading] = useState(false);
  const [allRecipes, setAllRecipes] = useState([]);
  const [loadingAll, setLoadingAll] = useState(true);

  // บันทึกวัตถุดิบลง localStorage
  useEffect(() => {
    localStorage.setItem("ingredient", JSON.stringify(ingredient));
  }, [ingredient]);

  // ดึงสูตรอาหารทั้งหมดเมื่อเปิดหน้าเว็บครั้งแรก
  useEffect(() => {
    let cancelled = false;
    async function fetchAll() {
      setLoadingAll(true);
      try {
        const data = await getAllRecipes();
        if (!cancelled) {
          setAllRecipes(data);
        }
      } catch (err) {
        console.error("Failed to load all recipes:", err);
      } finally {
        if (!cancelled) {
          setLoadingAll(false);
        }
      }
    }
    fetchAll();
    return () => {
      cancelled = true;
    };
  }, []);

  // ฟังก์ชันค้นหาสูตรอาหารที่ตรงกับวัตถุดิบ
  async function findRecipe() {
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

  const isSearch = recipe !== null;
  const displayedRecipes = isSearch ? recipe : allRecipes;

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
          disabled={loading}
          className="mt-6 flex w-full max-w-md items-center justify-center gap-3 rounded-2xl bg-green-600 py-4 text-lg font-semibold text-white shadow-lg transition hover:bg-green-700 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed disabled:active:scale-100 cursor-pointer md:max-w-xl lg:max-w-2xl"
        >
          <FontAwesomeIcon icon={faWandMagicSparkles} />
          {loading ? "Finding..." : "Find Recipe"}
        </button>
      </div>

      {/* แสดงผลสูตรอาหาร (สูตรทั้งหมด หรือ ผลลัพธ์การค้นหา) */}
      <Recipe
        recipe={displayedRecipes}
        isSearch={isSearch}
        onResetSearch={() => setRecipe(null)}
        loadingAll={loadingAll}
      />
    </main>
  );
}