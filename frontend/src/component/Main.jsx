import { useState, useEffect } from "react";
import Ingredient from "./Ingredient";
import Recipe from "./Recipe.jsx";
import AiRecipe from "./AiRecipe.jsx";
import {
  useFindRecipes,
  useGenerateRecipe,
  useRecipes,
} from "../hooks/useRecipes";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faRobot,
  faWandMagicSparkles,
} from "@fortawesome/free-solid-svg-icons";

export default function Main({ recipe, setRecipe }) {
  const [ingredient, setIngredient] = useState(() => {
    return JSON.parse(localStorage.getItem("ingredient")) || [];
  });

  // สูตรอาหารทั้งหมด (TanStack Query จัดการ loading / error / cache ให้)
  const allRecipes = useRecipes();

  // การค้นหาสูตรที่ตรงกับวัตถุดิบ (เกิดเมื่อผู้ใช้กดปุ่มเท่านั้น)
  const search = useFindRecipes();

  // ให้ AI คิดเมนูใหม่จากวัตถุดิบ
  const ai = useGenerateRecipe();
  const [aiResult, setAiResult] = useState(null);
  const [aiHint, setAiHint] = useState("");

  // บันทึกวัตถุดิบลง localStorage
  useEffect(() => {
    localStorage.setItem("ingredient", JSON.stringify(ingredient));
  }, [ingredient]);

  // ฟังก์ชันค้นหาสูตรอาหารที่ตรงกับวัตถุดิบ
  async function findRecipe() {
    try {
      const result = await search.mutateAsync(ingredient);
      setRecipe(result);
    } catch {
      // The error message is shown below via search.error.
    }
  }

  async function generateWithAi() {
    if (ingredient.length === 0) {
      setAiHint("Add at least one ingredient first, then try Create with AI.");
      return;
    }

    setAiHint("");

    try {
      const result = await ai.mutateAsync(ingredient);
      setAiResult(result);
    } catch {
      // The error message is shown below via ai.error.
    }
  }

  const isSearch = recipe !== null;
  const displayedRecipes = isSearch ? recipe : (allRecipes.data ?? []);

  // Show the error only when there is nothing to display yet.
  const listFailed = !isSearch && allRecipes.isError && !allRecipes.data;

  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6">
      {/* จัดการรายการวัตถุดิบ */}
      <Ingredient ingredient={ingredient} setIngredient={setIngredient} />

      {/* ปุ่มค้นหาสูตรอาหาร / ให้ AI สร้างสูตร */}
      <div className="mx-auto mt-6 flex w-full max-w-md flex-col gap-3 px-4 sm:flex-row md:max-w-xl lg:max-w-2xl">
        <button
          onClick={findRecipe}
          disabled={search.isPending}
          className="flex flex-1 items-center justify-center gap-3 rounded-2xl bg-green-600 py-4 text-lg font-semibold text-white shadow-lg transition hover:bg-green-700 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed disabled:active:scale-100 cursor-pointer"
        >
          <FontAwesomeIcon icon={faWandMagicSparkles} />
          {search.isPending ? "Finding..." : "Find Recipe"}
        </button>

        <button
          onClick={generateWithAi}
          disabled={ai.isPending}
          className="flex flex-1 items-center justify-center gap-3 rounded-2xl border-2 border-green-600 bg-white py-4 text-lg font-semibold text-green-700 shadow-lg transition hover:bg-green-50 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed disabled:active:scale-100 cursor-pointer"
        >
          <FontAwesomeIcon icon={faRobot} />
          {ai.isPending ? "Cooking up..." : "Create with AI"}
        </button>
      </div>

      {search.isError && (
        <p role="alert" className="mt-4 text-center text-red-600">
          {search.error.message}
        </p>
      )}

      {aiHint && ingredient.length === 0 && (
        <p role="alert" className="mt-4 text-center text-amber-700">
          {aiHint}
        </p>
      )}

      {ai.isError && (
        <p role="alert" className="mt-4 text-center text-red-600">
          {ai.error.message}
        </p>
      )}

      {ai.isPending && !aiResult && (
        <div role="status" className="mt-10 flex flex-col items-center text-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-green-600 border-t-transparent"></div>
          <p className="mt-4 font-medium text-gray-500">
            Mr. Cheffy is creating a recipe...
          </p>
        </div>
      )}

      {/* สูตรอาหารจาก AI */}
      {aiResult && (
        <AiRecipe
          key={aiResult.recipe.title}
          result={aiResult}
          onRegenerate={generateWithAi}
          regenerating={ai.isPending}
          onClose={() => {
            setAiResult(null);
            ai.reset();
          }}
        />
      )}

      {/* แสดงผลสูตรอาหาร (สูตรทั้งหมด หรือ ผลลัพธ์การค้นหา) */}
      {listFailed ? (
        <div
          role="alert"
          className="mx-auto mt-12 flex w-full max-w-4xl flex-col items-center rounded-3xl border border-red-200 bg-red-50 px-6 py-10 text-center"
        >
          <h2 className="text-xl font-semibold text-red-600">
            Could not load recipes
          </h2>
          <p className="mt-2 max-w-md text-gray-600">
            {allRecipes.error.message}
          </p>
          <button
            onClick={() => allRecipes.refetch()}
            disabled={allRecipes.isFetching}
            className="mt-5 rounded-xl bg-green-600 px-5 py-2.5 font-semibold text-white shadow-md transition hover:bg-green-700 disabled:opacity-60 cursor-pointer"
          >
            {allRecipes.isFetching ? "Trying..." : "Try again"}
          </button>
        </div>
      ) : (
        <Recipe
          recipe={displayedRecipes}
          isSearch={isSearch}
          onResetSearch={() => setRecipe(null)}
          loadingAll={allRecipes.isPending}
        />
      )}
    </main>
  );
}
