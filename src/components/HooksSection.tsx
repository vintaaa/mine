import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import {
  HOOK_CATEGORIES,
  W2_HOOK_BANK,
  type HookCategory,
} from '../data/portfolioData';
import { filterHooks } from '../utils/portfolioLogic';

export function HooksSection() {
  const [selectedTopic, setSelectedTopic] = useState<HookCategory>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visibleHooks = filterHooks(W2_HOOK_BANK, selectedTopic);

  async function handleCopyHook(id: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((current) => (current === id ? null : current));
    }, 1800);
  }

  return (
    <section
      id="hooks"
      aria-labelledby="hooks-heading"
      className="bg-[#171615] text-white py-16 sm:py-24 border-b border-white/10"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 space-y-10">
        <div className="flex flex-col gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-[#D40016] font-medium">
              04 · W2 Hook &amp; One-Liner Bank
            </p>
            <h2
              id="hooks-heading"
              className="font-poster text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-[0.96] text-white"
            >
              SHARP LINES. ZERO BUZZWORDS.
            </h2>
            <p className="text-base text-[#E6E5E1]/80 leading-relaxed">
              The W2 editorial voice in practice—punching up at AI chaos and jargon soup, never
              down at the reader. Filter by theme or copy any line straight into a deck or post.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter hooks by topic"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-white/10 p-1.5 self-start"
          >
            {HOOK_CATEGORIES.map((topic) => {
              const active = selectedTopic === topic;
              return (
                <button
                  key={topic}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedTopic(topic)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#D40016] text-white'
                      : 'text-[#E6E5E1]/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {topic}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visibleHooks.map((item) => {
            const isCopied = copiedId === item.id;
            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-white/12 bg-[#201E1D] p-6 space-y-6"
              >
                <div className="space-y-3">
                  <p className="font-mono text-xs text-[#F4F4F2]/60">
                    {item.category} · {item.context}
                  </p>
                  <p className="text-lg font-medium leading-snug text-white">
                    &ldquo;{item.hook}&rdquo;
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 flex justify-end">
                  <button
                    type="button"
                    onClick={() => handleCopyHook(item.id, item.hook)}
                    aria-label={`Copy hook: ${item.hook}`}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      isCopied
                        ? 'bg-white text-[#171615]'
                        : 'bg-[#D40016] text-white hover:bg-[#b50013]'
                    }`}
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>COPIED</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>COPY →</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
