// Cliente HTTP para la API de integracion numerica.
// En desarrollo Vite hace proxy /api -> http://localhost:8000

const BASE = import.meta.env.VITE_API_URL || "/api";

async function handle(response) {
  if (!response.ok) {
    let detail = `HTTP ${response.status}`;
    try {
      const data = await response.json();
      if (data?.detail) detail = data.detail;
    } catch {
      /* noop */
    }
    throw new Error(detail);
  }
  return response.json();
}

export async function calcular({ funcion, a, b, n, metodo }) {
  const res = await fetch(`${BASE}/calcular`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ funcion, a, b, n, metodo }),
  });
  return handle(res);
}

export async function comparar({ funcion, a, b, n }) {
  const res = await fetch(`${BASE}/comparar`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ funcion, a, b, n }),
  });
  return handle(res);
}

export async function listarMetodos() {
  const res = await fetch(`${BASE}/metodos`);
  return handle(res);
}
