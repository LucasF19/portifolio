import { motion } from "framer-motion";
import { HiOutlineArrowsPointingOut } from "react-icons/hi2";
import { linkTypes, type Project } from "../../data/projects";

const ease = [0.22, 1, 0.36, 1] as const;

type ProjectCardProps = {
  project: Project;
  delay: number;
  onOpen: () => void;
};

export function ProjectCard({ project, delay, onOpen }: ProjectCardProps) {
  const { label, buttonLabel, icon: LinkIcon, color } = linkTypes[project.linkType];

  return (
    <motion.article
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={{ hidden: { opacity: 0, y: 60 }, visible: { opacity: 1, y: 0 } }}
      transition={{ duration: 0.7, delay, ease }}
    >
      <div className="group relative flex h-full flex-col overflow-hidden rounded-[18px] bg-linear-to-b from-white/12 to-white/5 shadow-[0_8px_28px_rgba(0,0,0,0.22)] backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:shadow-[0_16px_40px_rgba(0,0,0,0.4)]">
        <div className="relative h-40 overflow-hidden">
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
          <span
            style={{ color }}
            className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-ink/85 px-3 pb-1 pt-1.5 text-sm font-semibold"
          >
            <LinkIcon aria-hidden className="-mt-0.5 size-3" />
            {label}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-3.5">
          <h3 className="text-xl font-bold text-white">{project.title}</h3>
          <p className="mt-1 leading-normal text-white/80">{project.description}</p>
          <p className="mb-3 mt-1 text-[15px] text-soft">{project.technologies.join(", ")}</p>

          {/* O after cobre o card inteiro, então clicar em qualquer ponto abre a janela. */}
          <button
            type="button"
            onClick={onOpen}
            aria-haspopup="dialog"
            className="mt-auto flex items-center justify-center gap-3 rounded-[15px] bg-primary px-4 pb-2 pt-2.5 font-semibold text-white after:absolute after:inset-0"
          >
            {buttonLabel}
            <span className="sr-only">: {project.title}</span>
            <HiOutlineArrowsPointingOut
              aria-hidden
              className="-mt-0.5 size-4 transition-transform duration-300 group-hover:scale-125"
            />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
