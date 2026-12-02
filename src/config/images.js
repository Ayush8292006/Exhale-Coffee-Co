/**
 * EXHALE COFFEE CO — CENTRAL IMAGE CONFIGURATION
 * ------------------------------------------------
 * Replace any URL below with your own photography (local /images/... or CDN URLs).
 * Every image in the site pulls from this single file.
 * If an image fails to load, the SmartImage component renders a warm Latte (#E6D3BA) placeholder.
 */

const u = (id, w = 1200, q = 80) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export const IMAGES = {
  hero: {
    main: u('1495474472287-4d71bcdd2085', 1920, 82),
    alt: 'Warm specialty coffee bar pouring freshly brewed espresso at Exhale Coffee Co',
  },

  story: {
    roaster: u('1514432324607-a09d9b4aefdd', 1000, 80),
    roasterAlt: 'Freshly pulled espresso with rich tiger-striped crema on a dark wooden counter',
    beans: u('1447933601403-0c6688de566e', 1000, 80),
    beansAlt: 'Close-up of freshly roasted specialty whole coffee beans',
    barista: u('1511920170033-f8396924c348', 1000, 80),
    baristaAlt: 'Specialty coffee poured with precision in a warm café atmosphere',
  },

  menu: {
    espresso: u('1510591509098-f4fdc6d0ff04', 800, 78),
    cappuccino: u('1572442388796-11668a67e53d', 800, 78),
    flatWhite: u('1577968897966-3d4325b36b61', 800, 78),
    cortado: u('1514432324607-a09d9b4aefdd', 800, 78),
    icedLatte: u('1517701550927-30cf4ba1dba5', 800, 78),
    coldBrew: u('1461023058943-07fcbe16d735', 800, 78),
    espressoTonic: u('1551030173-122aabc4489c', 800, 78),
    pourOver: u('1495474472287-4d71bcdd2085', 800, 78),
    aeropress: u('1544787219-7f47ccb76574', 800, 78),
    chemex: u('1509042239860-f550ce710b93', 800, 78),
    croissant: u('1555507036-ab1f4038808a', 800, 78),
    painAuChocolat: u('1509440159596-0249088772ff', 800, 78),
    bananaBread: u('1606890737304-57a1ca8a5b62', 800, 78),
  },

  beans: {
    chikmagalur: u('1559056199-641a0ac8b55e', 900, 80),
    coorg: u('1611854779393-1b2da9d400fe', 900, 80),
    houseBlend: u('1587734195503-904fca47e0e9', 900, 80),
    ethiopia: u('1514432324607-a09d9b4aefdd', 900, 80),
    coldBrewRoast: u('1447933601403-0c6688de566e', 900, 80),
  },

  beanToCup: {
    farm: u('1501339847302-ac426a4a7cbb', 1200, 80),
    greenBeans: u('1559056199-641a0ac8b55e', 1200, 80),
    roasting: u('1509042239860-f550ce710b93', 1200, 80),
    grinding: u('1511537190424-bbbab87ac5eb', 1200, 80),
    brewing: u('1495474472287-4d71bcdd2085', 1200, 80),
    yourCup: u('1511920170033-f8396924c348', 1200, 80),
  },

  wholesale: {
    roastery: u('1442512595331-e89e73853f31', 1200, 80),
    roasteryAlt: 'Barista crafting espresso on a commercial machine for hospitality partners',
  },

  gallery: [
    {
      id: 'g1',
      src: u('1501339847302-ac426a4a7cbb', 1000, 80),
      alt: 'Warm timber interior and sunlit seating at the Exhale café space',
      caption: 'The Café Floor — Morning light on Golf Course Road',
      aspect: 'tall',
    },
    {
      id: 'g2',
      src: u('1447933601403-0c6688de566e', 1000, 80),
      alt: 'Small-batch roasted coffee beans cooling after a roast cycle',
      caption: 'Freshly dropped batch — Resting before packing',
      aspect: 'wide',
    },
    {
      id: 'g3',
      src: u('1495474472287-4d71bcdd2085', 1000, 80),
      alt: 'Hand-poured filter coffee blooming in a glass carafe',
      caption: 'Slow Bar — Precision pour-over extraction',
      aspect: 'square',
    },
    {
      id: 'g4',
      src: u('1572442388796-11668a67e53d', 1000, 80),
      alt: 'Velvety latte art poured into a ceramic cup',
      caption: 'Daily Ritual — Silky microfoam over house espresso',
      aspect: 'tall',
    },
    {
      id: 'g5',
      src: u('1442512595331-e89e73853f31', 1000, 80),
      alt: 'Barista dialling in espresso behind the brew bar',
      caption: 'Dialling In — Every morning before doors open',
      aspect: 'wide',
    },
    {
      id: 'g6',
      src: u('1559056199-641a0ac8b55e', 1000, 80),
      alt: 'Packaged craft coffee bags ready for retail and wholesale',
      caption: 'Roast-to-Order — Sealed with one-way aroma valves',
      aspect: 'square',
    },
    {
      id: 'g7',
      src: u('1461023058943-07fcbe16d735', 1000, 80),
      alt: 'Chilled cold brew coffee over crystal-clear ice',
      caption: '18-Hour Steep — Clean, chocolatey cold brew',
      aspect: 'square',
    },
    {
      id: 'g8',
      src: u('1511537190424-bbbab87ac5eb', 1000, 80),
      alt: 'Freshly ground coffee ready for espresso tamping',
      caption: 'Fresh Grind — Ground to order for peak aromatics',
      aspect: 'wide',
    },
    {
      id: 'g9',
      src: u('1514432324607-a09d9b4aefdd', 1000, 80),
      alt: 'Double espresso shot resting on a dark timber bar',
      caption: 'Crema & Balance — Pulled fresh every morning',
      aspect: 'tall',
    },
  ],
};
