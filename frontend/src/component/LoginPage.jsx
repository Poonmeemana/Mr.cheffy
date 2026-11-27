import { useState } from "react";
import { login } from "../../api/auth";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [user, setUser] = useState(null);

  const navigate = useNavigate();

  async function handleSubmit(event) {
    // Handle submission with JavaScript instead of reloading the page.
    event.preventDefault();

    if (loading) return;

    setLoading(true);
    setError("");
    setUser(null);

    try {
      // Call POST /auth/login through our API function.
      const account = await login(email, password);

      setUser(account);
      setPassword("");
      if (account.role === "admin") {
        navigate("/admin", { replace: true });
      }
    } catch (err) {
      setError(err.message || "Unable to log in.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-md px-4 py-12">
      <h1 className="mb-6 text-3xl font-bold text-green-800">Admin Login</h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-2xl border border-gray-200 bg-white p-6"
      >
        <div>
          <label htmlFor="email" className="mb-2 block font-medium">
            Email
          </label>

          <input
            id="email"
            name="email"
            type="email"
            autoComplete="username"
            required
            maxLength={254}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="w-full rounded-lg border border-gray-400 px-3 py-2 focus-visible:outline-2 focus-visible:outline-green-700"
          />
        </div>

        <div>
          <label htmlFor="password" className="mb-2 block font-medium">
            Password
          </label>

          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="w-full rounded-lg border border-gray-400 px-3 py-2 focus-visible:outline-2 focus-visible:outline-green-700"
          />
        </div>

        {error && (
          <p role="alert" className="text-red-700">
            {error}
          </p>
        )}

        <div role="status" className="text-green-800">
          {user && (
            <p>
              Logged in as {user.email}. Role: {user.role}.
              {user.role !== "admin" && " Admin access is not available."}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-green-700 px-4 py-3 font-semibold text-white hover:bg-green-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 disabled:opacity-60"
        >
          {loading ? "Logging in..." : "Log in"}
        </button>
      </form>
    </main>
  );
}
