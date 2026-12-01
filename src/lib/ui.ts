import type { PageKey } from './routes';
import uiData from '../content/editable/ui.json';
import metaData from '../content/editable/meta.json';
import { applyPriceTokens } from '../content/pages/pricing-packages';

type Localized = { de: string; en: string; es: string };

/**
 * UI chrome (nav, form labels, gallery) — edit `src/content/editable/ui.json`.
 * Page bodies: `src/content/editable/pages/*.md`
 */
export const ui = uiData;

/** Document / SEO titles — edit `meta.json` → pageTitles */
export const pageTitles = metaData.pageTitles as Record<PageKey, Localized>;

/** Visible H1 on content pages — edit `meta.json` → pageHeadings */
export const pageHeadings = metaData.pageHeadings as Record<PageKey, Localized>;

/** Meta descriptions — edit `meta.json` → pageDescriptions. `{chf:<package-id>}` inserts a price. */
export const pageDescriptions = Object.fromEntries(
  Object.entries(metaData.pageDescriptions).map(([key, value]) => [
    key,
    {
      de: applyPriceTokens(value.de),
      en: applyPriceTokens(value.en),
      es: applyPriceTokens(value.es),
    },
  ]),
) as Record<PageKey, Localized>;
