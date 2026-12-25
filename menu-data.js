// ============================================================================
// HOME COCKTAIL & BITES MENU — SINGLE SOURCE OF TRUTH
// ----------------------------------------------------------------------------
// Edit this file (or ask your AI to update it with a new photo or list) to
// refresh the menu for any future gathering without touching the layout.
// ============================================================================

export const SITE_CONFIG = {
  eyebrow: '🎄 Holiday Edition · House Bar & Kitchen',
  title: 'Home Cocktail & Bites Menu',
  subtitle: 'Cocktails, Wine & Tonight’s Table',
  welcomeNote:
    'Merry Christmas! Here’s a preview of tonight’s house cocktails, spirits, wine, and dinner table. Settle in, browse what catches your eye, and let me know what you’d like first.',
  liveUrl: 'https://00longma00.github.io/house-menu/',

  // Swappable visual theme & ambient overlay (see site-themes.js for options)
  // Themes: 'christmas' | 'speakeasy' | 'aperitivo' | 'izakaya' | 'bistro'
  // Accents: 'christmas_lights' | 'string_lights' | 'evening_glow' | 'botanical' | 'none'
  activeTheme: 'christmas',
  activeAccent: 'christmas_lights',

  // Enabled guest features
  features: {
    foodSection: true,
    pairings: false,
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
    imageAlt: 'Mari Gold Citrus Spritz in a stemmed wine glass over clear ice with a lemon twist'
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
    imageAlt: 'Kokuto Plum Fizz in a crystal highball glass with dark plum hue and a lime wheel'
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
    imageAlt: 'Wanderlust Sake Cooler served in a chilled crystal coupe with a floating lemon wheel'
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
    imageAlt: 'Noir Margarita Spritz in a cut crystal rocks glass over ice with a lime wheel'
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
    imageAlt: 'Grand Citrus Rum Highball in a tall highball glass garnished with orange twist and lime'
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
    imageAlt: 'Classic Daiquiri served up in a chilled coupe glass with a fresh lime wheel'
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
    imageAlt: 'Vibrant orange Aperol Spritz over ice in a crystal wine glass with an orange slice'
  }
];

export const CLASSICS_AND_WINE = [
  {
    id: 'old-fashioned',
    name: 'Old Fashioned',
    category: 'Classic Cocktail · Whiskey & Bitters',
    taste:
      'Rich, smooth, and spirit-forward—warm whiskey stirred with aromatic bitters, a touch of sweetness, and expressed citrus peel over ice.',
    image: 'https://images.pexels.com/photos/4762719/pexels-photo-4762719.jpeg?auto=compress&cs=tinysrgb&w=900',
    imageAlt: 'Whiskey Old Fashioned cocktail garnished with citrus and rosemary against a warm bokeh bar background',
    badgeText: 'Classic'
  },
  {
    id: 'tequila',
    name: 'Tequila',
    category: 'Neat · On the Rocks · Lime',
    taste:
      'Clean, crisp silver tequila (Patrón Silver) with bright agave character—served neat, chilled, or over ice with a fresh lime wedge.',
    image: 'https://images.pexels.com/photos/7601301/pexels-photo-7601301.jpeg?auto=compress&cs=tinysrgb&w=900',
    imageAlt: 'Chilled glass of silver tequila served alongside a fresh green lime slice and salt',
    badgeText: 'Spirit'
  },
  {
    id: 'red-wine',
    name: 'Red Wine',
    category: 'By the Glass · House Red',
    taste:
      'Smooth, velvety house red poured at cellar temperature with rich dark fruit notes and a balanced finish.',
    image: 'https://images.pexels.com/photos/12374906/pexels-photo-12374906.jpeg?auto=compress&cs=tinysrgb&w=900',
    imageAlt: 'Crystal wine glass filled with rich red wine on a warm wooden table',
    badgeText: 'Wine'
  },
  {
    id: 'white-wine',
    name: 'White Wine',
    category: 'By the Glass · Chilled House White',
    taste:
      'Crisp, bright, and refreshing chilled white wine with clean citrus, orchard fruit, and a lively mineral finish.',
    image: 'https://images.pexels.com/photos/14075662/pexels-photo-14075662.jpeg?auto=compress&cs=tinysrgb&w=900',
    imageAlt: 'Chilled glass of crisp white wine on a wooden table in soft evening lighting',
    badgeText: 'Wine'
  },
  {
    id: 'sparkling-wine',
    name: 'Sparkling Wine',
    category: 'By the Glass · Chilled Bubbles',
    taste:
      'Light, effervescent chilled sparkling wine with fine bubbles and a crisp, celebratory finish.',
    image: 'https://images.pexels.com/photos/17563818/pexels-photo-17563818.jpeg?auto=compress&cs=tinysrgb&w=900',
    imageAlt: 'Chilled sparkling wine in a crystal glass with holiday red berries in a dark lounge setting',
    badgeText: 'Bubbles'
  }
];

export const FOOD_ITEMS = [
  {
    id: 'charcuterie-board',
    name: 'Charcuterie Board',
    category: 'Snacks · Grazing & Shareable',
    description:
      'An inviting spread of cured meats, cheeses, crackers, and bites laid out for grazing alongside cocktails and wine.',
    image: 'https://images.pexels.com/photos/5732759/pexels-photo-5732759.jpeg?auto=compress&cs=tinysrgb&w=900',
    imageAlt: 'Rustic wooden charcuterie board loaded with sliced cured meats, camembert, goat cheese, and snacks',
    badgeText: 'Snack'
  },
  {
    id: 'popcorn',
    name: 'Popcorn',
    category: 'Snacks · Light & Crisp',
    description:
      'Freshly popped, crisp bowl of popcorn for easy, casual snacking throughout the evening.',
    image: 'https://images.pexels.com/photos/6422042/pexels-photo-6422042.jpeg?auto=compress&cs=tinysrgb&w=900',
    imageAlt: 'Bowl filled with freshly popped crisp popcorn on a wooden table',
    badgeText: 'Snack'
  },
  {
    id: 'new-york-steak',
    name: 'New York Steak',
    category: 'Tonight’s Main · Seared Whole',
    description:
      'Whole, uncut New York strip steak finished with crisp sear marks and simple seasoning—served plain, no sauce.',
    image: 'images/food/new-york-steak.jpg',
    imageAlt: 'Whole uncut New York strip steak with dark sear grill marks on a matte charcoal stoneware plate'
  },
  {
    id: 'mediterranean-bell-pepper-salad',
    name: 'Mediterranean Bell Pepper Salad',
    category: 'Fresh & Crisp Side',
    description:
      'Crisp red and green bell peppers tossed Mediterranean-style with olive oil, bright herb dressing, thinly sliced red onion, and fresh herbs.',
    image: 'images/food/mediterranean-bell-pepper-salad.jpg',
    imageAlt: 'Mediterranean salad with crisp red and green bell pepper strips, olive oil, red onion, and fresh parsley'
  },
  {
    id: 'baked-baguette',
    name: 'Baked Baguette',
    category: 'Trader Joe’s · Fresh from the Oven',
    description:
      'Warm, golden-crusted French baguette from Trader Joe’s—baked crisp on the outside with a soft, airy crumb inside.',
    image: 'https://images.pexels.com/photos/15834923/pexels-photo-15834923.jpeg?auto=compress&cs=tinysrgb&w=900',
    imageAlt: 'Freshly baked golden-crusted French baguette on a rustic wooden board',
    badgeText: 'From the Oven'
  },
  {
    id: 'tomato-rotelle-pasta',
    name: 'Tomato Rotelle Pasta',
    category: 'Optional · Vegetarian · No Meat',
    description:
      'Tender wagon-wheel rotelle pasta coated in a rich, savory tomato basil sauce—completely vegetarian with no meat.',
    image: 'https://images.pexels.com/photos/19805084/pexels-photo-19805084.jpeg?auto=compress&cs=tinysrgb&w=900',
    imageAlt: 'Vegetarian Italian pasta in rich red tomato basil sauce on a dark ceramic plate, no meat',
    badgeText: 'Optional'
  },
  {
    id: 'holiday-cake',
    name: 'Cake',
    category: 'Tonight’s Dessert',
    description:
      'A celebratory slice of holiday cake to finish off the evening on a sweet note.',
    image: 'https://images.pexels.com/photos/6547056/pexels-photo-6547056.jpeg?auto=compress&cs=tinysrgb&w=900',
    imageAlt: 'Slice of festive chocolate holiday cake on a plate with warm Christmas decor',
    badgeText: 'Dessert'
  }
];
