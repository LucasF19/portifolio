import { motion } from "framer-motion";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";

import { links } from "../../data/links";

const contacts = [
  { label: "LinkedIn", value: "Lucas Maia", href: links.linkedin, icon: FaLinkedinIn },
  { label: "GitHub", value: "LucasF19", href: links.github, icon: FaGithub },
  { label: "E-mail", value: links.email, href: `mailto:${links.email}`, icon: MdOutlineEmail },
];

export function ContactLinks() {
  return (
    <ul id="contact" className="flex scroll-mt-24 flex-wrap gap-2.5 xl:justify-end">
      {contacts.map(({ label, value, href, icon: Icon }, index) => (
        <motion.li
          key={label}
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
        >
          <a
            href={href}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noreferrer"
            className="flex items-center gap-3 rounded-full bg-primary p-1.5 pr-4 text-white transition duration-300 hover:-translate-y-0.5 hover:brightness-125"
          >
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white text-primary">
              <Icon aria-hidden className="size-5" />
            </span>
            <span className="sr-only">{label}: </span>
            <span className="pt-0.5 text-[15px] tracking-wide">{value}</span>
          </a>
        </motion.li>
      ))}
    </ul>
  );
}
