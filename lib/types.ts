export type ColorScheme = {
  name: string;
  brand: string;
  accent: string;
  bg: string;
  text: string;
  muted: string;
};

export type SiteConfig = {
  couple: { a: string; b: string };
  city: string;
  event: {
    date: string; // ISO date
    timeWindow: string; // human-readable
    venueName: string;
    venueAddress: string;
    mapUrl: string;
    attire?: string;
    afterparty?: boolean;
  };
  rsvpUrl: string;
  pages: {
    schedule: { enabled: boolean };
    gallery: { enabled: boolean };
    faq: { enabled: boolean };
    visit: { enabled: boolean };
  };
  theme: {
    default: ColorScheme;
    presets: ColorScheme[];
  };
  assets: {
    hero: string;        // path in /public
    couple: string;
    dog: string;
    gallery: string[];   // initial gallery images
  };
  content: {
    story?: {
      text: string;
      image?: string;
    } | null;
    visit: {
      locationBlurb: string;
      whereToStay: { title: string; desc: string; link?: string; image?: string }[];
      thingsToDo: { title: string; desc: string; link?: string; image?: string }[];
    };
    faq: { q: string; a: string }[];
    schedule: { time: string; title: string; desc?: string; location?: string }[];
  };
};
