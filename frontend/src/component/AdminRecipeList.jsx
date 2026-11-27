import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllRecipes, deleteRecipe } from "../../api/recipes";
import RecipeForm from "./RecipeForm";

export default function AdminRecipeList() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  const [editingRecipe, setEditingRecipe] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [actionError, setActionError] = useState("");
  const [actionErrorStatus, setActionErrorStatus] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadRecipes() {
      setLoading(true);
      setError("");

      try {
        const data = await getAllRecipes();

        if (!cancelled) {
          setRecipes(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Unable to load recipes.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadRecipes();

    return () => {
      cancelled = true;
    };
  }, [attempt]);

  function handleEdit(recipe) {
    setActionError("");
    setActionErrorStatus(null);
    setMessage("");
    setEditingRecipe(recipe);
  }

  function handleUpdated(updatedRecipe) {
    // Replace the edited recipe in the displayed list.
    setRecipes((current) =>
      current.map((recipe) =>
        recipe._id === updatedRecipe._id ? updatedRecipe : recipe,
      ),
    );

    setEditingRecipe(null);
    setMessage(`Updated "${updatedRecipe.title}".`);
  }

  async function handleDelete(recipe) {
    if (deletingId) return;

    const confirmed = window.confirm(
      `Delete "${recipe.title}"? This cannot be undone.`,
    );

    if (!confirmed) return;

    setDeletingId(recipe._id);
    setActionError("");
    setActionErrorStatus(null);
    setMessage("");

    try {
      await deleteRecipe(recipe._id);

      setRecipes((current) =>
        current.filter((item) => item._id !== recipe._id),
      );

      setMessage(`Deleted "${recipe.title}".`);
    } catch (err) {
      setActionError(err.message || "Unable to delete recipe.");
      setActionErrorStatus(err.status);
    } finally {
      setDeletingId(null);
    }
  }

  if (loading) {
    return <p role="status">Loading recipes...</p>;
  }

  if (error) {
    return (
      <div className="space-y-3">
        <p role="alert" className="text-red-700">
          {error}
        </p>

        <button
          type="button"
          onClick={() => setAttempt((value) => value + 1)}
          className="rounded-lg border border-green-700 px-4 py-2 text-green-800"
        >
          Try again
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
