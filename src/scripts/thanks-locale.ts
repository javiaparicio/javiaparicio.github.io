/**
 * Web3Forms may redirect every language to the single thank-you URL set in its dashboard
 * (`/danke/`). The contact form stores the visitor's language for this tab, and the German
 * thank-you page forwards to the matching translation.
 */
const KEY = 'jaf_form_lang';

export function rememberFormLocale(locale: string): void {
  try {
    sessionStorage.setItem(KEY, locale);
  } catch {
    /* storage unavailable */
  }
}

export function takeFormLocale(): string | null {
  try {
    const locale = sessionStorage.getItem(KEY);
    sessionStorage.removeItem(KEY);
    return locale;
  } catch {
    return null;
  }
}
