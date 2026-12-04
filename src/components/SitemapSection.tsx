import { EXTERNAL_PROFILES, PROJECTS } from '../data/portfolioData';

const PAGE_SECTIONS = [
  { label: '00 · Hero Overview', href: '#top' },
  { label: '01 · AI Projects & Experiments', href: '#projects' },
  { label: '02 · About, Experience & Ventures', href: '#experience' },
  { label: '03 · Writing & Field Guides', href: '#writing' },
  { label: '04 · W2 Hook & One-Liner Bank', href: '#hooks' },
  { label: '05 · Visual Sitemap', href: '#sitemap' },
];

const CRAWL_FILES = [
  { label: 'XML Sitemap (/sitemap.xml)', href: '/sitemap.xml' },
  { label: 'Crawler Directives (/robots.txt)', href: '/robots.txt' },
  { label: 'AI Agent Summary (/llms.txt)', href: '/llms.txt' },
];

export function SitemapSection() {
  return (
    <section
      id="sitemap"
      aria-labelledby="sitemap-heading"
      className="bg-[#F4F4F2] text-[#171615] py-16 sm:py-20 border-b border-[#171615]/10"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 space-y-10">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-wider text-[#D40016] font-medium">
            05 · Directory &amp; Index
          </p>
          <h2
            id="sitemap-heading"
            className="font-poster text-4xl sm:text-5xl font-extrabold uppercase tracking-tight"
          >
            VISUAL SITEMAP
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-4 border-t border-[#171615]/15">
          {/* Column 1: On-Page Sections */}
          <div className="space-y-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#171615]/60">
              Page Sections
            </h3>
            <ul className="space-y-2 text-sm">
              {PAGE_SECTIONS.map((sec) => (
                <li key={sec.href}>
                  <a
                    href={sec.href}
                    className="font-medium text-[#171615] hover:text-[#D40016] transition-colors"
                  >
                    {sec.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Shipped Builds */}
          <div className="space-y-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#171615]/60">
              AI &amp; Web Builds
            </h3>
            <ul className="space-y-2 text-sm">
              {PROJECTS.map((proj) => (
                <li key={proj.id}>
                  <a
                    href={proj.liveUrl || proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#171615] hover:text-[#D40016] transition-colors"
                  >
                    {proj.index} · {proj.title} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Profiles & Publications */}
          <div className="space-y-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#171615]/60">
              External Profiles
            </h3>
            <ul className="space-y-2 text-sm">
              {EXTERNAL_PROFILES.map((profile) => (
                <li key={profile.url}>
                  <a
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#171615] hover:text-[#D40016] transition-colors"
                  >
                    {profile.label} ({profile.handle}) ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Technical SEO & AI Discovery */}
          <div className="space-y-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#171615]/60">
              SEO &amp; AI Crawlability
            </h3>
            <ul className="space-y-2 text-sm">
              {CRAWL_FILES.map((file) => (
                <li key={file.href}>
                  <a
                    href={file.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs font-medium text-[#171615] hover:text-[#D40016] underline underline-offset-4 transition-colors"
                  >
                    {file.label} ↗
                  </a>
                </li>
              ))}
            </ul>
            <p className="text-xs leading-relaxed text-[#171615]/65 pt-2">
              Structured with Schema.org Person &amp; WebSite JSON-LD, OpenGraph tags, and open
              crawler access for search and AI answer engines.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
