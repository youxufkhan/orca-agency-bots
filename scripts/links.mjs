// Reads the public share links, one per department bot. The website, the README and the Orca plugin all use them.
import fs from 'node:fs';
import path from 'node:path';

export const LINKS = 'plugin/share-links.json';
const SHARE = /^https:\/\/share\.orca\.dev\/bots\/share\/[A-Za-z0-9_-]+$/;
export const readLinks = () => JSON.parse(fs.readFileSync(path.resolve(import.meta.dirname, '..', LINKS), 'utf8'));

export function linkErrors(links, dirs) {
  if (links === null || typeof links !== 'object' || Array.isArray(links)) return ['must be an object of department folder: link'];
  const used = new Map();
  return [
    ...dirs.filter(d => !(d in links)).map(d => `"${d}" is missing; use null until its bot is shared`),
    ...Object.entries(links).flatMap(([dir, link]) => {
      if (!dirs.includes(dir)) return [`"${dir}" is not a department in scripts/roster.json`];
      if (link === null) return [];
      if (typeof link !== 'string' || !SHARE.test(link)) return [`"${dir}" must be null or https://share.orca.dev/bots/share/<id>`];
      if (used.has(link)) return [`"${dir}" has the same link as "${used.get(link)}"`];
      used.set(link, dir);
      return [];
    }),
  ];
}
