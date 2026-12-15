import { useEffect, useRef, useState, type PointerEvent } from "react";
import { motion } from "framer-motion";
import { HiOutlineCursorClick } from "react-icons/hi";

import { strengths } from "../../data/about";
import { technologies } from "../../data/technologies";
import { ContactLinks } from "../components/ContactLinks";
import { SectionHeading } from "../components/SectionHeading";
import { TechnologyIcon } from "../components/TechnologyIcon";
import { TechnologyInfo } from "../components/TechnologyInfo";
import { TiltCard } from "../components/TiltCard";
import type { Theme } from "../theme";

const CLOSE_DELAY = 5000;

export function About({ theme }: { theme: Theme }) {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const infoRef = useRef<HTMLDivElement>(null);

  const cancelClose = () => window.clearTimeout(closeTimer.current);

  const select = (id: number | null) => {
    cancelClose();
    setSelectedId(id);
  };

  // No toque não existe "sair com o mouse", então o painel só fecha pelo botão.
  const scheduleClose = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    cancelClose();
    closeTimer.current = window.setTimeout(() => setSelectedId(null), CLOSE_DELAY);
  };

  useEffect(() => cancelClose, []);

  // Em telas pequenas o painel pode abrir fora da área visível.
  useEffect(() => {
    if (selectedId === null) return;
    const timer = window.setTimeout(
      () => infoRef.current?.scrollIntoView({ block: "nearest" }),
      300,
    );
    return () => window.clearTimeout(timer);
  }, [selectedId]);

  return (
    <section id="about" className="px-5 scroll-mt-18 pt-5 pb-8 lg:px-9">
      <div className="mx-auto grid max-w-[1600px] gap-x-10 gap-y-6 xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <SectionHeading
            title="Sobre"
            description="Sou desenvolvedor full stack no Rio de Janeiro. Desde 2022 construo plataformas web para empresas e para o setor público, do front-end em React e Angular às APIs em Node.js."
          />

          <motion.ul
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ staggerChildren: 0.06 }}
            className="mt-8 flex flex-wrap gap-3.5"
          >
            {technologies.map((technology) => (
              <motion.li
                key={technology.id}
                variants={{
                  hidden: { opacity: 0, scale: 0.3, rotate: -20 },
                  visible: { opacity: 1, scale: 1, rotate: 0 },
                }}
                transition={{ type: "spring", stiffness: 260, damping: 16 }}
              >
                <TechnologyIcon
                  technology={technology}
                  isSelected={technology.id === selectedId}
                  onClick={() => select(technology.id === selectedId ? null : technology.id)}
                />
              </motion.li>
            ))}
          </motion.ul>
          <p className="mt-5 flex items-center gap-2 text-[15px] leading-tight text-white/75">
            <HiOutlineCursorClick aria-hidden className="-mt-1 size-5 shrink-0 text-soft" />
            <span>
              Clique em uma <span className="text-soft">tecnologia</span> para saber como eu a uso
            </span>
          </p>
        </div>

        <div
          ref={infoRef}
          onPointerEnter={cancelClose}
          onPointerLeave={scheduleClose}
          className="scroll-mb-5 scroll-mt-20 xl:order-last xl:col-span-2"
        >
          <TechnologyInfo
            theme={theme}
            technology={technologies.find(({ id }) => id === selectedId) ?? null}
            onClose={() => select(null)}
          />
        </div>

        <div className="flex flex-col gap-5">
          <ContactLinks />
          <div className="grid flex-1 gap-5 md:grid-cols-3">
            {strengths.map(({ title, description, image }, index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                <TiltCard className="h-full rounded-2xl bg-surface p-2">
                  <div className="flex h-full flex-col items-center rounded-xl border-2 border-card-border px-5 py-8 text-center">
                    <div className="flex size-20 items-center justify-center rounded-full border-2 border-tile-border p-1">
                      <div className="flex size-full items-center justify-center rounded-full bg-primary">
                        <img src={image} alt="" className="w-10" />
                      </div>
                    </div>
                    <h3 className="mt-5 text-xl font-bold text-white">{title}</h3>
                    <p className="mt-3 text-[17px] font-light leading-relaxed">{description}</p>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
