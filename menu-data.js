// ============================================================================
// HOME COCKTAIL & BITES MENU — SINGLE SOURCE OF TRUTH
// ----------------------------------------------------------------------------
// Edit this file (or ask your AI to update it with a new photo or list) to
// refresh the menu for any future gathering without touching the layout.
// ============================================================================

export const SITE_CONFIG = {
  eyebrow: 'House Bar & Kitchen',
  title: 'Home Cocktail & Bites Menu',
  subtitle: 'Light & Refreshing Options',
  welcomeNote:
    'A curated preview of tonight’s pours and small plates. Settle in, browse what catches your eye, and let me know what you’d like first.',
  liveUrl: 'https://00longma00.github.io/house-menu/',

  // Swappable visual theme & ambient overlay (see site-themes.js for options)
  // Themes: 'speakeasy' | 'aperitivo' | 'izakaya' | 'bistro'
  // Accents: 'string_lights' | 'holiday_lights' | 'evening_glow' | 'botanical' | 'none'
  activeTheme: 'speakeasy',
  activeAccent: 'string_lights',

  // Enabled guest features
  features: {
    foodSection: true,
    pairings: true,
    qrCode: true
  }
};

export const COCKTAILS = [
  {
    id: 'mari-gold-citrus-spritz',
    name: 'Mari Gold Citrus Spritz',
    spirit: 'Accompani Mari Gold · Lemon · Bubbles',
    taste:
      'Bright, floral, and gently bittersweet with zesty lemon effervescence—light, refreshing, and reminiscent of a golden summer aperitivo.',
    ingredients: [
      '2 oz Accompani Mari Gold',
      '0.5 oz fresh lemon juice',
      '3–4 oz sparkling water'
    ],
    method: 'Build over ice, stir gently, garnish with lemon twist.',
    image: 'images/cocktails/mari-gold-citrus-spritz.jpg',
    imageAlt: 'Mari Gold Citrus Spritz in a stemmed wine glass over clear ice with a lemon twist',
    pairings: ['burrata-citrus-crostini']
  },
  {
    id: 'kokuto-plum-fizz',
    name: 'Kokuto Plum Fizz',
    spirit: 'Choya Kokuto Umeshu · Gin · Lime',
    taste:
      'Rich, sweet-tart, and deeply flavorful with complex dark plum, molasses, and crisp lime bubbles.',
    ingredients: [
      '1.5 oz Choya Kokuto Umeshu',
      '0.75 oz The Duke Gin (or Bacardi)',
      '0.75 oz fresh lime juice',
      '2–3 oz sparkling water'
    ],
    method: 'Shake first 3 with ice, strain over ice, top with bubbles.',
    image: 'images/cocktails/kokuto-plum-fizz.jpg',
    imageAlt: 'Kokuto Plum Fizz in a crystal highball glass with dark plum hue and a lime wheel',
    pairings: ['crispy-karaage-bites']
  },
  {
    id: 'wanderlust-sake-cooler',
    name: 'Wanderlust Sake Cooler',
    spirit: 'Kubota Junmai Daiginjo · Gin · Lemon',
    taste:
      'Silky, crisp, and delicately floral with subtle botanicals and smooth sake sweetness balanced by fresh citrus.',
    ingredients: [
      '1.5 oz Kubota Junmai Daiginjo Sake',
      '0.75 oz The Duke Wanderlust Gin',
      '0.75 oz fresh lemon juice',
      '0.5 oz simple syrup'
    ],
    method: 'Shake well with ice, strain into coupe or over ice.',
    image: 'images/cocktails/wanderlust-sake-cooler.jpg',
    imageAlt: 'Wanderlust Sake Cooler served in a chilled crystal coupe with a floating lemon wheel',
    pairings: ['yuzu-salmon-crudo']
  },
  {
    id: 'noir-margarita-spritz',
    name: 'Noir Margarita Spritz',
    spirit: 'Patrón Silver · Cointreau Noir · Lime',
    taste:
      'Zesty, crisp, and thirst-quenching with bright lime, warm orange-cognac depth, and a lively sparkling finish.',
    ingredients: [
      '1.25 oz Patrón Silver',
      '0.5 oz Cointreau Noir',
      '0.75 oz fresh lime juice',
      '0.25 oz simple syrup (optional)',
      '2–3 oz sparkling water'
    ],
    method: 'Shake first 4 with ice, strain over ice, top with bubbles.',
    image: 'images/cocktails/noir-margarita-spritz.jpg',
    imageAlt: 'Noir Margarita Spritz in a cut crystal rocks glass over ice with a lime wheel',
    pairings: ['charred-street-corn-dip']
  },
  {
    id: 'grand-citrus-rum-highball',
    name: 'Grand Citrus Rum Highball',
    spirit: 'Bacardi Superior · Grand Marnier · Citrus',
    taste:
      'Refreshing, citrus-forward, and lightly spiced with sunny orange, crisp lime, and smooth white rum effervescence.',
    ingredients: [
      '1.25 oz Bacardi Superior',
      '0.5 oz Grand Marnier',
      '0.75 oz fresh lime juice',
      '0.25–0.5 oz simple syrup',
      '2–3 oz sparkling water'
    ],
    method: 'Shake first 4 with ice, strain over ice, top with bubbles.',
    image: 'images/cocktails/grand-citrus-rum-highball.jpg',
    imageAlt: 'Grand Citrus Rum Highball in a tall highball glass garnished with orange twist and lime',
    pairings: ['charred-street-corn-dip']
  },
  {
    id: 'daiquiri',
    name: 'Daiquiri',
    spirit: 'Bacardi Superior · Fresh Lime',
    taste:
      'Crisp, zesty, and effortlessly balanced with bright fresh lime, clean white rum, and a touch of light sweetness.',
    ingredients: [
      '1.5 oz Bacardi Superior',
      '0.75 oz fresh lime juice',
      '0.5 oz simple syrup'
    ],
    method: 'Shake well with ice, strain into chilled coupe, garnish with lime.',
    image: 'images/cocktails/daiquiri.jpg',
    imageAlt: 'Classic Daiquiri served up in a chilled coupe glass with a fresh lime wheel',
    pairings: ['crispy-karaage-bites']
  },
  {
    id: 'aperol-spritz',
    name: 'Aperol Spritz',
    spirit: 'Prosecco · Aperol · Orange',
    taste:
      'Light, bubbly, and sun-kissed with zesty bitter orange, crisp prosecco, and a refreshing herbal finish.',
    ingredients: [
      '3 oz Prosecco',
      '2 oz Aperol',
      '1 oz sparkling water'
    ],
    method: 'Build over ice in wine glass, stir gently, garnish with orange slice.',
    image: 'images/cocktails/aperol-spritz.jpg',
    imageAlt: 'Vibrant orange Aperol Spritz over ice in a crystal wine glass with an orange slice',
    pairings: ['burrata-citrus-crostini']
  }
];

// Starter Food & Bites lineup — replace freely with tonight's actual dishes!
export const FOOD_ITEMS = [
  {
    id: 'burrata-citrus-crostini',
    name: 'Burrata & Citrus Crostini',
    category: 'Small Plate · Vegetarian',
    description:
      'Creamy hand-torn burrata over toasted artisanal sourdough, finished with golden olive oil, flaky sea salt, fresh basil, and candied orange zest.',
    image: 'images/food/burrata-crostini.jpg',
    imageAlt: 'Creamy burrata on toasted sourdough crostini with olive oil and orange zest',
    pairings: ['mari-gold-citrus-spritz', 'aperol-spritz']
  },
  {
    id: 'crispy-karaage-bites',
    name: 'Crispy Chicken Karaage',
    category: 'Warm Bite · Shareable',
    description:
      'Golden Japanese-style crispy marinated chicken bites served piping hot with fresh lemon wedges and chilled creamy yuzu dipping sauce.',
    image: 'images/food/crispy-karaage.jpg',
    imageAlt: 'Golden crispy Japanese chicken karaage bites with lemon wedges and dipping sauce',
    pairings: ['kokuto-plum-fizz', 'daiquiri']
  },
  {
    id: 'yuzu-salmon-crudo',
    name: 'Yuzu Salmon Crudo',
    category: 'Chilled Plate · Gluten-Free',
    description:
      'Delicately sliced chilled salmon dressed with bright citrus yuzu vinaigrette, paper-thin jalapeño, microgreens, and toasted sesame.',
    image: 'images/food/yuzu-salmon-crudo.jpg',
    imageAlt: 'Thinly sliced salmon crudo on dark slate with yuzu citrus oil and microgreens',
    pairings: ['wanderlust-sake-cooler']
  },
  {
    id: 'charred-street-corn-dip',
    name: 'Charred Street Corn Dip',
    category: 'Warm Skillet · Vegetarian · Gluten-Free',
    description:
      'Smoky fire-charred sweet corn folded with lime crema, crumbled cotija cheese, mild chili dust, and warm crispy tortilla chips.',
    image: 'images/food/charred-corn-dip.jpg',
    imageAlt: 'Warm charred street corn dip in a cast-iron skillet with cotija, lime, and tortilla chips',
    pairings: ['noir-margarita-spritz', 'grand-citrus-rum-highball']
  }
];
