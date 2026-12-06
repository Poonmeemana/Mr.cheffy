import { useState } from "react";
import { Link } from "react-router-dom";
import { useCreateRecipe, useUpdateRecipe } from "../hooks/useRecipes";

const inputClass = "mt-1 w-full rounded-lg border border-gray-400 px-3 py-2";

export default function RecipeForm({
  initialRecipe = null,
  draftRecipe = null,
  onSaved,
  onCancel,
}) {
  const isEditing = initialRecipe !== null;

  // Values to pre-fill: the recipe being edited, or a draft (e.g. from AI)
  // that will be created as a new recipe.
  const source = initialRecipe ?? draftRecipe;

  // After a successful save these refresh the recipe lists in the cache.
  const createMutation = useCreateRecipe();
  const updateMutation = useUpdateRecipe();

  const [ingredients, setIngredients] = useState(() =>
    source
      ? source.ingredients.map((item) => ({
          name: item.name,
          weight: String(item.weight),
        }))
      : [{ name: "", weight: "" }],
  );

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [errorStatus, setErrorStatus] = useState(null);
  const [success, setSuccess] = useState("");

  function changeIngredient(index, field, value) {
    setIngredients((current) =>
      current.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item,
      ),
    );
  }

  function addIngredient() {
    setIngredients((current) => [...current, { name: "", weight: "" }]);
  }

  function removeIngredient(index) {
    setIngredients((current) =>
      current.filter((_, itemIndex) => itemIndex !== index),
    );
  }

  const totalWeight = ingredients.reduce(
    (sum, item) => sum + Number(item.weight || 0),
    0,
  );

  async function handleSubmit(event) {
    event.preventDefault();
    if (saving) return;

    setError("");
    setErrorStatus(null);
    setSuccess("");

    if (
      !Number.isFinite(totalWeight) ||
      Math.abs(totalWeight - 100) >= 0.000001
    ) {
      setError("Ingredient weights must total 100.");
      return;
    }

    const form = event.currentTarget;
    const fields = new FormData(form);

    const recipe = {
      title: fields.get("title").trim(),
      description: fields.get("description").trim(),
      image: fields.get("image").trim(),
      cookTime: Number(fields.get("cookTime")),
      ingredients: ingredients.map((item) => ({
        name: item.name.trim().toLowerCase(),
        weight: Number(item.weight),
      })),
      instructions: fields
        .get("instructions")
        .split("\n")
        .map((step) => step.trim())
        .filter(Boolean),
    };

    setSaving(true);

    let savedRecipe;

    try {
      // Update the existing recipe when initialRecipe is provided.
      savedRecipe = isEditing
        ? await updateMutation.mutateAsync({ id: initialRecipe._id, recipe })
        : await createMutation.mutateAsync(recipe);
    } catch (err) {
      setError(err.message || "Unable to save recipe.");
      setErrorStatus(err.status);
      return;
    } finally {
      setSaving(false);
    }

    // Clear the form only after creating a new recipe.
    if (!isEditing) {
      form.reset();
      setIngredients([{ name: "", weight: "" }]);
    }

    setSuccess(`${isEditing ? "Updated" : "Created"} "${savedRecipe.title}".`);

    onSaved?.(savedRecipe);
  }

  return (
    <section className="rounded-xl border border-gray-200 p-6">
      <h2 className="mb-4 text-xl font-semibold">
        {isEditing ? "Edit recipe" : "Create recipe"}
      </h2>

      <form onSubmit={handleSubmit}>
        <fieldset disabled={saving} className="space-y-4">
          <legend className="sr-only">Recipe details</legend>

          <label className="block">
            Title
            <input
              name="title"
              required
              defaultValue={source?.title ?? ""}
              className={inputClass}
            />
          </label>

          <label className="block">
            Description
            <textarea
              name="description"
              required
              rows={3}
              defaultValue={source?.description ?? ""}
              className={inputClass}
            />
          </label>

          <label className="block">
            Image URL
            <input
              name="image"
              type="url"
              required
              placeholder="https://..."
              defaultValue={source?.image ?? ""}
              className={inputClass}
            />
          </label>

          <label className="block">
            Cooking time (minutes)
            <input
              name="cookTime"
              type="number"
              min="1"
              step="1"
              required
              defaultValue={source?.cookTime ?? ""}
              className={inputClass}
            />
          </label>

          <fieldset className="space-y-3">
            <legend className="font-semibold">Ingredients</legend>

            <p className="text-sm text-gray-600">
              Weight means matching importance, not grams. Total must be 100.
            </p>

            {ingredients.map((item, index) => (
              <div key={index} className="flex flex-wrap items-end gap-3">
                <label className="min-w-0 flex-1">
                  Ingredient {index + 1}
                  <input
                    required
                    value={item.name}
                    onChange={(event) =>
                      changeIngredient(index, "name", event.target.value)
                    }
                    className={inputClass}
                  />
                </label>

                <label className="w-28">
                  Weight
                  <input
                    type="number"
                    min="0.01"
                    max="100"
                    step="0.01"
                    required
                    value={item.weight}
                    onChange={(event) =>
                      changeIngredient(index, "weight", event.target.value)
                    }
                    className={inputClass}
                  />
                </label>

                <button
                  type="button"
                  disabled={ingredients.length === 1}
                  onClick={() => removeIngredient(index)}
                  aria-label={`Remove ingredient ${index + 1}`}
                  className="px-3 py-2 text-red-700 underline disabled:opacity-40"
                >
                  Remove
                </button>
              </div>
            ))}

            <p>Total weight: {Number(totalWeight.toFixed(2))} / 100</p>

            <button
              type="button"
              onClick={addIngredient}
              className="rounded-lg border border-green-700 px-4 py-2 text-green-800"
            >
              Add ingredient
            </button>
          </fieldset>

          <label className="block">
            Instructions — one step per line
            <textarea
              name="instructions"
              required
              rows={5}
              defaultValue={source?.instructions.join("\n") ?? ""}
              className={inputClass}
            />
          </label>

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              className="rounded-lg bg-green-700 px-5 py-3 font-semibold text-white hover:bg-green-800 disabled:opacity-60"
            >
              {saving
                ? "Saving..."
                : isEditing
                  ? "Save changes"
                  : "Create recipe"}
            </button>

            {onCancel && (
              <button
                type="button"
                onClick={onCancel}
                className="rounded-lg border border-gray-400 px-5 py-3"
              >
                Cancel
              </button>
            )}
          </div>
        </fieldset>

        {error && (
          <p role="alert" className="mt-4 text-red-700">
            {error}
          </p>
        )}

        {errorStatus === 401 && (
          <Link
            to="/admin/login"
            className="mt-2 inline-block text-green-800 underline"
          >
            Log in again
          </Link>
        )}

        <p role="status" className="mt-4 text-green-800">
          {success}
        </p>
      </form>
    </section>
  );
}
