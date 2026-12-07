/**
 * HYDERABAD & VIKARABAD REAL ESTATE - PROPERTY INVENTORY & LISTINGS
 * 
 * Top Categories:
 * 1. Open Plots (HMDA & DTCP Approved Layouts)
 * 2. Venture Plots (Gated Layout Ventures)
 * 3. Flats (Luxury Apartments & Gated Communities)
 * 4. Independent Houses (Standalone Villas & Duplexes)
 * 
 * STRICT PRICING POLICY:
 * No prices displayed online. Quotations on request.
 * Direct Owner Connect • 0% Brokerage.
 */

export const PROPERTY_CATEGORIES = [
  { id: "all", label: "All Properties" },
  { id: "open-plots", label: "Open Plots" },
  { id: "venture-plots", label: "Venture Plots" },
  { id: "flats", label: "Flats" },
  { id: "independent-houses", label: "Independent Houses" }
];

export const PROPERTIES_DATA = [
  // =========================================================================
  // 1. VIKARABAD & WEST CORRIDOR
  // =========================================================================
  {
    id: "vikarabad-plot-1",
    title: "Ananthagiri Green Valley Open Plots",
    slug: "ananthagiri-green-valley-vikarabad",
    location: "Vikarabad",
    zone: "Ananthagiri & West Corridor",
    category: "open-plots",
    categoryLabel: "DTCP Approved Open Plot",
    bhk: "Open Plot (200 - 600 Sq Yds)",
    areaSqFt: 1800,
    areaDisplay: "200 to 600 sq. yards (1,800 to 5,400 sq. ft.)",
    status: "Immediate Registration",
    possessionDate: "Ready for Construction",
    purpose: "Buy",
    featured: true,
    rating: 4.9,
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=85"
    ],
    shortDescription: "Clear-title DTCP approved open plots near Ananthagiri Hills, Vikarabad with 40ft BT roads.",
    overview: "Situated in the serene green belt of Vikarabad near Ananthagiri Hills, this layout offers immediate registration plots with direct owner pricing and zero brokerage.",
    specifications: [
      { label: "Approval Authority", value: "DTCP & TG-RERA Approved" },
      { label: "Plot Sizes", value: "200, 300, 450 & 600 Sq. Yds" },
      { label: "Road Widths", value: "40ft & 33ft Internal BT Roads" },
      { label: "Title Status", value: "100% Freehold Clear Title" }
    ],
    amenities: [
      "Direct Owner Negotiation - Zero Brokerage",
      "24/7 Entrance Arch & Security",
      "Avenue Plantation & Landscaped Parks",
      "Underground Drainage & Electricity"
    ]
  },
  {
    id: "vikarabad-venture-1",
    title: "Silpa Serenity Plotted Venture",
    slug: "silpa-serenity-vikarabad",
    location: "Vikarabad",
    zone: "Ananthagiri & West Corridor",
    category: "venture-plots",
    categoryLabel: "Gated Venture Plot",
    bhk: "Venture Plot (250 - 500 Sq Yds)",
    areaSqFt: 2250,
    areaDisplay: "250 to 500 sq. yards (2,250 to 4,500 sq. ft.)",
    status: "Ready for Registration",
    possessionDate: "Immediate Possession",
    purpose: "Buy",
    featured: true,
    rating: 4.95,
    images: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=85"
    ],
    shortDescription: "Premium gated venture plots with clubhouse, landscaped gardens, and direct highway access.",
    overview: "Silpa Serenity brings thoughtfully planned gated venture plots surrounded by greenery with full compound wall security, wide internal roads, and clear legal documentation.",
    specifications: [
      { label: "Approval Authority", value: "DTCP & RERA Registered" },
      { label: "Plot Sizes", value: "250 to 500 Sq. Yds" },
      { label: "Road Widths", value: "40ft & 30ft Blacktop Roads" },
      { label: "Title Status", value: "Spot Registration Ready" }
    ],
    amenities: [
      "Grand Entrance Arch & Compound Wall",
      "Children's Play Area & Walking Track",
      "Overhead Water Tank & Rainwater Harvesting",
      "0% Brokerage Direct Owner Deal"
    ]
  },
  {
    id: "vikarabad-house-1",
    title: "Hillside Weekend Farmhouse Villa",
    slug: "hillside-weekend-villa-vikarabad",
    location: "Vikarabad",
    zone: "Ananthagiri & West Corridor",
    category: "independent-houses",
    categoryLabel: "Independent Villa",
    bhk: "3 BHK Independent Villa",
    areaSqFt: 3200,
    areaDisplay: "3,200 sq. ft. built-up (500 sq. yds)",
    status: "Ready to Move",
    possessionDate: "Immediate",
    purpose: "Buy",
    featured: true,
    rating: 4.88,
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=85"
    ],
    shortDescription: "Private gated 3 BHK independent villa surrounded by lush orchards near Vikarabad.",
    overview: "A tranquil independent home designed for peaceful living and weekend retreats, featuring a private lawn, sit-out deck, and direct owner handover.",
    specifications: [
      { label: "Configuration", value: "3 BHK + Private Lawn" },
      { label: "Plot Area", value: "500 Sq. Yards" },
      { label: "Built-up Area", value: "3,200 Sq. Ft." },
      { label: "Facing", value: "East & North Options" }
    ],
    amenities: [
      "Private Landscaped Garden",
      "Covered Car Parking",
      "Solar Water Heating & Borewell",
      "Direct Owner Sale"
    ]
  },

  // =========================================================================
  // 2. HYDERABAD OPEN PLOTS & VENTURE PLOTS
  // =========================================================================
  {
    id: "kokapet-plot-1",
    title: "Golden Mile Premium Open Plots",
    slug: "golden-mile-open-plots-kokapet",
    location: "Kokapet",
    zone: "Neopolis Corridor",
    category: "open-plots",
    categoryLabel: "HMDA Approved Open Plot",
    bhk: "Open Plot (400 - 1,200 Sq Yds)",
    areaSqFt: 3600,
    areaDisplay: "400 to 1,200 sq. yards (3,600 to 10,800 sq. ft.)",
    status: "Immediate Registration",
    possessionDate: "Ready for Construction",
    purpose: "Buy",
    featured: true,
    rating: 4.96,
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=85"
    ],
    shortDescription: "HMDA & RERA certified prime open plots in Kokapet with 60ft wide BT roads.",
    overview: "Located adjacent to Kokapet Neopolis, this prime plotted layout offers clear title freehold plots directly from the owner.",
    specifications: [
      { label: "Approval Authority", value: "HMDA & TG-RERA Approved" },
      { label: "Plot Sizes", value: "400, 600, 800 & 1,200 Sq. Yds" },
      { label: "Road Widths", value: "60ft & 40ft Master Roads" },
      { label: "Title Status", value: "100% Freehold Clear Title" }
    ],
    amenities: [
      "Direct Owner Negotiation - Zero Brokerage",
      "Demarcated Boundary Pillars",
      "24/7 Gated Security",
      "Avenue Plantation"
    ]
  },
  {
    id: "shankarpally-plot-1",
    title: "Greenwood Valley Open Plots",
    slug: "greenwood-valley-shankarpally",
    location: "Shankarpally",
    zone: "Vikarabad - West Growth Corridor",
    category: "open-plots",
    categoryLabel: "HMDA Approved Open Plot",
    bhk: "Open Plot (250 - 600 Sq Yds)",
    areaSqFt: 2250,
    areaDisplay: "250 to 600 sq. yards (2,250 to 5,400 sq. ft.)",
    status: "Immediate Registration",
    possessionDate: "Ready for Construction",
    purpose: "Buy",
    featured: true,
    rating: 4.89,
    images: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=85"
    ],
    shortDescription: "HMDA approved open plots along Shankarpally - Vikarabad growth corridor.",
    overview: "Strategic investment plots situated minutes away from Mokila and the Regional Ring Road corridor.",
    specifications: [
      { label: "Approval Authority", value: "HMDA Approved" },
      { label: "Plot Sizes", value: "250 to 600 Sq. Yds" },
      { label: "Road Widths", value: "40ft & 30ft BT Roads" },
      { label: "Title Status", value: "Clear Title" }
    ],
    amenities: [
      "0% Brokerage",
      "Underground Electricity",
      "Park & Children's Play Zone"
    ]
  },
  {
    id: "tellapur-venture-1",
    title: "The Grand Crest Gated Venture Plots",
    slug: "grand-crest-venture-tellapur",
    location: "Tellapur",
    zone: "West Expansion Zone",
    category: "venture-plots",
    categoryLabel: "Gated Venture Plot",
    bhk: "Venture Plot (300 - 800 Sq Yds)",
    areaSqFt: 2700,
    areaDisplay: "300 to 800 sq. yards (2,700 to 7,200 sq. ft.)",
    status: "Ready for Registration",
    possessionDate: "Immediate",
    purpose: "Buy",
    featured: true,
    rating: 4.94,
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85"
    ],
    shortDescription: "Gated villa venture plots in Tellapur with clubhouse and 50ft avenues.",
    overview: "Premium gated residential venture in Tellapur with full infrastructure, underground utilities, and direct owner pricing.",
    specifications: [
      { label: "Approval Authority", value: "HMDA & RERA Approved" },
      { label: "Plot Sizes", value: "300 to 800 Sq. Yds" },
      { label: "Road Widths", value: "50ft & 40ft Concrete Roads" },
      { label: "Title Status", value: "100% Clear Title" }
    ],
    amenities: [
      "25,000 Sq. Ft. Clubhouse",
      "Landscaped Parks",
      "24/7 CCTV & Gated Security"
    ]
  },
  {
    id: "shamshabad-venture-1",
    title: "AeroCity Horizon Gated Venture",
    slug: "aerocity-horizon-shamshabad",
    location: "Shamshabad",
    zone: "Airport & South Corridor",
    category: "venture-plots",
    categoryLabel: "Gated Venture Plot",
    bhk: "Venture Plot (200 - 500 Sq Yds)",
    areaSqFt: 1800,
    areaDisplay: "200 to 500 sq. yards (1,800 to 4,500 sq. ft.)",
    status: "Spot Registration",
    possessionDate: "Ready",
    purpose: "Buy",
    featured: true,
    rating: 4.87,
    images: [
      "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1600&q=85"
    ],
    shortDescription: "HMDA gated plotted venture 10 minutes from RGI International Airport.",
    overview: "High-appreciation gated venture near Shamshabad Airport & ORR Exit 14 with immediate registration.",
    specifications: [
      { label: "Approval Authority", value: "HMDA Approved" },
      { label: "Plot Sizes", value: "200 to 500 Sq. Yds" },
      { label: "Road Widths", value: "40ft & 30ft Roads" },
      { label: "Title Status", value: "Clear Title" }
    ],
    amenities: [
      "Direct Owner Sale",
      "Compound Wall & Gate",
      "Avenue Plantation"
    ]
  },

  // =========================================================================
  // 3. HYDERABAD LUXURY FLATS
  // =========================================================================
  {
    id: "fin-dist-flat-1",
    title: "The Celestial Sky Tower Residences",
    slug: "celestial-sky-tower-financial-district",
    location: "Financial District",
    zone: "West Hyderabad",
    category: "flats",
    categoryLabel: "Luxury High-Rise Flat",
    bhk: "3 & 4 BHK Sky Residences",
    areaSqFt: 2800,
    areaDisplay: "2,800 to 4,800 sq. ft.",
    status: "Under Construction",
    possessionDate: "December 2026",
    purpose: "Buy",
    featured: true,
    rating: 4.95,
    images: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85"
    ],
    shortDescription: "Ultra-luxury 3 & 4 BHK sky residences in the heart of Financial District.",
    overview: "High-rise architectural apartments overlooking the Financial District skyline with expansive balconies and smart-home automation.",
    specifications: [
      { label: "Configuration", value: "3 & 4 BHK Luxury Flats" },
      { label: "Area Range", value: "2,800 – 4,800 Sq. Ft." },
      { label: "Approval", value: "HMDA & RERA Certified" },
      { label: "Deal Type", value: "Direct Owner / Builder Transfer" }
    ],
    amenities: [
      "Sky Clubhouse & Infinity Pool",
      "Multi-tier Security",
      "EV Charging Bays"
    ]
  },
  {
    id: "hitec-flat-1",
    title: "The Horizon Lakefront Gated Flats",
    slug: "horizon-lakefront-hitec-city",
    location: "HITEC City",
    zone: "Cyberabad Corridor",
    category: "flats",
    categoryLabel: "Gated Community Flat",
    bhk: "3 & 4 BHK Apartments",
    areaSqFt: 3200,
    areaDisplay: "3,200 to 4,200 sq. ft.",
    status: "Ready to Move",
    possessionDate: "Immediate",
    purpose: "Buy",
    featured: true,
    rating: 4.93,
    images: [
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1600&q=85"
    ],
    shortDescription: "Ready-to-move 3 & 4 BHK luxury flats minutes from Mindspace and Durgam Cheruvu.",
    overview: "Spacious corner apartments offering panoramic views, premium marble flooring, and zero intermediate brokerage.",
    specifications: [
      { label: "Configuration", value: "3 & 4 BHK" },
      { label: "Area Range", value: "3,200 – 4,200 Sq. Ft." },
      { label: "Status", value: "Ready to Move (OC Received)" }
    ],
    amenities: [
      "Swimming Pool & Gym",
      "Indoor Badminton & Squash",
      "100% Power Backup"
    ]
  },
  {
    id: "gachibowli-flat-1",
    title: "Botanical Heights Luxury Condos",
    slug: "botanical-heights-gachibowli",
    location: "Gachibowli",
    zone: "West Hyderabad",
    category: "flats",
    categoryLabel: "Luxury Apartment",
    bhk: "3 BHK Corner Flat",
    areaSqFt: 2450,
    areaDisplay: "2,450 sq. ft.",
    status: "Ready to Move",
    possessionDate: "Immediate",
    purpose: "Buy",
    featured: true,
    rating: 4.86,
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=85"
    ],
    shortDescription: "East-facing 3 BHK flat adjacent to Botanical Garden, Gachibowli.",
    overview: "Well-ventilated luxury flat with modular kitchen, 2 covered parking slots, and direct owner sale.",
    specifications: [
      { label: "Configuration", value: "3 BHK + Study" },
      { label: "Area", value: "2,450 Sq. Ft." },
      { label: "Facing", value: "East Facing" }
    ],
    amenities: [
      "Clubhouse Access",
      "2 Covered Car Parks",
      "24/7 Security"
    ]
  },
  {
    id: "banjara-flat-1",
    title: "Banjara Crest Boutique Residences",
    slug: "banjara-crest-banjara-hills",
    location: "Banjara Hills",
    zone: "Central Hyderabad",
    category: "flats",
    categoryLabel: "Boutique Luxury Flat",
    bhk: "4 BHK Full-Floor Residence",
    areaSqFt: 4100,
    areaDisplay: "4,100 sq. ft.",
    status: "Ready to Move",
    possessionDate: "Immediate",
    purpose: "Buy",
    featured: false,
    rating: 4.94,
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85"
    ],
    shortDescription: "Exclusive full-floor 4 BHK residence on Road No. 12, Banjara Hills.",
    overview: "Low-density boutique residential tower offering private elevator lobby, Italian marble, and serene central views.",
    specifications: [
      { label: "Configuration", value: "4 BHK Full Floor" },
      { label: "Area", value: "4,100 Sq. Ft." },
      { label: "Location", value: "Road No. 12, Banjara Hills" }
    ],
    amenities: [
      "Private Elevator Lobby",
      "3 Covered Car Parks",
      "Zero Brokerage Direct Owner"
    ]
  },

  // =========================================================================
  // 4. HYDERABAD INDEPENDENT HOUSES & VILLAS
  // =========================================================================
  {
    id: "jubilee-house-1",
    title: "The Sovereign Manor Independent Villa",
    slug: "sovereign-manor-jubilee-hills",
    location: "Jubilee Hills",
    zone: "Central Hyderabad",
    category: "independent-houses",
    categoryLabel: "Independent Bungalow",
    bhk: "5 BHK Triplex Villa",
    areaSqFt: 10500,
    areaDisplay: "10,500 sq. ft. built-up (1,000 sq. yds)",
    status: "Ready to Move",
    possessionDate: "Immediate",
    purpose: "Buy",
    featured: true,
    rating: 4.98,
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=85"
    ],
    shortDescription: "Grand 5 BHK independent triplex mansion in Jubilee Hills with private pool.",
    overview: "Architectural independent residence on a 1,000 sq. yd plot featuring private elevator, home theatre, and landscaped courtyard.",
    specifications: [
      { label: "Configuration", value: "5 BHK Triplex Villa" },
      { label: "Plot Area", value: "1,000 Sq. Yards" },
      { label: "Built-up Area", value: "10,500 Sq. Ft." }
    ],
    amenities: [
      "Private Swimming Pool",
      "Internal Elevator",
      "5-Car Garage"
    ]
  },
  {
    id: "mokila-house-1",
    title: "Emerald Greens Gated Duplex Villa",
    slug: "emerald-greens-villa-mokila",
    location: "Mokila",
    zone: "West Villa Belt",
    category: "independent-houses",
    categoryLabel: "Gated Duplex Villa",
    bhk: "4 BHK Duplex Villa",
    areaSqFt: 3850,
    areaDisplay: "3,850 sq. ft. built-up (360 sq. yds)",
    status: "Ready to Move",
    possessionDate: "Immediate",
    purpose: "Buy",
    featured: false,
    rating: 4.9,
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1600&q=85"
    ],
    shortDescription: "East-facing 4 BHK gated community villa in Mokila with landscaped backyard.",
    overview: "Modern tri-level villa with double-height living area, private terrace garden, and clubhouse access.",
    specifications: [
      { label: "Configuration", value: "4 BHK Duplex" },
      { label: "Plot Area", value: "360 Sq. Yards" },
      { label: "Built-up Area", value: "3,850 Sq. Ft." }
    ],
    amenities: [
      "Gated Villa Clubhouse",
      "Private Terrace Garden",
      "Direct Owner Sale"
    ]
  },
  {
    id: "narsingi-house-1",
    title: "Narsingi Heritage Independent House",
    slug: "narsingi-heritage-independent-house",
    location: "Narsingi",
    zone: "ORR Growth Belt",
    category: "independent-houses",
    categoryLabel: "Independent House",
    bhk: "4 BHK Independent House",
    areaSqFt: 3400,
    areaDisplay: "3,400 sq. ft. built-up (300 sq. yds)",
    status: "Ready to Move",
    possessionDate: "Immediate",
    purpose: "Buy",
    featured: false,
    rating: 4.88,
    images: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1600&q=85"
    ],
    shortDescription: "Newly built 4 BHK independent duplex house near Narsingi ORR Junction.",
    overview: "Vastu-compliant independent house with spacious bedrooms, modular kitchen, and 2-car parking.",
    specifications: [
      { label: "Configuration", value: "4 BHK Independent House" },
      { label: "Plot Area", value: "300 Sq. Yards" },
      { label: "Built-up Area", value: "3,400 Sq. Ft." }
    ],
    amenities: [
      "Vastu Compliant",
      "Solar Backup",
      "0% Brokerage Direct Owner"
    ]
  }
];
