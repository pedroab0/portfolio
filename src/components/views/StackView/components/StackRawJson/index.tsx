import type { StackRawJsonProps } from './types';

export function StackRawJson({ rawJson }: StackRawJsonProps) {
  return (
    <div className="glass-panel overflow-hidden rounded-[var(--radius-panel)]">
      <pre className="breu-scroll overflow-x-auto bg-canvas p-5 font-mono text-xs leading-6">
        <code>
          {rawJson.split('\n').map((line, idx) => {
            const keyMatch = line.match(/^(\s*)("[^"]+")(:\s*)(.*)$/);
            const strMatch = line.match(/^(\s*)("[^"]+")(,?)$/);
            return (
              <span key={idx} className="flex">
                <span
                  aria-hidden="true"
                  className="tnum mr-4 w-5 shrink-0 select-none text-right text-line-number"
                >
                  {idx + 1}
                </span>
                {keyMatch ? (
                  <span>
                    {keyMatch[1]}
                    <span className="text-syn-cyan">{keyMatch[2]}</span>
                    <span className="text-syn-pink">{keyMatch[3]}</span>
                    <span className="text-ink">{keyMatch[4]}</span>
                  </span>
                ) : strMatch ? (
                  <span>
                    {strMatch[1]}
                    <span className="text-syn-yellow">{strMatch[2]}</span>
                    <span className="text-syn-pink">{strMatch[3]}</span>
                  </span>
                ) : (
                  <span className="text-ink">{line}</span>
                )}
              </span>
            );
          })}
        </code>
      </pre>
    </div>
  );
}
