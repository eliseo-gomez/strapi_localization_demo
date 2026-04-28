import { Translations } from '../types';
import { STRAPI_LANGUAGES_URL } from '../config/env';

interface StrapiResponse {
  data?: Array<{
    id?: number;
    documentId?: string;
    language_code?: string;
    description?: string;
    translation?: Translations;
    translation_web?: Translations;
    createdAt?: string;
    updatedAt?: string;
    publishedAt?: string;
  }>;
  meta?: {
    pagination?: {
      page?: number;
      pageSize?: number;
      pageCount?: number;
      total?: number;
    };
  };
}

/**
 * Fetches translations from Strapi CMS for a given language code
 * @param languageCode - The language code (e.g., 'en', 'en-ca', 'en-gb', 'es')
 * @returns Promise with the translations object
 */
export const fetchTranslations = async (languageCode: string): Promise<Translations> => {
  try {
    const url = `${STRAPI_LANGUAGES_URL}?filters[language_code][$eq]=${languageCode}&populate=*`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    const data: StrapiResponse = await response.json();

    // Extract translations from the response structure: data[0].translation
    if (data.data && Array.isArray(data.data) && data.data.length > 0) {
      const languageData = data.data[0];

      if (languageData.translation) {
        return languageData.translation;
      }
    }

    throw new Error('No translation data found in API response');
  } catch (error) {
    console.error('Error fetching translations:', error);
    throw error;
  }
};
