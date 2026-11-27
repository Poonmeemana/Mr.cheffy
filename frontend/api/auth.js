const BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:3000"
).replace(/\/$/, "");

// Log in and let the browser store the session cookie.
export async function login(email, password) {
  const response = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to log in.");
  }

  return data.user;
}

// Find the account associated with the browser's session.
export async function getCurrentUser() {
  const response = await fetch(`${BASE_URL}/auth/me`, {
    credentials: "include",
    cache: "no-store",
  });

  // Not logged in is an expected state.
  if (response.status === 401) {
    return null;
  }

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to check login status.");
  }

  return data.user;
}

// End the browser's login session.
export async function logout() {
  const response = await fetch(`${BASE_URL}/auth/logout`, {
    method: "POST",
    credentials: "include",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to log out.");
  }
}
