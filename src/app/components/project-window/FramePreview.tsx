import { useState } from "react";

type FramePreviewProps = {
  src: string;
  title: string;
  /** Muda para forçar o iframe a recarregar. */
  reloadKey?: number;
};

/** Iframe que ocupa a janela inteira, com um indicador enquanto carrega. */
export function FramePreview({ src, title, reloadKey = 0 }: FramePreviewProps) {
  const [loadedKey, setLoadedKey] = useState<number | null>(null);
  const isLoading = loadedKey !== reloadKey;

  return (
    <div className="absolute inset-0 bg-[#0e0f15]">
      {isLoading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-white/70">
          <span className="size-8 animate-spin rounded-full border-2 border-white/15 border-t-white/70" />
          Carregando…
        </div>
      )}
      <iframe
        key={reloadKey}
        src={src}
        title={title}
        allowFullScreen
        onLoad={() => setLoadedKey(reloadKey)}
        className={`size-full transition-opacity duration-500 ${isLoading ? "opacity-0" : "opacity-100"}`}
      />
    </div>
  );
}
