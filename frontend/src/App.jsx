import { useState } from "react";
import { ThemeProvider } from "./theme/ThemeContext";
import Navbar from "./components/Navbar";
import Landing from "./components/Landing";
import Dashboard from "./components/Dashboard";
import ComparisonView from "./components/ComparisonView";
import MethodsTheory from "./components/MethodsTheory";
import Tutorial from "./components/Tutorial";
import MathBackground from "./components/MathBackground";

export default function App() {
  const [view, setView] = useState("landing");

  return (
    <ThemeProvider>
      <div className="min-h-full flex flex-col relative">
        <MathBackground />
        <div className="relative z-10 flex flex-col min-h-full">
          <Navbar view={view} setView={setView} />
          <main className="flex-1">
            <div key={view} className="view-fade">
              {view === "landing" && <Landing setView={setView} />}
              {view === "simulador" && <Dashboard />}
              {view === "comparar" && <ComparisonView />}
              {view === "teoria" && <MethodsTheory />}
              {view === "tutorial" && <Tutorial setView={setView} />}
            </div>
          </main>
          <footer
            className="border-t py-6 text-xs text-center"
            style={{
              borderColor: "var(--border)",
              color: "var(--text-muted)",
            }}
          >
            © {new Date().getFullYear()}{" "}
            <span
              className="font-semibold"
              style={{ color: "var(--text-secondary)" }}
            >
              Marlon Yi Arnedo
            </span>
            . Todos los derechos reservados.
          </footer>
        </div>
      </div>
    </ThemeProvider>
  );
}
