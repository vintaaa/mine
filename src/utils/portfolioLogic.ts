import type {
  HookCategory,
  HookLine,
  ProjectCategory,
  ProjectItem,
} from '../data/portfolioData';

export interface CommandItem {
  id: string;
  label: string;
  subtitle: string;
  group: 'Sections' | 'AI Projects' | 'Profiles' | 'Actions';
  href?: string;
  external?: boolean;
  actionType?: 'copy-email' | 'copy-bio' | 'copy-link';
}

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory,
  query = ''
): ProjectItem[] {
  const normalizedQuery = query.trim().toLowerCase();

  return projects.filter((project) => {
    const matchesCategory = category === 'All Builds' || project.category === category;
    if (!matchesCategory) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      project.title,
      project.subtitle,
      project.overview,
      project.category,
      ...project.stack,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function filterHooks(hooks: HookLine[], category: HookCategory): HookLine[] {
  if (category === 'All') {
    return hooks;
  }
  return hooks.filter((item) => item.category === category);
}

export function filterCommands(items: CommandItem[], query: string): CommandItem[] {
  const q = query.trim().toLowerCase();
  if (!q) {
    return items;
  }
  return items.filter(
    (item) =>
      item.label.toLowerCase().includes(q) ||
      item.subtitle.toLowerCase().includes(q) ||
      item.group.toLowerCase().includes(q)
  );
}

export interface ShareUrls {
  whatsapp: string;
  twitter: string;
  email: string;
  telegram: string;
}

export function buildShareUrls(pageUrl: string, title: string): ShareUrls {
  const encodedUrl = encodeURIComponent(pageUrl);
  const encodedTitle = encodeURIComponent(title);
  const combinedText = encodeURIComponent(`${title} — ${pageUrl}`);

  return {
    whatsapp: `https://wa.me/?text=${combinedText}`,
    twitter: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
    email: `mailto:?subject=${encodedTitle}&body=${combinedText}`,
    telegram: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`,
  };
}
