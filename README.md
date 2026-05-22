# NumIntegrate · Simulador de Integración Numérica

Proyecto de fin de curso de Métodos Numéricos. Calcula integrales definidas
mediante **5 métodos** (Trapezoidal, Boole, Simpson 3/8, Simpson 1/3 y Simpson
Abierto), compara su precisión contra el valor analítico real obtenido con
SymPy, y los visualiza en una interfaz tipo dashboard moderno.

```
trabajo-final/
├─ backend/        # FastAPI + SymPy
└─ frontend/       # React + Vite + Tailwind + Recharts + KaTeX
```

---

## 1) Backend (FastAPI)

### Instalación

```bash
cd backend
python -m venv .venv
# Windows
.venv\Scripts\activate
# Linux/macOS
# source .venv/bin/activate
pip install -r requirements.txt
```

### Ejecutar

```bash
uvicorn main:app --reload --port 8000
```

Docs interactivas en <http://localhost:8000/docs>.

### Endpoints

| Método | Ruta         | Descripción                                                  |
|--------|--------------|--------------------------------------------------------------|
| GET    | `/`          | Healthcheck                                                  |
| GET    | `/metodos`   | Lista los 5 métodos disponibles                              |
| POST   | `/calcular`  | Calcula la integral con un método específico                 |
| POST   | `/comparar`  | Ejecuta los 5 métodos sobre la misma función                 |

Ejemplo de payload para `/calcular`:

```json
{
  "funcion": "sin(x)",
  "a": 0,
  "b": 3.14159265,
  "n": 10,
  "metodo": "trapezoidal"
}
```

Métodos válidos: `trapezoidal`, `boole`, `simpson_3_8`, `simpson_1_3`,
`simpson_abierto`.

---

## 2) Frontend (React + Vite)

### Instalación

```bash
cd frontend
npm install
```

### Ejecutar en desarrollo

```bash
npm run dev
```

La app vive en <http://localhost:5173>. Vite redirige `/api/*` al backend en el
puerto 8000 (configurado en [vite.config.js](frontend/vite.config.js)).

### Vistas

- **Inicio** — Hero con propuesta de valor y vista previa.
- **Simulador** — Panel de control + resultado destacado + curva + paso a paso.
- **Comparativa** — Tabla con los 5 métodos resaltando el de menor error.
- **Teoría** — Acordeones con las fórmulas renderizadas en KaTeX.

---

## 3) Notas matemáticas

- El **valor real** se calcula con `sympy.integrate` (cuando es posible) y se
  usa como referencia para el error porcentual:

  ```
  Error % = |(Real − Aproximado) / Real| × 100
  ```
- En **Boole, Simpson 3/8 y Simpson 1/3** el número de nodos es fijo (5, 4, 3
  respectivamente); `n` se ignora en esos casos.
- En **Simpson Abierto** se exige `n` par. Si no lo es, el backend responde
  **HTTP 400** con un mensaje claro.
- Las expresiones se parsean con `sympy.parsing.sympy_parser.parse_expr` con un
  diccionario controlado (`sin`, `cos`, `exp`, `log`, `sqrt`, `pi`, `e`, …).
  No se usa `eval` en ningún momento → seguridad garantizada.

---

## 4) Stack

| Capa     | Tecnología                                              |
|----------|---------------------------------------------------------|
| Backend  | Python 3.11+, FastAPI, SymPy, Pydantic, Uvicorn         |
| Frontend | React 18, Vite, Tailwind CSS, Recharts, react-katex     |

---

## 5) Despliegue en producción

El proyecto está preparado para deploy gratuito en **Render** (backend) +
**Vercel** (frontend).

### 5.1 Backend en Render

Hay un [`render.yaml`](render.yaml) en la raíz que define el servicio
completo — solo necesitas un repo en GitHub:

1. Sube el proyecto a GitHub.
2. Entra a <https://render.com> → **New** → **Blueprint** → conecta el repo.
3. Render detecta `render.yaml` y crea el servicio `numintegrate-api`.
4. Espera 3–5 minutos al primer build. Te dará una URL tipo
   `https://numintegrate-api.onrender.com`.

**Importante:** el plan free duerme tras 15 min de inactividad, así que el
primer request tras dormir tarda ~30 segundos. Para una demo en vivo, abre
la URL un minuto antes para "calentarla".

#### Configuración alternativa (manual)
Si prefieres no usar el blueprint:

| Campo            | Valor                                                  |
|------------------|--------------------------------------------------------|
| Root Directory   | `backend`                                              |
| Runtime          | Python 3.11                                            |
| Build Command    | `pip install -r requirements.txt`                      |
| Start Command    | `uvicorn main:app --host 0.0.0.0 --port $PORT`         |
| Env: CORS_ORIGINS | URL del frontend (ej: `https://numintegrate.vercel.app`) |

### 5.2 Frontend en Vercel

1. Entra a <https://vercel.com> → **Add New** → **Project** → conecta el repo.
2. Configura:
   - **Root Directory**: `frontend`
   - **Framework**: Vite (se detecta solo)
   - **Environment Variables**: añade `VITE_API_URL` con la URL del backend
     en Render (ej: `https://numintegrate-api.onrender.com`).
3. Click en **Deploy**. En ~1 minuto te da la URL final (ej:
   `https://numintegrate.vercel.app`).

### 5.3 Actualizar CORS

Una vez tengas la URL final del frontend, vuelve a Render y actualiza la
variable `CORS_ORIGINS` con ella (puedes poner varias separadas por coma).

```
CORS_ORIGINS=https://numintegrate.vercel.app,https://numintegrate-preview.vercel.app
```

### 5.4 Variables de entorno

| Lado     | Variable        | Valor                                    |
|----------|-----------------|------------------------------------------|
| Backend  | `CORS_ORIGINS`  | URLs del frontend separadas por coma     |
| Backend  | `PYTHON_VERSION`| `3.11.9` (lo pone `runtime.txt`)         |
| Frontend | `VITE_API_URL`  | URL pública del backend                  |

Plantilla en [`frontend/.env.example`](frontend/.env.example).

---

## 6) ¿Qué podría faltar para una presentación de feria?

Algunas extensiones recomendadas (no incluidas, pero el código está preparado):

1. **Dockerfile / docker-compose** para levantar todo con un solo comando.
2. **Tests unitarios** del backend (`pytest`) — útil para mostrar rigor.
3. **Exportar resultados** a PDF/CSV desde el dashboard.
4. **Más métodos** (Romberg, cuadratura de Gauss) como bonus.
5. **Historial de cálculos** en `localStorage` para demos rápidas.
6. **Animación de las particiones** sobre la curva (slider de n en tiempo real).

Si quieres que agregue alguna, dilo y la implemento.
