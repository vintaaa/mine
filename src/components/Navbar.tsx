import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Mail, Menu, Share2, X } from 'lucide-react';
import { PROFILE_META } from '../data/portfolioData';
import { buildShareUrls } from '../utils/portfolioLogic';

interface NavbarProps {
  onOpenCommandPalette: () => void;
}

const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Writing', href: '#writing' },
  { label: 'Hooks', href: '#hooks' },
  { label: 'Sitemap', href: '#sitemap' },
];

export function Navbar({ onOpenCommandPalette }: NavbarProps) {
  const [shareOpen, setShareOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const shareRef = useRef<HTMLDivElement>(null);

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href.split('#')[0]
      : 'https://portfolio.alphachaincrypto.co.in/';
  const shareUrls = buildShareUrls(
    pageUrl,
    `${PROFILE_META.name} — ${PROFILE_META.roleLine}`
  );

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (shareRef.current && !shareRef.current.contains(event.target as Node)) {
        setShareOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShareOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  async function handleCopyLink() {
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      // Fallback for restricted clipboard contexts
      const input = document.createElement('input');
      input.value = window.location.href;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#171615]/95 backdrop-blur-sm text-white">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          className="font-poster text-2xl font-bold uppercase tracking-tight text-white whitespace-nowrap shrink-0 hover:text-[#F4F4F2] transition-colors"
        >
          Vinita Mathreja
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#E6E5E1] hover:text-white hover:underline underline-offset-4 decoration-[#D40016] decoration-2 transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action (Share Trigger) + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="relative" ref={shareRef}>
            <button
              type="button"
              onClick={() => setShareOpen((prev) => !prev)}
              aria-expanded={shareOpen}
              aria-haspopup="menu"
              aria-label="Share portfolio"
              className="inline-flex items-center gap-2 rounded-full bg-[#D40016] px-4 sm:px-5 py-2 text-xs font-semibold tracking-wide text-white hover:bg-[#b50013] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Share</span>
            </button>

            {shareOpen && (
              <div
                role="menu"
                aria-label="Share options"
                className="absolute right-0 mt-2 w-60 rounded-xl border border-[#171615]/15 bg-white p-2 text-[#171615] shadow-xl z-50"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={handleCopyLink}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium hover:bg-[#F4F4F2] transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    {copied ? (
                      <Check className="h-4 w-4 text-[#D40016]" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4 text-[#171615]/70" aria-hidden="true" />
                    )}
                    <span>{copied ? 'Copied!' : 'Copy Link'}</span>
                  </span>
                  <span className="font-mono text-[11px] uppercase text-[#171615]/50">
                    {copied ? 'OK' : 'URL'}
                  </span>
                </button>

                <div className="my-1 h-px bg-[#171615]/10" />

                <a
                  role="menuitem"
                  href={shareUrls.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setShareOpen(false)}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium hover:bg-[#F4F4F2] transition-colors"
                >
                  <span>Share on WhatsApp</span>
                  <span className="font-mono text-xs text-[#171615]/50">↗</span>
                </a>

                <a
                  role="menuitem"
                  href={shareUrls.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setShareOpen(false)}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium hover:bg-[#F4F4F2] transition-colors"
                >
                  <span>Share on X (Twitter)</span>
                  <span className="font-mono text-xs text-[#171615]/50">↗</span>
                </a>

                <a
                  role="menuitem"
                  href={shareUrls.email}
                  onClick={() => setShareOpen(false)}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium hover:bg-[#F4F4F2] transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Mail className="h-3.5 w-3.5 text-[#171615]/70" aria-hidden="true" />
                    <span>Share via Email</span>
                  </span>
                  <span className="font-mono text-xs text-[#171615]/50">↗</span>
                </a>

                <a
                  role="menuitem"
                  href={shareUrls.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setShareOpen(false)}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium hover:bg-[#F4F4F2] transition-colors"
                >
                  <span>Share on Telegram</span>
                  <span className="font-mono text-xs text-[#171615]/50">↗</span>
                </a>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:border-white transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-white/10 bg-[#171615] px-4 py-4"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-[#E6E5E1] hover:bg-white/10 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCommandPalette();
              }}
              className="mt-2 flex items-center justify-between rounded-lg border border-white/20 px-3 py-2.5 text-left text-sm font-medium text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <span>Quick Jump &amp; Search</span>
              <span className="font-mono text-xs text-white/70">⌘K</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
