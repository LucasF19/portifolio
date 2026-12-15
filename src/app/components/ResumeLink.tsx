import { FaRegFileAlt } from "react-icons/fa";
import { links } from "../../data/links";

export function ResumeLink() {
  return (
    <a
      href={links.resume}
      target="_blank"
      rel="noreferrer"
      className="inline-flex h-12 items-center gap-2 rounded-full bg-black/30 px-5 pt-0.5 text-[17px] text-white backdrop-blur-md transition-colors duration-300 hover:bg-black/50"
    >
      Currículo
      <FaRegFileAlt aria-hidden className="-mt-0.5 size-4" />
    </a>
  );
}
