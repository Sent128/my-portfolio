import React from 'react';
import {
  siAngular,
  siBootstrap,
  siCloudflareworkers,
  siCss,
  siDocker,
  siDotnet,
  siExpress,
  siFlutter,
  siGhost,
  siGit,
  siGithub,
  siGo,
  siGoogle,
  siGoogleappsscript,
  siHtml5,
  siJavascript,
  siJquery,
  siLaravel,
  siLine,
  siMysql,
  siNodedotjs,
  siOdoo,
  siPhp,
  siPostgresql,
  siPython,
  siReact,
  siSpringboot,
  siStyledcomponents,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVite,
  siVuedotjs,
  siWordpress,
  type SimpleIcon,
} from 'simple-icons';

/** Brands that simple-icons no longer ships: shown as a small coloured monogram instead. */
type Monogram = { text: string; color: string };

const MONOGRAMS: Record<string, Monogram> = {
  csharp: { text: 'C#', color: '#68217A' },
  openaigpt: { text: 'AI', color: '#10A37F' },
  sqlserver: { text: 'SQL', color: '#CC2927' },
  awselasticbeanstalk: { text: 'AWS', color: '#E47911' },
};

/** Lookup key: lower-case letters/digits only, so "Node.js (Express)" and "nodejsexpress" match. */
const key = (name: string) => name.toLowerCase().replace(/[^a-z0-9#]/g, '').replace('#', 'sharp');

const ICONS: Record<string, SimpleIcon> = {
  react: siReact,
  typescript: siTypescript,
  vuejs: siVuedotjs,
  tailwindcss: siTailwindcss,
  tailwind: siTailwindcss,
  angular: siAngular,
  javascriptes6: siJavascript,
  html5: siHtml5,
  html: siHtml5,
  css3: siCss,
  css: siCss,
  jquery: siJquery,
  go: siGo,
  golang: siGo,
  nodejsexpress: siNodedotjs,
  nodejs: siNodedotjs,
  express: siExpress,
  netcore: siDotnet,
  aspnet: siDotnet,
  python: siPython,
  php: siPhp,
  phplaravel: siLaravel,
  laravel: siLaravel,
  javaspringboot: siSpringboot,
  line: siLine,
  lineoa: siLine,
  cloudflareworkers: siCloudflareworkers,
  supabase: siSupabase,
  googlettsstt: siGoogle,
  googleappsscript: siGoogleappsscript,
  flutter: siFlutter,
  postgresql: siPostgresql,
  postgres: siPostgresql,
  mysql: siMysql,
  docker: siDocker,
  git: siGit,
  github: siGithub,
  wordpress: siWordpress,
  ghostcms: siGhost,
  odoo: siOdoo,
  vitejs: siVite,
  bootstrap: siBootstrap,
  styledcomponents: siStyledcomponents,
};

/** Brand logo for a tech name, a monogram when the logo isn't available, or nothing for generic terms. */
export const TechIcon: React.FC<{ name: string; size?: number }> = ({ name, size = 14 }) => {
  const k = key(name);
  const icon = ICONS[k];
  if (icon) {
    return (
      <svg className="tech-icon" width={size} height={size} viewBox="0 0 24 24" fill={`#${icon.hex}`} aria-hidden>
        <path d={icon.path} />
      </svg>
    );
  }
  const mono = MONOGRAMS[k];
  if (mono) {
    return (
      <span className="tech-mono" style={{ background: mono.color }} aria-hidden>
        {mono.text}
      </span>
    );
  }
  return null;
};

/** Raw SVG for a brand used outside chips (social links). */
export const BrandIcon: React.FC<{ icon: SimpleIcon; size?: number; color?: string }> = ({ icon, size = 20, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color ?? 'currentColor'} aria-hidden>
    <path d={icon.path} />
  </svg>
);
