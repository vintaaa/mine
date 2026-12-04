import { useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
} from '../data/portfolioData';
import { filterProjects } from '../utils/portfolioLogic';
import { ProjectVisual } from './ProjectVisual';

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All Builds');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = filterProjects(PROJECTS, selectedCategory, searchQuery);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="bg-white text-[#171615] py-16 sm:py-24 border-b border-[#171615]/10"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#171615]/15">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-[#D40016] font-medium">
              01 · AI Projects &amp; Vibe-Coded Builds
            </p>
            <h2
              id="projects-heading"
              className="font-poster text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-[0.96]"
            >
              SHIPPED TOOLS &amp; LIVE EXPERIMENTS
            </h2>
            <p className="text-base text-[#171615]/75 leading-relaxed">
              Every app started as an afternoon question: what happens when you pair plain-English
              editorial ideas with RAG pipelines, MediaPipe vision, WebGL, and AI coding workflows?
            </p>
          </div>

          <p className="font-mono text-xs text-[#171615]/60 tabular-nums shrink-0">
            Showing {filtered.length} of {PROJECTS.length} builds
          </p>
        </div>

        {/* Interactive Filter Bar & Search */}
        <div className="mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#F4F4F2] p-1.5"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#171615] text-white'
                      : 'text-[#171615]/75 hover:text-[#171615] hover:bg-white/60'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <label htmlFor="project-search" className="sr-only">
              Filter projects by name or stack
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#171615]/50"
              aria-hidden="true"
            />
            <input
              id="project-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search stack, RAG, Three.js..."
              className="w-full rounded-full border border-[#171615]/20 bg-[#F4F4F2]/60 py-2 pl-10 pr-9 text-sm text-[#171615] placeholder:text-[#171615]/45 focus:bg-white focus:border-[#171615]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear project search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#171615]/60 hover:text-[#171615] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Project Cards Grid */}
        {filtered.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#171615]/15 bg-[#F4F4F2] p-10 text-center space-y-4">
            <p className="font-poster text-3xl uppercase">No matching builds found</p>
            <p className="text-sm text-[#171615]/70">
              Try clearing your search or switching back to all builds.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All Builds');
                setSearchQuery('');
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#D40016] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#b50013] transition-colors cursor-pointer"
            >
              <span>Reset filters</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            {filtered.map((project) => (
              <article
                key={project.id}
                data-testid={`project-card-${project.id}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#171615]/12 bg-white transition-colors hover:border-[#171615]/35"
              >
                <ProjectVisual project={project} />

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7 gap-6">
                  <div className="space-y-3">
                    {/* Zero-pill unboxed mono metadata */}
                    <div className="flex items-center gap-2 font-mono text-xs text-[#171615]/60 tabular-nums">
                      <span className="text-[#D40016] font-semibold">{project.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.category}</span>
                    </div>

                    <div>
                      <h3 className="text-2xl font-bold tracking-tight text-[#171615]">
                        {project.title}
                      </h3>
                      <p className="text-sm font-medium text-[#171615]/65 mt-0.5">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-sm leading-relaxed text-[#171615]/85">
                      {project.overview}
                    </p>

                    <p className="text-xs leading-relaxed text-[#171615]/65">
                      <strong className="font-semibold text-[#171615]">Why it matters:</strong>{' '}
                      {project.whyItMatters}
                    </p>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-[#171615]/10">
                    {/* Clean unboxed tech stack metadata */}
                    <p className="font-mono text-xs text-[#171615]/65 leading-relaxed">
                      {project.stack.join(' · ')}
                    </p>

                    <div className="flex flex-wrap items-center gap-3">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-[#D40016] px-5 py-2 text-xs font-semibold text-white hover:bg-[#b50013] transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>Live Demo</span>
                          <span aria-hidden="true">→</span>
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          project.liveUrl
                            ? 'border border-[#171615]/25 text-[#171615] hover:border-[#171615] hover:bg-[#F4F4F2]'
                            : 'bg-[#171615] text-white hover:bg-[#2c2a29]'
                        }`}
                      >
                        <span>GitHub Repo</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
