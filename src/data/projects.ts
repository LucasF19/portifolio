import type { IconType } from "react-icons";
import { FaFigma, FaGithub, FaGlobe } from "react-icons/fa";

import ashUp from "../assets/images/projects/ash-up.webp";
import floryu from "../assets/images/projects/floryu.webp";
import imovie from "../assets/images/projects/imovie.webp";
import musicPlayer from "../assets/images/projects/music-player.webp";
import solarsMovies from "../assets/images/projects/solars-movies.webp";
import projectSteve from "../assets/images/projects/steve.webp";

type LinkType = "site" | "design" | "github";

export type Project = {
  title: string;
  description: string;
  technologies: string[];
  image: string;
  link: string;
  linkType: LinkType;
};

export const linkTypes: Record<
  LinkType,
  { label: string; buttonLabel: string; externalLabel: string; icon: IconType }
> = {
  site: {
    label: "Site ao vivo",
    buttonLabel: "Ver site",
    externalLabel: "Abrir em nova aba",
    icon: FaGlobe,
  },
  design: {
    label: "Apenas design",
    buttonLabel: "Ver design",
    externalLabel: "Abrir no Figma",
    icon: FaFigma,
  },
  github: {
    label: "Código-fonte",
    buttonLabel: "Ver código",
    externalLabel: "Abrir no GitHub",
    icon: FaGithub,
  },
};

export const projects: Project[] = [
  {
    title: "Imovie",
    description: "Aplicativo para exibição de filmes, com dados consumidos de uma API externa.",
    technologies: ["React", "MUI", "TMDB", "Node.js"],
    image: imovie,
    link: "https://i-movie-vmuy.vercel.app",
    linkType: "site",
  },
  {
    title: "Steve",
    description: "IA autonoma para experimentos de aprendizado de máquina, com para visualização dos resultados.",
    technologies: ["Python", "ollama", "Qwen3"],
    image: projectSteve,
    link: "https://github.com/LucasF19/Projeto-Steve",
    linkType: "github",
  },
  {
    title: "Music Player",
    description: "Player de música que exibe a letra em sincronia enquanto a faixa é reproduzida.",
    technologies: ["React", "Tailwind CSS", "Express"],
    image: musicPlayer,
    link: "https://github.com/LucasF19/Music-Player",
    linkType: "github",
  },
  {
    title: "Solars Movies",
    description: "Catálogo de filmes com foco na experiência do usuário.",
    technologies: ["React", "MUI"],
    image: solarsMovies,
    link: "https://www.figma.com/design/3cR1gzxRRcvuMLkLmIU4id/Streaming-interface?m=auto&t=idjbLDoFwMgiAfy0-1",
    linkType: "design",
  },
  {
    title: "Ash Up",
    description: "Jogo de plataforma em pixel art, com foco na jogabilidade.",
    technologies: ["GameMaker", "React"],
    image: ashUp,
    link: "https://www.figma.com/design/xjAAFYQMjTMbkfs2gRQVrR/Ash-up?m=auto&t=idjbLDoFwMgiAfy0-1",
    linkType: "design",
  },
  {
    title: "Floryu",
    description: "Redesign de uma loja virtual de flores, com uma interface renovada.",
    technologies: ["Figma"],
    image: floryu,
    link: "https://www.figma.com/design/NDZsiJGuWhHhyZf1O32QVz/Floricultura?m=auto&t=39XiEqvVZKruJRvy-1",
    linkType: "design",
  },
];
