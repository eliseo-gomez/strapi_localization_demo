declare namespace NodeJS {
  interface ProcessEnv {
    /**
     * Strapi origin only (no `/api`), e.g. `https://wendysstrapicms-production.up.railway.app`.
     * Ignored when `EXPO_PUBLIC_STRAPI_LANGUAGES_URL` is set.
     */
    EXPO_PUBLIC_STRAPI_BASE_URL?: string;

    /**
     * Full URL to the `languages` collection, including `/api/languages`.
     * When set, this takes precedence over `EXPO_PUBLIC_STRAPI_BASE_URL` + `/api/languages`.
     */
    EXPO_PUBLIC_STRAPI_LANGUAGES_URL?: string;
  }
}
