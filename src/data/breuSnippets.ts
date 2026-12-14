import type { BreuTokenId } from './breu';

export type BreuInspectorLang = 'TSX' | 'CSS' | 'JSON' | 'Bash';

export interface BreuCodeSpan {
  text: string;
  token?: BreuTokenId;
}

export const BREU_INSPECTOR_LANGUAGES: readonly BreuInspectorLang[] = ['TSX', 'CSS', 'JSON', 'Bash'];

export const BREU_INSPECTOR_SNIPPETS: Record<BreuInspectorLang, BreuCodeSpan[][]> = {
  TSX: [
    [{ text: 'import', token: '*CYAN' }, { text: ' { useSWRCreate } ', token: '*FG' }, { text: 'from', token: '*CYAN' }, { text: " 'swr-catalyst'", token: '*YELLOW' }, { text: ';', token: '*FG' }],
    [{ text: 'const', token: '*CYAN' }, { text: ' MAX_RETRY', token: '*PURPLE' }, { text: ' = ', token: '*PINK' }, { text: '3', token: '*PURPLE' }, { text: ';', token: '*FG' }],
    [{ text: 'export function ', token: '*CYAN' }, { text: 'ThemeCard', token: '*GREEN' }, { text: '(', token: '*FG' }, { text: 'accent', token: '*ORANGE' }, { text: ': ', token: '*FG' }, { text: 'HexColor', token: '*PINK' }, { text: ') {', token: '*FG' }],
    [{ text: '  if', token: '*CYAN' }, { text: ' (!', token: '*FG' }, { text: 'accent', token: '*ORANGE' }, { text: ') ', token: '*FG' }, { text: 'throw new ', token: '*RED' }, { text: 'Error', token: '*BLUE' }, { text: '(', token: '*FG' }, { text: '"Missing token"', token: '*YELLOW' }, { text: ');', token: '*FG' }],
    [{ text: '  return ', token: '*CYAN' }, { text: '<section ', token: '*PINK' }, { text: 'data-theme', token: '*GREEN' }, { text: '=', token: '*FG' }, { text: '"breu"', token: '*YELLOW' }, { text: '>{', token: '*PINK' }, { text: 'MAX_RETRY', token: '*PURPLE' }, { text: '}</section>', token: '*PINK' }, { text: ';', token: '*FG' }],
    [{ text: '}', token: '*FG' }],
  ],
  CSS: [
    [{ text: ':root', token: '*PINK' }, { text: ' {', token: '*FG' }],
    [{ text: '  --breu-canvas', token: '*CYAN' }, { text: ': ', token: '*FG' }, { text: '#000000', token: '*PURPLE' }, { text: ';', token: '*FG' }],
    [{ text: '  --breu-accent', token: '*CYAN' }, { text: ': ', token: '*FG' }, { text: '#8BE9FD', token: '*BLUE' }, { text: ';', token: '*FG' }],
    [{ text: '  --breu-ok', token: '*CYAN' }, { text: ': ', token: '*FG' }, { text: '#50FA7B', token: '*GREEN' }, { text: ';', token: '*FG' }],
    [{ text: '  --breu-warn', token: '*CYAN' }, { text: ': ', token: '*FG' }, { text: '#FFB86C', token: '*ORANGE' }, { text: ';', token: '*FG' }],
    [{ text: '  --breu-err', token: '*CYAN' }, { text: ': ', token: '*FG' }, { text: '#FF5555', token: '*RED' }, { text: ';', token: '*FG' }],
    [{ text: '}', token: '*FG' }],
  ],
  JSON: [
    [{ text: '{', token: '*FG' }],
    [{ text: '  "name"', token: '*CYAN' }, { text: ': ', token: '*FG' }, { text: '"Breu"', token: '*YELLOW' }, { text: ',', token: '*FG' }],
    [{ text: '  "base"', token: '*CYAN' }, { text: ': ', token: '*FG' }, { text: '"dark"', token: '*YELLOW' }, { text: ',', token: '*FG' }],
    [{ text: '  "version"', token: '*CYAN' }, { text: ': ', token: '*FG' }, { text: '"1.3.0"', token: '*PURPLE' }, { text: ',', token: '*FG' }],
    [{ text: '  "targets"', token: '*CYAN' }, { text: ': [', token: '*FG' }, { text: '"VS Code"', token: '*GREEN' }, { text: ', ', token: '*FG' }, { text: '"T3 Code"', token: '*BLUE' }, { text: ', ', token: '*FG' }, { text: '"Claude Code"', token: '*PINK' }, { text: ', ', token: '*FG' }, { text: '"+4"', token: '*ORANGE' }, { text: ']', token: '*FG' }],
    [{ text: '}', token: '*FG' }],
  ],
  Bash: [
    [{ text: '➜ ', token: '*GREEN' }, { text: '~/projects/breu ', token: '*CYAN' }, { text: '[main] ', token: '*PINK' }, { text: 'npx @pedroab0/breu@latest ', token: '*FG' }, { text: '--tools', token: '*ORANGE' }, { text: ' t3code,claude', token: '*YELLOW' }],
    [{ text: '✔ ', token: '*GREEN' }, { text: 'Installed ', token: '*FG' }, { text: '~/.t3/userdata/themes/breu.json', token: '*BLUE' }, { text: ' & ', token: '*PINK' }, { text: '~/.claude/themes/breu.json', token: '*PURPLE' }],
    [{ text: '✖ ', token: '*RED' }, { text: 'Zero washed-out grays detected (#000000 pure OLED canvas)', token: '*FG' }],
  ],
};
