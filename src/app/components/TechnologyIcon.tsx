import type { Technology } from "../../data/technologies";

type TechnologyIconProps = {
  technology: Technology;
  isSelected: boolean;
  onClick: () => void;
};

export function TechnologyIcon({ technology, isSelected, onClick }: TechnologyIconProps) {
  const Icon = technology.icon;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={technology.name}
      aria-pressed={isSelected}
      title={technology.name}
      className={`group block rounded-[14px] bg-tile p-1 transition duration-300 hover:-translate-y-1 hover:scale-110 hover:shadow-[0_0_14px_4px_rgba(186,186,186,0.15)] ${
        isSelected ? "ring-2 ring-white" : ""
      }`}
    >
      <span className="flex size-15 items-center justify-center rounded-[11px] border-2 border-tile-border">
        <Icon className="size-8 text-white transition-transform duration-300 group-hover:scale-110" />
      </span>
    </button>
  );
}
