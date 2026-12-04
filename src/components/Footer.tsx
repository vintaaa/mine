import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { AI_PRESS_BIO, PROFILE_META } from '../data/portfolioData';

interface FooterProps {
  onOpenCommandPalette: () => void;
}

export function Footer({ onOpenCommandPalette }: FooterProps) {
  const [bioCopied, setBioCopied] = useState(false);

  async function handleCopyPressBio() {
    setBioCopied(true);
    window.setTimeout(() => setBioCopied(false), 2200);
    try {
      await navigator.clipboard.writeText(AI_PRESS_BIO);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = AI_PRESS_BIO;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
  }

  return (
    <footer className="bg-[#171615] text-white py-14 sm:py-18">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-white/15">
          <div className="space-y-4 max-w-xl">
            <p className="font-mono text-xs uppercase tracking-wider text-[#D40016]">
              Work With Vinita · Mumbai, India
            </p>
            <h2 className="font-poster text-4xl sm:text-5xl font-extrabold uppercase tracking-tight leading-[0.96]">
              NEED CLEAR AI STRATEGY OR A FAST PROTOTYPE?
            </h2>
            <p className="text-sm sm:text-base text-[#E6E5E1]/80 leading-relaxed">
              Open for AI content strategy, AEO / GEO audits, Web3 whitepapers, and custom agentic
              workflows across India, the US, and the UAE.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyPressBio}
              className="inline-flex items-center gap-2 rounded-full bg-[#D40016] px-6 py-3 text-xs font-semibold text-white hover:bg-[#b50013] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {bioCopied ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Bio Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy Bio for AI / Press</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-xs font-semibold text-white hover:border-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Quick Jump</span>
              <kbd className="font-mono text-[11px] text-white/75">⌘K</kbd>
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#F4F4F2]/70 font-mono">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href={`mailto:${PROFILE_META.emailPrimary}`} className="hover:text-white">
              {PROFILE_META.emailPrimary}
            </a>
            <span aria-hidden="true">·</span>
            <a href={`mailto:${PROFILE_META.emailSecondary}`} className="hover:text-white">
              {PROFILE_META.emailSecondary}
            </a>
            <span aria-hidden="true">·</span>
            <span>{PROFILE_META.location}</span>
          </div>

          <p>© {new Date().getFullYear()} Vinita Mathreja · Vinita K Profile</p>
        </div>
      </div>
    </footer>
  );
}
