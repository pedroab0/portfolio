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

export type BreuToolTarget = 'VS Code' | 'Warp' | 'Zsh' | 'Gemini CLI' | 'OpenCode';

export const BREU_TOOL_TARGETS: BreuToolTarget[] = [
  'VS Code',
  'Warp',
  'Zsh',
  'Gemini CLI',
  'OpenCode',
];

export interface BreuPresetEntry {
  comment: string;
  entries: Array<{ key: string; value: string; sep?: string }>;
  shellLine?: { dir: string; branch: string; command: string };
}

export const BREU_TARGET_PRESETS: Record<BreuToolTarget, BreuPresetEntry> = {
  'VS Code': {
    comment: '# Compiled from src/breu.yml -> themes/breu-color-theme.json',
    entries: [
      { key: '"workbench.colorTheme"', value: '"Breu"', sep: ',' },
      { key: '"editor.background"', value: '"#000000"', sep: ',' },
      { key: '"editorCursor.foreground"', value: '"#8BE9FD"' },
    ],
  },
  Warp: {
    comment: '# ~/.warp/themes/breu.yaml',
    entries: [
      { key: 'background', value: '"#000000"' },
      { key: 'foreground', value: '"#F8F8F2"' },
      { key: 'accent', value: '"#8BE9FD"' },
    ],
  },
  Zsh: {
    comment: '# TrueColor Zsh prompt (breu.zsh-theme)',
    entries: [],
    shellLine: { dir: '~/projects/portfolio', branch: '[main]', command: 'npx @pedroab0/breu' },
  },
  'Gemini CLI': {
    comment: '# ~/.gemini/settings.json (Breu palette)',
    entries: [{ key: '"theme"', value: '"Breu"' }],
  },
  OpenCode: {
    comment: '# breu-opencode.json (native terminal #000000 inherit)',
    entries: [
      { key: '"background"', value: '"none"', sep: ',' },
      { key: '"primary"', value: '"#179FFF"', sep: ',' },
      { key: '"accent"', value: '"#8BE9FD"' },
    ],
  },
};
