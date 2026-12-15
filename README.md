# Portfólio de Lucas Maia

Meu portfólio pessoal, com tecnologias, projetos e contato. Tem dois temas visuais (profissional e pessoal) e animações feitas com Framer Motion e Canvas.

![Página inicial do portfólio](docs/preview.jpg)

## Tecnologias

React, TypeScript, Vite, Tailwind CSS e Framer Motion.

## Como rodar

Requer Node.js 20 ou superior.

```bash
npm install
npm run dev
```

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Verifica os tipos e gera a versão de produção em `dist/` |
| `npm run preview` | Serve localmente a versão de produção |

## Estrutura

```
src/
  app/
    sections/     Seções da página (Hero, About, Projects)
    components/   Componentes usados pelas seções
  assets/images/  Imagens em WebP e ícones
  data/           Textos, projetos, tecnologias e links
  styles/         Tailwind e cores dos dois temas
public/           Currículo, favicon e imagem de compartilhamento
```

Para mudar o conteúdo, edite os arquivos em `src/data`.

## Publicação

A prévia do link em redes sociais precisa da URL completa do site. Na Vercel ela é detectada pelas variáveis de sistema do projeto. Em outro serviço, defina `SITE_URL` no build:

```bash
SITE_URL=https://seu-dominio.com npm run build
```
