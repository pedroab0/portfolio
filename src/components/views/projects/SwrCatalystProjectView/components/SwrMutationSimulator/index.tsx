'use client';

import { SWRConfig } from 'swr';
import { MutationTimelinePanel, SandboxHeader, TodoMutationPanel } from './components';
import type { SwrMutationSimulatorProps } from './types';
import { useSwrSandbox } from './useSwrSandbox';

function createSandboxCacheProvider() {
  return new Map();
}

const SANDBOX_SWR_CONFIG = {
  provider: createSandboxCacheProvider,
  revalidateOnFocus: false,
  revalidateOnReconnect: false,
};

function SwrMutationSandboxInner({ lang }: SwrMutationSimulatorProps) {
  const {
    todos,
    mode,
    isMutating,
    lastError,
    timeline,
    changeMode,
    createTask,
    toggleTask,
    deleteTask,
    resetSandbox,
  } = useSwrSandbox(lang);

  return (
    <section className="glass-panel overflow-hidden rounded-[var(--radius-panel)]">
      <SandboxHeader
        lang={lang}
        mode={mode}
        isMutating={isMutating}
        onChangeMode={changeMode}
        onReset={() => void resetSandbox()}
      />
      <div className="grid grid-cols-1 divide-y divide-hairline lg:grid-cols-12 lg:divide-x lg:divide-y-0">
        <TodoMutationPanel
          lang={lang}
          todos={todos}
          isMutating={isMutating}
          lastError={lastError}
          onCreate={(title) => void createTask(title)}
          onToggle={(todo) => void toggleTask(todo)}
          onDelete={(todo) => void deleteTask(todo)}
        />
        <MutationTimelinePanel lang={lang} isMutating={isMutating} timeline={timeline} />
      </div>
    </section>
  );
}

export function SwrMutationSimulator({ lang }: SwrMutationSimulatorProps) {
  return (
    <SWRConfig value={SANDBOX_SWR_CONFIG}>
      <SwrMutationSandboxInner lang={lang} />
    </SWRConfig>
  );
}
