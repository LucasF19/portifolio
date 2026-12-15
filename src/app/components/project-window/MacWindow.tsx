import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, type Variants } from "framer-motion";

import type { Theme } from "../../theme";

export type CloseMode = "close" | "minimize";

const windowVariants: Variants = {
  hidden: { opacity: 0, scale: 0.9, y: 30 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 380, damping: 32 },
  },
  // Minimizar "suga" a janela para baixo, como no Dock do macOS.
  exit: (mode: CloseMode) =>
    mode === "minimize"
      ? {
          opacity: 0,
          scale: 0.12,
          y: "45vh",
          transition: { duration: 0.45, ease: [0.4, 0, 0.2, 1] },
        }
      : { opacity: 0, scale: 0.94, transition: { duration: 0.18 } },
};

type MacWindowProps = {
  isOpen: boolean;
  theme: Theme;
  /** Texto lido por leitores de tela como nome da janela. */
  label: string;
  /** Conteúdo do centro da barra de título. */
  title: ReactNode;
  /** Botões do lado direito da barra de título. */
  actions?: ReactNode;
  children: ReactNode;
  onClose: () => void;
};

/** Janela no estilo do macOS, aberta por cima da página. */
export function MacWindow({ isOpen, ...props }: MacWindowProps) {
  const [closeMode, setCloseMode] = useState<CloseMode>("close");

  return createPortal(
    <AnimatePresence custom={closeMode} onExitComplete={() => setCloseMode("close")}>
      {isOpen && (
        <Window
          {...props}
          onClose={(mode) => {
            setCloseMode(mode);
            props.onClose();
          }}
        />
      )}
    </AnimatePresence>,
    document.body,
  );
}

type WindowProps = Omit<MacWindowProps, "isOpen" | "onClose"> & {
  onClose: (mode: CloseMode) => void;
};

function Window({ theme, label, title, actions, children, onClose }: WindowProps) {
  const [isMaximized, setIsMaximized] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  // Enquanto a janela está aberta, o resto da página fica inerte e sem rolagem.
  useEffect(() => {
    const root = document.getElementById("root");
    const previousFocus = document.activeElement as HTMLElement | null;

    if (root) root.inert = true;
    document.documentElement.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCloseRef.current("close");
    };
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      if (root) root.inert = false;
      document.documentElement.style.overflow = "";
      previousFocus?.focus();
    };
  }, []);

  return (
    <motion.div
      data-theme={theme}
      initial="hidden"
      animate="visible"
      exit="exit"
      className={`fixed inset-0 z-[100] flex items-center justify-center font-sans text-[#f3f3f3] ${
        isMaximized ? "p-0" : "p-2 sm:p-6"
      }`}
    >
      <motion.div
        aria-hidden
        variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 }, exit: { opacity: 0 } }}
        transition={{ duration: 0.25 }}
        onClick={() => onClose("close")}
        className="absolute inset-0 bg-black/55 backdrop-blur-sm"
      />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={label}
        variants={windowVariants}
        layout
        style={{ borderRadius: isMaximized ? 0 : 14 }}
        transition={{ layout: { type: "spring", stiffness: 300, damping: 32 } }}
        className={`relative flex w-full flex-col overflow-hidden bg-[#1c1d26]/85 shadow-[0_30px_80px_rgba(0,0,0,0.6)] ring-1 ring-white/12 backdrop-blur-2xl ${
          isMaximized ? "h-full" : "h-full max-h-[880px] max-w-6xl sm:h-[85vh]"
        }`}
      >
        <div className="relative flex h-12 shrink-0 items-center gap-3 bg-white/[0.06] px-3 shadow-[0_1px_0_rgba(0,0,0,0.5)]">
          <TrafficLights
            closeButtonRef={closeButtonRef}
            isMaximized={isMaximized}
            onClose={() => onClose("close")}
            onMinimize={() => onClose("minimize")}
            onToggleMaximize={() => setIsMaximized(!isMaximized)}
          />
          <div className="flex min-w-0 flex-1 justify-center">{title}</div>
          <div className="flex items-center gap-1">{actions}</div>
        </div>

        <div className="relative min-h-0 flex-1">{children}</div>
      </motion.div>
    </motion.div>
  );
}

type TrafficLightsProps = {
  closeButtonRef: React.Ref<HTMLButtonElement>;
  isMaximized: boolean;
  onClose: () => void;
  onMinimize: () => void;
  onToggleMaximize: () => void;
};

/** Os três botões coloridos do macOS. Os símbolos aparecem ao passar o mouse. */
function TrafficLights({
  closeButtonRef,
  isMaximized,
  onClose,
  onMinimize,
  onToggleMaximize,
}: TrafficLightsProps) {
  const buttons = [
    { label: "Fechar", color: "bg-[#ff5f57]", symbol: "×", onClick: onClose, ref: closeButtonRef },
    { label: "Minimizar", color: "bg-[#febc2e]", symbol: "−", onClick: onMinimize },
    {
      label: isMaximized ? "Restaurar tamanho" : "Maximizar",
      color: "bg-[#28c840]",
      symbol: isMaximized ? "↙" : "↗",
      onClick: onToggleMaximize,
    },
  ];

  return (
    <div className="group/lights flex">
      {buttons.map(({ label, color, symbol, onClick, ref }) => (
        <button
          key={label}
          ref={ref}
          type="button"
          aria-label={label}
          title={label}
          onClick={onClick}
          className="p-1"
        >
          <span
            className={`flex size-3.5 items-center justify-center rounded-full text-[11px] font-bold leading-none text-black/60 ring-1 ring-black/20 ${color}`}
          >
            <span
              aria-hidden
              className="opacity-0 transition-opacity group-hover/lights:opacity-100"
            >
              {symbol}
            </span>
          </span>
        </button>
      ))}
    </div>
  );
}

type ToolbarButtonProps = {
  label: string;
  children: ReactNode;
} & ({ href: string; onClick?: never } | { onClick: () => void; href?: never });

/** Botão discreto da barra de título, com ícone e dica. */
export function ToolbarButton({ label, children, href, onClick }: ToolbarButtonProps) {
  const className =
    "flex size-8 items-center justify-center rounded-md text-white/70 transition hover:bg-white/10 hover:text-white";

  return href ? (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      title={label}
      className={className}
    >
      {children}
    </a>
  ) : (
    <button type="button" onClick={onClick} aria-label={label} title={label} className={className}>
      {children}
    </button>
  );
}
