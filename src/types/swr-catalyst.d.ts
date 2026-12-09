/**
 * Ambient type bridge for swr-catalyst@0.3.2 under TypeScript `moduleResolution: "bundler"`.
 * swr-catalyst ships `dist/index.d.ts` at top-level `"types"`, but omits `"types"` inside `"exports"."."`.
 */
declare module 'swr-catalyst' {
  import type { MutatorOptions } from 'swr';

  export type SWRKey<T = unknown> = {
    id: string;
    group?: string;
    data: T;
  } | null;

  export type MutateOptions<TCache, TData> = {
    optimisticUpdate?: (currentData: TCache | undefined, data: TData) => TCache;
    rollbackOnError?: boolean;
  };

  export type MutationOperation = 'create' | 'update' | 'delete';

  export interface MutationErrorContext {
    operation: MutationOperation;
    key: SWRKey | null;
    data?: unknown;
    id?: string | number;
    timestamp: number;
  }

  export class MutationError extends Error {
    readonly name: 'MutationError';
    readonly context: MutationErrorContext;
    readonly originalError: unknown;
    constructor(message: string, context: MutationErrorContext, originalError: unknown);
    getUserMessage(): string;
    isNetworkError(): boolean;
    isValidationError(): boolean;
    toJSON(): {
      context: MutationErrorContext;
      message: string;
      name: string;
      originalError: string | { message: string; name: string; stack: string | undefined };
      stack: string | undefined;
    };
  }

  export function useSWRCreate<TData = unknown, TCache = unknown, TError = Error>(
    key: SWRKey<TData>,
    createFunction: (data: TData) => Promise<unknown>,
    options?: MutateOptions<TCache, TData>
  ): {
    error: TError | null;
    isMutating: boolean;
    trigger: (data: TData) => Promise<unknown>;
  };

  export function useSWRUpdate<TData = unknown, TCache = unknown, TError = Error>(
    key: SWRKey,
    updateFunction: (id: string | number, data: TData) => Promise<unknown>,
    options?: MutateOptions<TCache, { id: string | number; data: TData }>
  ): {
    error: TError | null;
    isMutating: boolean;
    trigger: (id: string | number, data: TData) => Promise<unknown>;
  };

  export function useSWRDelete<TCache = unknown, TError = Error>(
    key: SWRKey,
    deleteFunction: (id: string | number) => Promise<unknown>,
    options?: MutateOptions<TCache, string | number>
  ): {
    error: TError | null;
    isMutating: boolean;
    trigger: (id: string | number) => Promise<unknown>;
  };

  export function useStableKey<T = unknown>(key: SWRKey<T>): SWRKey<T>;

  export function mutateById<T = unknown>(
    ids: string | string[],
    newData?: T,
    options?: MutatorOptions
  ): Promise<void>;

  export function mutateByGroup<T = unknown>(
    groups: string | string[],
    newData?: T,
    options?: MutatorOptions
  ): Promise<void>;

  export function resetCache(preservedKeys?: string | string[] | null): Promise<void>;

  export function to<T>(promise: Promise<T>): Promise<[T | null, unknown | null]>;
}
