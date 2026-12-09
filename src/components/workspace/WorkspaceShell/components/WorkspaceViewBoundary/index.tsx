'use client';

import { Component, type ErrorInfo } from 'react';
import { RotateCcw } from 'lucide-react';
import type { WorkspaceViewBoundaryProps } from './types';

interface State {
  hasError: boolean;
}

export class WorkspaceViewBoundary extends Component<WorkspaceViewBoundaryProps, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidUpdate(prevProps: WorkspaceViewBoundaryProps) {
    if (this.state.hasError && prevProps.activeFile !== this.props.activeFile) {
      this.setState({ hasError: false });
    }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.warn('[WorkspaceViewBoundary] View render failed:', error, info.componentStack);
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const isEn = this.props.lang === 'en';
    return (
      <div className="mx-auto max-w-xl px-6 py-16">
        <div className="glass-panel space-y-3 rounded-[var(--radius-panel)] p-6">
          <p className="font-mono text-xs text-syn-red">view.error</p>
          <h2 className="text-base font-semibold text-ink">
            {isEn ? 'This tab encountered an error' : 'Esta aba encontrou um erro'}
          </h2>
          <p className="text-xs text-ink-muted">
            {isEn
              ? 'Other tabs remain unaffected. Retry rendering this view below.'
              : 'As demais abas continuam funcionando. Tente recarregar esta visualização abaixo.'}
          </p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false })}
            className="ui-interactive inline-flex h-8 items-center gap-1.5 rounded-[var(--radius-control)] border border-hairline-strong bg-panel px-3 text-xs font-medium text-ink hover:border-syn-cyan hover:text-syn-cyan"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>{isEn ? 'Retry view' : 'Tentar novamente'}</span>
          </button>
        </div>
      </div>
    );
  }
}
