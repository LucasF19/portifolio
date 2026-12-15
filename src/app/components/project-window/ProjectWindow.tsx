import { useState } from "react";
import { FaArrowUpRightFromSquare, FaLock } from "react-icons/fa6";
import { HiOutlineRefresh } from "react-icons/hi";

import { linkTypes, type Project } from "../../../data/projects";
import type { Theme } from "../../theme";
import { FramePreview } from "./FramePreview";
import { MacWindow, ToolbarButton } from "./MacWindow";
import { RepoPreview } from "./RepoPreview";

type ProjectWindowProps = {
  project: Project | null;
  theme: Theme;
  onClose: () => void;
};

/** Abre o projeto numa janela: o site ao vivo, o arquivo do Figma ou o repositório. */
export function ProjectWindow({ project, theme, onClose }: ProjectWindowProps) {
  const [reloadKey, setReloadKey] = useState(0);

  return (
    <MacWindow
      isOpen={project !== null}
      theme={theme}
      label={project?.title ?? ""}
      title={project && <WindowTitle project={project} />}
      actions={
        project && (
          <>
            {project.linkType === "site" && (
              <ToolbarButton label="Recarregar" onClick={() => setReloadKey(reloadKey + 1)}>
                <HiOutlineRefresh className="size-4.5" />
              </ToolbarButton>
            )}
            <ToolbarButton label={linkTypes[project.linkType].externalLabel} href={project.link}>
              <FaArrowUpRightFromSquare className="size-3.5" />
            </ToolbarButton>
          </>
        )
      }
      onClose={onClose}
    >
      {project && <WindowContent project={project} reloadKey={reloadKey} />}
    </MacWindow>
  );
}

function WindowTitle({ project }: { project: Project }) {
  const url = new URL(project.link);

  // Para sites, a barra imita o campo de endereço do Safari.
  if (project.linkType === "site") {
    return (
      <span className="flex min-w-0 max-w-md flex-1 items-center justify-center gap-2 rounded-lg bg-black/30 px-3 pb-1 pt-1.5 text-[15px] text-white/80">
        <FaLock aria-hidden className="-mt-0.5 size-3 shrink-0 text-white/50" />
        <span className="truncate">{url.host}</span>
      </span>
    );
  }

  const Icon = linkTypes[project.linkType].icon;
  const subtitle = project.linkType === "github" ? repoName(project.link) : "Figma";

  return (
    <span className="flex min-w-0 items-center gap-2 text-[15px]">
      <Icon aria-hidden className="-mt-0.5 size-4 shrink-0 text-white/60" />
      <span className="truncate font-semibold text-white">{project.title}</span>
      <span className="hidden truncate text-white/50 sm:inline">— {subtitle}</span>
    </span>
  );
}

function WindowContent({ project, reloadKey }: { project: Project; reloadKey: number }) {
  switch (project.linkType) {
    case "site":
      return <FramePreview src={project.link} title={project.title} reloadKey={reloadKey} />;
    case "design":
      return (
        <FramePreview
          src={`https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(project.link)}`}
          title={`Design de ${project.title} no Figma`}
        />
      );
    case "github":
      return <RepoPreview fullName={repoName(project.link)} url={project.link} />;
  }
}

/** "https://github.com/dono/repo" vira "dono/repo". */
function repoName(link: string) {
  return new URL(link).pathname.split("/").slice(1, 3).join("/");
}
