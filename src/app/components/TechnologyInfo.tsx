import { useRef } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { FaExternalLinkAlt } from "react-icons/fa";
import { HiOutlineX } from "react-icons/hi";

import bannerPersonal from "../../assets/images/backgrounds/banner-personal.webp";
import bannerProfessional from "../../assets/images/backgrounds/banner-professional.webp";
import type { Technology } from "../../data/technologies";
import type { Theme } from "../theme";

type TechnologyInfoProps = {
  theme: Theme;
  technology: Technology | null;
  onClose: () => void;
};

const fade = {
  initial: { opacity: 0, scale: 0.98 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.98 },
  transition: { duration: 0.25 },
};

export function TechnologyInfo({ theme, technology, onClose }: TechnologyInfoProps) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      {technology ? (
        <motion.div key={technology.id} {...fade}>
          <Details technology={technology} onClose={onClose} />
        </motion.div>
      ) : (
        <motion.div key="banner" {...fade}>
          <Banner theme={theme} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Banner({ theme }: { theme: Theme }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <div
      ref={ref}
      className="relative h-[312px] overflow-hidden rounded-3xl border border-white/10"
    >
      <motion.img
        src={theme === "personal" ? bannerPersonal : bannerProfessional}
        alt=""
        loading="lazy"
        style={{ y: reduceMotion ? 0 : y }}
        className="absolute inset-x-0 -top-[15%] h-[130%] w-full object-cover"
      />
      <p className="absolute bottom-4 left-4 mr-4 rounded-2xl bg-ink/80 px-4 pb-1.5 pt-2">
        Clique em uma tecnologia para saber como eu a uso
      </p>
    </div>
  );
}

function Details({ technology, onClose }: { technology: Technology; onClose: () => void }) {
  const Icon = technology.icon;

  return (
    <div className="relative flex min-h-[285px] flex-col gap-6 overflow-hidden rounded-3xl border border-white/10 bg-linear-135 from-primary/70 to-[#07142a] p-6 md:flex-row md:items-center md:gap-10 md:p-9">
      <motion.div
        aria-hidden
        initial={{ x: "-120%" }}
        animate={{ x: "320%" }}
        transition={{ duration: 1.4, ease: "easeInOut" }}
        className="absolute inset-y-0 left-0 w-1/2 bg-linear-90 from-transparent via-white/10 to-transparent"
      />

      <button
        type="button"
        onClick={onClose}
        aria-label="Fechar detalhes"
        className="absolute right-4 top-4 z-10 rounded-full p-2 text-white/80 transition hover:bg-white/10 hover:text-white"
      >
        <HiOutlineX className="size-5" />
      </button>

      <motion.div
        initial={{ scale: 0.6, rotate: -12 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 220, damping: 15 }}
        className="flex size-24 shrink-0 items-center justify-center rounded-3xl border border-tile-border bg-tile md:size-44 md:rounded-[44px]"
      >
        <Icon aria-hidden className="size-14 text-white md:size-24" />
      </motion.div>

      <div className="relative flex-1">
        <a
          href={technology.documentation}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-3xl font-bold text-soft transition-colors hover:text-white"
        >
          {technology.name}
          <FaExternalLinkAlt aria-hidden className="size-3" />
          <span className="sr-only">(documentação)</span>
        </a>
        <p className="max-w-[75ch] leading-relaxed">{technology.description}</p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {technology.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-tile-border/60 bg-tile/60 px-3.5 pb-1 pt-1.5 text-[15px]"
            >
              {tag}
            </li>
          ))}
        </ul>

        <dl className="mt-5 grid gap-x-10 gap-y-4 md:grid-cols-2">
          <div>
            <dt className="font-semibold text-soft">Por que utilizo?</dt>
            <dd className="mt-1 leading-relaxed">{technology.whyUse}</dd>
          </div>
          <div>
            <dt className="font-semibold text-soft">Onde utilizo?</dt>
            <dd className="mt-1 leading-relaxed">{technology.whereUse}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
