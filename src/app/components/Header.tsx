import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";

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

export function Header() {
  const active = useActiveSection();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  useEffect(() => scrollY.on("change", (y) => setIsScrolled(y > 40)), [scrollY]);

  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        isScrolled || isOpen ? "bg-ink/90 backdrop-blur-md" : ""
      }`}
    >
      <nav aria-label="Principal" className="flex h-16 items-center px-5 lg:px-9">
        <ul className="hidden gap-10 md:flex lg:gap-14">
          {sections.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                className="relative block py-2 text-[19px] font-light text-white transition-colors hover:text-soft"
              >
                {label}
                {active === id && (
                  <motion.span
                    layoutId="active-section"
                    className="absolute inset-x-0 bottom-0.5 h-0.5 rounded-full bg-soft"
                    transition={{ type: "spring", stiffness: 350, damping: 32 }}
                  />
                )}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
          className="-mr-2 ml-auto p-2 text-white md:hidden"
        >
          {isOpen ? <HiOutlineX className="size-7" /> : <HiOutlineMenu className="size-7" />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.ul
            // Não animar height "auto": a medição do Framer Motion cancela a rolagem até a seção.
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-full bg-ink/95 px-5 pb-3 md:hidden"
          >
            {sections.map(({ id, label }) => (
              <li key={id} className="border-t border-white/10">
                <a
                  href={`#${id}`}
                  onClick={() => setIsOpen(false)}
                  className={`block py-4 text-lg ${active === id ? "text-soft" : "text-white"}`}
                >
                  {label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>

      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-soft"
      />
    </header>
  );
}
