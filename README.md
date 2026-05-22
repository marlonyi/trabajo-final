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

## 5) ¿Qué podría faltar para una presentación de feria?

Algunas extensiones recomendadas (no incluidas, pero el código está preparado):

1. **Dockerfile / docker-compose** para levantar todo con un solo comando.
2. **Tests unitarios** del backend (`pytest`) — útil para mostrar rigor.
3. **Exportar resultados** a PDF/CSV desde el dashboard.
4. **Más métodos** (Romberg, cuadratura de Gauss) como bonus.
5. **Historial de cálculos** en `localStorage` para demos rápidas.
6. **Animación de las particiones** sobre la curva (slider de n en tiempo real).

Si quieres que agregue alguna, dilo y la implemento.
