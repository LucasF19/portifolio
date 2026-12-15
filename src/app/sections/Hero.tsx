import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { HiArrowDown, HiArrowRight } from "react-icons/hi";

import heroPersonalSmall from "../../assets/images/backgrounds/hero-personal-small.webp";
import heroPersonal from "../../assets/images/backgrounds/hero-personal.webp";
import heroProfessionalSmall from "../../assets/images/backgrounds/hero-professional-small.webp";
import heroProfessional from "../../assets/images/backgrounds/hero-professional.webp";
import { links } from "../../data/links";
import { ParticleField } from "../components/ParticleField";
import { ProfileCards } from "../components/ProfileCards";
import { ResumeLink } from "../components/ResumeLink";
import { ThemeToggle } from "../components/ThemeToggle";
import type { Theme } from "../theme";

const ease = [0.22, 1, 0.36, 1] as const;
const titleWords = ["Olá,", "seja", "bem-vindo"];

const socialLinks = [
  { label: "GitHub", href: links.github, icon: FaGithub },
  { label: "LinkedIn", href: links.linkedin, icon: FaLinkedinIn },
];

/** Entrada suave de baixo para cima. */
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
});

function SocialLinks({ className }: { className: string }) {
  return (
    <div className={`gap-2.5 ${className}`}>
      {socialLinks.map(({ label, href, icon: Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={label}
          className="flex size-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition duration-300 hover:bg-white hover:text-ink"
        >
          <Icon aria-hidden className="size-5" />
        </a>
      ))}
    </div>
  );
}

type HeroProps = {
  theme: Theme;
  onToggleTheme: () => void;
};

export function Hero({ theme, onToggleTheme }: HeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  const isPersonal = theme === "personal";
  const backgroundClass =
    "absolute inset-0 size-full object-cover transition-opacity duration-700 ease-in-out";

  return (
    <section ref={ref} id="home" className="flex min-h-svh bg-[#080b1a] lg:min-h-[max(100svh,620px)] p-3 lg:p-5">
      <div className="relative isolate w-full overflow-hidden rounded-[40px] bg-ink lg:rounded-[40px]">
        <motion.div
          className="absolute inset-0 -z-10"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.6, ease }}
          style={{ y: reduceMotion ? 0 : backgroundY }}
        >
          <img
            src={heroProfessional}
            srcSet={`${heroProfessionalSmall} 1440w, ${heroProfessional} 2880w`}
            sizes="max(100vw, 150svh)"
            alt=""
            fetchPriority="high"
            className={`${backgroundClass} object-top ${isPersonal ? "opacity-0" : "opacity-100"}`}
          />
          <img
            src={heroPersonal}
            srcSet={`${heroPersonalSmall} 1200w, ${heroPersonal} 2200w`}
            sizes="max(100vw, 163svh)"
            alt=""
            fetchPriority="low"
            className={`${backgroundClass} object-bottom ${isPersonal ? "opacity-100" : "opacity-0"}`}
          />
          <ParticleField theme={theme} />
        </motion.div>

        {/* Escurece os lados, onde ficam os cards e o texto, e deixa o centro da imagem livre. */}
        <div
          aria-hidden
          className={`absolute inset-0 -z-10 bg-ink/35 transition-opacity duration-700 lg:bg-transparent lg:bg-linear-to-r lg:from-ink/70 lg:via-transparent lg:to-ink/55 ${
            isPersonal ? "opacity-100" : "opacity-50"
          }`}
        />

        {/* No celular não há espaço ao lado do menu, então os ícones ficam na linha de baixo. */}
        <motion.div {...rise(0.5)} className="absolute right-8 top-5 lg:right-12">
          <SocialLinks className="hidden md:flex" />
        </motion.div>

        <div className="flex h-full flex-col gap-8 px-4 pb-5 pt-24 text-white sm:px-8 lg:gap-4 lg:px-12 lg:pb-7">
          <div className="flex flex-1 flex-col items-center justify-center gap-9 lg:flex-row lg:justify-between">
            <div className="flex flex-col items-center text-center lg:items-start lg:text-start">
              <motion.p
                {...rise(0.5)}
                className="rounded-full bg-white/20 whitespace-nowrap px-4 pb-1.5 pt-2 text-[13px] leading-none sm:text-[15px] ring-1 ring-white/25 backdrop-blur-md"
              >
                <span className="font-semibold">Lucas Maia</span> · Desenvolvedor full stack
              </motion.p>

              <h1 className="mt-5 text-[clamp(2.4rem,4.6vw,4rem)] font-semibold leading-[1.1] lg:max-w-[8em] text-shadow-lg">
                <span className="sr-only">Olá, seja bem-vindo</span>
                <span aria-hidden className="flex flex-wrap justify-center gap-x-[0.28em] lg:justify-start">
                  {titleWords.map((word, index) => (
                    // O respiro vertical evita que a máscara corte acentos e a perna do "j".
                    <span key={word} className="-my-[0.15em] block overflow-hidden py-[0.15em]">
                      <motion.span
                        initial={{ y: "130%" }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.9, delay: 0.6 + index * 0.12, ease }}
                        className="block"
                      >
                        {word}
                      </motion.span>
                    </span>
                  ))}
                </span>
              </h1>

              <motion.p
                {...rise(1)}
                className="mt-3 max-w-[24rem] text-balance text-lg leading-normal text-shadow-lg lg:text-xl"
              >
                Conheça projetos em que me dediquei durante minha carreira.
              </motion.p>

              <motion.div {...rise(1.15)} className="mt-6 flex flex-wrap items-center justify-center gap-2">
                <a
                  href="#projects"
                  className="group inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 pt-0.5 text-[17px] font-semibold text-ink shadow-[0_8px_24px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:bg-soft"
                >
                  Ver projetos
                  <HiArrowRight
                    aria-hidden
                    className="-mt-0.5 size-5 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </a>
                <ResumeLink />
              </motion.div>
            </div>

            <ProfileCards />
          </div>

          <motion.div
            {...rise(1.4)}
            className="relative flex items-center justify-between"
          >
            <SocialLinks className="flex md:hidden" />

            {/* <a
              href="#about"
              className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-2 rounded-full bg-black/30 px-5 pb-2 pt-2.5 text-[13px] uppercase leading-none tracking-[0.25em] backdrop-blur-md transition-colors duration-300 hover:bg-black/50 md:flex"
            >
              <HiArrowDown aria-hidden className="-mt-0.5 size-4" />
            </a> */}

            <div className="ml-auto rounded-full bg-black/30 py-1 pl-4 pr-2 backdrop-blur-md">
              <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
