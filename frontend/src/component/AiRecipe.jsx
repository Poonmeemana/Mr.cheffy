/* แสดงสูตรอาหารที่ AI สร้างให้ — Admin สามารถบันทึกลงฐานข้อมูลได้ */
import { useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faClock,
  faRobot,
  faRotateRight,
  faXmark,
  faFloppyDisk,
  faCheck,
} from "@fortawesome/free-solid-svg-icons";
import RecipeForm from "./RecipeForm";
import { useCurrentUser } from "../hooks/useAuth";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=500&q=80";

export default function AiRecipe({ result, onRegenerate, regenerating, onClose }) {
  const { recipe, imageCredit, score, missing } = result;
  const missingNames = new Set(missing.map((item) => item.name));

  const { data: user } = useCurrentUser();
  const isAdmin = user?.role === "admin";

  const [saving, setSaving] = useState(false);
  const [savedRecipe, setSavedRecipe] = useState(null);

  function handleSaved(created) {
    setSaving(false);
    setSavedRecipe(created);
  }

  return (
    <section
      aria-labelledby="ai-recipe-title"
      className="mx-auto mt-10 w-full max-w-4xl overflow-hidden rounded-3xl border border-green-200 bg-white shadow-lg"
    >
      <div className="relative">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="h-64 w-full object-cover sm:h-80"
          onError={(e) => {
            e.target.src = FALLBACK_IMAGE;
          }}
        />
        <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-green-800 shadow">
          <FontAwesomeIcon icon={faRobot} />
          Created by AI
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close AI recipe"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-gray-700 shadow hover:bg-white cursor-pointer"
        >
          <FontAwesomeIcon icon={faXmark} />
        </button>
        {imageCredit && (
          <p className="absolute bottom-2 right-3 rounded bg-black/50 px-2 py-0.5 text-[11px] text-white">
            Photo by{" "}
            <a href={imageCredit.link} target="_blank" rel="noreferrer" className="underline">
              {imageCredit.name}
            </a>{" "}
            on{" "}
            <a
              href="https://unsplash.com/?utm_source=mr_cheffy&utm_medium=referral"
              target="_blank"
              rel="noreferrer"
              className="underline"
            >
              Unsplash
            </a>
          </p>
        )}
      </div>

      <div className="space-y-6 p-6 sm:p-8">
        <div>
          <h2 id="ai-recipe-title" className="text-3xl font-bold text-green-800">
            {recipe.title}
          </h2>
          <p className="mt-2 text-gray-600">{recipe.description}</p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm">
            <span className="inline-flex items-center gap-2 rounded-full bg-gray-100 px-3 py-1 text-gray-700">
              <FontAwesomeIcon icon={faClock} />
              {recipe.cookTime} min
            </span>
            <span className="inline-flex items-center rounded-full border border-red-200 bg-red-50 px-3 py-1 font-semibold text-red-500">
              Match {score}%
            </span>
          </div>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-gray-800">Ingredients</h3>
          <ul className="flex flex-wrap gap-2.5 list-none p-0">
            {recipe.ingredients.map((item) => {
              const have = !missingNames.has(item.name);
              return (
                <li
                  key={item.name}
                  className={`rounded-full border px-4 py-1.5 text-sm capitalize ${
                    have
                      ? "border-green-200 bg-green-50 text-green-900"
                      : "border-amber-200 bg-amber-50 text-amber-800"
                  }`}
                >
                  {have ? "✓ " : "+ "}
                  {item.name}
                </li>
              );
            })}
          </ul>
          {missing.length > 0 && (
            <p className="mt-2 text-sm text-gray-500">
              Items marked + are extra ingredients you'll need.
            </p>
          )}
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-gray-800">Instructions</h3>
          <ol className="list-decimal space-y-2 pl-6 text-gray-700">
            {recipe.instructions.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </div>

        <div className="flex flex-wrap gap-3 border-t border-gray-100 pt-5">
          <button
            type="button"
            onClick={onRegenerate}
            disabled={regenerating}
            className="flex items-center gap-2 rounded-xl border border-green-700 px-5 py-2.5 font-semibold text-green-800 hover:bg-green-50 disabled:opacity-60 cursor-pointer"
          >
            <FontAwesomeIcon icon={faRotateRight} spin={regenerating} />
            {regenerating ? "Cooking up..." : "Try another"}
          </button>

          {isAdmin && !saving && !savedRecipe && (
            <button
              type="button"
              onClick={() => setSaving(true)}
              className="flex items-center gap-2 rounded-xl bg-green-700 px-5 py-2.5 font-semibold text-white hover:bg-green-800 cursor-pointer"
            >
              <FontAwesomeIcon icon={faFloppyDisk} />
              Save to recipes
            </button>
          )}
        </div>

        {savedRecipe && (
          <p role="status" className="flex items-center gap-2 text-green-800">
            <FontAwesomeIcon icon={faCheck} />
            Saved "{savedRecipe.title}".
            <Link to={`/recipe/${savedRecipe._id}`} className="underline">
              View recipe
            </Link>
          </p>
        )}

        {isAdmin && saving && (
          <RecipeForm
            draftRecipe={recipe}
            onSaved={handleSaved}
            onCancel={() => setSaving(false)}
          />
        )}
      </div>
    </section>
  );
}
