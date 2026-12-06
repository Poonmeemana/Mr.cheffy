const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";
const API_BASE = `${BASE_URL.replace(/\/$/, "")}/recipes`;

// One place for fetch + error handling.
// On failure it THROWS an Error with `status` (0 = server unreachable),
// so TanStack Query can tell "no data" apart from "something broke".
async function request(url, options = {}, fallbackMessage = "Request failed.") {
  let response;

  try {
    response = await fetch(url, options);
  } catch {
    const error = new Error(
      "Cannot reach the server. Please check your connection and try again.",
    );
    error.status = 0;
    throw error;
  }

  // Some error responses may not contain JSON.
  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const error = new Error(data?.message || fallbackMessage);
    error.status = response.status;
    throw error;
  }

  return data;
}

function jsonRequest(method, body, { withCredentials = false } = {}) {
  return {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    ...(withCredentials && { credentials: "include" }),
  };
}

// ดึงสูตรอาหารทั้งหมด
export function getAllRecipes() {
  return request(API_BASE, {}, "Unable to load recipes.");
}

// ดึงสูตรอาหารทีเดียวด้วย id (ใช้ตอนเปิดหน้า RecipePage)
// Returns null when the recipe does not exist (404); other errors are thrown.
export async function getRecipeById(id) {
  try {
    return await request(
      `${API_BASE}/${encodeURIComponent(id)}`,
      {},
      "Unable to load the recipe.",
    );
  } catch (error) {
    if (error.status === 404) return null;
    throw error;
  }
}

// ส่งวัตถุดิบทั้งหมดไปหาสูตรที่ match (ใช้ตอนกดปุ่ม Find Recipe หน้าแรก)
export function findMatchingRecipe(ingredients) {
  return request(
    `${API_BASE}/match`,
    jsonRequest("POST", { ingredients }),
    "Unable to search recipes.",
  );
}

// คำนวณ score/missing ของสูตรเดียว (ใช้ในหน้า RecipePage)
export function matchRecipe(id, ingredients) {
  return request(
    `${API_BASE}/match/${encodeURIComponent(id)}`,
    jsonRequest("POST", { ingredients }),
    "Unable to calculate the match.",
  );
}

// ให้ AI คิดเมนูจากวัตถุดิบ (ไม่บันทึกลงฐานข้อมูล)
// Returns { recipe, imageCredit, score, missing }.
export function generateRecipe(ingredients) {
  return request(
    `${API_BASE}/generate`,
    jsonRequest("POST", { ingredients }),
    "Unable to generate a recipe.",
  );
}

// สร้างเมนูอาหาร
export function createRecipe(recipe) {
  return request(
    API_BASE,
    jsonRequest("POST", recipe, { withCredentials: true }),
    "Unable to create recipe.",
  );
}

// อัปเดตเมนูอาหาร
export function updateRecipe(id, recipe) {
  return request(
    `${API_BASE}/${encodeURIComponent(id)}`,
    jsonRequest("PATCH", recipe, { withCredentials: true }),
    "Unable to update recipe.",
  );
}

// ลบเมนูอาหาร
export function deleteRecipe(id) {
  return request(
    `${API_BASE}/${encodeURIComponent(id)}`,
    { method: "DELETE", credentials: "include" },
    "Unable to delete recipe.",
  );
}
