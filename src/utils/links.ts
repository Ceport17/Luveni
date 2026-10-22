import type React from 'react';

// Echte Links (href) für Crawler, Agenten und „In neuem Tab öffnen“ –
// ein normaler Klick wird abgefangen und weich innerhalb der Seite navigiert.
export const handleLinkClick =
  (action: () => void) =>
  (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    action();
  };
