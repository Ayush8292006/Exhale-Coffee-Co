/**
 * EXHALE COFFEE CO — EDITABLE SITE CONFIGURATION
 * ------------------------------------------------
 * Update phone numbers, email, opening hours, social links, menu prices,
 * coffee bean offerings, stats, and testimonials in this single file.
 *
 * NOTE: All prices ("₹XXX"), contact details, hours, and metrics below are
 * clearly marked placeholders ready to be replaced with live business data.
 */

import { IMAGES } from './images';

export const SITE_CONFIG = {
  brand: {
    name: 'EXHALE COFFEE CO',
    shortName: 'EXHALE',
    tagline: 'Slow down. Exhale.',
    year: '2026',
    heroHeadline: ['Coffee, Roasted Slow.', 'Served Right.'],
    heroSubtext:
      'Small-batch specialty coffee roasted in Gurugram. Step off Golf Course Road for an unhurried pour, take freshly roasted beans home, or partner with our wholesale roastery.',
  },

  location: {
    addressLine1: 'A1/65, Golf Course Road, Huda',
    addressLine2: 'Sushant Lok 2, Sector 55, Gurugram, Haryana 122011',
    fullAddress:
      'A1/65, Golf Course Road, Huda, Sushant Lok 2, Sector 55, Gurugram, Haryana 122011',
    mapsQueryUrl:
      'https://www.google.com/maps/search/?api=1&query=A1/65,+Golf+Course+Road,+Huda,+Sushant+Lok+2,+Sector+55,+Gurugram,+Haryana+122011',
    mapsEmbedUrl:
      'https://www.google.com/maps?q=A1/65,+Golf+Course+Road,+Huda,+Sushant+Lok+2,+Sector+55,+Gurugram,+Haryana+122011&output=embed',
  },

  /* PLACEHOLDER CONTACT DETAILS — Replace before launch */
  contact: {
    phoneDisplay: '+91 98XXX XXXXX', // Placeholder
    phoneHref: 'tel:+919800000000', // Placeholder
    whatsappNumber: '919800000000', // Placeholder (country code + number, no +)
    whatsappPrefill:
      'Hi Exhale Coffee Co, I would like to enquire about your coffee / café.',
    email: 'hello@exhalecoffeeco.in', // Placeholder
    wholesaleEmail: 'wholesale@exhalecoffeeco.in', // Placeholder
    instagramHandle: '@exhalecoffeeco', // Placeholder
    instagramUrl: 'https://instagram.com/exhalecoffeeco', // Placeholder
  },

  /* PLACEHOLDER OPENING HOURS — Replace with actual schedule */
  hours: [
    { days: 'Monday – Friday', time: '8:00 AM – 10:00 PM' }, // Placeholder
    { days: 'Saturday – Sunday', time: '8:30 AM – 11:00 PM' }, // Placeholder
  ],

  navLinks: [
    { id: 'home', label: 'Home' },
    { id: 'story', label: 'Our Story' },
    { id: 'menu', label: 'Menu' },
    { id: 'beans', label: 'Coffee Beans' },
    { id: 'wholesale', label: 'Wholesale' },
    { id: 'visit', label: 'Visit Us' },
  ],

  marqueeItems: [
    'Freshly Roasted',
    'Single Origin',
    'Small Batch',
    'Wholesale',
    'Pour Over',
    'Cold Brew',
  ],

  /* MENU DATA — All prices are editable placeholders (₹XXX) */
  menuCategories: ['Hot', 'Cold', 'Brews', 'Bites'],
  menuItems: {
    Hot: [
      {
        id: 'espresso',
        name: 'Double Espresso',
        description:
          'Rich, syrupy double shot pulled from our seasonal house roast with caramelised cocoa notes.',
        price: '₹XXX', // Editable price placeholder
        tag: 'House Roast',
        image: IMAGES.menu.espresso,
      },
      {
        id: 'cortado',
        name: 'Cortado',
        description:
          'Equal parts bold espresso and warm textured milk for a balanced, velvety midday pause.',
        price: '₹XXX', // Editable price placeholder
        tag: 'Barista Pick',
        image: IMAGES.menu.cortado,
      },
      {
        id: 'flat-white',
        name: 'Flat White',
        description:
          'Double ristretto folded into glossy microfoam. Clean, expressive, and espresso-forward.',
        price: '₹XXX', // Editable price placeholder
        image: IMAGES.menu.flatWhite,
      },
      {
        id: 'cappuccino',
        name: 'Cappuccino',
        description:
          'Classic comfort: toasted hazelnut espresso crowned with a thick, airy dome of steamed milk.',
        price: '₹XXX', // Editable price placeholder
        image: IMAGES.menu.cappuccino,
      },
    ],
    Cold: [
      {
        id: 'iced-latte',
        name: 'Iced Latte',
        description:
          'Freshly pulled espresso poured over chilled milk and clear ice. Smooth, crisp, and refreshing.',
        price: '₹XXX', // Editable price placeholder
        tag: 'Guest Favourite',
        image: IMAGES.menu.icedLatte,
      },
      {
        id: 'cold-brew',
        name: '18-Hour Cold Brew',
        description:
          'Coarse-ground single-origin beans steeped slow in cold filtered water. Low acidity, dark chocolate finish.',
        price: '₹XXX', // Editable price placeholder
        tag: 'Small Batch',
        image: IMAGES.menu.coldBrew,
      },
      {
        id: 'espresso-tonic',
        name: 'Espresso Tonic',
        description:
          'Bright medium-light espresso layered over botanical tonic water and expressed orange peel.',
        price: '₹XXX', // Editable price placeholder
        image: IMAGES.menu.espressoTonic,
      },
    ],
    Brews: [
      {
        id: 'pour-over',
        name: 'V60 Pour Over',
        description:
          'Hand-poured to order using your choice of current single-origin roast. Tea-like clarity and bright aromatics.',
        price: '₹XXX', // Editable price placeholder
        tag: 'Single Origin',
        image: IMAGES.menu.pourOver,
      },
      {
        id: 'aeropress',
        name: 'AeroPress Brew',
        description:
          'Full-bodied yet clean immersion brew highlighting stone fruit sweetness and lingering spice.',
        price: '₹XXX', // Editable price placeholder
        image: IMAGES.menu.aeropress,
      },
      {
        id: 'chemex',
        name: 'Chemex for Two',
        description:
          'Paper-filtered slow brew served tableside in a glass carafe—designed to be shared unhurriedly.',
        price: '₹XXX', // Editable price placeholder
        image: IMAGES.menu.chemex,
      },
    ],
    Bites: [
      {
        id: 'croissant',
        name: 'Butter Croissant',
        description:
          'Flaky, golden laminated pastry baked fresh each morning. Pairs effortlessly with a flat white.',
        price: '₹XXX', // Editable price placeholder
        tag: 'Baked Daily',
        image: IMAGES.menu.croissant,
      },
      {
        id: 'pain-au-chocolat',
        name: 'Pain au Chocolat',
        description:
          'Crisp butter pastry folded around dark couverture chocolate batons, served warm.',
        price: '₹XXX', // Editable price placeholder
        image: IMAGES.menu.painAuChocolat,
      },
      {
        id: 'banana-bread',
        name: 'Espresso Walnut Loaf',
        description:
          'Moist spiced banana and toasted walnut slice with a subtle espresso glaze.',
        price: '₹XXX', // Editable price placeholder
        image: IMAGES.menu.bananaBread,
      },
    ],
  },

  /* COFFEE BEANS — 5 Retail / Whole-Bean Offerings (Prices editable placeholders) */
  coffeeBeans: [
    {
      id: 'chikmagalur-single',
      name: 'Chikmagalur Estate',
      subtitle: 'Single Origin · Washed Arabica',
      origin: 'Karnataka, India',
      elevation: '1,350m',
      roastLevel: 'Medium', // Light | Medium | Medium-Dark | Dark
      roastScale: 3, // 1 to 5
      tastingNotes: ['Dark Cocoa', 'Roasted Almond', 'Brown Sugar'],
      weight: '250g / 500g',
      price: '₹XXX', // Editable price placeholder
      image: IMAGES.beans.chikmagalur,
    },
    {
      id: 'exhale-house',
      name: 'Exhale House Espresso',
      subtitle: 'Signature Roastery Blend',
      origin: 'Chikmagalur & Coorg',
      elevation: '1,200m – 1,400m',
      roastLevel: 'Medium-Dark',
      roastScale: 4,
      tastingNotes: ['Caramel', 'Toasted Hazelnut', 'Molten Chocolate'],
      weight: '250g / 1kg',
      price: '₹XXX', // Editable price placeholder
      image: IMAGES.beans.houseBlend,
    },
    {
      id: 'coorg-honey',
      name: 'Coorg Honey Process',
      subtitle: 'Micro-Lot · Honey Processed',
      origin: 'Kodagu, India',
      elevation: '1,250m',
      roastLevel: 'Light-Medium',
      roastScale: 2,
      tastingNotes: ['Ripe Peach', 'Wild Honey', 'Sweet Spice'],
      weight: '250g',
      price: '₹XXX', // Editable price placeholder
      image: IMAGES.beans.coorg,
    },
    {
      id: 'highland-filter',
      name: 'Highland Filter Roast',
      subtitle: 'Pour-Over Exclusive · Natural',
      origin: 'Nilgiris, India',
      elevation: '1,550m',
      roastLevel: 'Light',
      roastScale: 1,
      tastingNotes: ['Bergamot', 'Red Berry', 'Crisp Citrus'],
      weight: '250g',
      price: '₹XXX', // Editable price placeholder
      image: IMAGES.beans.ethiopia,
    },
    {
      id: 'slow-steep-cold',
      name: 'Velvet Cold Brew Roast',
      subtitle: 'Coarse-Friendly Specialty Blend',
      origin: 'South Indian Highlands',
      elevation: '1,300m',
      roastLevel: 'Dark',
      roastScale: 5,
      tastingNotes: ['Bittersweet Cocoa', 'Molasses', 'Smooth Finish'],
      weight: '250g / 500g',
      price: '₹XXX', // Editable price placeholder
      image: IMAGES.beans.coldBrewRoast,
    },
  ],

  /* FROM BEAN TO CUP — 6 Pinned Scroll Story Steps */
  beanToCupSteps: [
    {
      number: '01',
      title: 'Farm',
      subtitle: 'Shade-grown at high elevation',
      description:
        'Every harvest begins on small, shade-grown estates where cherries ripen slowly under forest canopies, developing dense sugars and clean character.',
      image: IMAGES.beanToCup.farm,
    },
    {
      number: '02',
      title: 'Green Beans',
      subtitle: 'Hand-sorted & cupped for clarity',
      description:
        'Before a single sack enters our roastery, we sample-roast and cup green lots for sweetness, moisture balance, and zero-defect consistency.',
      image: IMAGES.beanToCup.greenBeans,
    },
    {
      number: '03',
      title: 'Roasting',
      subtitle: 'Small batches, never rushed',
      description:
        'We roast in controlled small batches, tracking bean temperature and airflow curve-by-curve to unlock natural caramelisation without scorching.',
      image: IMAGES.beanToCup.roasting,
    },
    {
      number: '04',
      title: 'Grinding',
      subtitle: 'Dialled in to the micron',
      description:
        'Freshly rested beans are ground moments before extraction—coarse for slow cold steep, medium-fine for pour-over, razor-precise for espresso.',
      image: IMAGES.beanToCup.grinding,
    },
    {
      number: '05',
      title: 'Brewing',
      subtitle: 'Water, temperature, and patience',
      description:
        'Balanced mineral water, calibrated pressure, and unhurried technique let each origin speak clearly—whether pulled as espresso or poured by hand.',
      image: IMAGES.beanToCup.brewing,
    },
    {
      number: '06',
      title: 'Your Cup',
      subtitle: 'Slow down. Exhale.',
      description:
        'Served warm in heavy stoneware at our Sector 55 bar—or brewed in your own kitchen—designed to turn a busy hour into a quiet ritual.',
      image: IMAGES.beanToCup.yourCup,
    },
  ],

  /* WHOLESALE BENEFITS */
  wholesaleBenefits: [
    {
      title: 'Fresh Roasted to Order',
      description:
        'No warehouse-aged stock. Every wholesale order is scheduled around your weekly par levels and dispatched within days of roasting.',
    },
    {
      title: 'Custom House Blends',
      description:
        'Work with our roasters to dial in a signature espresso or filter profile tailored to your menu, milk pairings, and clientele.',
    },
    {
      title: 'Consistent Batch Quality',
      description:
        'Digital roast profiling and routine cupping keep every bag tasting identical from Monday morning rush to Sunday brunch.',
    },
    {
      title: 'Barista Training & Equipment Support',
      description:
        'Hands-on calibration, dial-in workshops, and machine setup guidance so your team pours confidently on every shift.',
    },
    {
      title: 'Reliable NCR & Pan-India Delivery',
      description:
        'Dependable recurring deliveries across Gurugram, Delhi NCR, and beyond—with flexible pack sizes for cafés, offices, and hotels.',
    },
  ],

  /* STATS BAND — Editable placeholder numbers */
  stats: [
    { value: 180, suffix: ' kg+', label: 'Freshly Roasted Weekly' }, // Placeholder
    { value: 8, suffix: '+', label: 'Single-Origin Options' }, // Placeholder
    { value: 25, suffix: '+', label: 'Wholesale Partners' }, // Placeholder
    { value: 45, suffix: 'k+', label: 'Cups Served & Counting' }, // Placeholder
  ],

  /* TESTIMONIALS — 3 Editable placeholder reviews */
  testimonials: [
    {
      quote:
        'Walking into Exhale feels like stepping out of Golf Course Road traffic and into a calm living room. Their flat white is consistently the cleanest cup in Sector 55.',
      author: 'Aarav M.',
      role: 'Regular Guest, Gurugram',
    },
    {
      quote:
        'Switching our boutique café to Exhale’s wholesale house blend elevated our espresso bar overnight. Deliveries arrive freshly roasted and their team helped train our baristas.',
      author: 'Meera S.',
      role: 'Hospitality Partner, Delhi NCR',
    },
    {
      quote:
        'I pick up a fresh 250g bag of their Chikmagalur Estate every fortnight. The tasting notes actually show up in my morning V60—sweet cocoa, never bitter.',
      author: 'Rohan K.',
      role: 'Home Brewer, Sushant Lok',
    },
  ],
};
