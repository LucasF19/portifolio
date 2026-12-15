import { useEffect, useState } from "react";
import DOMPurify from "dompurify";
import { FaCodeBranch, FaRegFile, FaRegFolder, FaRegStar } from "react-icons/fa";

type RepoFile = { name: string; type: "file" | "dir"; html_url: string };

type Repo = {
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
  files: RepoFile[];
  readme: string;
};

const languageColors: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  "C#": "#178600",
  Vue: "#41b883",
  HTML: "#e34c26",
  CSS: "#563d7c",
};

/** O GitHub não deixa ser aberto em iframe, então os dados vêm da API pública. */
const cache = new Map<string, Promise<Repo>>();

function loadRepo(fullName: string) {
  if (!cache.has(fullName)) {
    const request = fetchRepo(fullName);
    request.catch(() => cache.delete(fullName));
    cache.set(fullName, request);
  }
  return cache.get(fullName)!;
}

async function fetchRepo(fullName: string): Promise<Repo> {
  const api = `https://api.github.com/repos/${fullName}`;
  const getJson = async (url: string) => {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`GitHub respondeu ${response.status}`);
    return response.json();
  };

  const [repo, files, readmeHtml] = await Promise.all([
    getJson(api),
    getJson(`${api}/contents`).catch(() => []),
    fetch(`${api}/readme`, { headers: { Accept: "application/vnd.github.html+json" } }).then(
      (response) => (response.ok ? response.text() : ""),
    ),
  ]);

  return {
    description: repo.description,
    language: repo.language,
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    updatedAt: repo.pushed_at,
    files: (files as RepoFile[]).sort(
      (a, b) => Number(b.type === "dir") - Number(a.type === "dir") || a.name.localeCompare(b.name),
    ),
    readme: sanitizeReadme(readmeHtml, fullName, repo.default_branch),
  };
}

/** Limpa o HTML do README e corrige links e imagens relativos ao repositório. */
function sanitizeReadme(html: string, fullName: string, branch: string) {
  const rawBase = `https://raw.githubusercontent.com/${fullName}/${branch}/`;
  const blobBase = `https://github.com/${fullName}/blob/${branch}/`;
  const isRelative = (url: string) => !/^([a-z]+:|\/\/|#)/i.test(url);

  DOMPurify.addHook("afterSanitizeAttributes", (node) => {
    const src = node.getAttribute("src");
    if (node.tagName === "IMG" && src && isRelative(src)) {
      node.setAttribute("src", new URL(src.replace(/^\//, ""), rawBase).href);
    }

    const href = node.getAttribute("href");
    if (node.tagName === "A" && href && !href.startsWith("#")) {
      if (isRelative(href))
        node.setAttribute("href", new URL(href.replace(/^\//, ""), blobBase).href);
      node.setAttribute("target", "_blank");
      node.setAttribute("rel", "noreferrer");
    }
  });

  try {
    return DOMPurify.sanitize(html, { ADD_ATTR: ["target"] });
  } finally {
    DOMPurify.removeHook("afterSanitizeAttributes");
  }
}

type State = { status: "loading" } | { status: "error" } | { status: "ready"; repo: Repo };

export function RepoPreview({ fullName, url }: { fullName: string; url: string }) {
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    let isCurrent = true;
    loadRepo(fullName).then(
      (repo) => isCurrent && setState({ status: "ready", repo }),
      () => isCurrent && setState({ status: "error" }),
    );
    return () => {
      isCurrent = false;
    };
  }, [fullName]);

  if (state.status === "loading") {
    return (
      <div className="absolute inset-0 space-y-4 p-8" aria-label="Carregando repositório">
        {[60, 90, 75, 40, 85].map((width, index) => (
          <div
            key={index}
            style={{ width: `${width}%` }}
            className="h-4 animate-pulse rounded bg-white/10"
          />
        ))}
      </div>
    );
  }

  if (state.status === "error") {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8 text-center">
        <p className="text-lg">Não foi possível carregar o repositório agora.</p>
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-primary px-5 pb-2 pt-2.5 font-semibold"
        >
          Abrir no GitHub
        </a>
      </div>
    );
  }

  const { repo } = state;

  return (
    <div className="absolute inset-0 flex flex-col md:flex-row">
      <aside className="shrink-0 border-white/10 bg-black/20 p-4 max-md:border-b md:w-64 md:overflow-y-auto md:border-r">
        {repo.description && <p className="leading-relaxed">{repo.description}</p>}

        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[15px] text-white/70">
          {repo.language && (
            <li className="flex items-center gap-1.5">
              <span
                className="size-2.5 rounded-full"
                style={{ background: languageColors[repo.language] ?? "#8b949e" }}
              />
              {repo.language}
            </li>
          )}
          <li className="flex items-center gap-1.5">
            <FaRegStar aria-hidden className="-mt-0.5" /> {repo.stars}
            <span className="sr-only">estrelas</span>
          </li>
          <li className="flex items-center gap-1.5">
            <FaCodeBranch aria-hidden className="-mt-0.5" /> {repo.forks}
            <span className="sr-only">forks</span>
          </li>
        </ul>
        <p className="mt-1 text-sm text-white/50">
          Atualizado em{" "}
          {new Date(repo.updatedAt).toLocaleDateString("pt-BR", { dateStyle: "long" })}
        </p>

        {repo.files.length > 0 && (
          <ul className="mt-4 hidden space-y-0.5 md:block">
            {repo.files.map((file) => (
              <li key={file.name}>
                <a
                  href={file.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded-md px-2 pb-1 pt-1.5 text-[15px] transition hover:bg-white/10"
                >
                  {file.type === "dir" ? (
                    <FaRegFolder aria-hidden className="-mt-0.5 shrink-0 text-soft" />
                  ) : (
                    <FaRegFile aria-hidden className="-mt-0.5 shrink-0 text-white/50" />
                  )}
                  <span className="truncate">{file.name}</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </aside>

      <div className="min-h-0 flex-1 overflow-y-auto">
        {repo.readme ? (
          <article
            className="readme p-6 md:p-8"
            dangerouslySetInnerHTML={{ __html: repo.readme }}
          />
        ) : (
          <p className="p-8 text-white/70">Este repositório ainda não tem README.</p>
        )}
      </div>
    </div>
  );
}
