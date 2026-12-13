import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import App from './App';
import './styles/index.css';

/**
 * Bold Geagu is a licensed display font that can't be bundled here.
 * Drop BoldGeagu.woff2 (or .otf / .ttf) into /public/fonts and it is picked up automatically.
 * Until then the playful accents fall back to Fraunces Black Italic.
 */
(async () => {
  if (!('FontFace' in window)) return;
  const base = import.meta.env.BASE_URL;
  for (const [file, fmt] of [['woff2', 'woff2'], ['otf', 'opentype'], ['ttf', 'truetype']] as const) {
    try {
      const face = new FontFace('Bold Geagu', `local("Bold Geagu"), url(${base}fonts/BoldGeagu.${file}) format("${fmt}")`, {
        weight: '100 900',
        style: 'normal',
      });
      await face.load();
      document.fonts.add(face);
      return;
    } catch {
      /* try the next format */
    }
  }
})();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </StrictMode>,
);
