import type { AssetKey } from './assets';

export type DishCategory =
  | 'Starters'
  | 'Indian Mains'
  | 'From the Grill'
  | 'World Plates'
  | 'Desserts'
  | 'Drinks';

export type SpiceLevel = 'Mild' | 'Medium' | 'Fiery';
export type DietaryType = 'veg' | 'non-veg';

export interface Dish {
  id: string;
  name: string;
  category: DishCategory;
  spice: SpiceLevel;
  dietary: DietaryType;
  price: number;
  description: string;
  assetKey: AssetKey;
  signature?: boolean;
  pairing?: string;
}

export const DISH_CATEGORIES: DishCategory[] = [
  'Starters',
  'Indian Mains',
  'From the Grill',
  'World Plates',
  'Desserts',
  'Drinks',
];

export const SPICE_LEVELS: SpiceLevel[] = ['Mild', 'Medium', 'Fiery'];

export const MENU_ITEMS: Dish[] = [
  {
    id: 'paneer-tikka',
    name: 'Charcoal Paneer Tikka',
    category: 'Starters',
    spice: 'Medium',
    dietary: 'veg',
    price: 420,
    description:
      'House-set malai paneer marinated in hung curd, Kashmiri chilli, and toasted ajwain, blistered over glowing oak embers with mint chutney.',
    assetKey: 'dish_paneer_tikka',
    signature: true,
    pairing: 'Saffron Mango Lassi',
  },
  {
    id: 'roasted-soup',
    name: 'Charred Tomato & Basil Shorba',
    category: 'Starters',
    spice: 'Mild',
    dietary: 'veg',
    price: 290,
    description:
      'Vine tomatoes roasted beside the hearth, simmered slowly with cumin, roasted garlic, fresh basil oil, and crisp sourdough soldiers.',
    assetKey: 'dish_soup',
  },
  {
    id: 'seekh-kebab',
    name: 'Smoked Mutton Seekh Kebab',
    category: 'From the Grill',
    spice: 'Fiery',
    dietary: 'non-veg',
    price: 580,
    description:
      'Hand-minced lamb shoulder folded with fresh mint, green chillies, and crushed coriander seeds, skewered on iron rods over live coal.',
    assetKey: 'dish_seekh_kebab',
    signature: true,
    pairing: 'Pomegranate Rose Fizz',
  },
  {
    id: 'butter-chicken',
    name: 'Heirloom Butter Chicken',
    category: 'Indian Mains',
    spice: 'Mild',
    dietary: 'non-veg',
    price: 620,
    description:
      'Tandoor-roasted chicken thighs rested in a velvety tomato and cashew makhani sauce scented with smoked kasuri methi and cultured butter.',
    assetKey: 'dish_butter_chicken',
    signature: true,
    pairing: 'Dum Handi Biryani',
  },
  {
    id: 'grilled-chicken',
    name: 'Oak-Fired Peri Peri Chicken',
    category: 'From the Grill',
    spice: 'Fiery',
    dietary: 'non-veg',
    price: 640,
    description:
      'Half spring chicken brined overnight and charred slowly over oak wood, glazed in roasted pepper citrus jus with charred lemon.',
    assetKey: 'dish_grilled_chicken',
  },
  {
    id: 'dal-ember',
    name: 'Slow-Simmered Black Dal',
    category: 'Indian Mains',
    spice: 'Mild',
    dietary: 'veg',
    price: 440,
    description:
      'Whole black urad lentils steeped overnight on dying tandoor coals, finished with vine tomato purée, white butter, and a touch of cream.',
    assetKey: 'dish_dal',
    signature: true,
    pairing: 'Charcoal Paneer Tikka',
  },
  {
    id: 'dum-biryani',
    name: 'Saffron Dum Handi Biryani',
    category: 'Indian Mains',
    spice: 'Medium',
    dietary: 'non-veg',
    price: 690,
    description:
      'Aged basmati layered with spiced chicken, caramelized shallots, saffron milk, and rose water, sealed beneath a golden pastry crust.',
    assetKey: 'dish_biryani',
    signature: true,
    pairing: 'Saffron Mango Lassi',
  },
  {
    id: 'grilled-fish',
    name: 'Malabar Coastal Grilled Fish',
    category: 'From the Grill',
    spice: 'Medium',
    dietary: 'non-veg',
    price: 760,
    description:
      'Fresh white fish fillet dressed in roasted curry leaf, kokum, and crushed black pepper oil, finished gently over mild wood smoke.',
    assetKey: 'dish_fish',
  },
  {
    id: 'woodfired-pizza',
    name: 'Tandoori Flatbread Pizza',
    category: 'World Plates',
    spice: 'Medium',
    dietary: 'veg',
    price: 540,
    description:
      'Blistered 48-hour fermented dough topped with charred peppers, spiced heirloom tomato sauce, fresh buffalo mozzarella, and basil.',
    assetKey: 'dish_pizza',
  },
  {
    id: 'smoked-pasta',
    name: 'Roasted Pepper Cream Pasta',
    category: 'World Plates',
    spice: 'Mild',
    dietary: 'veg',
    price: 520,
    description:
      'Al dente artisanal pasta tossed in smoky roasted red pepper and saffron cream with confit garlic, herbs, and aged parmesan.',
    assetKey: 'dish_pasta',
  },
  {
    id: 'ember-burger',
    name: 'Smoked Brioche Grill Burger',
    category: 'World Plates',
    spice: 'Medium',
    dietary: 'non-veg',
    price: 560,
    description:
      'Flame-grilled spiced chicken patty with melted cheddar, pickled red onion, smoky chipotle aioli, and crisp greens in toasted brioche.',
    assetKey: 'dish_burger',
  },
  {
    id: 'harvest-salad',
    name: 'Charred Greens & Citrus Salad',
    category: 'Starters',
    spice: 'Mild',
    dietary: 'veg',
    price: 380,
    description:
      'Baby leaves, roasted seasonal vegetables, toasted pumpkin seeds, and crumbled cheese dressed in warm tamarind honey vinaigrette.',
    assetKey: 'dish_salad',
  },
  {
    id: 'gulab-jamun',
    name: 'Warm Cardamom Gulab Jamun',
    category: 'Desserts',
    spice: 'Mild',
    dietary: 'veg',
    price: 280,
    description:
      'Golden khoya dumplings poached gently in saffron, rose, and green cardamom syrup, scattered with slivered roasted pistachios.',
    assetKey: 'dish_gulab_jamun',
  },
  {
    id: 'sizzling-brownie',
    name: 'Dark Chocolate Ember Brownie',
    category: 'Desserts',
    spice: 'Mild',
    dietary: 'veg',
    price: 340,
    description:
      'Rich single-origin dark chocolate fudge brownie served warm with toasted walnuts and velvety salted vanilla cream.',
    assetKey: 'dish_brownie',
  },
  {
    id: 'pomegranate-mocktail',
    name: 'Smoked Rosemary Citrus Fizz',
    category: 'Drinks',
    spice: 'Mild',
    dietary: 'veg',
    price: 260,
    description:
      'Fresh-pressed citrus, spiced berry reduction, and cracked botanical tonic poured over crystal ice with a torched rosemary sprig.',
    assetKey: 'dish_mocktail',
  },
  {
    id: 'mango-lassi',
    name: 'Saffron Mango Lassi',
    category: 'Drinks',
    spice: 'Mild',
    dietary: 'veg',
    price: 240,
    description:
      'Thick hand-churned yoghurt blended with ripe Alphonso mango pulp, delicate saffron strands, cardamom, and crushed pistachio.',
    assetKey: 'dish_lassi',
  },
];

export const SIGNATURE_DISHES = MENU_ITEMS.filter((d) => d.signature);

export interface DiningSpace {
  id: string;
  name: string;
  subtitle: string;
  capacity: string;
  assetKey: AssetKey;
  description: string;
  bestFor: string[];
  staggerClass: string;
}

export const DINING_SPACES: DiningSpace[] = [
  {
    id: 'main-hall',
    name: 'The Main Hall',
    subtitle: 'Arched dining room',
    capacity: 'Up to 60 guests (placeholder)',
    assetKey: 'space_hall',
    description:
      'Warm plaster walls, linen-draped tables, and soft amber pendants frame an easygoing evening filled with the aroma of oak smoke and toasted spice.',
    bestFor: ['Everyday dinners', 'Small groups', 'Weekend lunches'],
    staggerClass: 'lg:mt-0',
  },
  {
    id: 'garden-terrace',
    name: 'The Courtyard Terrace',
    subtitle: 'Open-air evening light',
    capacity: 'Up to 32 guests (placeholder)',
    assetKey: 'space_terrace',
    description:
      'Beneath string lights and potted greens, the terrace invites unhurried sharing platters, crisp drinks, and conversations that stretch late into the night.',
    bestFor: ['Date nights', 'Golden-hour drinks', 'Warm evenings'],
    staggerClass: 'lg:mt-16',
  },
  {
    id: 'private-salon',
    name: 'The Private Room',
    subtitle: 'Curated celebrations',
    capacity: 'Up to 18 guests (placeholder)',
    assetKey: 'space_private',
    description:
      'A tucked-away long table with dedicated service, custom sharing menus, and quiet acoustics crafted for milestone birthdays and intimate team dinners.',
    bestFor: ['Birthdays', 'Family milestones', 'Business dinners'],
    staggerClass: 'lg:mt-6',
  },
  {
    id: 'grill-counter',
    name: 'The Ember Counter',
    subtitle: 'Kitchen-side seats',
    capacity: '8 counter seats (placeholder)',
    assetKey: 'space_counter',
    description:
      'Pull up directly beside the live grill and tandoor. Watch skewers blister over oak embers and chat with the cooks as plates arrive warm off the flame.',
    bestFor: ['Solo dining', 'Curious palates', 'First-time visits'],
    staggerClass: 'lg:mt-20',
  },
];

export interface Occasion {
  id: 'date' | 'family' | 'birthday' | 'business';
  label: string;
  headline: string;
  description: string;
  assetKey: AssetKey;
  suggestedDishIds: string[];
  bestSpaceId: string;
  whatsappPrompt: string;
}

export const OCCASIONS: Occasion[] = [
  {
    id: 'date',
    label: 'Date night',
    headline: 'Candlelight, crisp pours, and smoky small plates.',
    description:
      'Settle into a quiet corner table on the Courtyard Terrace for a paced two-person evening built around charred skewers, velvety dal, and warm dessert to share.',
    assetKey: 'occasion_date',
    suggestedDishIds: ['paneer-tikka', 'grilled-fish', 'pomegranate-mocktail', 'sizzling-brownie'],
    bestSpaceId: 'garden-terrace',
    whatsappPrompt: 'Hi Ember & Oak! I would like to enquire about a table for Date night.',
  },
  {
    id: 'family',
    label: 'Family',
    headline: 'Generous bowls made to pass around the table.',
    description:
      'Gather across generations with mild classics, crowd-favourite grills, saffron biryani poured warm from the handi, and sweet cardamom endings.',
    assetKey: 'occasion_family',
    suggestedDishIds: ['butter-chicken', 'dal-ember', 'dum-biryani', 'gulab-jamun'],
    bestSpaceId: 'main-hall',
    whatsappPrompt: 'Hi Ember & Oak! I would like to enquire about a Family dining table.',
  },
  {
    id: 'birthday',
    label: 'Birthday',
    headline: 'A long table glowing with skewers, cake, and toasts.',
    description:
      'Reserve The Private Room for your group with pre-selected sharing feasts from the grill, refreshing mocktails, and unhurried warmth from first plate to final toast.',
    assetKey: 'occasion_birthday',
    suggestedDishIds: ['seekh-kebab', 'grilled-chicken', 'woodfired-pizza', 'sizzling-brownie'],
    bestSpaceId: 'private-salon',
    whatsappPrompt: 'Hi Ember & Oak! I would like to plan a Birthday celebration table.',
  },
  {
    id: 'business',
    label: 'Business',
    headline: 'Quiet acoustics and thoughtful, unhurried pacing.',
    description:
      'Host clients or team dinners with calm lighting, polished service, well-timed courses, and balanced dishes that impress without distracting from the conversation.',
    assetKey: 'occasion_business',
    suggestedDishIds: ['roasted-soup', 'grilled-fish', 'smoked-pasta', 'harvest-salad'],
    bestSpaceId: 'private-salon',
    whatsappPrompt: 'Hi Ember & Oak! I would like to enquire about a Business dinner booking.',
  },
];

export interface GuestQuote {
  id: string;
  quote: string;
  author: string;
  context: string;
}

export const SAMPLE_GUEST_QUOTES: GuestQuote[] = [
  {
    id: 'q1',
    quote:
      'Sample quote — replace with a real guest review. Everything felt calm, generous, and quietly glowing from the moment we sat near the terrace.',
    author: '[Guest Name 1]',
    context: 'Sample review · Replace before launch',
  },
  {
    id: 'q2',
    quote:
      'Sample quote — replace with a real guest review. The slow-simmered dal and smoky kebabs arrived sizzling at the center of our table and brought everyone together.',
    author: '[Guest Name 2]',
    context: 'Sample review · Replace before launch',
  },
  {
    id: 'q3',
    quote:
      'Sample quote — replace with a real guest review. Sitting by the open grill counter gave us a wonderful view of the kitchen, paired with thoughtful, unhurried service.',
    author: '[Guest Name 3]',
    context: 'Sample review · Replace before launch',
  },
];

export type GalleryCategory = 'All' | 'Food' | 'Interior' | 'People';

export interface GalleryItem {
  id: string;
  assetKey: AssetKey;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'All'>;
  spanClass: string;
  shape: 'arch' | 'rounded' | 'circle';
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    assetKey: 'hero_arch',
    title: 'Evening dining room',
    caption: 'Warm light and natural wood across the main table',
    category: 'Interior',
    spanClass: 'md:col-span-2 md:row-span-2',
    shape: 'arch',
  },
  {
    id: 'g2',
    assetKey: 'hero_plate',
    title: 'Signature platter',
    caption: 'Served fresh from the hearth',
    category: 'Food',
    spanClass: 'md:col-span-1',
    shape: 'circle',
  },
  {
    id: 'g3',
    assetKey: 'story_chef',
    title: 'Behind the flame',
    caption: 'Live fire craft in the Ember & Oak kitchen',
    category: 'People',
    spanClass: 'md:col-span-1 md:row-span-2',
    shape: 'arch',
  },
  {
    id: 'g4',
    assetKey: 'dish_paneer_tikka',
    title: 'Charcoal Paneer Tikka',
    caption: 'Blistered over oak embers',
    category: 'Food',
    spanClass: 'md:col-span-1',
    shape: 'rounded',
  },
  {
    id: 'g5',
    assetKey: 'space_terrace',
    title: 'Courtyard Terrace',
    caption: 'Breezy outdoor tables at dusk',
    category: 'Interior',
    spanClass: 'md:col-span-2',
    shape: 'rounded',
  },
  {
    id: 'g6',
    assetKey: 'occasion_family',
    title: 'Family feast',
    caption: 'Shared bowls and laughter around the table',
    category: 'People',
    spanClass: 'md:col-span-1',
    shape: 'rounded',
  },
  {
    id: 'g7',
    assetKey: 'dish_biryani',
    title: 'Saffron Dum Handi Biryani',
    caption: 'Unsealed tableside',
    category: 'Food',
    spanClass: 'md:col-span-1',
    shape: 'circle',
  },
  {
    id: 'g8',
    assetKey: 'story_service',
    title: 'Thoughtful service',
    caption: 'Hospitality grounded in warmth',
    category: 'People',
    spanClass: 'md:col-span-1 md:row-span-2',
    shape: 'arch',
  },
  {
    id: 'g9',
    assetKey: 'dish_seekh_kebab',
    title: 'Smoked Seekh Kebab',
    caption: 'Charred skewers straight off the iron rod',
    category: 'Food',
    spanClass: 'md:col-span-1',
    shape: 'rounded',
  },
  {
    id: 'g10',
    assetKey: 'space_private',
    title: 'The Private Room',
    caption: 'Set for birthdays and quiet gatherings',
    category: 'Interior',
    spanClass: 'md:col-span-2',
    shape: 'rounded',
  },
  {
    id: 'g11',
    assetKey: 'occasion_date',
    title: 'Date night light',
    caption: 'Intimate evenings over good food',
    category: 'People',
    spanClass: 'md:col-span-1',
    shape: 'rounded',
  },
  {
    id: 'g12',
    assetKey: 'dish_butter_chicken',
    title: 'Heirloom Butter Chicken',
    caption: 'Velvety tomato makhani sauce',
    category: 'Food',
    spanClass: 'md:col-span-1',
    shape: 'rounded',
  },
  {
    id: 'g13',
    assetKey: 'space_counter',
    title: 'The Ember Counter',
    caption: 'Front-row seats beside the live grill',
    category: 'Interior',
    spanClass: 'md:col-span-1',
    shape: 'arch',
  },
  {
    id: 'g14',
    assetKey: 'occasion_birthday',
    title: 'Celebration toasts',
    caption: 'Marking milestones with warm sharing plates',
    category: 'People',
    spanClass: 'md:col-span-1',
    shape: 'rounded',
  },
  {
    id: 'g15',
    assetKey: 'dish_mocktail',
    title: 'Smoked Rosemary Citrus Fizz',
    caption: 'Bright botanical pours from the bar',
    category: 'Food',
    spanClass: 'md:col-span-1',
    shape: 'circle',
  },
  {
    id: 'g16',
    assetKey: 'space_hall',
    title: 'The Main Hall',
    caption: 'Daylight streaming across warm oak tables',
    category: 'Interior',
    spanClass: 'md:col-span-2',
    shape: 'rounded',
  },
  {
    id: 'g17',
    assetKey: 'occasion_business',
    title: 'Business dining',
    caption: 'Focused hospitality for quiet meetings',
    category: 'People',
    spanClass: 'md:col-span-1',
    shape: 'rounded',
  },
  {
    id: 'g18',
    assetKey: 'dish_gulab_jamun',
    title: 'Warm Gulab Jamun',
    caption: 'Cardamom syrup and toasted pistachios',
    category: 'Food',
    spanClass: 'md:col-span-1',
    shape: 'rounded',
  },
];
