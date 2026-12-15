import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

type SectionHeadingProps = {
  title: string;
  description?: string;
};

/** O título sobe por trás de uma máscara e o traço abaixo é desenhado em seguida. */
export function SectionHeading({ title, description }: SectionHeadingProps) {
  return (
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }}>
      <div className="overflow-hidden">
        <motion.h2
          variants={{ hidden: { y: "100%" }, visible: { y: 0 } }}
          transition={{ duration: 0.7, ease }}
          className="pt-1 text-4xl font-semibold text-white lg:text-[42px]"
        >
          {title}
        </motion.h2>
      </div>
      <motion.div
        aria-hidden
        variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1 } }}
        transition={{ duration: 0.7, delay: 0.25, ease }}
        className="mt-1 h-0.5 w-20 origin-left rounded-full bg-soft"
      />
      {description && (
        <motion.p
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-4 max-w-[60ch] text-lg font-light leading-relaxed"
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
