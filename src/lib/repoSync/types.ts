/** Parsed name and description fields extracted from a `SKILL.md` YAML frontmatter block. */
export interface SkillFrontmatter {
  name: string;
  description: string;
}

/** Metadata for a skill discovered dynamically from the `pedroab0/skills` repository. */
export interface DiscoveredSkillMeta extends SkillFrontmatter {
  id: string;
}

/** Parsed theme rule and palette color summary extracted from Breu's YAML source. */
export interface BreuYamlSummary {
  ruleCount: number;
  hexCount: number;
}
