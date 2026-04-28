function stripTrailingSlashes(value: string): string {
  return value.replace(/\/+$/, '');
}

/** Default CMS origin only (no `/api` path); languages use `/api/languages`. */
const DEFAULT_STRAPI_ORIGIN = 'https://wendysstrapicms-production.up.railway.app';

/**
 * Strip accidental REST suffixes if the base was pasted from a full languages URL or `/api` root.
 */
function normalizeStrapiOrigin(raw: string): string {
  let base = stripTrailingSlashes(raw.trim());
  if (!base) {
    return DEFAULT_STRAPI_ORIGIN;
  }

  // "https://host/api/languages"
  if (/\/api\/languages$/i.test(base)) {
    base = stripTrailingSlashes(base.slice(0, -'/api/languages'.length));
  }
  // "https://host/api"
  if (/\/api$/i.test(base)) {
    base = stripTrailingSlashes(base.slice(0, -'/api'.length));
  }

  return base;
}

/**
 * Strapi CMS origin (scheme + host, no trailing slash).
 * Set `EXPO_PUBLIC_STRAPI_BASE_URL` unless you only set `EXPO_PUBLIC_STRAPI_LANGUAGES_URL`.
 */
export const STRAPI_BASE_URL = normalizeStrapiOrigin(
  process.env.EXPO_PUBLIC_STRAPI_BASE_URL ?? DEFAULT_STRAPI_ORIGIN
);

/** Full REST URL for the `languages` collection: `{origin}/api/languages`. */
const LANGUAGES_COLLECTION_PATH = '/api/languages';

/** Full collection URL (`…/api/languages`). Set explicitly or derive from {@link STRAPI_BASE_URL}. */
const explicitLanguagesUrl = process.env.EXPO_PUBLIC_STRAPI_LANGUAGES_URL?.trim();

export const STRAPI_LANGUAGES_URL: string =
  explicitLanguagesUrl && explicitLanguagesUrl.length > 0
    ? stripTrailingSlashes(explicitLanguagesUrl)
    : `${STRAPI_BASE_URL}${LANGUAGES_COLLECTION_PATH}`;
