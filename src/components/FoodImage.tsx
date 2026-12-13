import { useState } from 'react';
import FoodArt, { ART_TINT } from './FoodArt';
import type { ArtKind } from '../data/menu';
import { cn } from '../lib/utils';

interface Props {
  /** Menu item id. A real photo at /public/photos/<id>.jpg replaces the illustration automatically. */
  id: string;
  kind: ArtKind;
  alt: string;
  className?: string;
  /** No tinted backdrop (used for cut-out compositions such as the hero). */
  bare?: boolean;
  fit?: 'cover' | 'contain';
  ext?: 'jpg' | 'png' | 'webp';
}

export default function FoodImage({ id, kind, alt, className, bare, fit = 'cover', ext = 'jpg' }: Props) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const src = `${import.meta.env.BASE_URL}photos/${id}.${ext}`;

  return (
    <div
      className={cn('relative overflow-hidden', className)}
      style={bare ? undefined : { background: `radial-gradient(120% 100% at 30% 20%, #fffaf2 0%, ${ART_TINT[kind]} 80%)` }}
      role="img"
      aria-label={alt}
    >
      <FoodArt kind={kind} className="absolute inset-0 h-full w-full" />
      {!failed && (
        <img
          src={src}
          alt=""
          loading="lazy"
          decoding="async"
          draggable={false}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={cn(
            'absolute inset-0 h-full w-full transition-opacity duration-500',
            fit === 'cover' ? 'object-cover' : 'object-contain',
            loaded ? 'opacity-100' : 'opacity-0',
          )}
        />
      )}
    </div>
  );
}
