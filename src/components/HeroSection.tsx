import { useState } from 'react';
import { HERO_IMAGE, PROFILE_META, PROOF_METRICS } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenCommandPalette: () => void;
}

export function HeroSection({ onOpenCommandPalette }: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="bg-[#171615] text-white border-b border-white/10"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 pt-10 pb-14 sm:pt-16 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Typographic Poster Column */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              {/* Currently Building Line (Clean mono editorial label, no pulsing dot) */}
              <p className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-[#F4F4F2]/85">
                <span className="inline-block h-2 w-2 bg-[#D40016] shrink-0" aria-hidden="true" />
                <span>{PROFILE_META.statusLine}</span>
              </p>

              <h1
                id="hero-heading"
                className="font-poster text-5xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight leading-[0.94] text-white"
              >
                AI SHOULD FEEL LIKE PLAY, NOT A CS EXAM.
              </h1>

              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#E6E5E1]">
                I&apos;m <strong className="font-semibold text-white">Vinita Mathreja</strong> —
                an AI writer, vibe coder, and content strategist in Mumbai. I publish plain-English
                AI guides at{' '}
                <a
                  href="https://whattheweb.co.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white underline decoration-[#D40016] decoration-2 underline-offset-4 hover:text-[#F4F4F2]"
                >
                  WhatTheWeb
                </a>
                , craft human Web3 stories at{' '}
                <a
                  href="https://portfolio.alphachaincrypto.co.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white underline decoration-[#D40016] decoration-2 underline-offset-4 hover:text-[#F4F4F2]"
                >
                  AlphaChain
                </a>
                , and ship real web experiments.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#D40016] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#b50013] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore AI Projects</span>
                  <span aria-hidden="true">→</span>
                </a>

                <button
                  type="button"
                  onClick={onOpenCommandPalette}
                  className="inline-flex items-center gap-3 rounded-full border border-white/25 px-6 py-3.5 text-sm font-medium text-white hover:border-white hover:bg-white/5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Command Jump</span>
                  <kbd className="font-mono text-xs text-white/75">⌘K</kbd>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 font-mono text-xs text-[#F4F4F2]/75">
                <a
                  href="https://github.com/vinita-byte"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline-offset-4 hover:underline whitespace-nowrap"
                >
                  GitHub ↗
                </a>
                <a
                  href="https://www.linkedin.com/in/vinitamathreja/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline-offset-4 hover:underline whitespace-nowrap"
                >
                  LinkedIn ↗
                </a>
                <a
                  href="https://whattheweb.co.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline-offset-4 hover:underline whitespace-nowrap"
                >
                  WhatTheWeb ↗
                </a>
                <a
                  href="https://portfolio.alphachaincrypto.co.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline-offset-4 hover:underline whitespace-nowrap"
                >
                  AlphaChain ↗
                </a>
              </div>
            </div>
          </div>

          {/* Right Editorial Portrait Container */}
          <div className="lg:col-span-5 flex flex-col lg:items-end justify-center">
            <div className="w-full max-w-[400px]">
              <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#232120] aspect-[4/5]">
                {!imgFailed ? (
                  <img
                    src={HERO_IMAGE}
                    alt="Portrait of Vinita Mathreja, AI writer, vibe coder, and founder of WhatTheWeb and AlphaChain"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                <div className="flex h-full min-h-[300px] flex-col justify-between p-6 bg-[#232120]">
                  <span className="font-mono text-xs uppercase text-[#D40016]">
                    Mumbai Studio · W2
                  </span>
                  <p className="font-poster text-4xl uppercase text-white">
                    Vinita Mathreja
                  </p>
                </div>
              )}
            </div>
            <p className="mt-3 flex items-center justify-between font-mono text-xs text-[#F4F4F2]/65">
              <span>Vinita Mathreja · Founder &amp; Editor</span>
              <span>Mumbai, IN</span>
            </p>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip */}
        <div className="mt-12 border-t border-white/15 pt-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {PROOF_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <p className="font-poster text-4xl sm:text-5xl font-bold text-white tabular-nums">
                {metric.value}
              </p>
              <p className="font-mono text-xs text-[#F4F4F2]/75">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
