import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getCurrentUser, logout } from "../../api/auth";
import AdminRecipeList from "./AdminRecipeList";
import RecipeForm from "./RecipeForm";

export default function AdminPage() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);
  const [error, setError] = useState("");
  const [creating, setCreating] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function checkSession() {
      try {
        const account = await getCurrentUser();

        if (cancelled) return;

        if (!account) {
          navigate("/admin/login", { replace: true });
          return;
        }

        setUser(account);
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Unable to check your session.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    checkSession();

    return () => {
      cancelled = true;
    };
  }, [navigate]);

  async function handleLogout() {
    if (loggingOut) return;

    setLoggingOut(true);
    setError("");

    try {
      await logout();
      navigate("/admin/login", { replace: true });
    } catch (err) {
      setError(err.message || "Unable to log out.");
    } finally {
      setLoggingOut(false);
    }
  }

  function handleCreated(recipe) {
    setMessage(`Created "${recipe.title}".`);
    setCreating(false);
  }

  if (loading) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-12">
        <p role="status">Checking your session...</p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl space-y-6 px-4 py-12">
      <h1 className="text-3xl font-bold text-green-800">Admin Dashboard</h1>

      {error && (
        <p role="alert" className="text-red-700">
          {error}
        </p>
      )}

      {!user && (
        <Link to="/admin/login" className="text-green-800 underline">
          Go to Login
        </Link>
      )}

      {user && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p>Signed in as {user.email}</p>

            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="rounded-lg border border-green-700 px-4 py-2 text-green-800 hover:bg-green-50 disabled:opacity-60"
            >
              {loggingOut ? "Logging out..." : "Log out"}
            </button>
          </div>

          {user.role === "admin" ? (
            <>
              <p role="status" className="text-green-800">
                {message}
              </p>

              {creating ? (
                <RecipeForm
                  onSaved={handleCreated}
                  onCancel={() => setCreating(false)}
                />
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setMessage("");
                      setCreating(true);
                    }}
                    className="rounded-lg bg-green-700 px-5 py-3 font-semibold text-white hover:bg-green-800"
                  >
                    Add recipe
                  </button>

                  <section className="space-y-4 rounded-xl border border-gray-200 p-6">
                    <h2 className="text-xl font-semibold">Recipe management</h2>

                    <AdminRecipeList />
                  </section>
                </>
              )}
            </>
          ) : (
            <p role="alert" className="text-red-700">
              Admin access required.
            </p>
          )}
        </>
      )}
    </main>
  );
}
