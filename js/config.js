/* ============================================================================
   SRI SATHEESHKUMAR JEWELLERY — Central Site Configuration & Content
   Official contact details, all 20 unique jewellery photographs, and 5 articles.
   ============================================================================ */

const SSK_CONFIG = {
  businessName: "Sri SatheeshKumar Jewellery",
  shortName: "SSK Jewellery",
  tagline: "Every Piece Tells a Story. Every Design Creates a Memory.",
  closingTagline: "Your Trust. Our Craft. Your Timeless Treasure.",

  /* Official Address */
  addressLine1: "Papa Sundram Complex,",
  addressLine2: "Ramanathapuram,",
  addressLine3: "Tamil Nadu – 623504, India.",
  location: "Papa Sundram Complex, Ramanathapuram, Tamil Nadu – 623504, India",

  /* Official Phone & WhatsApp Numbers */
  phoneDisplay: "+91 99656 59782",
  phoneHref: "tel:+919965659782",
  whatsappNumber: "919965659782",

  phoneSecondaryDisplay: "+91 80724 11538",
  phoneSecondaryHref: "tel:+918072411538",
  whatsappSecondaryNumber: "918072411538",

  /* Official Email & Social Media */
  email: "Srisatheeshkumarjewellery@gmail.com",
  emailHref: "mailto:Srisatheeshkumarjewellery@gmail.com",
  facebookUrl: "https://www.facebook.com/profile.php?id=61597807863425",
  instagramUrl: "https://www.instagram.com/ssk_jewellery_/"
};

/* All 20 unique original jewellery photographs from assets/10 photos/ */
const SSK_PRODUCTS = [
  /* --- Original 10 Photographs --- */
  {
    id: "temple-bridal-lakshmi-set",
    title: "Temple Bridal Lakshmi Choker & Haram Set",
    category: "bridal",
    categoryLabel: "Bridal Jewellery",
    imageWebp: "images/gallery/temple-bridal-lakshmi-set.webp",
    imageJpg: "images/gallery/temple-bridal-lakshmi-set.jpg",
    description: "Coordinated antique-finish bridal choker and long haram featuring traditional Lakshmi and peacock motifs accented with deep red stones."
  },
  {
    id: "heritage-gold-haram",
    title: "Heritage Gold Floral Haram Necklace",
    category: "bridal",
    categoryLabel: "Bridal Jewellery",
    imageWebp: "images/gallery/heritage-gold-haram.webp",
    imageJpg: "images/gallery/heritage-gold-haram.jpg",
    description: "Broad patterned gold necklace paired with a circular floral pendant, colourful stone center detailing, and delicate gold drops."
  },
  {
    id: "traditional-mugappu-chain",
    title: "Traditional Multi-Strand Mugappu Chain",
    category: "bridal",
    categoryLabel: "Bridal Jewellery",
    imageWebp: "images/gallery/traditional-mugappu-chain.webp",
    imageJpg: "images/gallery/traditional-mugappu-chain.jpg",
    description: "Classic braided multi-strand gold chain with an ornate traditional deity clasp and intricate gold side beads."
  },
  {
    id: "peacock-mugappu-chain",
    title: "Peacock Motif Double-Strand Mugappu Chain",
    category: "gold",
    categoryLabel: "Gold Jewellery",
    imageWebp: "images/gallery/peacock-mugappu-chain.webp",
    imageJpg: "images/gallery/peacock-mugappu-chain.jpg",
    description: "Woven double-line gold chain highlighted by a sculpted peacock side clasp and textured spherical gold accents."
  },
  {
    id: "two-tone-gold-bangles",
    title: "Two-Tone Faceted Gold Bangles Pair",
    category: "gold",
    categoryLabel: "Gold Jewellery",
    imageWebp: "images/gallery/two-tone-gold-bangles.webp",
    imageJpg: "images/gallery/two-tone-gold-bangles.jpg",
    description: "Refined pair of gold bangles crafted with geometric textured borders and bright white accent detailing for festive and everyday wear."
  },
  {
    id: "karugamani-black-bead-chain",
    title: "Traditional Gold & Black Bead Chain",
    category: "gold",
    categoryLabel: "Gold Jewellery",
    imageWebp: "images/gallery/karugamani-black-bead-chain.webp",
    imageJpg: "images/gallery/karugamani-black-bead-chain.jpg",
    description: "Timeless black bead chain finished with alternating gold caps and a traditional S-hook clasp suited for everyday elegance."
  },
  {
    id: "gold-pearl-drop-earrings",
    title: "Classic Gold Pearl Drop Earrings",
    category: "gold",
    categoryLabel: "Gold Jewellery",
    imageWebp: "images/gallery/gold-pearl-drop-earrings.webp",
    imageJpg: "images/gallery/gold-pearl-drop-earrings.jpg",
    description: "Graceful circular pearl stud tops suspending slender gold chain drops and caged pearl finials."
  },
  {
    id: "custom-name-pendant-logu",
    title: "Customised Textured Name Pendant",
    category: "customised",
    categoryLabel: "Customised Jewellery",
    imageWebp: "images/gallery/custom-name-pendant-logu.webp",
    imageJpg: "images/gallery/custom-name-pendant-logu.jpg",
    description: "Personalised gold name pendant with fine horizontal line finishing and dual loops, showcasing our bespoke name-design craft."
  },
  {
    id: "custom-dual-name-heart-chain",
    title: "Customised Dual-Name Heart Mugappu Chain",
    category: "customised",
    categoryLabel: "Customised Jewellery",
    imageWebp: "images/gallery/custom-dual-name-heart-chain.webp",
    imageJpg: "images/gallery/custom-dual-name-heart-chain.jpg",
    description: "Double-line woven gold chain paired with a heart-shaped engraved dual-name pendant created as a personalised keepsake design."
  },
  {
    id: "custom-heart-name-pendant-sekar",
    title: "Customised Heart Name & Initial Pendant",
    category: "customised",
    categoryLabel: "Customised Jewellery",
    imageWebp: "images/gallery/custom-heart-name-pendant-sekar.webp",
    imageJpg: "images/gallery/custom-heart-name-pendant-sekar.jpg",
    description: "Open-heart gold pendant crafted around a custom name with a stone-studded mini heart framing a personal initial."
  },

  /* --- 10 Newly Added Photographs --- */
  {
    id: "three-layer-gold-bridal-necklace",
    title: "Three-Layer Gold Bridal Cascade Necklace",
    category: "bridal",
    categoryLabel: "Bridal Jewellery",
    imageWebp: "images/gallery/three-layer-gold-bridal-necklace.webp",
    imageJpg: "images/gallery/three-layer-gold-bridal-necklace.jpg",
    description: "Tiered three-strand gold necklace crafted with curved centre bands and graceful cascading gold bead fringe drops."
  },
  {
    id: "antique-crescent-gold-haram",
    title: "Antique Floral Crescent Gold Haram",
    category: "bridal",
    categoryLabel: "Bridal Jewellery",
    imageWebp: "images/gallery/antique-crescent-gold-haram.webp",
    imageJpg: "images/gallery/antique-crescent-gold-haram.jpg",
    description: "Ornate beaded gold chain suspending an antique-finish crescent and floral pendant accented with deep red stones and gold bead drops."
  },
  {
    id: "temple-lakshmi-bead-mala",
    title: "Temple Lakshmi Gold Bead Mala",
    category: "bridal",
    categoryLabel: "Bridal Jewellery",
    imageWebp: "images/gallery/temple-lakshmi-bead-mala.webp",
    imageJpg: "images/gallery/temple-lakshmi-bead-mala.jpg",
    description: "Traditional gold bead necklace with red and green stone accents leading to a sculpted teardrop Lakshmi pendant with delicate hanging bells."
  },
  {
    id: "enamel-gold-bangles",
    title: "Enamel-Accented Carved Gold Bangles Pair",
    category: "gold",
    categoryLabel: "Gold Jewellery",
    imageWebp: "images/gallery/enamel-gold-bangles.webp",
    imageJpg: "images/gallery/enamel-gold-bangles.jpg",
    description: "Engraved gold bangles adorned with red and green enamel leaf motifs and fine beaded borders suited for festive styling."
  },
  {
    id: "gold-faceted-link-bracelet",
    title: "Faceted Gold Link Bracelet",
    category: "gold",
    categoryLabel: "Gold Jewellery",
    imageWebp: "images/gallery/gold-faceted-link-bracelet.webp",
    imageJpg: "images/gallery/gold-faceted-link-bracelet.jpg",
    description: "Bold interlocking gold link bracelet finished with diamond-cut floral highlights and a classic S-hook clasp."
  },
  {
    id: "faceted-geometric-gold-chain",
    title: "Faceted Geometric Gold Chain",
    category: "gold",
    categoryLabel: "Gold Jewellery",
    imageWebp: "images/gallery/faceted-geometric-gold-chain.webp",
    imageJpg: "images/gallery/faceted-geometric-gold-chain.jpg",
    description: "Intricate linked gold chain featuring alternating diamond-cut geometric box beads and a traditional S-hook clasp."
  },
  {
    id: "dual-pattern-gold-bracelet",
    title: "Dual-Pattern Woven Gold Bracelet",
    category: "gold",
    categoryLabel: "Gold Jewellery",
    imageWebp: "images/gallery/dual-pattern-gold-bracelet.webp",
    imageJpg: "images/gallery/dual-pattern-gold-bracelet.jpg",
    description: "Sculpted gold bracelet pairing a faceted chevron centre section with twin woven side links and an S-hook clasp."
  },
  {
    id: "silver-black-bead-vel-bracelet",
    title: "Silver Black Bead Vel Charm Bracelet",
    category: "silver",
    categoryLabel: "Silver Jewellery",
    imageWebp: "images/gallery/silver-black-bead-vel-bracelet.webp",
    imageJpg: "images/gallery/silver-black-bead-vel-bracelet.jpg",
    description: "Classic silver bracelet strung with matte black beads, floral silver caps, an S-hook clasp, and a sleek Vel charm."
  },
  {
    id: "silver-stone-vel-bracelet",
    title: "Silver-Capped Black Bead Stone Vel Bracelet",
    category: "silver",
    categoryLabel: "Silver Jewellery",
    imageWebp: "images/gallery/silver-stone-vel-bracelet.webp",
    imageJpg: "images/gallery/silver-stone-vel-bracelet.jpg",
    description: "Polished silver and black bead bracelet finished with a sparkling stone-studded Vel charm and traditional S-hook clasp."
  },
  {
    id: "custom-engraved-gold-ring-joo",
    title: "Customised Engraved Gold Name Band Ring",
    category: "customised",
    categoryLabel: "Customised Jewellery",
    imageWebp: "images/gallery/custom-engraved-gold-ring-joo.webp",
    imageJpg: "images/gallery/custom-engraved-gold-ring-joo.jpg",
    description: "Smooth polished gold band ring featuring custom dark-enamelled name engraving framed by delicate heart motifs."
  }
];

/* 5 Educational Blog Articles for SSK Jewellery Journal */
const SSK_ARTICLES = [
  {
    id: "guide-choosing-gold-jewellery",
    number: "01",
    category: "Buying Guide",
    readTime: "4 min read",
    title: "A Complete Guide to Choosing Gold Jewellery",
    excerpt: "Understand purity, design styles, wearability, and how to pick gold jewellery pieces that complement both everyday moments and treasured occasions.",
    imageWebp: "images/gallery/heritage-gold-haram.webp",
    imageJpg: "images/gallery/heritage-gold-haram.jpg",
    sections: [
      {
        heading: "Start With the Occasion",
        text: "Before selecting a design, think about where and how often you plan to wear the piece. Lightweight chains, pearl drop earrings, and sleek bangles suit everyday routines comfortably, while layered harams and intricately carved chokers bring presence to weddings and family celebrations."
      },
      {
        heading: "Check Purity and Hallmarking",
        text: "Understanding gold purity helps you balance durability with richness of colour. Always ask for clear purity details and hallmarking information so you can make an informed choice suited to the type of jewellery you are selecting."
      },
      {
        heading: "Balance Craftsmanship and Comfort",
        text: "Look closely at clasps, links, edges, and weight distribution. Well-finished jewellery sits smoothly against the skin, fastens securely, and feels comfortable even during long festive gatherings."
      },
      {
        heading: "Choose Timeless Versatility",
        text: "Classic motifs—floral pendants, peacock mugappu clasps, and traditional textured bangles—pair gracefully with silk sarees as well as contemporary festive wear, allowing each piece to be styled in multiple ways over the years."
      }
    ]
  },
  {
    id: "gold-jewellery-trends-weddings",
    number: "02",
    category: "Styling & Trends",
    readTime: "3 min read",
    title: "Gold Jewellery Trends for Weddings and Special Occasions",
    excerpt: "From layered temple sets to personalised keepsake chains, explore enduring silhouettes that shine at South Indian weddings and family celebrations.",
    imageWebp: "images/gallery/temple-bridal-lakshmi-set.webp",
    imageJpg: "images/gallery/temple-bridal-lakshmi-set.jpg",
    sections: [
      {
        heading: "Layered Choker and Haram Pairings",
        text: "Matching a sculpted choker with a longer heritage haram remains one of the most graceful bridal styling choices. The layered silhouette frames bridal silk drapes beautifully while letting every motif stand out clearly."
      },
      {
        heading: "Antique Finish & Temple Motifs",
        text: "Warm antique gold finishes featuring Lakshmi, peacock, and floral carvings accented with deep red stones continue to be admired for their timeless depth and photo-ready glow under wedding lighting."
      },
      {
        heading: "Statement Mugappu Chains",
        text: "Multi-strand braided chains paired with ornate side clasps—such as deity or peacock mugappu designs—offer a classic traditional focal point that complements both wedding attire and milestone family functions."
      },
      {
        heading: "Personalised Touches",
        text: "Custom name pendants, engraved rings, and initial charms have become meaningful keepsakes for engagements, anniversaries, and gifting moments."
      }
    ]
  },
  {
    id: "gold-vs-silver-jewellery",
    number: "03",
    category: "Jewellery Knowledge",
    readTime: "3 min read",
    title: "Gold vs Silver Jewellery: Understanding the Differences",
    excerpt: "A clear comparison of colour, styling versatility, care habits, and occasions so you can choose between gold and silver with confidence.",
    imageWebp: "images/gallery/silver-black-bead-vel-bracelet.webp",
    imageJpg: "images/gallery/silver-black-bead-vel-bracelet.jpg",
    sections: [
      {
        heading: "Appearance and Tone",
        text: "Gold carries a warm, sunlit radiance that pairs effortlessly with rich reds, maroons, emeralds, and traditional silk weaves. Silver offers a cool, understated sheen that complements pastels, monochrome outfits, and modern everyday styling."
      },
      {
        heading: "Occasion & Tradition",
        text: "Gold jewellery holds deep cultural significance for weddings, festive rituals, and family heirlooms. Silver jewellery is cherished for versatile gifting, delicate daily wear, bracelets, anklets, and contemporary statement designs."
      },
      {
        heading: "Care and Maintenance",
        text: "Gold naturally resists tarnishing, needing only gentle cleaning to keep its lustre. Silver may gradually oxidise with air and moisture exposure, so storing it in airtight pouches and polishing occasionally preserves its brightness."
      },
      {
        heading: "Building a Balanced Collection",
        text: "Many jewellery lovers enjoy keeping both—relying on gold for cherished milestones and heirloom moments while turning to silver for effortless everyday versatility and thoughtful gifts."
      }
    ]
  },
  {
    id: "choose-perfect-bridal-jewellery",
    number: "04",
    category: "Bridal Guide",
    readTime: "4 min read",
    title: "How to Choose the Perfect Bridal Jewellery",
    excerpt: "Step-by-step advice for harmonising your neckline, saree palette, layered necklaces, earrings, and bangles for a cohesive bridal look.",
    imageWebp: "images/gallery/three-layer-gold-bridal-necklace.webp",
    imageJpg: "images/gallery/three-layer-gold-bridal-necklace.jpg",
    sections: [
      {
        heading: "Match Jewellery to Your Bridal Outfit",
        text: "Choose your bridal attire first, then pick jewellery whose stone accents, finish, and proportions echo the zari border and embroidery rather than competing with it."
      },
      {
        heading: "Consider the Blouse Neckline",
        text: "Higher or heavily embellished necklines pair well with statement long harams and bold jhumkas, whereas classic round or boat necklines provide the ideal canvas for layered chokers and mid-length necklaces."
      },
      {
        heading: "Prioritise Long-Hour Comfort",
        text: "Wedding ceremonies often last many hours. Try pieces together to verify that clasps sit securely, necklaces don’t tangle, and earrings and bangles feel comfortable throughout the day."
      },
      {
        heading: "Think Beyond the Wedding Day",
        text: "Versatile bridal pieces—like detachable layers, classic bangles, or a refined mugappu chain—can be worn individually for future festivals and family celebrations."
      }
    ]
  },
  {
    id: "maintain-care-jewellery",
    number: "05",
    category: "Jewellery Care",
    readTime: "3 min read",
    title: "Simple Tips to Maintain and Care for Your Jewellery",
    excerpt: "Easy everyday habits for storing, cleaning, and protecting your gold, silver, pearl, and stone-studded jewellery so every piece stays radiant.",
    imageWebp: "images/gallery/gold-pearl-drop-earrings.webp",
    imageJpg: "images/gallery/gold-pearl-drop-earrings.jpg",
    sections: [
      {
        heading: "Put Jewellery On Last",
        text: "Apply perfumes, hairsprays, lotions, and cosmetics before putting on your jewellery. Chemicals and oils can gradually dull metal finishes and harm delicate pearls or stones."
      },
      {
        heading: "Store Each Piece Separately",
        text: "Keep necklaces, bangles, bracelets, and earrings in soft fabric-lined compartments or individual pouches so chains do not tangle and harder surfaces do not scratch softer gold, silver, or pearls."
      },
      {
        heading: "Clean Gently After Wear",
        text: "Wipe jewellery with a clean, dry, lint-free soft cloth after every outing to remove dust and perspiration. Avoid harsh household cleaners, especially on antique finishes, pearls, and black bead designs."
      },
      {
        heading: "Inspect Clasps and Settings",
        text: "Periodically check hooks, S-clasps, bangle hinges, and stone settings. Addressing a loose clasp early helps protect your cherished designs during everyday wear and special occasions."
      }
    ]
  }
];
