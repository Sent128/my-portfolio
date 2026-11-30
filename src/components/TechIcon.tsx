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
  siOllama,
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

import { MonitorSmartphone } from 'lucide-react';
import awsUrl from '../assets/tech/aws.svg';
import csharpUrl from '../assets/tech/csharp.svg';
import jinaUrl from '../assets/tech/jina.svg';
import openaiUrl from '../assets/tech/openai.svg';
import sqlserverUrl from '../assets/tech/sqlserver.svg';

/**
 * Brands simple-icons no longer ships, as multi-colour SVG files (see assets/tech/LICENSES.md).
 * Rendered as <img> so their internal gradient ids can't clash when the same logo appears twice.
 */
const FILE_ICONS: Record<string, string> = {
  csharp: csharpUrl,
  openaigpt: openaiUrl,
  sqlserver: sqlserverUrl,
  awselasticbeanstalk: awsUrl,
  jinareader: jinaUrl,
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
  ollama: siOllama,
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

/** Brand logo for a tech name; generic concepts get a neutral icon. */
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
  const file = FILE_ICONS[k];
  if (file) {
    return <img className="tech-icon" src={file} width={size} height={size} alt="" aria-hidden />;
  }
  if (k === 'crossplatform') {
    return <MonitorSmartphone className="tech-icon" size={size} color="#1b3350" aria-hidden />;
  }
  return null;
};

/** Raw SVG for a brand used outside chips (social links). */
export const BrandIcon: React.FC<{ icon: SimpleIcon; size?: number; color?: string }> = ({ icon, size = 20, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color ?? 'currentColor'} aria-hidden>
    <path d={icon.path} />
  </svg>
);
