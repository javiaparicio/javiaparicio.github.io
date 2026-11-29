import type { Locale } from './i18n';
import type { OptimizedSlide } from './images';
import { ui } from './ui';

export type LightboxSlide = {
  src: string;
  alt: string;
  captionHtml: string;
  width: number;
  height: number;
};

export type LightboxPayload = {
  slides: LightboxSlide[];
  labels: {
    close: string;
    prev: string;
    next: string;
    of: string;
  };
};

export function buildLightboxPayload(
  slides: OptimizedSlide[],
  locale: Locale,
): LightboxPayload {
  return {
    slides: slides.map((s) => ({
      src: s.fullSrc,
      alt: s.alt,
      captionHtml: s.captionHtml,
      width: s.width,
      height: s.height,
    })),
    labels: {
      close: ui.gallery.close[locale],
      prev: ui.gallery.prev[locale],
      next: ui.gallery.next[locale],
      of: ui.gallery.of[locale],
    },
  };
}
