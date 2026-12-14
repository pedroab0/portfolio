import type { BreuCliToolId, BreuCliToolSpec } from './types.ts';

export const BREU_NPX_CMD = 'npx @pedroab0/breu@latest';
export const BREU_GLOBAL_INSTALL_CMD = 'npm install -g @pedroab0/breu';

export const BREU_CLI_TOOL_ORDER: readonly BreuCliToolId[] = [
  'vscode',
  'warp',
  'zsh',
  'gemini',
  'opencode',
  't3code',
  'claude',
];

export const BREU_CLI_AI_TOOLS: readonly BreuCliToolId[] = [
  'gemini',
  'opencode',
  't3code',
  'claude',
];

export const BREU_CLI_TOOLS: readonly BreuCliToolSpec[] = [
  {
    id: 'vscode',
    name: 'VS Code / VSCodium',
    detectedLabel: 'code CLI',
    outputPath: { en: 'pedroab0.breu extension', pt: 'Extensão pedroab0.breu' },
    activation: { en: 'Preferences > Color Theme > Breu', pt: 'Preferências > Tema de Cores > Breu' },
    supportsSymlink: false,
  },
  {
    id: 'warp',
    name: 'Warp Terminal',
    detectedLabel: '~/.warp',
    outputPath: '~/.warp/themes/breu.yaml',
    activation: { en: 'Settings > Appearance > Breu', pt: 'Configurações > Aparência > Breu' },
    supportsSymlink: true,
  },
  {
    id: 'zsh',
    name: 'Zsh (Prompt & Syntax)',
    detectedLabel: 'Oh My Zsh',
    outputPath: '~/.oh-my-zsh/custom/themes/breu.zsh-theme + ~/.breu-zsh-syntax.zsh',
    activation: {
      en: 'ZSH_THEME="breu" + source ~/.breu-zsh-syntax.zsh',
      pt: 'ZSH_THEME="breu" + source ~/.breu-zsh-syntax.zsh',
    },
    supportsSymlink: true,
  },
  {
    id: 'gemini',
    name: 'Gemini CLI',
    detectedLabel: '~/.gemini',
    outputPath: '~/.gemini/breu-gemini.json',
    activation: {
      en: 'Run /theme or set ui.theme in ~/.gemini/settings.json',
      pt: 'Execute /theme ou defina ui.theme em ~/.gemini/settings.json',
    },
    supportsSymlink: true,
  },
  {
    id: 'opencode',
    name: 'OpenCode',
    detectedLabel: '~/.config/opencode',
    outputPath: '~/.config/opencode/themes/breu.json',
    localOutputPath: '.opencode/themes/breu.json',
    activation: {
      en: 'Run /theme and pick "breu" (requires COLORTERM=truecolor)',
      pt: 'Execute /theme e escolha "breu" (requer COLORTERM=truecolor)',
    },
    supportsSymlink: true,
  },
  {
    id: 't3code',
    name: 'T3 Code',
    detectedLabel: '~/.t3',
    outputPath: '~/.t3/userdata/themes/breu.json',
    activation: {
      en: 'Settings > Appearance > Breu (or t3 theme set breu)',
      pt: 'Configurações > Aparência > Breu (ou t3 theme set breu)',
    },
    supportsSymlink: true,
    isNew: true,
  },
  {
    id: 'claude',
    name: 'Claude Code',
    detectedLabel: '~/.claude',
    outputPath: '~/.claude/themes/breu.json',
    activation: {
      en: 'Run /theme > Breu or set "theme": "custom:breu" (hot-reloads)',
      pt: 'Execute /theme > Breu ou defina "theme": "custom:breu" (hot-reload)',
    },
    supportsSymlink: true,
    isNew: true,
  },
];

export const BREU_CLI_TOOL_MAP: Readonly<Record<BreuCliToolId, BreuCliToolSpec>> = Object.fromEntries(
  BREU_CLI_TOOLS.map((tool) => [tool.id, tool]),
) as Record<BreuCliToolId, BreuCliToolSpec>;
