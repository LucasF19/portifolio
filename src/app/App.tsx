import { useState } from "react";
import { MotionConfig } from "framer-motion";

import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { About } from "./sections/About";
import { Hero } from "./sections/Hero";
import { Projects } from "./sections/Projects";
import type { Theme } from "./theme";

export default function App() {
  const [theme, setTheme] = useState<Theme>("professional");

  return (
    <MotionConfig reducedMotion="user">
      <div data-theme={theme} className="overflow-x-clip bg-ink">
        <Header />
        <main>
          <Hero
            theme={theme}
            onToggleTheme={() => setTheme(theme === "personal" ? "professional" : "personal")}
          />
          <About theme={theme} />
          <Projects theme={theme} />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
