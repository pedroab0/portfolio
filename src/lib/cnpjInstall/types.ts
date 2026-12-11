export type CnpjModuleId = 'utils' | 'core' | 'zod' | 'docs';

export type PackageManager = 'npm' | 'pnpm' | 'yarn' | 'bun';

/** One module installable via `npx cnpj-vo add <module>`. Mirrors the package's CLI manifest. */
export interface CnpjInstallModule {
  id: CnpjModuleId;
  /** Leaf file paths written relative to the destination folder. */
  files: readonly string[];
  /** Modules that are installed automatically alongside this one. */
  requires: readonly CnpjModuleId[];
  /** npm packages the module needs at runtime. */
  npm: readonly string[];
  /** Optional modules are not part of `add all`. */
  optional: boolean;
}

export interface NpxCommandOptions {
  /** Destination folder; omitted from the command when equal to the CLI default. */
  dir?: string;
  dryRun?: boolean;
}
