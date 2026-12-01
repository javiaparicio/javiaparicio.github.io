import pricingData from '../editable/pricing.json';
import type { Locale } from '../../lib/i18n';
import type { ContactPackage } from '../../lib/routes';

export type LocalizedString = Record<Locale, string>;

export type PricingPackage = {
  id: 'professional-portrait' | 'personal-branding' | 'teams';
  contactPackage: ContactPackage;
  price: number;
  /** Shown as "Ab / From / Desde CHF …" */
  priceFrom: boolean;
  currency: 'CHF';
  name: LocalizedString;
  /** Short facts appended to the contact form option, e.g. "30 min · 3 photos". */
  formSummary?: LocalizedString;
  description: LocalizedString;
  includes: Record<Locale, string[]>;
  note: LocalizedString;
};

/**
 * Pricing packages — edit `src/content/editable/pricing.json`.
 * Every price shown on the site (pricing page, home, landing, contact form, JSON-LD) is derived from here.
 */
export const pricingPackages = pricingData.packages as PricingPackage[];

export const pricingPackagesNote = pricingData.packagesNote as LocalizedString;

export const pricingIncludedTitle = pricingData.includedTitle as LocalizedString;

export const pricingIncludedInAll = pricingData.includedInAll as Record<Locale, string[]>;

export const pricingFaqTitle = pricingData.faqTitle as LocalizedString;

const fromLabel = pricingData.fromLabel as LocalizedString;

export function getPackage(id: PricingPackage['id']): PricingPackage {
  const pkg = pricingPackages.find((p) => p.id === id);
  if (!pkg) throw new Error(`Unknown pricing package: ${id}`);
  return pkg;
}

/** "CHF 150" */
export function formatChf(pkg: PricingPackage): string {
  return `${pkg.currency} ${pkg.price}`;
}

/** "CHF 150" or "Ab CHF 350" */
export function priceLabel(pkg: PricingPackage, locale: Locale): string {
  return pkg.priceFrom ? `${fromLabel[locale]} ${formatChf(pkg)}` : formatChf(pkg);
}

/** Replace `{chf:<package-id>}` with that package's base price, e.g. "CHF 150". */
export function applyPriceTokens(text: string): string {
  return text.replace(/\{chf:([a-z-]+)\}/g, (_, id: PricingPackage['id']) => formatChf(getPackage(id)));
}

/** schema.org `priceRange`, e.g. "CHF 150–350" (base prices; larger jobs are quoted). */
export const priceRange = (() => {
  const prices = pricingPackages.map((p) => p.price);
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  return min === max ? `CHF ${min}` : `CHF ${min}–${max}`;
})();

export const pricingFaq = (
  pricingData.faq as Array<{ question: LocalizedString; answer: LocalizedString }>
).map((item) => ({
  question: item.question,
  answer: Object.fromEntries(
    Object.entries(item.answer).map(([locale, text]) => [locale, applyPriceTokens(text)]),
  ) as LocalizedString,
}));
