import { useEffect, useRef, useState } from "react";
import { useTheme, THEME_META } from "../theme/ThemeContext";

export default function ThemeSwitcher() {
  const { theme, setTheme, themes } = useTheme();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function onClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm font-medium border transition"
        style={{
          background: "var(--bg-elevated)",
          borderColor: "var(--border-strong)",
          color: "var(--text-primary)",
        }}
        title="Cambiar tema"
        aria-label="Cambiar tema"
      >
        <span className="text-base leading-none">
          {THEME_META[theme].icon}
        </span>
        <span className="hidden sm:inline">{THEME_META[theme].label}</span>
        <svg
          className={`w-3 h-3 transition-transform ${open ? "rotate-180" : ""}`}
          viewBox="0 0 12 12"
          fill="currentColor"
          aria-hidden
        >
          <path d="M6 8L1.5 3.5h9z" />
        </svg>
      </button>

      {open && (
        <div
          className="absolute right-0 mt-2 w-56 rounded-xl border shadow-2xl overflow-hidden z-50"
          style={{
            background: "var(--bg-elevated)",
            borderColor: "var(--border-strong)",
          }}
        >
          <div
            className="px-3 py-2 text-[10px] uppercase tracking-widest font-bold"
            style={{ color: "var(--text-muted)" }}
          >
            Tema visual
          </div>
          {themes.map((t) => {
            const meta = THEME_META[t];
            const active = t === theme;
            return (
              <button
                key={t}
                type="button"
                onClick={() => {
                  setTheme(t);
                  setOpen(false);
                }}
                className="w-full flex items-center gap-3 px-3 py-2.5 text-left transition"
                style={{
                  background: active ? "var(--accent-bg)" : "transparent",
                  color: "var(--text-primary)",
                }}
              >
                <span className="text-xl">{meta.icon}</span>
                <span className="flex-1">
                  <span
                    className="block text-sm font-semibold"
                    style={{
                      color: active ? "var(--accent-light)" : "var(--text-primary)",
                    }}
                  >
                    {meta.label}
                  </span>
                  <span
                    className="block text-[11px]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {meta.desc}
                  </span>
                </span>
                {active && (
                  <span
                    className="text-base"
                    style={{ color: "var(--accent-light)" }}
                  >
                    ✓
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
