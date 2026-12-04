import { EXPERIENCES } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="bg-[#F4F4F2] text-[#171615] py-16 sm:py-24 border-b border-[#171615]/10"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 space-y-12">
        {/* Top About Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-3">
            <p className="font-mono text-xs uppercase tracking-wider text-[#D40016] font-medium">
              02 · About, Experience &amp; Ventures
            </p>
            <h2
              id="experience-heading"
              className="font-poster text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-[0.96]"
            >
              TRANSLATE, DON&apos;T PERFORM.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-4 text-base leading-relaxed text-[#171615]/85">
            <p>
              I started in advertising, found my stride in crypto and developer storytelling, and now
              split my time between writing, building indie AI software, and advising founders across
              India, the US, and the UAE.
            </p>
            <p>
              Whether it was leading PR content ops at CoinDCX, shaping brand strategy at
              Cointelegraph Studio, writing Algorand developer docs at Xfinite, or running{' '}
              <strong className="font-semibold text-[#171615]">WhatTheWeb</strong> and{' '}
              <strong className="font-semibold text-[#171615]">AlphaChain</strong>, the job is
              always the same: turn intimidating tech into something smart people actually finish
              reading and use.
            </p>
          </div>
        </div>

        {/* 2x2 Ventures & Experience Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EXPERIENCES.map((exp) => (
            <article
              key={exp.index}
              className="flex flex-col justify-between rounded-2xl border border-[#171615]/12 bg-white p-6 sm:p-8 space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-4 font-mono text-xs text-[#171615]/60">
                  <span className="text-[#D40016] font-semibold tabular-nums">{exp.index}</span>
                  <span>{exp.period}</span>
                </div>

                <div>
                  <h3 className="text-xl font-bold tracking-tight text-[#171615]">
                    {exp.org}
                  </h3>
                  <p className="text-sm font-medium text-[#171615]/65 mt-0.5">{exp.role}</p>
                </div>

                <p className="text-sm leading-relaxed text-[#171615]/85">{exp.summary}</p>
              </div>

              <div className="space-y-4 pt-4 border-t border-[#171615]/10">
                <ul className="space-y-2 text-sm text-[#171615]/80">
                  {exp.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 inline-block h-1.5 w-1.5 rounded-full bg-[#D40016] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {exp.url && (
                  <div>
                    <a
                      href={exp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#171615] hover:text-[#D40016] underline underline-offset-4 transition-colors"
                    >
                      <span>Visit {exp.org.split(' ')[0]}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
