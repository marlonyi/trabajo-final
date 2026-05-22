import { useEffect, useState } from "react";
import ThemeSwitcher from "./ThemeSwitcher";
import IntegralIcon from "./IntegralIcon";

const TABS = [
  { id: "landing", label: "Inicio", icon: "🏠" },
  { id: "simulador", label: "Simulador", icon: "🧮" },
  { id: "comparar", label: "Comparativa", icon: "⚖" },
  { id: "teoria", label: "Teoría", icon: "📐" },
  { id: "tutorial", label: "Tutorial", icon: "🎓" },
];

export default function Navbar({ view, setView }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function go(id) {
    setView(id);
    setMobileOpen(false);
  }

  return (
    <header
      className="sticky top-0 z-40 backdrop-blur-md border-b transition"
      style={{
        background: scrolled ? "var(--bg-base)" : "var(--bg-card)",
        borderColor: "var(--border)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
        {/* Logo */}
        <button
          onClick={() => go("landing")}
          className="flex items-center gap-2 group shrink-0"
        >
          <span className="group-hover:scale-110 transition inline-block">
            <IntegralIcon size={36} />
          </span>
          <div className="text-left">
            <div
              className="font-bold tracking-tight text-base sm:text-lg leading-none h-display"
              style={{ color: "var(--text-primary)" }}
            >
              NumIntegrate
            </div>
            <div
              className="text-[10px] uppercase tracking-widest"
              style={{ color: "var(--text-muted)" }}
            >
              Métodos · Cálculo numérico
            </div>
          </div>
        </button>

        {/* Tabs desktop */}
        <nav className="hidden lg:flex items-center gap-1">
          {TABS.map((t) => {
            const active = view === t.id;
            return (
              <button
                key={t.id}
                onClick={() => go(t.id)}
                className="px-3 py-2 rounded-lg text-sm font-medium transition flex items-center gap-1.5"
                style={{
                  background: active ? "var(--accent-bg)" : "transparent",
                  color: active ? "var(--accent-light)" : "var(--text-secondary)",
                  boxShadow: active
                    ? "inset 0 0 0 1px var(--accent-ring)"
                    : "none",
                }}
              >
                <span className="text-xs opacity-80">{t.icon}</span>
                {t.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeSwitcher />
          {/* Hamburguesa mobile */}
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="lg:hidden w-10 h-10 rounded-lg flex items-center justify-center border"
            style={{
              background: "var(--bg-elevated)",
              borderColor: "var(--border-strong)",
              color: "var(--text-primary)",
            }}
            aria-label="Menu"
            aria-expanded={mobileOpen}
          >
            <svg
              className="w-5 h-5"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              {mobileOpen ? (
                <path d="M5 5l10 10M15 5L5 15" strokeLinecap="round" />
              ) : (
                <path d="M3 6h14M3 10h14M3 14h14" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      {mobileOpen && (
        <nav
          className="lg:hidden border-t"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="max-w-7xl mx-auto px-4 py-2 grid grid-cols-2 sm:grid-cols-3 gap-1.5">
            {TABS.map((t) => {
              const active = view === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => go(t.id)}
                  className="px-3 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2 transition"
                  style={{
                    background: active ? "var(--accent-bg)" : "var(--bg-elevated)",
                    color: active
                      ? "var(--accent-light)"
                      : "var(--text-secondary)",
                    border: `1px solid ${
                      active ? "var(--accent-ring)" : "var(--border)"
                    }`,
                  }}
                >
                  <span>{t.icon}</span>
                  {t.label}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
