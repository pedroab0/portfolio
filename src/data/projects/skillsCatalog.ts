import type { AgentSkillSpec } from './types.ts';

export const AGENT_SKILLS_CATALOG: AgentSkillSpec[] = [
  {
    id: 'figma-extractor',
    domain: 'sdd',
    stepBadge: 'SDD 01 / Ingest',
    title: 'figma-extractor',
    tagline: {
      en: 'Extracts compact Figma node trees, resolved tokens, component props, and PNG previews into .specs/.',
      pt: 'Extrai árvore compacta de nós Figma, tokens resolvidos, props de componentes e previews PNG para .specs/.',
    },
    problemSolved: {
      en: 'Raw Figma REST responses blow up LLM context windows. This scraper strips noise into a clean deterministic AST and never touches app code.',
      pt: 'Respostas cruas da API do Figma estouram o contexto do LLM. Este scraper limpa o ruído em um AST determinístico e nunca toca no código da aplicação.',
    },
    inputLabel: {
      en: 'Figma URL (REST API) or Figma Desktop Plugin export',
      pt: 'Link Figma (REST API) ou export do Plugin Figma Desktop',
    },
    outputLabel: {
      en: '.specs/<node>.json + .specs/<node>.png',
      pt: '.specs/<node>.json + .specs/<node>.png',
    },
    artifacts: ['.specs/<name>.json', '.specs/<name>.png', 'resolved design tokens'],
  },
  {
    id: 'figma-to-spec',
    domain: 'sdd',
    stepBadge: 'SDD 02 / Plan',
    title: 'figma-to-spec',
    tagline: {
      en: 'Turns a Figma URL or .specs/*.json into a structured Markdown UI handoff & codebase gap-analysis spec.',
      pt: 'Transforma uma URL Figma ou .specs/*.json em uma spec Markdown estruturada de handoff e gap-analysis do código.',
    },
    problemSolved: {
      en: 'Gives engineers and AI agents a reviewable contract before any UI code is written: layout tree, copy inventory, tokens, assets, and missing components.',
      pt: 'Entrega a devs e agentes um contrato revisável antes de escrever código: árvore de layout, inventário de copy, tokens, assets e componentes faltantes.',
    },
    inputLabel: {
      en: 'Figma URL or local .specs/*.json AST',
      pt: 'Link Figma ou AST local .specs/*.json',
    },
    outputLabel: {
      en: '.specs/<name>-ui.spec.md',
      pt: '.specs/<name>-ui.spec.md',
    },
    artifacts: ['layout tree', 'copy inventory', 'codebase gap analysis'],
  },
  {
    id: 'figma-node-builder',
    domain: 'sdd',
    stepBadge: 'SDD 03 / Build',
    title: 'figma-node-builder',
    tagline: {
      en: 'Grounded UI builder that implements production components from reviewed .specs/*.json + preview PNGs.',
      pt: 'Builder de UI fundamentado que implementa componentes de produção a partir dos .specs/*.json revisados e PNGs.',
    },
    problemSolved: {
      en: 'Eliminates CSS guessing and visual drift by cross-checking exact spacing, typography, and token bindings against both the JSON AST and visual preview.',
      pt: 'Elimina chutes de CSS e deriva visual cruzando espaçamento, tipografia e tokens exatos entre o AST JSON e o preview visual.',
    },
    inputLabel: {
      en: 'Reviewed .specs/*.json + *.png + optional -ui.spec.md',
      pt: '.specs/*.json revisado + *.png + -ui.spec.md opcional',
    },
    outputLabel: {
      en: 'Production React / Tailwind / CSS components',
      pt: 'Componentes React / Tailwind / CSS de produção',
    },
    artifacts: ['exact spacing & tokens', 'zero CSS hallucinations', 'semantic HTML'],
  },
  {
    id: 'figma-to-code',
    domain: 'fast',
    stepBadge: 'One-Shot',
    title: 'figma-to-code',
    tagline: {
      en: 'Direct single-turn conversion from a Figma frame link straight into clean UI code.',
      pt: 'Conversão direta em um único turno de um frame Figma para código de UI limpo.',
    },
    problemSolved: {
      en: 'Ideal for rapid prototyping and standalone components when you want speed without the intermediate .specs/ review checkpoint.',
      pt: 'Ideal para prototipagem rápida e componentes isolados quando você precisa de velocidade sem etapa intermediária de revisão em .specs/.',
    },
    inputLabel: {
      en: 'Figma Frame URL',
      pt: 'URL do Frame no Figma',
    },
    outputLabel: {
      en: 'Standalone UI component code',
      pt: 'Código de componente UI pronto',
    },
    artifacts: ['single-turn output', 'zero intermediate files', 'rapid prototyping'],
  },
  {
    id: 'generate-meta-repo',
    domain: 'architecture',
    stepBadge: 'Architecture',
    title: 'generate-meta-repo',
    tagline: {
      en: 'Scaffolds a Manifest-based Multi-root Workspace (Meta-Repo) with Docker dev stack and layered AI governance.',
      pt: 'Cria um Meta-Repo multi-root baseado em manifesto com stack Docker local e governança de IA em camadas.',
    },
    problemSolved: {
      en: 'Standardizes poly-repo teams with a single bootstrap script, cross-repo linking, consistent local Docker Compose stack, and shared AGENTS.md / CLAUDE.md rules.',
      pt: 'Padroniza times multi-repositório com bootstrap único, vinculação entre repos, stack Docker Compose consistente e regras compartilhadas em AGENTS.md / CLAUDE.md.',
    },
    inputLabel: {
      en: 'Target workspace repositories & architecture manifest',
      pt: 'Repositórios do workspace e manifesto de arquitetura',
    },
    outputLabel: {
      en: 'repos.json + Makefile + docker-compose + .code-workspace + AGENTS.md',
      pt: 'repos.json + Makefile + docker-compose + .code-workspace + AGENTS.md',
    },
    artifacts: ['repos.json', 'Makefile + Docker Compose', 'AGENTS.md & CLAUDE.md'],
  },
];
