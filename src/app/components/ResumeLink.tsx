import { FaRegFileAlt } from "react-icons/fa";
import { links } from "../../data/links";

export function ResumeLink() {
  return (
    <a
      href={links.resume}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 rounded-full bg-cta px-9 pb-2 pt-2.5 text-[17px] font-bold text-cta-text transition duration-300 hover:scale-103 hover:shadow-[0_0_25px_rgba(255,255,255,0.18)]"
    >
      Currículo
      <FaRegFileAlt aria-hidden className="-mt-0.5 size-4" />
    </a>
  );
}
