import { motion } from "framer-motion";

import { linkTypes, type Project } from "../../data/projects";

const ease = [0.22, 1, 0.36, 1] as const;
const chipClass =
  "flex items-center gap-1.5 rounded-full bg-white/18 px-2.5 pb-1 pt-1.5 text-[13px] leading-none text-white";

type ProjectCardProps = {
  project: Project;
  delay: number;
  onOpen: () => void;
};

export function ProjectCard({ project, delay, onOpen }: ProjectCardProps) {
  const { label, buttonLabel, icon: LinkIcon } = linkTypes[project.linkType];

  return (
    <motion.article
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={{ hidden: { opacity: 0, y: 60 }, visible: { opacity: 1, y: 0 } }}
      transition={{ duration: 0.7, delay, ease }}
    >
      <div className="group relative isolate flex h-full min-h-[21.5rem] flex-col overflow-hidden rounded-[28px] bg-ink shadow-[0_14px_36px_rgba(0,0,0,0.35)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_24px_50px_rgba(0,0,0,0.5)]">
        {/* A mesma imagem desfocada colore o fundo, e a nítida se dissolve nela. */}
        <img
          src={project.image}
          alt=""
          loading="lazy"
          className="absolute inset-0 -z-20 size-full scale-150 object-cover blur-2xl saturate-200"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-20 bg-linear-to-b from-black/20 via-black/55 via-55% to-black/65"
        />
        <div className="absolute inset-x-0 top-0 -z-10 h-50 overflow-hidden mask-b-from-45% mask-b-to-92%">
          {/* A imagem começa ampliada e "assenta" quando o card aparece. */}
          <motion.div
            variants={{ hidden: { scale: 1.25 }, visible: { scale: 1 } }}
            transition={{ duration: 1.2, delay, ease }}
            className="size-full"
          >
            <img
              src={project.image}
              alt={`Tela do projeto ${project.title}`}
              loading="lazy"
              className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </motion.div>
        </div>

        <div className="flex flex-1 flex-col px-4 pb-4 pt-40">
          <h3 className="text-[22px] font-semibold leading-tight text-white">{project.title}</h3>
          <p className="mt-1.5 text-[15px] leading-snug text-white/85">{project.description}</p>

          <ul className="mb-3.5 mt-2.5 flex flex-wrap gap-1.5">
            <li className={chipClass}>
              <LinkIcon aria-hidden className="-mt-0.5 size-3" />
              {label}
            </li>
            {project.technologies.map((technology) => (
              <li key={technology} className={chipClass}>
                {technology}
              </li>
            ))}
          </ul>

          {/* O after cobre o card inteiro, então clicar em qualquer ponto abre a janela. */}
          <button
            type="button"
            onClick={onOpen}
            aria-haspopup="dialog"
            className="mt-auto rounded-full bg-white px-4 pb-2 pt-2.5 font-semibold text-ink transition-colors duration-300 after:absolute after:inset-0 group-hover:bg-soft"
          >
            {buttonLabel}
            <span className="sr-only">: {project.title}</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}
