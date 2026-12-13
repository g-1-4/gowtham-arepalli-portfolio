import { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { FiArrowUp } from "react-icons/fi";
import Background from "./components/Background";
import LandingPage from "./pages/LandingPage";
import NotFoundPage from "./pages/NotFoundPage";
import ProjectsPage from "./pages/ProjectsPage";
import ResumePage from "./pages/ResumePage";
import { themes } from "./components/ThemeSwitcher/ThemeSwitcher";

const createCursor = (svg, hotspot, fallback) =>
  `url("data:image/svg+xml,${encodeURIComponent(svg)}") ${hotspot}, ${fallback}`;

const createThemeCursors = (color) => ({
  "--pixel-cursor-normal": createCursor(
    `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="28" viewBox="0 0 24 28" shape-rendering="crispEdges"><path d="M2 1 22 16h-9l4 9-5 2-4-9-6 6z" fill="${color}"/><path d="M4 5 17 14h-7l4 9-1 1-4-10-5 5z" fill="#FFFFFF"/></svg>`,
    "2 1",
    "auto",
  ),
  "--pixel-cursor-pointer": createCursor(
    `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="28" viewBox="0 0 24 28" shape-rendering="crispEdges"><defs><filter id="g" x="-60%" y="-40%" width="220%" height="200%"><feGaussianBlur stdDeviation="1.4"/></filter></defs><path d="M8 1h4v12h1v-3h4v4h1v-2h3v4h1v-1h1v5h-2v3h-2v2H10l-2-2v-3H6l-3-3v-3h3l2 2z" fill="${color}" opacity=".65" filter="url(#g)"/><path d="M8 1h4v12h1v-3h4v4h1v-2h3v4h1v-1h1v5h-2v3h-2v2H10l-2-2v-3H6l-3-3v-3h3l2 2z" fill="${color}" stroke="#073642" stroke-linejoin="miter" stroke-width="1.5"/><path d="M9 3v8h1V3z" fill="#D9FBFF"/></svg>`,
    "9 1",
    "pointer",
  ),
  "--pixel-cursor-disabled": createCursor(
    `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" shape-rendering="crispEdges"><circle cx="12" cy="12" r="9" fill="#09090B" stroke="${color}" stroke-width="2"/><path d="m6 6 12 12" stroke="#FFFFFF" stroke-width="2"/></svg>`,
    "12 12",
    "not-allowed",
  ),
  "--pixel-cursor-text": createCursor(
    `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="22" viewBox="0 0 14 22" shape-rendering="crispEdges"><path d="M3 1h8v2H9v6h1v4H9v6h2v2H3v-2h2v-6H4V9h1V3H3z" fill="${color}"/><path d="M5 3h4v6H8v4h1v6H5v-6h1V9H5z" fill="#FFFFFF"/></svg>`,
    "6 10",
    "text",
  ),
});

function App() {
  const [activeTheme, setActiveTheme] = useState("crimson");
  const [showScrollTop, setShowScrollTop] = useState(false);
  const location = useLocation();
  const themeColor =
    themes.find((theme) => theme.id === activeTheme)?.color ?? "#00C8FF";
  const themeName =
    themes.find((theme) => theme.id === activeTheme)?.name ?? "Theme";

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [location.pathname]);

  useEffect(() => {
    const updateScrollTopVisibility = () => {
      setShowScrollTop(window.scrollY > 320);
    };

    updateScrollTopVisibility();
    window.addEventListener("scroll", updateScrollTopVisibility, {
      passive: true,
    });

    return () =>
      window.removeEventListener("scroll", updateScrollTopVisibility);
  }, []);

  return (
    <div
      className="relative isolate min-h-screen bg-[#09090B] text-white overflow-hidden"
      style={{
        "--theme-color": themeColor,
        "--theme-name": themeName,
        ...createThemeCursors(themeColor),
      }}
    >
      <Background />
      <main className="relative z-10 mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
        <Routes>
          <Route
            path="/"
            element={
              <LandingPage
                activeTheme={activeTheme}
                themeColor={themeColor}
                onThemeChange={setActiveTheme}
              />
            }
          />
          <Route
            path="/projects"
            element={<ProjectsPage themeColor={themeColor} />}
          />
          <Route path="/resume" element={<ResumePage themeColor={themeColor} />} />
          <Route path="*" element={<NotFoundPage themeColor={themeColor} />} />
        </Routes>
        {showScrollTop && (
          <button
            type="button"
            aria-label="Scroll to top"
            title="Scroll to top"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-[10.8px] border-2 border-[var(--theme-color)] bg-[#09090B] text-white shadow-[2.7px_2.7px_0_var(--theme-color)] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--theme-color)]"
          >
            <FiArrowUp aria-hidden="true" size={18} />
          </button>
        )}
      </main>
    </div>
  );
}

export default App;
