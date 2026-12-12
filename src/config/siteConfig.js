/**
 * ============================================================================
 *  OPENVIEW SITE CONFIGURATION
 *  Edit this file to update brand details, Gujarat locations, WhatsApp,
 *  pricing, services, portfolio projects, auto-updating viral reels, and FAQs.
 * ============================================================================
 */

export const siteConfig = {
  brand: {
    name: "OpenView",
    tagline: "Open Your Doors Digitally.",
    shortDescription:
      "We photograph and build interactive 360° virtual tours for local businesses across Gujarat so customers can explore your space before they walk in.",
    location: "Rajkot, Gujarat",
    serviceAreas: [
      "Ahmedabad",
      "Surat",
      "Vadodara",
      "Rajkot",
      "Gandhinagar",
      "Jamnagar",
      "Bhavnagar",
      "Anand",
    ],
    copyrightText: "© 2026 OpenView. All rights reserved.",
  },

  contact: {
    // WhatsApp number with country code, no '+' or spaces (e.g., 919925177306)
    whatsappNumber: "919925177306",
    whatsappDefaultMessage:
      "Hi OpenView! I'd like to book a free 360° virtual tour demo for my business.",
    phoneDisplay: "+91 99251 77306",
    email: "parthkavad54@gmail.com",
    address: "RK Prime, Rajkot, Gujarat",
    googleMapsUrl: "https://maps.google.com/?q=RK+Prime+Rajkot+Gujarat",
    instagramUrl: "https://instagram.com/yourhandle",
  },

  hero: {
    badge: "OpenView • Open Your Doors Digitally.",
    headline: "Your Business. Beyond Boundaries.",
    subheading:
      "Let your customers step inside your business from anywhere in the world with immersive 360° virtual tours.",
    primaryCta: "Explore Virtual Tour",
    secondaryCta: "Get a Free Quote",
    stats: [
      { value: 12, suffix: "+", label: "Spaces Captured" },
      { value: 2, suffix: "+", label: "Cities in Gujarat" },
      { value: 48, suffix: " hrs", label: "Average Delivery" },
      { value: 0, suffix: "₹/mo", label: "Monthly Fee", displayOverride: "Zero" },
    ],
  },

  featuredTour: {
    title: "Step Inside Real 360° Spaces",
    subtitle:
      "Drag to look around in 4K, tap the arrow markers to walk between spaces, or switch views below.",
    scenes: [
      {
        id: "hotel-room",
        name: "Luxury Hotel Suite",
        label: "4K 360° View",
        type: "equirect",
        imageUrl: "/panoramas/hotel_room.jpg",
        thumbnail: "/panoramas/hotel_room_thumb.jpg",
        width: 4096,
        faceSize: 4096,
        initialViewParameters: {
          yaw: 0.25,
          pitch: 0.02,
          fov: 1.45,
        },
        linkHotspots: [
          {
            yaw: 1.85,
            pitch: 0.08,
            target: "cayley-interior",
            tooltip: "Next view",
          },
        ],
        infoHotspots: [
          {
            yaw: -0.65,
            pitch: 0.04,
            title: "Suite Interior",
            text: "Guests can inspect room lighting, seating, and layout before booking.",
          },
        ],
      },
      {
        id: "cayley-interior",
        name: "Dining & Patio Lounge",
        label: "4K 360° View",
        type: "equirect",
        imageUrl: "/panoramas/cayley_interior.jpg",
        thumbnail: "/panoramas/cayley_interior_thumb.jpg",
        width: 4096,
        faceSize: 4096,
        initialViewParameters: {
          yaw: 0.1,
          pitch: 0.02,
          fov: 1.45,
        },
        linkHotspots: [
          {
            yaw: 1.65,
            pitch: 0.08,
            target: "studio-space",
            tooltip: "Next view",
          },
          {
            yaw: -1.65,
            pitch: 0.08,
            target: "hotel-room",
            tooltip: "Previous view",
          },
        ],
        infoHotspots: [
          {
            yaw: 0.2,
            pitch: 0.05,
            title: "Natural Daylight View",
            text: "Balanced HDR 360° capture keeps both indoor decor and outdoor views clear.",
          },
        ],
      },
      {
        id: "studio-space",
        name: "Creative Studio & Office",
        label: "4K 360° View",
        type: "equirect",
        imageUrl: "/panoramas/poly_haven_studio.jpg",
        thumbnail: "/panoramas/poly_haven_studio_thumb.jpg",
        width: 4096,
        faceSize: 4096,
        initialViewParameters: {
          yaw: 0.0,
          pitch: 0.02,
          fov: 1.45,
        },
        linkHotspots: [
          {
            yaw: 0.32,
            pitch: 0.05,
            target: "hotel-room",
            tooltip: "Next view",
          },
        ],
        infoHotspots: [
          {
            yaw: -0.9,
            pitch: 0.05,
            title: "Commercial Workspace",
            text: "Ideal for studios, offices, clinics, and retail showrooms.",
          },
        ],
      },
    ],
  },

  // Viral 360° Reels Across India (Auto-updates if you add a public JSON/RSS feed URL!)
  viralReels: {
    eyebrow: "Viral Across India",
    title: "How 360° Tours & Reels Are Taking Over India",
    subtitle:
      "From destination weddings in Udaipur and banquet halls in Ahmedabad to bustling cafés in Surat and Mumbai—360° content gets massive organic reach.",
    // Optional: Paste a free RSS2JSON / YouTube RSS feed URL or JSON endpoint to auto-pull new reels!
    // Example: "https://api.rss2json.com/v1/api.json?rss_url=https://www.youtube.com/feeds/videos.xml?channel_id=YOUR_CHANNEL_ID"
    autoFeedUrl: "",
    autoRefreshMinutes: 30,
    categories: ["All", "Weddings", "Cafés", "Hotels", "Real Estate", "Showrooms"],
    nationStats: [
      { value: "4.2M+", label: "Monthly 360° Reel Views" },
      { value: "3.4x", label: "Higher Saves & Shares" },
      { value: "28+", label: "Cities Trending" },
    ],
    items: [
      {
        id: "reel-wedding-1",
        title: "Royal Sangeet & Mandap 360° Walkthrough",
        category: "Weddings",
        city: "Udaipur & Ahmedabad",
        views: "1.4M Views",
        tag: "Trending Audio",
        duration: "0:28",
        thumbnail: "/panoramas/cayley_interior_thumb.jpg",
        caption:
          "Couples and wedding planners use tiny-planet & 360° venue reels so guests explore the mandap before the big day.",
        videoUrl: "",
        sourceType: "demo-360",
        initialSceneId: "cayley-interior",
      },
      {
        id: "reel-cafe-1",
        title: "Rooftop Café Vibe Check in 360°",
        category: "Cafés",
        city: "Surat & Pune",
        views: "890K Views",
        tag: "Viral Reel",
        duration: "0:22",
        thumbnail: "/panoramas/cayley_interior_thumb.jpg",
        caption:
          "360° spin transitions inside aesthetic cafés drive weekend table bookings and Instagram shares.",
        videoUrl: "",
        sourceType: "demo-360",
        initialSceneId: "cayley-interior",
      },
      {
        id: "reel-hotel-1",
        title: "Poolside Resort & Suite Tour",
        category: "Hotels",
        city: "Goa & Gir",
        views: "640K Views",
        tag: "Top Saved",
        duration: "0:34",
        thumbnail: "/panoramas/hotel_room_thumb.jpg",
        caption:
          "Travellers save 360° room & pool reels when comparing weekend staycations across India.",
        videoUrl: "",
        sourceType: "demo-360",
        initialSceneId: "hotel-room",
      },
      {
        id: "reel-realestate-1",
        title: "Penthouse Balcony 360° Reveal",
        category: "Real Estate",
        city: "Ahmedabad & Mumbai",
        views: "520K Views",
        tag: "High Leads",
        duration: "0:30",
        thumbnail: "/panoramas/poly_haven_studio_thumb.jpg",
        caption:
          "Builders showcase sample flats with dynamic 360° camera moves that convert NRI & local buyers.",
        videoUrl: "",
        sourceType: "demo-360",
        initialSceneId: "studio-space",
      },
      {
        id: "reel-showroom-1",
        title: "Bridal Jewellery Showroom 360° Spin",
        category: "Showrooms",
        city: "Rajkot & Jaipur",
        views: "410K Views",
        tag: "Trending",
        duration: "0:19",
        thumbnail: "/panoramas/hotel_room_thumb.jpg",
        caption:
          "Luxury showrooms pair Google Street View tours with Insta360 reels to bring footfall in-store.",
        videoUrl: "",
        sourceType: "demo-360",
        initialSceneId: "hotel-room",
      },
    ],
  },

  services: [
    {
      id: "virtual-tours",
      icon: "Globe",
      title: "360° Virtual Tours",
      description:
        "Walkable multi-room 360° tours that let customers explore every corner of your space from their phone or laptop.",
      deliverables: [
        "4K HDR panoramic shots of each room or zone",
        "Arrow markers for smooth room-to-room movement",
        "Works on mobile, tablet, and desktop browsers",
        "Shareable direct link for WhatsApp & Instagram bio",
      ],
      bestFor: "Hotels, Restaurants, Clinics, Banquet Halls & Studios",
      turnaround: "48 hours after shoot",
      startingFrom: "₹699",
    },
    {
      id: "google-street-view",
      icon: "MapPin",
      title: "Google Maps & Street View Publishing",
      description:
        "Publish verified 360° indoor views straight to your Google Business Profile so people searching on Google Maps can step inside.",
      deliverables: [
        "Connected 360° indoor Street View panoramas",
        "Direct upload to your Google Maps listing (where supported)",
        "Helps your profile stand out in local Gujarat searches",
        "One-time setup with zero recurring Google fees",
      ],
      bestFor: "Cafés, Salons, Showrooms, Gyms & Retail Stores",
      turnaround: "2–4 days (including Google processing)",
      startingFrom: "₹1,499",
    },
    {
      id: "interior-photography",
      icon: "Camera",
      title: "Business Interior Photography",
      description:
        "Clean, natural-light HDR photography that shows your seating, decor, and ambience accurately without harsh glare.",
      deliverables: [
        "Color-balanced wide-angle interior photos",
        "Web & social-media ready high-resolution files",
        "Consistent lighting across windows and indoor lamps",
        "Delivered via private download link",
      ],
      bestFor: "Restaurants, Boutiques, Offices & Hospitality",
      turnaround: "48 hours",
      startingFrom: "₹699",
    },
    {
      id: "website-integration",
      icon: "Code2",
      title: "Website Virtual Tour Integration",
      description:
        "Fast, responsive embed setup so your 360° tour loads cleanly inside your existing business website without slowing it down.",
      deliverables: [
        "Ready-to-paste iframe or React/HTML embed code",
        "Mobile touch-friendly controls that don't block page scrolling",
        "Works on WordPress, Wix, Shopify, or custom sites",
        "Free static hosting compatibility (Cloudflare Pages)",
      ],
      bestFor: "Any business with an active website or booking page",
      turnaround: "Same day with tour delivery",
      startingFrom: "₹1,499",
    },
    {
      id: "real-estate-tours",
      icon: "Building2",
      title: "Real Estate Virtual Tours",
      description:
        "24/7 digital open houses for sample flats, villas, and commercial spaces—built for out-of-town and NRI buyers.",
      deliverables: [
        "Room-by-room walkthrough of living room, bedrooms, kitchen & balcony",
        "Clickable labels for room dimensions or amenities",
        "Easy WhatsApp link to share directly with property leads",
        "Optional custom project title & builder contact overlay",
      ],
      bestFor: "Builders, Brokers, Sample Flats & Commercial Towers",
      turnaround: "48–72 hours",
      startingFrom: "₹1,499",
    },
    {
      id: "custom-walkthroughs",
      icon: "Layers",
      title: "Custom Interactive Walkthroughs",
      description:
        "Tailored 360° tours with your brand colors, clickable info popups for menus or pricing, and direct WhatsApp enquiry buttons.",
      deliverables: [
        "Custom UI matching your brand colors and typography",
        "Interactive info tags for products, menus, or room specs",
        "Up to 20 connected panoramic spots",
        "Priority edits and integration support",
      ],
      bestFor: "Resorts, Schools, Colleges, Car & Jewellery Showrooms",
      turnaround: "72 hours",
      startingFrom: "₹2,499",
    },
  ],

  industries: [
    {
      name: "Restaurants & Cafés",
      tagline: "Show off your seating, ambience, and private dining areas",
      image:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
      category: "Restaurants",
    },
    {
      name: "Hotels & Resorts",
      tagline: "Let guests inspect rooms, lobbies, and lawns before booking",
      image:
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
      category: "Hotels",
    },
    {
      name: "Salons & Spas",
      tagline: "Highlight your hygiene, interiors, and treatment rooms",
      image:
        "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80",
      category: "Salons",
    },
    {
      name: "Gyms & Fitness Centres",
      tagline: "Walk members through equipment zones and workout studios",
      image:
        "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80",
      category: "Gyms",
    },
    {
      name: "Real Estate Properties",
      tagline: "24/7 virtual open houses for flats, villas, and offices",
      image:
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
      category: "Real Estate",
    },
    {
      name: "Showrooms & Retail Stores",
      tagline: "Display jewellery, furniture, cars, and fashion collections",
      image:
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80",
      category: "Retail",
    },
    {
      name: "Schools & Colleges",
      tagline: "Campus, library, lab, and auditorium tours for parents",
      image:
        "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=80",
      category: "Education",
    },
    {
      name: "Banquet Halls",
      tagline: "Help families and planners picture wedding & event setups",
      image:
        "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=900&q=80",
      category: "Banquet Halls",
    },
  ],

  benefits: [
    {
      icon: "ShieldCheck",
      title: "Build Customer Trust",
      description:
        "Customers see your real space clearly with no surprises, making them far more comfortable visiting in person.",
    },
    {
      icon: "Clock",
      title: "Showcase Your Business 24/7",
      description:
        "Even when your doors are closed for the night, prospects can walk through your space online.",
    },
    {
      icon: "TrendingUp",
      title: "Improve Online Visibility",
      description:
        "Complete Google Maps profiles with 360° views keep visitors engaged longer and stand out in local search.",
    },
    {
      icon: "MousePointerClick",
      title: "Increase Customer Engagement",
      description:
        "Interactive walkthroughs hold attention much longer than static photo galleries.",
    },
    {
      icon: "Compass",
      title: "Help Customers Explore Before Visiting",
      description:
        "Guests can check seating, layout, and atmosphere ahead of time—leading to better walk-in inquiries.",
    },
    {
      icon: "Award",
      title: "Stand Out From Competitors",
      description:
        "Give your business a modern presentation that sets you apart from nearby listings.",
    },
  ],

  processSteps: [
    {
      step: "01",
      icon: "CalendarCheck",
      title: "Book Your Shoot",
      description:
        "Pick a package or message us on WhatsApp. We schedule a shoot at a quiet time that suits you.",
    },
    {
      step: "02",
      icon: "Aperture",
      title: "We Capture Your Space",
      description:
        "Our photographer visits your location in Gujarat and captures HDR 360° shots in 1 to 3 hours.",
    },
    {
      step: "03",
      icon: "Layers",
      title: "We Create Your Virtual Tour",
      description:
        "We stitch, color-balance, link rooms together, and add your branding and info markers.",
    },
    {
      step: "04",
      icon: "Share2",
      title: "Publish and Share Everywhere",
      description:
        "Receive your live tour link, website embed code, and Google Maps publishing—ready to share.",
    },
  ],

  portfolioCategories: ["All", "Restaurants", "Hotels", "Real Estate", "Salons", "Retail"],
  portfolioProjects: [
    {
      id: "demo-restaurant",
      title: "Saffron & Spice Dining",
      category: "Restaurants",
      location: "Sindhu Bhavan Road, Ahmedabad",
      badge: "Sample Demo",
      thumbnail: "/panoramas/cayley_interior_thumb.jpg",
      description:
        "Lounge and patio dining walkthrough showing daylight balance and connected 360° points.",
      initialSceneId: "cayley-interior",
      scenes: null,
    },
    {
      id: "demo-hotel",
      title: "The Royal Courtyard Resort",
      category: "Hotels",
      location: "Dumas Road, Surat",
      badge: "Sample Demo",
      thumbnail: "/panoramas/hotel_room_thumb.jpg",
      description:
        "4K luxury hotel suite preview built to help travellers inspect rooms before booking.",
      initialSceneId: "hotel-room",
      scenes: null,
    },
    {
      id: "demo-realestate",
      title: "Skyline Sky-Villas",
      category: "Real Estate",
      location: "Alkapuri, Vadodara",
      badge: "Sample Demo",
      thumbnail: "/panoramas/poly_haven_studio_thumb.jpg",
      description:
        "Modern interior walkthrough for local and NRI property buyers.",
      initialSceneId: "studio-space",
      scenes: null,
    },
    {
      id: "demo-salon",
      title: "Aura Luxe Salon & Spa",
      category: "Salons",
      location: "Kalawad Road, Rajkot",
      badge: "Sample Demo",
      thumbnail: "/panoramas/hotel_room_thumb.jpg",
      description:
        "Bright interior tour showcasing seating lounge and private suite setup.",
      initialSceneId: "hotel-room",
      scenes: null,
    },
    {
      id: "demo-retail",
      title: "Zaveri Heritage Showroom",
      category: "Retail",
      location: "CG Road, Ahmedabad",
      badge: "Sample Demo",
      thumbnail: "/panoramas/poly_haven_studio_thumb.jpg",
      description:
        "Showroom floor walkthrough letting shoppers inspect display sections from home.",
      initialSceneId: "studio-space",
      scenes: null,
    },
    {
      id: "demo-banquet",
      title: "Utsav Grand Lounge & Patio",
      category: "Hotels",
      location: "GIFT City Road, Gandhinagar",
      badge: "Sample Demo",
      thumbnail: "/panoramas/cayley_interior_thumb.jpg",
      description:
        "Indoor-outdoor venue walkthrough for families and corporate event organisers.",
      initialSceneId: "cayley-interior",
      scenes: null,
    },
  ],

  pricingPackages: [
    {
      id: "starter",
      name: "Starter",
      price: "₹699",
      period: "One-time",
      description: "Great for cafés, salons, clinics, and compact shops.",
      popular: false,
      features: [
        "Up to 3 panoramic locations",
        "Interactive virtual tour",
        "Shareable tour link",
        "Works on mobile & desktop",
      ],
      ctaText: "Select Starter",
    },
    {
      id: "professional",
      name: "Professional",
      price: "₹1,499",
      period: "One-time",
      description: "Best for restaurants, gyms, showrooms, and studios.",
      popular: true,
      features: [
        "Up to 8 panoramic locations",
        "Connected virtual tour",
        "Website integration",
        "Google Maps publishing, where supported",
      ],
      ctaText: "Select Professional",
    },
    {
      id: "premium",
      name: "Premium",
      price: "₹2,499",
      period: "One-time",
      description: "Built for hotels, schools, banquets, and real estate.",
      popular: false,
      features: [
        "Up to 20 panoramic locations",
        "Custom branded virtual tour",
        "Interactive hotspots",
        "Website integration",
        "Priority support",
      ],
      ctaText: "Select Premium",
    },
  ],

  about: {
    title: "Based in Gujarat. Open Your Doors Digitally.",
    paragraphs: [
      "OpenView is a Gujarat-based 360° virtual tour and commercial photography studio helping local businesses show their real spaces online with clarity.",
      "Whether you run a café in Ahmedabad, a showroom in Surat, a hotel in Vadodara, or a property project in Rajkot, we handle everything from the on-site photoshoot to publishing on your website and Google Maps.",
    ],
    highlights: [
      { label: "Turnaround Time", value: "48–72 Hours" },
      { label: "Billing Model", value: "One-Time Shoot" },
      { label: "On-Site Coverage", value: "All Major Gujarat Cities" },
    ],
  },

  faqs: [
    {
      question: "What is a 360° virtual tour?",
      answer:
        "A 360° virtual tour is an interactive walkthrough made from high-resolution panoramic photos. Visitors can look around in every direction, zoom in, and click markers to move from room to room.",
    },
    {
      question: "How long does a photoshoot take?",
      answer:
        "Most shoots take 1 to 3 hours depending on the size of your space and number of rooms. We schedule during your quieter hours so your business runs smoothly.",
    },
    {
      question: "Can I add the tour to Google Maps?",
      answer:
        "Yes. With our Professional and Premium packages (where supported by Google Business Profile for your business category), we can publish your 360° views to Google Maps.",
    },
    {
      question: "Can I integrate it into my website?",
      answer:
        "Yes. We give you a simple embed snippet and direct link that works on WordPress, Wix, Shopify, or any custom website.",
    },
    {
      question: "Does it work on mobile phones?",
      answer:
        "Yes. Every tour works smoothly on Android, iPhone, tablets, and desktops—with touch drag, pinch zoom, and optional gyroscope motion.",
    },
    {
      question: "Are there any monthly charges?",
      answer:
        "No. All packages are one-time charges with zero mandatory monthly fees. You can host the tour on your own website or free static hosting like Cloudflare Pages.",
    },
  ],
};
