import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useRecipe, useRecipeMatch } from "../hooks/useRecipes";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLeaf,
  faClock,
  faCartShopping,
  faUtensils,
} from "@fortawesome/free-solid-svg-icons";

export default function RecipePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  // วัตถุดิบที่ผู้ใช้เลือกไว้ที่หน้าแรก
  const ingredients = React.useMemo(
    () => JSON.parse(localStorage.getItem("ingredient")) || [],
    [id],
  );

  // TanStack Query จัดการ loading / error / cache ให้
  const recipeQuery = useRecipe(id);
  const currentRecipe = recipeQuery.data; // null = recipe not found (404)

  // Match score loads after the recipe exists.
  const matchQuery = useRecipeMatch(id, ingredients, Boolean(currentRecipe));
  const matchInfo = matchQuery.data ?? { score: 0, missing: [] };

  const loading =
    recipeQuery.isPending || (Boolean(currentRecipe) && matchQuery.isPending);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <h1 className="text-2xl font-semibold text-gray-500">Loading...</h1>
      </div>
    );
  }

  // The request itself failed (server down, etc.) — different from "not found".
  if (recipeQuery.isError) {
    return (
      <div
        role="alert"
        className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center"
      >
        <h1 className="text-2xl font-bold text-red-500">
          Could not load this recipe
        </h1>
        <p className="max-w-md text-gray-600">{recipeQuery.error.message}</p>
        <button
          onClick={() => recipeQuery.refetch()}
          disabled={recipeQuery.isFetching}
          className="rounded-xl bg-green-600 px-5 py-2.5 font-semibold text-white transition hover:bg-green-700 disabled:opacity-60"
        >
          {recipeQuery.isFetching ? "Trying..." : "Try again"}
        </button>
      </div>
    );
  }

  if (!currentRecipe) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <h1 className="text-3xl font-bold text-red-500">Recipe Not Found</h1>
      </div>
    );
  }

  const { score, missing } = matchInfo;

  return (
    <div className="min-h-screen bg-linear-to-br from-green-50 via-white to-emerald-50 py-10">
      <div className="mx-auto max-w-6xl rounded-3xl bg-white p-10 shadow-xl">
        {/* Hero */}
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <div pb-10>
            <button
              onClick={() => navigate(-1)}
              className="mb-6 flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-gray-700 transition hover:bg-gray-200"
            >
              ← Back
            </button>
            <h1 className="text-5xl font-extrabold text-green-900">
              {currentRecipe.title}
            </h1>

            <p className="mt-5 max-w-md text-gray-500">
              {currentRecipe.description}
            </p>

            <div className="mt-8 flex gap-4">
              <span className="flex items-center gap-2 rounded-full bg-green-100 px-5 py-3 font-semibold text-green-700">
                <FontAwesomeIcon icon={faLeaf} />
                Match {score}%
              </span>

              <span className="flex items-center gap-2 rounded-full bg-gray-100 px-5 py-3 text-gray-700">
                <FontAwesomeIcon icon={faClock} />
                {currentRecipe.cookTime} Minutes
              </span>
            </div>
          </div>

          <img
            src={currentRecipe.image}
            className="h-80 w-full rounded-3xl object-cover shadow-lg"
          />
        </div>

        {/* Ingredients */}
        <div className="mt-10 rounded-3xl border border-green-200 bg-green-50 p-8 shadow-sm">
          <div className="mb-6 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-white">
              <FontAwesomeIcon icon={faLeaf} />
            </div>

            <h2 className="text-2xl font-bold text-green-700">Ingredients</h2>
          </div>

          <ul className="grid gap-3 sm:grid-cols-2">
            {currentRecipe.ingredients.map((ingredient, index) => (
              <li key={index} className="rounded-lg bg-white px-4 py-3 shadow">
                {ingredient.name}
              </li>
            ))}
          </ul>
        </div>

        {/* Missing */}
        <div className="mt-8 rounded-3xl border border-red-200 bg-red-50 p-8 shadow-sm">
          <div className="mb-6 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-500 text-white">
              <FontAwesomeIcon icon={faCartShopping} />
            </div>

            <h2 className="text-2xl font-bold text-red-600">
              Missing Ingredients
            </h2>
          </div>
          <ul className="space-y-3">
            {missing.map((ingredient, index) => (
              <li key={index} className="rounded-lg bg-white px-4 py-3 shadow">
                {ingredient.name}
              </li>
            ))}
          </ul>
        </div>

        {/* Instructions */}
        <div className="mt-8 rounded-3xl border border-blue-200 bg-blue-50 p-8 shadow-sm">
          <div className="mb-6 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white">
              <FontAwesomeIcon icon={faUtensils} />
            </div>

            <h2 className="text-2xl font-bold text-blue-700">Instructions</h2>
          </div>
          <ol className="space-y-4">
            {currentRecipe.instructions.map((instruction, index) => (
              <li
                key={index}
                className="flex gap-4 rounded-xl bg-white p-4 shadow"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
                  {index + 1}
                </div>

                <p>{instruction}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
