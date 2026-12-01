import {
  CAPTION_RESERVE_PX,
  DEFAULT_MASONRY_BREAKPOINTS,
  DEFAULT_MASONRY_GAP_PX,
  columnsForWidth,
  packMasonry,
  type MasonryItemInput,
} from '../lib/masonry/index.ts';

type GalleryEl = HTMLElement & { __masonryWired?: boolean };

function readItems(gallery: HTMLElement): {
  elements: HTMLElement[];
  items: MasonryItemInput[];
  extras: number[];
} {
  const elements = Array.from(
    gallery.querySelectorAll<HTMLElement>('[data-masonry-item]'),
  );
  const items: MasonryItemInput[] = [];
  const extras: number[] = [];

  for (const el of elements) {
    const w = Number(el.dataset.width || '1');
    const h = Number(el.dataset.height || '1');
    const id = el.dataset.id || String(items.length);
    items.push({ id, width: w > 0 ? w : 1, height: h > 0 ? h : 1 });
    const hasCaption = el.dataset.hasCaption === '1';
    extras.push(hasCaption ? CAPTION_RESERVE_PX : 0);
  }

  return { elements, items, extras };
}

function applyPack(gallery: HTMLElement): void {
  const width = gallery.clientWidth;
  if (width <= 0) return;

  const columnCount = columnsForWidth(width, DEFAULT_MASONRY_BREAKPOINTS);
  const { elements, items, extras } = readItems(gallery);
  const result = packMasonry(items, columnCount, width, DEFAULT_MASONRY_GAP_PX, extras);

  gallery.style.height = `${result.height}px`;
  gallery.dataset.columns = String(result.columns);
  gallery.dataset.packed = '1';

  for (let i = 0; i < result.placements.length; i++) {
    const p = result.placements[i]!;
    const el = elements[p.index];
    if (!el) continue;
    el.style.width = `${p.width}px`;
    el.style.left = `${p.left}px`;
    el.style.top = `${p.top}px`;
    el.style.position = 'absolute';
  }
}

function wireGallery(gallery: GalleryEl): void {
  if (gallery.__masonryWired) return;
  gallery.__masonryWired = true;

  let frame = 0;
  const schedule = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => applyPack(gallery));
  };

  applyPack(gallery);

  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(() => schedule());
    ro.observe(gallery);
  } else {
    window.addEventListener('resize', schedule, { passive: true });
  }
}

function init(): void {
  document.querySelectorAll<GalleryEl>('[data-masonry-gallery]').forEach(wireGallery);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
