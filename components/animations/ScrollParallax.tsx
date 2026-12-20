import Image, { getImageProps } from 'next/image';
import type { ReactNode } from 'react';

/* ---- ScrollParallax: photo pinned with position: fixed, clipped to the section by clip-path. No JS ---- */

type ScrollParallaxProps = {
  src: string;
  alt: string;
  children?: ReactNode;
  className?: string;
  overlayOpacity?: number; // 0 = no dark scrim
  priority?: boolean; // above-the-fold only
  mobileSrc?: string; // each device downloads only its own image
  mobileBreakpoint?: number;
};

export default function ScrollParallax({
  src,
  alt,
  children,
  className = '',
  overlayOpacity = 0.5,
  priority = false,
  mobileSrc,
  mobileBreakpoint = 768,
}: ScrollParallaxProps) {
  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({ alt: '', fill: true, priority, sizes: '100vw', src });
  const {
    props: { srcSet: mobileSrcSet, ...mobileImgProps },
  } = getImageProps({ alt: '', fill: true, priority, sizes: '100vw', src: mobileSrc ?? src });

  return (
    <section className={`relative [clip-path:inset(0)] ${className}`}>
      {/* Never add transform/filter/will-change/contain to this section: it un-pins the photo */}
      {/* 100lvh, not dvh: stops the photo resizing when the mobile address bar moves */}
      <div className="fixed top-0 left-0 w-full h-[100lvh] z-0">
        {mobileSrc ? (
          <picture>
            <source media={`(min-width: ${mobileBreakpoint}px)`} srcSet={desktopSrcSet} />
            <img {...mobileImgProps} srcSet={mobileSrcSet} alt={alt} className="object-cover" />
          </picture>
        ) : (
          <Image
            src={src}
            alt={alt}
            fill
            sizes="100vw"
            priority={priority}
            className="object-cover"
          />
        )}
        {overlayOpacity > 0 && (
          <div
            className="absolute inset-0 bg-[var(--color-black)]"
            style={{ opacity: overlayOpacity }}
          />
        )}
      </div>

      <div className="relative z-10 w-full">{children}</div>
    </section>
  );
}
