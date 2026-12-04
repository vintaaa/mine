import { ARTICLES } from '../data/portfolioData';

export function WritingSection() {
  return (
    <section
      id="writing"
      aria-labelledby="writing-heading"
      className="bg-white text-[#171615] py-16 sm:py-24 border-b border-[#171615]/10"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-[#D40016] font-medium">
              03 · Writing &amp; Field Guides
            </p>
            <h2
              id="writing-heading"
              className="font-poster text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-[0.96]"
            >
              PLAIN-ENGLISH GUIDES &amp; DEEP DIVES
            </h2>
          </div>

          <a
            href="https://whattheweb.co.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#D40016] px-6 py-3 text-xs font-semibold text-white hover:bg-[#b50013] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <span>Read All on WhatTheWeb</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="divide-y divide-[#171615]/12 border-y border-[#171615]/12">
          {ARTICLES.map((article) => (
            <a
              key={article.index}
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-5 px-2 hover:bg-[#F4F4F2]/70 transition-colors"
            >
              <div className="flex items-baseline gap-4 sm:gap-6">
                <span className="font-mono text-xs font-semibold text-[#D40016] tabular-nums shrink-0">
                  {article.index}
                </span>
                <div className="space-y-1">
                  <h3 className="text-base sm:text-lg font-semibold text-[#171615] group-hover:text-[#D40016] transition-colors">
                    {article.title}
                  </h3>
                  <p className="font-mono text-xs text-[#171615]/60">
                    {article.publication} · {article.topic}
                  </p>
                </div>
              </div>

              <span className="font-mono text-xs font-semibold text-[#171615]/70 group-hover:text-[#D40016] pl-8 sm:pl-0 whitespace-nowrap shrink-0">
                Read guide ↗
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
