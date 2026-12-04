import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Search, X } from 'lucide-react';
import {
  AI_PRESS_BIO,
  EXTERNAL_PROFILES,
  PROFILE_META,
  PROJECTS,
} from '../data/portfolioData';
import { filterCommands, type CommandItem } from '../utils/portfolioLogic';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const allItems = useMemo<CommandItem[]>(() => {
    const sections: CommandItem[] = [
      { id: 'sec-top', label: 'Hero Overview', subtitle: 'Top of portfolio', group: 'Sections', href: '#top' },
      { id: 'sec-projects', label: 'AI Projects & Experiments', subtitle: 'Filterable showcase of 8 builds', group: 'Sections', href: '#projects' },
      { id: 'sec-exp', label: 'About, Experience & Ventures', subtitle: 'WhatTheWeb, AlphaChain, CoinDCX', group: 'Sections', href: '#experience' },
      { id: 'sec-writing', label: 'Writing & Field Guides', subtitle: 'Published guides & explainers', group: 'Sections', href: '#writing' },
      { id: 'sec-hooks', label: 'W2 Hook & One-Liner Bank', subtitle: 'Copyable editorial lines', group: 'Sections', href: '#hooks' },
      { id: 'sec-sitemap', label: 'Visual Sitemap', subtitle: 'Directory & XML/LLM links', group: 'Sections', href: '#sitemap' },
    ];

    const projectItems: CommandItem[] = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      label: p.title,
      subtitle: `${p.subtitle} · ${p.stack.slice(0, 2).join(', ')}`,
      group: 'AI Projects',
      href: p.liveUrl || p.githubUrl,
      external: true,
    }));

    const profileItems: CommandItem[] = EXTERNAL_PROFILES.map((prof) => ({
      id: `prof-${prof.label}`,
      label: prof.label,
      subtitle: prof.handle,
      group: 'Profiles',
      href: prof.url,
      external: true,
    }));

    const actions: CommandItem[] = [
      {
        id: 'act-email',
        label: 'Copy Primary Email',
        subtitle: PROFILE_META.emailPrimary,
        group: 'Actions',
        actionType: 'copy-email',
      },
      {
        id: 'act-bio',
        label: 'Copy Plain-Text Bio for AI / Press',
        subtitle: 'One-paragraph summary with verified links',
        group: 'Actions',
        actionType: 'copy-bio',
      },
      {
        id: 'act-link',
        label: 'Copy Portfolio Page Link',
        subtitle: 'Shareable direct URL',
        group: 'Actions',
        actionType: 'copy-link',
      },
    ];

    return [...actions, ...sections, ...projectItems, ...profileItems];
  }, []);

  const filtered = useMemo(() => filterCommands(allItems, query), [allItems, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setStatusMessage(null);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  async function handleSelect(item: CommandItem) {
    if (item.actionType) {
      const text =
        item.actionType === 'copy-email'
          ? PROFILE_META.emailPrimary
          : item.actionType === 'copy-bio'
            ? AI_PRESS_BIO
            : window.location.href;
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        // Fallback ignored if clipboard blocked
      }
      setStatusMessage(`${item.label} — Copied!`);
      window.setTimeout(() => {
        setStatusMessage(null);
        onClose();
      }, 900);
      return;
    }

    if (item.href) {
      if (item.external) {
        window.open(item.href, '_blank', 'noopener,noreferrer');
      } else {
        const target = document.querySelector(item.href);
        target?.scrollIntoView({ behavior: 'smooth' });
      }
      onClose();
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 backdrop-blur-xs px-4 pt-16 sm:pt-24"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#171615]/20 bg-white text-[#171615] shadow-2xl">
        <div className="flex items-center gap-3 border-b border-[#171615]/10 px-4 py-3.5">
          <Search className="h-4 w-4 text-[#D40016] shrink-0" aria-hidden="true" />
          <label htmlFor="command-palette-input" className="sr-only">
            Jump to project, section, or action
          </label>
          <input
            ref={inputRef}
            id="command-palette-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to WebPuppet, Typo, GitHub, or copy email..."
            className="w-full bg-transparent text-sm text-[#171615] placeholder:text-[#171615]/45 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded-lg p-1.5 text-[#171615]/60 hover:bg-[#F4F4F2] hover:text-[#171615] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {statusMessage && (
          <div className="flex items-center gap-2 bg-[#D40016] px-4 py-2 text-xs font-semibold text-white">
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{statusMessage}</span>
          </div>
        )}

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-[#171615]/60">
              No matching command or project.
            </p>
          ) : (
            <ul className="space-y-1">
              {filtered.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(item)}
                    className="flex w-full items-center justify-between gap-4 rounded-xl px-3.5 py-2.5 text-left hover:bg-[#F4F4F2] transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#171615] truncate">
                        {item.label}
                      </p>
                      <p className="font-mono text-xs text-[#171615]/55 truncate">
                        {item.subtitle}
                      </p>
                    </div>
                    <span className="font-mono text-[11px] uppercase text-[#D40016] shrink-0">
                      {item.group}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#171615]/10 bg-[#F4F4F2] px-4 py-2 font-mono text-[11px] text-[#171615]/60">
          <span>Press ESC to close</span>
          <span>⌘K / Ctrl+K</span>
        </div>
      </div>
    </div>
  );
}
