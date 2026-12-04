import { useState } from 'react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectVisualProps {
  project: ProjectItem;
}

export function ProjectVisual({ project }: ProjectVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.imageUrl && !imgFailed) {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#171615]/10 bg-[#F4F4F2]">
        <img
          src={project.imageUrl}
          alt={project.imageAlt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  // Bespoke W2 Editorial SVG diagrams for cards 05–08 (or fallback)
  return (
    <div
      className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#171615]/10 bg-[#171615] p-6 flex flex-col justify-between text-white"
    >
      <div className="flex items-center justify-between font-mono text-xs text-white/60" aria-hidden="true">
        <span>{project.index} / VISUAL SPEC</span>
        <span className="text-[#D40016]">{project.category.toUpperCase()}</span>
      </div>

      {project.illustration === 'slot' && (
        <svg viewBox="0 0 320 140" className="w-full h-32" role="img" aria-label={project.imageAlt}>
          <rect x="20" y="20" width="80" height="100" rx="6" fill="#232120" stroke="#ffffff33" strokeWidth="1.5" />
          <rect x="116" y="20" width="80" height="100" rx="6" fill="#232120" stroke="#D40016" strokeWidth="2" />
          <rect x="212" y="20" width="80" height="100" rx="6" fill="#232120" stroke="#ffffff33" strokeWidth="1.5" />
          <text x="60" y="76" textAnchor="middle" fill="#F4F4F2" fontSize="18" fontFamily="monospace" fontWeight="700">HOOK</text>
          <text x="156" y="76" textAnchor="middle" fill="#D40016" fontSize="18" fontFamily="monospace" fontWeight="700">ANGLE</text>
          <text x="252" y="76" textAnchor="middle" fill="#F4F4F2" fontSize="18" fontFamily="monospace" fontWeight="700">PRINT</text>
        </svg>
      )}

      {project.illustration === 'claw' && (
        <svg viewBox="0 0 320 140" className="w-full h-32" role="img" aria-label={project.imageAlt}>
          <line x1="160" y1="0" x2="160" y2="44" stroke="#F4F4F2" strokeWidth="2" />
          <path d="M132 76 L160 44 L188 76" fill="none" stroke="#D40016" strokeWidth="3" strokeLinecap="round" />
          <circle cx="160" cy="96" r="26" fill="#232120" stroke="#D40016" strokeWidth="2.5" />
          <circle cx="90" cy="112" r="18" fill="#232120" stroke="#ffffff40" strokeWidth="1.5" />
          <circle cx="230" cy="112" r="18" fill="#232120" stroke="#ffffff40" strokeWidth="1.5" />
          <text x="160" y="101" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="monospace" fontWeight="700">IDEA</text>
        </svg>
      )}

      {project.illustration === 'motion' && (
        <svg viewBox="0 0 320 140" className="w-full h-32" role="img" aria-label={project.imageAlt}>
          <line x1="24" y1="36" x2="296" y2="36" stroke="#ffffff26" strokeWidth="1.5" />
          <line x1="24" y1="70" x2="296" y2="70" stroke="#ffffff26" strokeWidth="1.5" />
          <line x1="24" y1="104" x2="296" y2="104" stroke="#ffffff26" strokeWidth="1.5" />
          <rect x="44" y="26" width="84" height="20" rx="10" fill="#D40016" />
          <rect x="116" y="60" width="120" height="20" rx="10" fill="#F4F4F2" />
          <rect x="78" y="94" width="160" height="20" rx="10" fill="#ffffff33" />
          <line x1="168" y1="12" x2="168" y2="128" stroke="#D40016" strokeWidth="2" strokeDasharray="4 3" />
        </svg>
      )}

      {project.illustration === 'mascot' && (
        <svg viewBox="0 0 320 140" className="w-full h-32" role="img" aria-label={project.imageAlt}>
          <rect x="30" y="20" width="90" height="90" rx="14" fill="#D40016" />
          <circle cx="62" cy="52" r="7" fill="#FFFFFF" />
          <circle cx="88" cy="52" r="7" fill="#FFFFFF" />
          <path d="M55 78 Q75 94 95 78" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          <rect x="142" y="24" width="148" height="26" rx="4" fill="#232120" stroke="#ffffff25" />
          <rect x="142" y="60" width="118" height="20" rx="4" fill="#232120" stroke="#ffffff25" />
          <rect x="142" y="90" width="88" height="20" rx="4" fill="#232120" stroke="#D40016" />
          <text x="154" y="41" fill="#F4F4F2" fontSize="10" fontFamily="monospace">WEBSAURUS.LOTTIE</text>
        </svg>
      )}

      <div className="flex items-end justify-between" aria-hidden="true">
        <span className="font-poster text-3xl uppercase tracking-tight text-white">
          {project.title}
        </span>
        <span className="font-mono text-xs text-white/60">{project.stack[0]}</span>
      </div>
    </div>
  );
}
