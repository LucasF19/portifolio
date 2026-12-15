import type { Theme } from "../theme";

type ThemeToggleProps = {
  theme: Theme;
  onToggle: () => void;
};

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const isPersonal = theme === "personal";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isPersonal}
      aria-label="Tema pessoal"
      onClick={onToggle}
      className="flex items-center gap-3 rounded-full py-1 text-white text-shadow-lg"
    >
      <span className="whitespace-nowrap max-[359px]:hidden">{isPersonal ? "Tema pessoal" : "Tema profissional"}</span>
      <span
        className={`relative h-7 w-14 rounded-full border border-white/30 transition-colors duration-300 ${
          isPersonal ? "bg-primary" : "bg-neutral-800"
        }`}
      >
        <span
          className={`absolute left-0.5 top-0.5 size-5.5 rounded-full bg-white shadow-md transition-transform duration-300 ${
            isPersonal ? "translate-x-7" : ""
          }`}
        />
      </span>
    </button>
  );
}
