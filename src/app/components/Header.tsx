import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

import { sections } from "../../data/links";

/** Retorna a seção que está no meio da tela. */
function useActiveSection() {
  const [active, setActive] = useState(sections[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );

    // "Contato" fica dentro de "Sobre", então só as <section> contam como seção atual.
    sections.forEach(({ id }) => {
      const element = document.querySelector(`section#${id}`);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return active;
}

/** Menu em formato de pílula, flutuando no centro do topo. */
export function Header() {
  const active = useActiveSection();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center pt-7 lg:pt-9">
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="absolute inset-x-0 top-0 h-0.5 origin-left bg-highlight"
      />

      <motion.nav
        aria-label="Principal"
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-auto rounded-full bg-ink/50 bg-linear-to-b from-white/10 to-white/10 p-1.5 shadow-[0_8px_30px_rgba(8,11,26,0.3)] backdrop-blur-xl backdrop-saturate-150"
      >
        <ul className="flex sm:gap-1">
          {sections.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                className="relative block rounded-full px-2.5 pb-2 pt-2.5 text-[15px] leading-none text-white transition-colors hover:text-soft sm:px-6 sm:pb-2.5 sm:pt-3 sm:text-[17px]"
              >
                {active === id && (
                  <motion.span
                    layoutId="active-section"
                    className="absolute inset-0 rounded-full bg-white/16"
                    transition={{ type: "spring", stiffness: 350, damping: 32 }}
                  />
                )}
                <span className="relative">{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </motion.nav>
    </header>
  );
}
