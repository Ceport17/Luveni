// Echte URLs für die einzelnen Ansichten, damit Suchmaschinen und KI-Agenten
// jede Seite direkt aufrufen und als fertiges HTML lesen können.
export type View = 'home' | 'about-me';
export type Overlay = 'impressum' | 'datenschutz' | null;

export const PATHS = {
  home: '/',
  aboutMe: '/ueber-mich/',
  impressum: '/impressum/',
  datenschutz: '/datenschutz/',
} as const;

const normalize = (path: string) => (path.endsWith('/') ? path : `${path}/`);

export function parsePath(path: string): { view: View; overlay: Overlay } {
  const p = normalize(path.split(/[?#]/)[0] || '/');
  if (p === PATHS.aboutMe) return { view: 'about-me', overlay: null };
  if (p === PATHS.impressum) return { view: 'home', overlay: 'impressum' };
  if (p === PATHS.datenschutz) return { view: 'home', overlay: 'datenschutz' };
  return { view: 'home', overlay: null };
}

// Seitentitel und Beschreibung pro URL (auch vom Prerender-Skript genutzt)
export const PAGE_META: Record<string, { title: string; description: string }> = {
  [PATHS.home]: {
    title: 'Luveni – Katzenhilfe & Tierschutz in einem Dorf in Portugal',
    description:
      'Luveni ist ein kleines privates Katzenprojekt in einem Dorf bei Guimarães (Nordportugal): Kastrationen, Versorgung der Straßenkatzen und Vermittlung von Kitten nach Portugal und Deutschland.',
  },
  [PATHS.aboutMe]: {
    title: 'Über mich – Celia Rodrigues | Luveni',
    description:
      'Celia Rodrigues, KI-Managerin aus Hamburg, baut neben ihrem Job das Katzenprojekt Luveni in Nordportugal auf.',
  },
  [PATHS.impressum]: {
    title: 'Impressum | Luveni',
    description: 'Impressum von Luveni – Katzenhilfe in Portugal.',
  },
  [PATHS.datenschutz]: {
    title: 'Datenschutzerklärung | Luveni',
    description: 'Datenschutzerklärung von Luveni – Katzenhilfe in Portugal.',
  },
};
