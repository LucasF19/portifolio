import { motion, type Variants } from "framer-motion";

import { profile, stats } from "../../data/profile";

const cardClass =
  "rounded-[18px] bg-ink/65 bg-linear-to-b from-white/12 to-white/4 p-4 text-white shadow-[0_8px_28px_rgba(0,0,0,0.22)] backdrop-blur-xl";

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

/** Números de carreira e informações pessoais da tela inicial. */
export function ProfileCards() {
  return (
    <motion.ul
      initial="hidden"
      animate="visible"
      transition={{ delayChildren: 0.7, staggerChildren: 0.08 }}
      className="grid w-full max-w-[640px] grid-cols-2 gap-3 text-start md:grid-cols-3 lg:max-w-[430px] lg:grid-cols-2"
    >
      {stats.map(({ value, label }) => (
        <motion.li key={label} variants={item} className={cardClass}>
          <p className="text-3xl font-bold leading-none text-soft">{value}</p>
          <p className="mt-1.5 text-[15px] leading-tight text-white/85">{label}</p>
        </motion.li>
      ))}
      {profile.map(({ label, value, detail, icon: Icon }) => (
        <motion.li key={label} variants={item} className={cardClass}>
          <p className="flex items-center gap-1.5 text-sm leading-none text-soft">
            <Icon aria-hidden className="-mt-1 size-4.5 shrink-0" />
            {label}
          </p>
          <p className="mt-2 text-[17px] font-semibold leading-tight">{value}</p>
          <p className="mt-1 text-sm leading-tight text-white/75">{detail}</p>
        </motion.li>
      ))}
    </motion.ul>
  );
}
