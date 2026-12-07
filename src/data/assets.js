/**
 * HYDERABAD REAL ESTATE - ASSET MANIFEST & CONFIGURATION
 * 
 * All media URLs are configurable here.
 * If external video or image assets are not supplied or fail to load,
 * the architecture provides seamless high-fidelity SVG/Canvas and fallback visuals
 * to guarantee the website never blocks or freezes.
 */

export const BRAND_CONFIG = {
  name: "Novera True Reality",
  tagline: "Direct Owner Real Estate • Zero Brokerage",
  headline: "HYDERABAD",
  kicker: "Discover Your Place",
  kickerAlt: "Where Your Future Rises",
  market: "Hyderabad, Telangana, India",
  pricingPolicy: "Direct Owner Quotation On Request",
  areaUnit: "sq. ft.",
  phone: "+91 88979 01867",
  email: "contact@novera.com",
  address: "Level 28, WaveRock Tower, Financial District, Gachibowli, Hyderabad, Telangana 500032"
};

export const HERO_ASSETS = {
  // Asset 1: Black lacquer double-doors (original reference asset)
  doors: {
    url: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261117_063048_97fd9a70-adbe-46bd-bfce-ec1004f6c7d8.png&w=2000&q=85",
    alt: "Grand black lacquer entrance doors with brass handles opening into Hyderabad"
  },

  // Asset 2: Aerial rooftop still - Top-down drone view of Hyderabad luxury rooftop pool at night
  aerialRooftop: {
    url: "https://images.unsplash.com/photo-1582610116397-edb318620fdb?auto=format&fit=crop&w=2000&q=85",
    alt: "Top-down view of luxury skyscraper rooftop infinity pool illuminated at night"
  },

  // Asset 3: Back layer - Atmospheric midnight sky, clouds, mist & distant city glow
  backLayer: {
    url: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=2000&q=85",
    alt: "Atmospheric night storm sky over Hyderabad horizon with clouds and mist"
  },

  // Asset 4: Mid layer - Transparent/silhouette modern Hyderabad skyline (HITEC City & Financial District)
  midLayer: {
    url: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=2000&q=85",
    alt: "Illuminated glass towers and skyscrapers of Hyderabad Financial District and HITEC City"
  },

  // Asset 5: Front layer - Silhouette of man in long coat on glass balcony terrace overlooking city
  frontLayer: {
    url: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=2000&q=85",
    alt: "Man in tailored dark overcoat viewed from behind on glass-railed luxury penthouse balcony"
  },

  // Asset 6: Tilt video - Transition from rooftop pool down to skyline (configurable)
  tiltVideo: {
    url: "", // Leave blank for procedural cinematic camera canvas tilt, or supply MP4
    duration: 5.04,
    aspectRatio: "1276/720"
  },

  // Asset 7: Rain video - Continuous atmospheric rain crossfade
  rainVideoA: {
    url: "", // Set to MP4 URL if available, otherwise high-performance WebGL/Canvas rain engine runs
    duration: 5.04
  },
  rainVideoB: {
    url: "",
    duration: 5.04
  }
};
