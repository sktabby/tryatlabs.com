import type { Block } from '../data/types';

// Renders a planet's teaching body (paragraphs, subheadings, code, callouts,
// lists). Inline `code` spans written with backticks in the text get styled.
export function inlineCode(text: string) {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, i) =>
    part.startsWith('`') && part.endsWith('`') ? (
      <code
        key={i}
        className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[0.85em] text-violet-200"
      >
        {part.slice(1, -1)}
      </code>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

function CodeBlock({ code, lang }: { code: string; lang: string }) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0a0c1c]">
      <div className="flex items-center justify-between border-b border-white/5 px-4 py-1.5">
        <span className="text-xs font-medium uppercase tracking-wider text-slate-500">{lang}</span>
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
        </span>
      </div>
      <pre className="overflow-x-auto px-4 py-3 text-sm leading-relaxed">
        <code className="font-mono text-slate-200">{code}</code>
      </pre>
    </div>
  );
}

export function LessonBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-4">
      {blocks.map((block, i) => {
        switch (block.kind) {
          case 'h':
            return (
              <h3 key={i} className="font-display text-lg font-600 text-white">
                {block.text}
              </h3>
            );
          case 'p':
            return (
              <p key={i} className="leading-relaxed text-slate-300">
                {inlineCode(block.text)}
              </p>
            );
          case 'code':
            return <CodeBlock key={i} code={block.code} lang={block.lang} />;
          case 'callout':
            return (
              <div
                key={i}
                className="flex gap-3 rounded-xl border border-violet-400/25 bg-violet-500/10 px-4 py-3"
              >
                <span className="mt-0.5 text-violet-300">💡</span>
                <p className="text-sm leading-relaxed text-violet-100">{inlineCode(block.text)}</p>
              </div>
            );
          case 'list':
            return (
              <ul key={i} className="space-y-2">
                {block.items.map((item, j) => (
                  <li key={j} className="flex gap-2.5 text-slate-300">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                    <span className="leading-relaxed">{inlineCode(item)}</span>
                  </li>
                ))}
              </ul>
            );
        }
      })}
    </div>
  );
}
