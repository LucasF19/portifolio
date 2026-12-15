import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

import heroPersonalSmall from "../../assets/images/backgrounds/hero-personal-small.webp";
import heroPersonal from "../../assets/images/backgrounds/hero-personal.webp";
import heroProfessional from "../../assets/images/backgrounds/hero-professional.webp";
import { links } from "../../data/links";
import { ParticleField } from "../components/ParticleField";
import { ResumeLink } from "../components/ResumeLink";
import { ThemeToggle } from "../components/ThemeToggle";
import type { Theme } from "../theme";

const ease = [0.22, 1, 0.36, 1] as const;
const titleLines = ["OLÁ, SEJA", "BEM-VINDO"];

const socialLinks = [
  { label: "GitHub", href: links.github, icon: FaGithub },
  { label: "LinkedIn", href: links.linkedin, icon: FaLinkedinIn },
];

type HeroProps = {
  theme: Theme;
  onToggleTheme: () => void;
};

export function Hero({ theme, onToggleTheme }: HeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const isPersonal = theme === "personal";
  const backgroundClass =
    "absolute inset-0 size-full object-cover transition-opacity duration-700 ease-in-out";

  return (
    <section ref={ref} id="home" className="relative h-svh min-h-[620px] overflow-hidden">
      <motion.div className="absolute inset-0" style={{ y: reduceMotion ? 0 : backgroundY }}>
        <img
          src={heroProfessional}
          alt=""
          fetchPriority="high"
          className={`${backgroundClass} object-top ${isPersonal ? "opacity-0" : "opacity-100"}`}
        />
        <img
          src={heroPersonal}
          srcSet={`${heroPersonalSmall} 1200w, ${heroPersonal} 2200w`}
          sizes="100vw"
          alt=""
          fetchPriority="low"
          className={`${backgroundClass} object-bottom ${isPersonal ? "opacity-100" : "opacity-0"}`}
        />
        <ParticleField theme={theme} />
      </motion.div>

      <motion.div
        aria-hidden
        initial={{ x: "-100%" }}
        animate={{ x: 0 }}
        transition={{ duration: 1.1, ease }}
        className="absolute inset-y-0 left-0 w-full bg-overlay backdrop-blur-[2px] transition-colors duration-700 lg:w-3/4 lg:[clip-path:polygon(0_0,75%_0,45%_100%,0_100%)]"
      />

      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative flex h-full flex-col justify-between px-5 pb-8 pt-20 lg:px-9 lg:pt-7"
      >
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="lg:self-end lg:text-end"
        >
          <p className="text-4xl font-semibold tracking-wide text-white text-shadow-lg">Lucas Maia</p>
          <p className="text-xl font-light tracking-wider text-white text-shadow-lg">
            Desenvolvedor full stack
          </p>
          <div className="mt-4 flex gap-3 lg:justify-end">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex size-11 items-center justify-center rounded-full bg-primary text-white transition duration-300 hover:scale-110 hover:bg-white hover:text-primary"
              >
                <Icon aria-hidden className="size-5" />
              </a>
            ))}
          </div>
        </motion.div>

        <div className="max-w-[435px] text-white">
          <h1 className="mb-3 text-[clamp(2rem,9vw,2.8rem)] font-bold leading-[1.1] tracking-[0.2em] text-shadow-lg">
            <span className="sr-only">Olá, seja bem-vindo</span>
            {titleLines.map((line, lineIndex) => (
              <span key={line} aria-hidden className="block overflow-hidden whitespace-nowrap pt-1">
                {[...line].map((letter, index) => (
                  <motion.span
                    key={index}
                    initial={{ y: "120%" }}
                    animate={{ y: 0 }}
                    transition={{
                      duration: 0.7,
                      delay: 0.4 + lineIndex * 0.2 + index * 0.035,
                      ease,
                    }}
                    className="inline-block whitespace-pre"
                  >
                    {letter}
                  </motion.span>
                ))}
              </span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="text-lg font-light leading-normal tracking-wider text-shadow-lg"
          >
            Conheça projetos em que me dediquei durante minha carreira.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-wrap items-center justify-between gap-4 lg:flex-col lg:items-end"
        >
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <ResumeLink />
        </motion.div>
      </motion.div>
    </section>
  );
}
