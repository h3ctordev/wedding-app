export interface WeddingData {
  couple: {
    names: string;
    welcomeMessage: string;
    story: string;
    mainImage: string;
    invitationImage: string;
  };
  event: {
    date: string;
    ceremony: {
      time: string;
      venue: {
        name: string;
        address: string;
        coordinates: {
          lat: number | string;
          lng: number | string;
        };
        mapsUrl?: string;
        mapsCodePlus?: string;
      };
    };
    reception: {
      time: string;
      venue: {
        name: string;
        address: string;
        coordinates: {
          lat: number | string;
          lng: number | string;
        };
        mapsUrl?: string;
        mapsCodePlus?: string;
      };
    };
    schedule: Array<{
      time: string;
      title: string;
      description: string;
    }>;
    dressCode: {
      styles: Array<{
        name: string;
        description: string;
        icon: string;
        examples: string[];
      }>;
      notes: string[];
    };
    hotels: Array<{
      name: string;
      address: string;
      phone: string;
      website: string;
      coordinates: {
        lat: number | string;
        lng: number | string;
      };
      priceRange: string;
    }>;
    giftListUrl: string;
    bankInfo: {
      bankName: string;
      accountHolder: string;
      rut: string;
      accountType: string;
      accountNumber: string;
    };
  };
}
