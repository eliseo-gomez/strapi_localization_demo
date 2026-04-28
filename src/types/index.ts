// Translation structure types based on the provided JSON structure
export interface NavTranslations {
  home: string;
  offers: string;
  order: string;
  Find: string;
  Account: string;
}

export interface OrderScreenTranslations {
  title: string;
  tabs: {
    pickup: string;
    delivery: string;
  };
  selectLocation: string;
  selectPickupMethod: string;
  pickupButton: string;
  orderButton: string;
}

export interface LocationViewScreenTranslations {
  title: string;
  searchLocationBox: string;
  tabs: {
    nearby: string;
    yourLocation: string;
  };
  nearbyEmptySaste: {
    title: string;
    description: string;
  };
  yourLocationEmptySaste: {
    title: string;
    description: string;
    loginButton: string;
  };
  resutlCard: {
    open: string;
    close: string;
    miles: string;
    orderButton: string;
  };
  categoryScreen: {
    title: string;
    caloriesAdvice: string;
  };
  accountScreen: {
    title: string;
    mobilePay: string;
    favorites: string;
    notifications: string;
    history: string;
    settings: string;
    privacy: string;
    contactUs: string;
  };
}

export interface Translations {
  nav: NavTranslations;
  orderScreen: OrderScreenTranslations;
  locationViewScreen: LocationViewScreenTranslations;
}

export interface LanguageOption {
  label: string;
  code: string;
}

export type LanguageCode = 'en' | 'en-ca' | 'en-gb' | 'es';
