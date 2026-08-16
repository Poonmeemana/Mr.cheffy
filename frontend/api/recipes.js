const API_BASE = "http://localhost:3000/recipes";

// ดึงสูตรอาหารทีเดียวด้วย id (ใช้ตอนเปิดหน้า RecipePage)
export async function getRecipeById(id) {
    const res = await fetch(`${API_BASE}/${id}`);
    if (!res.ok) return null;
    return res.json();
}

// ส่งวัตถุดิบทั้งหมดไปหาสูตรที่ match (ใช้ตอนกดปุ่ม Find Recipe หน้าแรก)
export async function findMatchingRecipe(ingredients) {
    const res = await fetch(`${API_BASE}/match`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ingredients }),
    });
    if (!res.ok) return [];
    return res.json();
}

// คำนวณ score/missing ของสูตรเดียว (ใช้ในหน้า RecipePage)
export async function matchRecipe(id, ingredients) {
    const res = await fetch(`${API_BASE}/match/${id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ingredients }),
    });
    if (!res.ok) return { score: 0, missing: [] };
    return res.json();
}