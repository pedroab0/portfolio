import { runCnpjCommand } from './cnpjHelper';
import { dispatchTerminalCommand } from './dispatch';
import type { TerminalContext, TerminalExecutionResult } from './types';

/**
 * Parses and executes a single Breu Glass OS terminal command string.
 *
 * @param rawInput - Raw user input line.
 * @param ctx - Workspace callbacks, live files/projects, and active locale.
 * @returns Output lines and optional control flags (`shouldClear`, `cue`).
 */
export function executeTerminalCommand(
  rawInput: string,
  ctx: TerminalContext
): TerminalExecutionResult {
  return dispatchTerminalCommand(rawInput, ctx, runCnpjCommand);
}
