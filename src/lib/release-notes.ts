import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export const sectionTitles = {
  added: 'Новое',
  improved: 'Улучшения',
  fixed: 'Исправления',
} as const;

type Section = keyof typeof sectionTitles;

type ReleaseMedia =
  | { type: 'image'; src: string; alt: string; thumbnail?: string }
  | { type: 'video'; src: string; title?: string; poster?: string };

interface Change {
  title: string;
  description?: string;
  media?: ReleaseMedia[];
}

export interface ReleaseNote {
  version: string;
  date?: string;
  featured?: boolean;
  sections: Partial<Record<Section, Change[]>>;
}

const notesDir = 'public/release-notes';
const versionFile = /^v(\d+\.\d+\.\d+)\.json$/;

export function loadReleaseNotes(): ReleaseNote[] {
  if (!existsSync(notesDir)) return [];

  return readdirSync(notesDir)
    .flatMap((file) => {
      const match = versionFile.exec(file);
      if (!match) return [];
      const note: ReleaseNote = JSON.parse(readFileSync(join(notesDir, file), 'utf8'));
      if (note.version !== match[1]) {
        throw new Error(`Version in ${file} must match its filename`);
      }
      return Object.values(note.sections).some((items) => items.length > 0) ? [note] : [];
    })
    .sort((left, right) => right.version.localeCompare(left.version, 'en', { numeric: true }));
}

const dateFormat = new Intl.DateTimeFormat('ru-RU', { dateStyle: 'long', timeZone: 'UTC' });

export function formatReleaseDate(date: string): string {
  const timestamp = Date.parse(date);
  return Number.isNaN(timestamp) ? date : dateFormat.format(timestamp);
}

const docsBase = new URL(`${import.meta.env.BASE_URL.replace(/\/$/, '')}/`, 'https://docs.invalid');

export function releaseMediaPath(path: string | undefined): string | undefined {
  if (path === undefined || path.trim() === '') return;
  try {
    const url = new URL(path, docsBase);
    if (url.origin === docsBase.origin && url.pathname.startsWith(docsBase.pathname)) {
      return url.pathname + url.search + url.hash;
    }
  } catch {
    // A malformed attachment should not hide the rest of the release.
  }
}
