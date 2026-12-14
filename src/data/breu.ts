import type { BreuCliToolId } from '../types/projects.ts';

export const BREU_SWATCHES = [
  {
    name: 'Black',
    token: '*BG',
    hex: '#000000',
    varName: '--color-canvas',
    role: { en: 'Editor & terminal canvas', pt: 'Canvas do editor e terminal' },
  },
  {
    name: 'Foreground',
    token: '*FG',
    hex: '#F8F8F2',
    varName: '--color-ink',
    role: { en: 'Primary text & variables', pt: 'Texto principal e variáveis' },
  },
  {
    name: 'Cyan',
    token: '*CYAN',
    hex: '#8BE9FD',
    varName: '--color-syn-cyan',
    role: { en: 'Keywords, storage, links, cursor', pt: 'Keywords, armazenamento, links, cursor' },
  },
  {
    name: 'Green',
    token: '*GREEN',
    hex: '#50FA7B',
    varName: '--color-syn-green',
    role: { en: 'Functions, attributes, prompt ok', pt: 'Funções, atributos, status ok' },
  },
  {
    name: 'Pink',
    token: '*PINK',
    hex: '#FF79C6',
    varName: '--color-syn-pink',
    role: { en: 'Types, JSX tags, git branch', pt: 'Tipos, tags JSX, branch git' },
  },
  {
    name: 'Purple',
    token: '*PURPLE',
    hex: '#BD93F9',
    varName: '--color-syn-purple',
    role: { en: 'Constants, headings, this/self', pt: 'Constantes, títulos, this/self' },
  },
  {
    name: 'Orange',
    token: '*ORANGE',
    hex: '#FFB86C',
    varName: '--color-syn-orange',
    role: { en: 'Parameters, warnings, modified', pt: 'Parâmetros, avisos, modificados' },
  },
  {
    name: 'Yellow',
    token: '*YELLOW',
    hex: '#F1FA8C',
    varName: '--color-syn-yellow',
    role: { en: 'Strings, quotes, blockquotes', pt: 'Strings, aspas, citações' },
  },
  {
    name: 'Blue',
    token: '*BLUE',
    hex: '#179FFF',
    varName: '--color-syn-blue',
    role: { en: 'Classes, badges, info signals', pt: 'Classes, badges, sinais info' },
  },
  {
    name: 'Red',
    token: '*RED',
    hex: '#FF5555',
    varName: '--color-syn-red',
    role: { en: 'Errors, deletions, RegExp', pt: 'Erros, remoções, RegExp' },
  },
] as const;

export type BreuTokenId = (typeof BREU_SWATCHES)[number]['token'];

export type BreuToolTarget =
  | 'VS Code'
  | 'Warp'
  | 'Zsh'
  | 'Gemini CLI'
  | 'OpenCode'
  | 'T3 Code'
  | 'Claude Code';

export const BREU_TOOL_TARGETS: BreuToolTarget[] = [
  'VS Code',
  'Warp',
  'Zsh',
  'Gemini CLI',
  'OpenCode',
  'T3 Code',
  'Claude Code',
];

export interface BreuPresetEntry {
  cliToolId: BreuCliToolId;
  comment: string;
  entries: Array<{ key: string; value: string; sep?: string }>;
  shellLine?: { dir: string; branch: string; command: string };
  note: { en: string; pt: string };
  isNew?: boolean;
}

export const BREU_TARGET_PRESETS: Record<BreuToolTarget, BreuPresetEntry> = {
  'VS Code': {
    cliToolId: 'vscode',
    comment: '# Compiled from src/breu.yml -> themes/breu-color-theme.json',
    entries: [
      { key: '"workbench.colorTheme"', value: '"Breu"', sep: ',' },
      { key: '"editor.background"', value: '"#000000"', sep: ',' },
      { key: '"editorCursor.foreground"', value: '"#8BE9FD"' },
    ],
    note: {
      en: 'Installs pedroab0.breu across detected code, codium, and code-insiders CLIs.',
      pt: 'Instala pedroab0.breu em todas as CLIs detectadas (code, codium e code-insiders).',
    },
  },
  Warp: {
    cliToolId: 'warp',
    comment: '# ~/.warp/themes/breu.yaml',
    entries: [
      { key: 'background', value: '"#000000"' },
      { key: 'foreground', value: '"#F8F8F2"' },
      { key: 'accent', value: '"#8BE9FD"' },
    ],
    note: {
      en: 'Pure #000000 terminal canvas with full 16-color Breu ANSI palette (macOS & Linux XDG).',
      pt: 'Canvas de terminal #000000 puro com paleta ANSI Breu completa (macOS e Linux XDG).',
    },
  },
  Zsh: {
    cliToolId: 'zsh',
    comment: '# TrueColor Zsh prompt (breu.zsh-theme) + zsh-syntax-highlighting',
    entries: [],
    shellLine: { dir: '~/projects/portfolio', branch: '[main]', command: 'npx @pedroab0/breu@latest' },
    note: {
      en: 'Supports Oh My Zsh ($ZSH_CUSTOM) and standalone ~/.zshrc with syntax highlighting.',
      pt: 'Suporta Oh My Zsh ($ZSH_CUSTOM) e ~/.zshrc standalone com syntax highlighting.',
    },
  },
  'Gemini CLI': {
    cliToolId: 'gemini',
    comment: '# ~/.gemini/breu-gemini.json (or inline in settings.json)',
    entries: [
      { key: '"Background"', value: '"#000000"', sep: ',' },
      { key: '"AccentBlue"', value: '"#179FFF"', sep: ',' },
      { key: '"AccentCyan"', value: '"#8BE9FD"' },
    ],
    note: {
      en: 'Respects $GEMINI_CLI_HOME and activates via /theme or ~/.gemini/settings.json.',
      pt: 'Respeita $GEMINI_CLI_HOME e ativa via /theme ou ~/.gemini/settings.json.',
    },
  },
  OpenCode: {
    cliToolId: 'opencode',
    comment: '# ~/.config/opencode/themes/breu.json (or .opencode with --local)',
    entries: [
      { key: '"background"', value: '"none"', sep: ',' },
      { key: '"backgroundElement"', value: '"#08090B"', sep: ',' },
      { key: '"backgroundMenu"', value: '"#000000"', sep: ',' },
      { key: '"syntaxOperator"', value: '"#8BE9FD"' },
    ],
    note: {
      en: 'Aligned with VS Code palette: near-black prompt bar, #000000 menus, and --local workspace scope.',
      pt: 'Alinhado à paleta VS Code: barra near-black, menus #000000 e escopo de workspace via --local.',
    },
  },
  'T3 Code': {
    cliToolId: 't3code',
    comment: '# ~/.t3/userdata/themes/breu.json (61 UI roles + syntax.dark + frosted glass CSS)',
    entries: [
      { key: '"appearance"', value: '"dark"', sep: ',' },
      { key: '"canvas"', value: '"#000000"', sep: ',' },
      { key: '"chrome"', value: '"#00000000"', sep: ',' },
      { key: '"surfaceOverlay"', value: '"#00000073"', sep: ',' },
      { key: '"accent"', value: '"#179FFF"', sep: ',' },
      { key: '"focus"', value: '"#8BE9FD"' },
    ],
    note: {
      en: 'Transparent chrome, frosted glass blur(12px) modals/composer/toasts, #000000 code blocks, and cyan inline code. Activate with: t3 theme set breu.',
      pt: 'Chrome transparente, modais/composer/toasts em vidro fosco blur(12px), blocos de código #000000 e código inline ciano. Ative com: t3 theme set breu.',
    },
    isNew: true,
  },
  'Claude Code': {
    cliToolId: 'claude',
    comment: '# ~/.claude/themes/breu.json (63 TrueColor overrides, live hot-reload)',
    entries: [
      { key: '"name"', value: '"Breu"', sep: ',' },
      { key: '"base"', value: '"dark"', sep: ',' },
      { key: '"claude"', value: '"#179FFF"', sep: ',' },
      { key: '"permission"', value: '"#8BE9FD"', sep: ',' },
      { key: '"diffAdded"', value: '"#042807"', sep: ',' },
      { key: '"diffRemoved"', value: '"#380707"' },
    ],
    note: {
      en: 'TrueColor OLED surface & diff blends (mixHex/darkTint), shimmers, 8 subagent colors, and ultrathink rainbow. Activate via /theme or "theme": "custom:breu".',
      pt: 'Superfícies e diffs OLED TrueColor (mixHex/darkTint), shimmers, 8 cores de subagentes e arco-íris ultrathink. Ative via /theme ou "theme": "custom:breu".',
    },
    isNew: true,
  },
};
