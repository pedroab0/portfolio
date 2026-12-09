/** Normalizes display names in `STACK_CATEGORIES` to tokens stored in career and project stacks. */
export const CAREER_SKILL_ALIASES: Record<string, readonly string[]> = {
  TypeScript: ['typescript', 'ts'],
  JavaScript: ['javascript', 'js'],
  'Next.js': ['next.js', 'nextjs'],
  'Node.js': ['node.js', 'nodejs', 'node'],
  'React Native': ['react native', 'react-native'],
  'React Router': ['react router', 'react-router'],
  'HTML5 / CSS3': ['html5 / css3', 'html', 'css', 'html5', 'css3'],
  'TanStack Query': ['tanstack query', 'tanstack-query', 'react-query'],
  'Redux / Thunk': ['redux / thunk', 'redux'],
  'React Hook Form': ['react hook form', 'react-hook-form'],
  TailwindCSS: ['tailwindcss', 'tailwind'],
  'SASS / SCSS': ['sass / scss', 'sass', 'scss'],
  'Material UI': ['material ui', 'mui'],
  'NextAuth.js': ['nextauth', 'nextauth.js'],
  'React Testing Library': ['react testing library', 'testing-library'],
  'Docker & Swarm': ['docker & swarm', 'docker', 'dockerfile'],
  'GitHub Actions': ['github actions', 'github-actions'],
};

const ALIAS_BY_LOWER = new Map<string, readonly string[]>();
const CANONICAL_KEY_BY_ALIAS = new Map<string, string>();

for (const [name, aliases] of Object.entries(CAREER_SKILL_ALIASES)) {
  const canonical = name.toLowerCase();
  ALIAS_BY_LOWER.set(canonical, aliases);
  CANONICAL_KEY_BY_ALIAS.set(canonical, canonical);
  for (const alias of aliases) {
    CANONICAL_KEY_BY_ALIAS.set(alias.toLowerCase(), canonical);
  }
}

/** Resolves any skill display name or alias to its canonical lowercased curated key. */
export function resolveCanonicalSkillKey(skill: string): string {
  const lower = skill.trim().toLowerCase();
  return CANONICAL_KEY_BY_ALIAS.get(lower) ?? lower;
}

/** Returns true when any token matches the curated skill name or one of its normalized aliases. */
export function matchesSkillToken(
  skill: string,
  tokens: readonly (string | null | undefined)[]
): boolean {
  const canonical = resolveCanonicalSkillKey(skill);
  const candidates = ALIAS_BY_LOWER.get(canonical) ?? [canonical];
  return tokens.some((token) => {
    if (!token) return false;
    const lowerToken = token.toLowerCase();
    return lowerToken === canonical || candidates.includes(lowerToken);
  });
}
