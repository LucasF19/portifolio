import { useState } from "react";
import { FaCirclePlus } from "react-icons/fa6";

import { projects, type Project } from "../../data/projects";
import { ProjectCard } from "../components/ProjectCard";
import { ProjectWindow } from "../components/project-window/ProjectWindow";
import { SectionHeading } from "../components/SectionHeading";
import type { Theme } from "../theme";

const TOTAL_SLOTS = 8;
const emptySlots = Math.max(0, TOTAL_SLOTS - projects.length);

export function Projects({ theme }: { theme: Theme }) {
  const [openProject, setOpenProject] = useState<Project | null>(null);

  return (
    <section
      id="projects"
      className="relative scroll-mt-14 overflow-hidden bg-linear-to-b from-ink via-from to-ink px-5 pb-8 pt-10 lg:px-9"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(38rem_26rem_at_18%_38%,var(--theme-primary),transparent_70%),radial-gradient(42rem_28rem_at_82%_72%,var(--theme-primary),transparent_70%)] opacity-60 mask-y-from-75% mask-y-to-100%"
      />

      <div className="relative mx-auto max-w-[1600px]">
        <SectionHeading
          title="Projetos"
          description="Projetos pessoais, do protótipo no Figma à aplicação no ar."
        />

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              delay={(index % 4) * 0.08}
              onOpen={() => setOpenProject(project)}
            />
          ))}

          {Array.from({ length: emptySlots }, (_, index) => (
            <div
              key={index}
              aria-hidden
              className="group hidden min-h-[21.5rem] items-center justify-center rounded-[28px] border-2 border-dashed border-white/10 bg-white/[0.03] transition duration-500 hover:border-white/20 hover:bg-white/5 sm:flex"
            >
              <FaCirclePlus className="size-10 text-white/15 transition duration-500 group-hover:scale-110 group-hover:text-white/30" />
            </div>
          ))}
        </div>
      </div>

      <ProjectWindow project={openProject} theme={theme} onClose={() => setOpenProject(null)} />
    </section>
  );
}
