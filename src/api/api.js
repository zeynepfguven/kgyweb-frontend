// src/api/api.js

const API_BASE_URL = "https://localhost:7086/api";

// GET isteği
export async function getData(endpoint) {
  const res = await fetch(`${API_BASE_URL}/${endpoint}`);
  if (!res.ok) throw new Error("Veri alınamadı");
  return await res.json();
}

// POST isteği
export async function postData(endpoint, data) {
  const res = await fetch(`${API_BASE_URL}/${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("POST hatası");
  return await res.json();
}

// 🔍 Arama isteği (GET, query string ile)
export async function searchData(query) {
  const res = await fetch(`${API_BASE_URL}/search?query=${encodeURIComponent(query)}`);
  if (!res.ok) throw new Error("Arama sonuçları alınamadı");
  return await res.json();
}
export async function getCompanyHistory() {
  const res = await fetch("https://localhost:7086/api/CompanyHistory");
  if (!res.ok) throw new Error("Tarihçe verisi alınamadı.");
  return await res.json();
}
export async function getBoardMembers() {
  const res = await fetch("https://localhost:7086/api/BoardMember");
  if (!res.ok) throw new Error("Veri alınamadı");
  return await res.json();
}
