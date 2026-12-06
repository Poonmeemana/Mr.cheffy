import { useState } from "react";
import { Link } from "react-router-dom";
import { useDeleteRecipe, useRecipes } from "../hooks/useRecipes";
import RecipeForm from "./RecipeForm";

export default function AdminRecipeList() {
  // TanStack Query จัดการ loading / error / retry / cache ให้
  const recipesQuery = useRecipes();
  const recipes = recipesQuery.data ?? [];

  const deleteMutation = useDeleteRecipe();
  // The id being deleted right now (null when nothing is being deleted).
  const deletingId = deleteMutation.isPending ? deleteMutation.variables : null;

  const [editingRecipe, setEditingRecipe] = useState(null);
  const [actionError, setActionError] = useState("");
  const [actionErrorStatus, setActionErrorStatus] = useState(null);
  const [message, setMessage] = useState("");

  function handleEdit(recipe) {
    setActionError("");
    setActionErrorStatus(null);
    setMessage("");
    setEditingRecipe(recipe);
  }

  function handleUpdated(updatedRecipe) {
    // RecipeForm's mutation already refreshed the list in the cache.
    setEditingRecipe(null);
    setMessage(`Updated "${updatedRecipe.title}".`);
  }

  async function handleDelete(recipe) {
    if (deletingId) return;

    const confirmed = window.confirm(
      `Delete "${recipe.title}"? This cannot be undone.`,
    );

    if (!confirmed) return;

    setActionError("");
    setActionErrorStatus(null);
    setMessage("");

    try {
      // On success the mutation refreshes the list automatically.
      await deleteMutation.mutateAsync(recipe._id);

      setMessage(`Deleted "${recipe.title}".`);
    } catch (err) {
      setActionError(err.message || "Unable to delete recipe.");
      setActionErrorStatus(err.status);
    }
  }

  if (recipesQuery.isPending) {
    return <p role="status">Loading recipes...</p>;
  }

  // Only block the screen when there is no data at all. If a background
  // refresh fails while we already have recipes, keep showing them.
  if (recipesQuery.isError && !recipesQuery.data) {
    return (
      <div className="space-y-3">
        <p role="alert" className="text-red-700">
          {recipesQuery.error.message}
        </p>

        <button
          type="button"
          onClick={() => recipesQuery.refetch()}
          disabled={recipesQuery.isFetching}
          className="rounded-lg border border-green-700 px-4 py-2 text-green-800 disabled:opacity-60"
        >
          {recipesQuery.isFetching ? "Trying..." : "Try again"}
        </button>
      </div>
    );
  }

  // Show the editing form instead of the table.
  if (editingRecipe) {
    return (
      <RecipeForm
        key={editingRecipe._id}
        initialRecipe={editingRecipe}
        onCancel={() => setEditingRecipe(null)}
        onSaved={handleUpdated}
      />
    );
  }

  return (
    <div className="space-y-3">
      {actionError && (
        <p role="alert" className="text-red-700">
          {actionError}
        </p>
      )}

      {actionErrorStatus === 401 && (
        <Link
          to="/admin/login"
          className="inline-block text-green-800 underline"
        >
          Log in again
        </Link>
      )}

      <p role="status" className="text-green-800">
        {message}
      </p>

      {recipes.length === 0 ? (
        <p>No recipes yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <caption className="pb-4 text-left font-semibold">
              Recipes ({recipes.length})
            </caption>

            <thead>
              <tr className="border-b border-gray-300">
                <th scope="col" className="p-3">
                  Name
                </th>
                <th scope="col" className="p-3">
                  Cooking time
                </th>
                <th scope="col" className="p-3">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {recipes.map((recipe) => (
                <tr key={recipe._id} className="border-b border-gray-200">
                  <th scope="row" className="p-3 font-medium">
                    {recipe.title}
                  </th>

                  <td className="p-3">{recipe.cookTime} minutes</td>

                  <td className="p-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <Link
                        to={`/recipe/${recipe._id}`}
                        aria-label={`View ${recipe.title}`}
                        className="text-green-800 underline"
                      >
                        View
                      </Link>

                      <button
                        type="button"
                        disabled={deletingId !== null}
                        onClick={() => handleEdit(recipe)}
                        aria-label={`Edit ${recipe.title}`}
                        className="rounded-lg border border-green-700 px-3 py-2 text-green-800 hover:bg-green-50 disabled:opacity-50"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        disabled={deletingId !== null}
                        onClick={() => handleDelete(recipe)}
                        aria-label={`Delete ${recipe.title}`}
                        className="rounded-lg border border-red-700 px-3 py-2 text-red-700 hover:bg-red-50 disabled:opacity-50"
                      >
                        {deletingId === recipe._id ? "Deleting..." : "Delete"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
