import type { Locale } from '../../lib/i18n';
import { applyContentTokens, markdownToHtml } from '../../lib/content';
import { applyPriceTokens } from './pricing-packages';

export type LocalizedHtml = Record<Locale, string>;

/**
 * Page bodies (marketing and legal) — edit Markdown under `src/content/editable/pages/`.
 *
 * Voice: DE Sie | EN you | ES usted
 * Link tokens: {{home}} {{portraits}} {{portfolio}} {{pricing}} {{about}}
 * {{contact}} {{events}} {{privacy}} {{terms}} {{legal}}
 * Business tokens (from `src/data/contact.json`): {{business_name}} {{owner}}
 * {{address}} {{email}} {{phone}} {{che}} {{legal_form}} {{mwst}}
 * Price tokens (from `pricing.json`): {chf:professional-portrait} {chf:personal-branding} {chf:teams}
 */
const rawPages = import.meta.glob('../editable/pages/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

type PageName = 'about' | 'pricing' | 'danke' | 'contact' | 'legal' | 'terms' | 'privacy';

function loadPageMd(name: PageName, locale: Locale): string {
  const key = `../editable/pages/${name}.${locale}.md`;
  const raw = rawPages[key];
  if (!raw) throw new Error(`Missing editable page: ${key}`);

  // Resolve {{tokens}} before markdown so link hrefs are not URL-encoded
  let html = markdownToHtml(applyPriceTokens(applyContentTokens(raw, locale)));
  if (name === 'about') {
    html = html.replaceAll('<h2>', '<hr class="content-divider">\n<h2>');
  }
  return html;
}

function loadLocalized(name: PageName): LocalizedHtml {
  return {
    de: loadPageMd(name, 'de'),
    en: loadPageMd(name, 'en'),
    es: loadPageMd(name, 'es'),
  };
}

export const pageCopy = {
  about: loadLocalized('about'),
  pricing: loadLocalized('pricing'),
  contact: loadLocalized('contact'),
  danke: loadLocalized('danke'),
  legal: loadLocalized('legal'),
  terms: loadLocalized('terms'),
  privacy: loadLocalized('privacy'),
} as const satisfies Record<string, LocalizedHtml>;
