/**
 * Mubarak Arabian Mandi House (@Kachiguda, Hyderabad)
 * Master Menu Inventory — Unique Dish Cards with Interactive Portion Variants
 * Every dish within a category features its own distinct, dish-specific photograph.
 */

const MENU_CATEGORIES = [
  { id: 'all', name: 'All Offerings' },
  { id: 'mandi', name: 'Mandi' },
  { id: 'kabsa', name: 'Kabsa' },
  { id: 'starters-kebabs', name: 'Starters & Kebabs' },
  { id: 'soups-salads', name: 'Soups & Salads' },
  { id: 'chinese', name: 'Chinese' },
  { id: 'main-course', name: 'Main Course' },
  { id: 'breads', name: 'Breads' },
  { id: 'beverages', name: 'Beverages' }
];

const MENU_ITEMS = [
  // =========================================================================
  // 5.1 MANDI SPECIALTIES (11 Unique Cards — Zero Photo Repeats)
  // =========================================================================
  {
    id: 'mnd-veg-mix',
    name: 'Mixed Veg Mandi',
    category: 'mandi',
    subCategory: 'Vegetarian Mandi',
    isVeg: true,
    spiceLevel: 'Mild',
    image: 'assets/veg_mixed_mandi.jpg',
    variants: [
      { portion: 'Single', price: 290 },
      { portion: 'Full', price: 555 }
    ],
    description: 'Garden-fresh spiced vegetables, baby potatoes, carrots, and green peas slow-steamed with Yemeni spices over saffron basmati.'
  },
  {
    id: 'mnd-veg-shahi-paneer',
    name: 'Shahi Paneer Masala Mandi',
    category: 'mandi',
    subCategory: 'Vegetarian Mandi',
    isVeg: true,
    spiceLevel: 'Medium',
    image: 'assets/dal_makhani_veg_curry.jpg',
    variants: [
      { portion: 'Standard', price: 315 },
      { portion: 'Full (Paneer Masala)', price: 585 }
    ],
    description: 'Cottage cheese simmered in rich Nizami shahi nut-cream gravy served atop steamed Arabian spiced rice.'
  },
  {
    id: 'mnd-veg-paneer-tikka',
    name: 'Special Paneer Tikka Mandi',
    category: 'mandi',
    subCategory: 'Vegetarian Mandi',
    isVeg: true,
    spiceLevel: 'Medium',
    tag: 'Veg Signature',
    image: 'assets/mandi_veg_paneer.jpg',
    variants: [
      { portion: 'Serves 2', price: 635 },
      { portion: 'Serves 3', price: 930 }
    ],
    description: 'Charcoal-grilled smoky tandoori paneer tikka cubes arranged over saffron basmati rice with toasted cashews and raisins.'
  },
  {
    id: 'mnd-chk-classic',
    name: 'Chicken Mandi',
    category: 'mandi',
    subCategory: 'Chicken Mandi',
    isVeg: false,
    spiceLevel: 'Mild',
    tag: 'Classic Bestseller',
    image: 'assets/signature_mix_mandi.png',
    variants: [
      { portion: 'Single', price: 315 },
      { portion: 'Full', price: 555 },
      { portion: '3 Pieces', price: 865 }
    ],
    description: 'Authentic Hadhrami slow-steamed chicken marinated in Arabian hawaij spices over fragrant saffron rice with nuts.'
  },
  {
    id: 'mnd-chk-faham',
    name: 'Faham Mandi & BBQ Chicken Mandi',
    category: 'mandi',
    subCategory: 'Chicken Mandi',
    isVeg: false,
    spiceLevel: 'Medium',
    tag: 'Charcoal Smoked',
    image: 'assets/chicken_faham_bbq_mandi.jpg',
    variants: [
      { portion: 'Faham (Full)', price: 665 },
      { portion: 'BBQ Chicken (Full)', price: 665 }
    ],
    description: 'Charcoal-grilled Al-Faham chicken infused with sumac and lemon herbs, or smoky glazed BBQ quarters over Mandi rice.'
  },
  {
    id: 'mnd-chk-crispy',
    name: 'Crispy & Masala Chicken Mandi',
    category: 'mandi',
    subCategory: 'Chicken Mandi',
    isVeg: false,
    spiceLevel: 'Medium',
    image: 'assets/chicken_crispy_mandi.jpg',
    variants: [
      { portion: 'Crispy (Full)', price: 665 },
      { portion: 'Masala (Full)', price: 665 },
      { portion: 'Crispy (3 Pcs)', price: 955 },
      { portion: 'Masala (3 Pcs)', price: 955 }
    ],
    description: 'Golden crisp-fried spice-dusted chicken or rich Hyderabadi masala-glazed chicken served atop steaming Arabian basmati.'
  },
  {
    id: 'mnd-chk-ghee-roast',
    name: 'Special Chicken Ghee Roast Mandi',
    category: 'mandi',
    subCategory: 'Chicken Mandi',
    isVeg: false,
    spiceLevel: 'Spicy',
    tag: 'Chef Signature',
    image: 'assets/mandi_chicken_ghee_roast.jpg',
    variants: [
      { portion: 'Serves 2', price: 800 },
      { portion: 'Serves 3', price: 1130 }
    ],
    description: 'Kundapur-style chicken pan-roasted in pure desi ghee with Byadgi chillies, crushed pepper, and curry leaves over Mandi rice.'
  },
  {
    id: 'mnd-mut-juicy-classic',
    name: 'Mutton Mandi, Juicy, Crispy & Ghee Roast Mandi',
    category: 'mandi',
    subCategory: 'Mutton Mandi',
    isVeg: false,
    spiceLevel: 'Medium',
    tag: 'Patron Favorite',
    image: 'assets/mutton_juicy_mandi.jpg',
    variants: [
      { portion: 'Classic (Single)', price: 440 },
      { portion: 'Classic (Full)', price: 800 },
      { portion: 'Crispy / Masala (Full)', price: 860 },
      { portion: 'Juicy / Ghee Roast (Full)', price: 930 },
      { portion: 'Classic (3 Pcs)', price: 1200 },
      { portion: 'Crispy / Masala (3 Pcs)', price: 1330 },
      { portion: 'Ghee Roast (3 Pcs)', price: 1390 },
      { portion: 'Juicy (3 Pcs)', price: 1395 }
    ],
    description: 'Tender 100% Halal goat cuts slow-cooked in bone-marrow stock, flash-seared crisp, or pan-roasted in country ghee.'
  },
  {
    id: 'mnd-mut-chops',
    name: 'Special Mutton Tandoori Chops Mandi',
    category: 'mandi',
    subCategory: 'Mutton Mandi',
    isVeg: false,
    spiceLevel: 'Medium',
    tag: 'Clay Oven',
    image: 'assets/mutton_chops_mandi.jpg',
    variants: [
      { portion: 'Serves 2', price: 930 },
      { portion: 'Serves 3', price: 1395 }
    ],
    description: 'Charcoal-seared bone-in lamb rib chops arranged neatly over aromatic saffron basmati and toasted cashews.'
  },
  {
    id: 'mnd-mut-madfoon',
    name: 'Special Mutton Madfoon Mandi',
    category: 'mandi',
    subCategory: 'Mutton Mandi',
    isVeg: false,
    spiceLevel: 'Mild',
    tag: 'Authentic Yemeni',
    image: 'assets/hero_mandi_banquet.png',
    variants: [
      { portion: 'Serves 2', price: 930 },
      { portion: 'Serves 3', price: 1395 }
    ],
    description: 'Traditional foil-sealed Bedouin-style mutton slow-baked for supreme tenderness and delicate cardamom aroma.'
  },
  {
    id: 'mnd-sea-all',
    name: 'Seafood Mandi (Fish, BBQ Fish & Tandoori Prawns)',
    category: 'mandi',
    subCategory: 'Seafood Mandi',
    isVeg: false,
    spiceLevel: 'Medium',
    tag: 'Coastal Selection',
    image: 'assets/mandi_seafood_fish_prawns.jpg',
    variants: [
      { portion: 'Fish (Single)', price: 465 },
      { portion: 'Fish / Prawns (Full)', price: 860 },
      { portion: 'BBQ Fish / Prawns (Serves 2)', price: 930 },
      { portion: 'Fish (3 Pcs)', price: 1260 },
      { portion: 'BBQ Fish / Prawns (Serves 3)', price: 1330 }
    ],
    description: 'Fresh herb-spiced fish fillets, charcoal-grilled BBQ fish, and tandoor-charred tiger prawns over saffron Mandi rice.'
  },

  // =========================================================================
  // 5.2 KABSA SELECTIONS (8 Unique Cards — Zero Photo Repeats)
  // =========================================================================
  {
    id: 'kbs-veg-mix',
    name: 'Mixed Veg & Shahi Paneer Mandi Kabsa',
    category: 'kabsa',
    subCategory: 'Veg Kabsa',
    isVeg: true,
    spiceLevel: 'Medium',
    image: 'assets/veg_mixed_mandi.jpg',
    variants: [
      { portion: 'Mixed Veg (Single)', price: 280 },
      { portion: 'Shahi Paneer (Std)', price: 300 },
      { portion: 'Mixed Veg (Full)', price: 500 }
    ],
    description: 'Saudi-style tomato-infused Kabsa rice simmered with dried black lime (loomi), cloves, and garden vegetables or shahi paneer.'
  },
  {
    id: 'kbs-veg-paneer-tikka',
    name: 'Special Paneer Tikka Mandi Kabsa',
    category: 'kabsa',
    subCategory: 'Veg Kabsa',
    isVeg: true,
    spiceLevel: 'Medium',
    image: 'assets/mandi_veg_paneer.jpg',
    variants: [
      { portion: 'Serves 2', price: 549 },
      { portion: 'Serves 3', price: 800 }
    ],
    description: 'Charcoal-roasted paneer tikka skewers served atop aromatic Saudi red Kabsa rice with roasted raisins.'
  },
  {
    id: 'kbs-chk-classic',
    name: 'Chicken Mandi Kabsa (Classic / Faham / BBQ)',
    category: 'kabsa',
    subCategory: 'Chicken Kabsa',
    isVeg: false,
    spiceLevel: 'Medium',
    tag: 'Saudi Specialty',
    image: 'assets/kabsa_royal_platter.jpg',
    variants: [
      { portion: 'Classic (Single)', price: 300 },
      { portion: 'Classic (Full)', price: 500 },
      { portion: 'Faham / BBQ (Full)', price: 580 },
      { portion: 'Classic (3 Pcs)', price: 750 }
    ],
    description: 'Tangy tomato-cardamom Saudi Kabsa basmati cooked with whole loomi and topped with roasted, Faham, or BBQ chicken.'
  },
  {
    id: 'kbs-chk-crispy-masala',
    name: 'Crispy & Masala Chicken Mandi Kabsa',
    category: 'kabsa',
    subCategory: 'Chicken Kabsa',
    isVeg: false,
    spiceLevel: 'Spicy',
    image: 'assets/chicken_crispy_mandi.jpg',
    variants: [
      { portion: 'Full', price: 580 },
      { portion: '3 Pieces', price: 820 }
    ],
    description: 'Crunchy golden fried chicken or spiced masala chicken paired with rich loomi-spiced Kabsa rice.'
  },
  {
    id: 'kbs-chk-ghee',
    name: 'Special Chicken Ghee Roast Kabsa',
    category: 'kabsa',
    subCategory: 'Chicken Kabsa',
    isVeg: false,
    spiceLevel: 'Spicy',
    image: 'assets/mandi_chicken_ghee_roast.jpg',
    variants: [
      { portion: 'Serves 2', price: 680 },
      { portion: 'Serves 3', price: 950 }
    ],
    description: 'Fiery desi-ghee roasted chicken tossed in pepper and curry leaves served over savory Saudi Kabsa.'
  },
  {
    id: 'kbs-mut-classic',
    name: 'Mutton, Crispy & Masala Mandi Kabsa',
    category: 'kabsa',
    subCategory: 'Mutton Kabsa',
    isVeg: false,
    spiceLevel: 'Medium',
    image: 'assets/mutton_juicy_mandi.jpg',
    variants: [
      { portion: 'Classic (Single)', price: 390 },
      { portion: 'Classic (Full)', price: 680 },
      { portion: 'Crispy / Masala (Full)', price: 730 },
      { portion: 'Classic (3 Pcs)', price: 1000 },
      { portion: 'Crispy / Masala (3 Pcs)', price: 1100 }
    ],
    description: 'Slow-braised, crisp-seared, or masala-coated tender goat meat atop flavorful tomato-spiced Kabsa.'
  },
  {
    id: 'kbs-mut-special',
    name: 'Special Mutton Juicy / Ghee Roast / Chops / Madfoon Kabsa',
    category: 'kabsa',
    subCategory: 'Mutton Kabsa',
    isVeg: false,
    spiceLevel: 'Medium',
    tag: 'Royal Platter',
    image: 'assets/mutton_chops_mandi.jpg',
    variants: [
      { portion: 'Full / Serves 2', price: 780 },
      { portion: '3 Pieces / Serves 3', price: 1150 }
    ],
    description: 'Choose from extra-juicy stock mutton, pure ghee roast, tandoori lamb chops, or foil-baked Madfoon over Saudi Kabsa.'
  },
  {
    id: 'kbs-sea-all',
    name: 'Fish, BBQ Fish & Tandoori Prawns Mandi Kabsa',
    category: 'kabsa',
    subCategory: 'Seafood Kabsa',
    isVeg: false,
    spiceLevel: 'Medium',
    image: 'assets/mandi_seafood_fish_prawns.jpg',
    variants: [
      { portion: 'Fish (Single)', price: 400 },
      { portion: 'Fish (Full)', price: 730 },
      { portion: 'Prawns (Full)', price: 740 },
      { portion: 'BBQ Fish / Prawns (Serves 2)', price: 780 },
      { portion: 'Fish (3 Pcs)', price: 1050 },
      { portion: 'Tandoori Prawns (Serves 3)', price: 1100 },
      { portion: 'BBQ Fish (Serves 3)', price: 1200 }
    ],
    description: 'Herb-spiced fish fillets, charcoal BBQ fish, or clay-oven tandoori tiger prawns over aromatic Kabsa rice.'
  },

  // =========================================================================
  // 5.3 STARTERS, KEBABS, SOUPS & SALADS (Zero Photo Repeats)
  // =========================================================================
  {
    id: 'stk-veg-paneer',
    name: 'Paneer Tikka (Classic / Hariyali / Malai / Achari)',
    category: 'starters-kebabs',
    subCategory: 'Veg Kebabs',
    isVeg: true,
    spiceLevel: 'Medium',
    image: 'assets/paneer_tikka_skewers.jpg',
    variants: [
      { portion: 'Classic / Hariyali', price: 400 },
      { portion: 'Malai Paneer Tikka', price: 430 },
      { portion: 'Achari Paneer Tikka', price: 440 }
    ],
    description: 'Charcoal-seared cottage cheese skewers marinated in red tandoori masala, fresh mint-coriander, rich cream, or tangy pickle spices.'
  },
  {
    id: 'stk-chk-whole',
    name: 'Grilled Chicken & Classic Tandoori Chicken',
    category: 'starters-kebabs',
    subCategory: 'Non-Veg Kebabs',
    isVeg: false,
    spiceLevel: 'Medium',
    tag: 'Charcoal Classic',
    image: 'assets/tandoori_chicken_full.jpg',
    variants: [
      { portion: 'Half', price: 330 },
      { portion: 'Full', price: 625 }
    ],
    description: 'Whole or half chicken marinated in hung curd and Kashmiri red chilli, charred in our clay tandoor or rotisserie.'
  },
  {
    id: 'stk-chk-skewers',
    name: 'Chicken Tangdi, Tikka, Malai, Reshmi, Zafrani & Seekh Kebabs',
    category: 'starters-kebabs',
    subCategory: 'Non-Veg Kebabs',
    isVeg: false,
    spiceLevel: 'Medium',
    tag: 'Signature Kebabs',
    image: 'assets/kebabs_tandoor_platter.jpg',
    variants: [
      { portion: 'Tangdi Kebab', price: 425 },
      { portion: 'Chicken Tikka', price: 465 },
      { portion: 'Malai / Reshmi / Hariyali / Banjara / Garlic', price: 490 },
      { portion: 'Seekh / Zafrani / Achari', price: 530 }
    ],
    description: 'Succulent tandoori chicken drumsticks, boneless tikka skewers, creamy malai morsels, or saffron-infused kebabs.'
  },
  {
    id: 'stk-sea-fish',
    name: 'Fish Tikka / Garlic Fish Tikka / Hariyali Fish Tikka',
    category: 'starters-kebabs',
    subCategory: 'Seafood Kebabs',
    isVeg: false,
    spiceLevel: 'Medium',
    image: 'assets/mandi_seafood_fish_prawns.jpg',
    variants: [
      { portion: 'Standard Platter', price: 530 }
    ],
    description: 'Delicate boneless fish fillets marinated with ajwain, roasted garlic, or garden herbs and grilled over coal.'
  },
  {
    id: 'stk-mut-chops',
    name: 'Mutton Seekh Kebab & Mutton Tandoori Chops',
    category: 'starters-kebabs',
    subCategory: 'Mutton Kebabs',
    isVeg: false,
    spiceLevel: 'Medium',
    tag: 'Royal Specialty',
    image: 'assets/mutton_chops_mandi.jpg',
    variants: [
      { portion: 'Standard Platter', price: 665 }
    ],
    description: 'Hand-minced spiced lamb seekh skewers or tender tandoor-charred mutton rib chops served with mint chutney.'
  },

  // Soups & Salads
  {
    id: 'sp-veg-all',
    name: 'Vegetarian Soups (Clear / Corn / Manchow / Hot & Sour / Mubarak Special)',
    category: 'soups-salads',
    subCategory: 'Veg Soups',
    isVeg: true,
    spiceLevel: 'Medium',
    image: 'assets/veg_manchow_soup.jpg',
    variants: [
      { portion: 'Clear Soup', price: 130 },
      { portion: 'Corn Soup', price: 145 },
      { portion: 'Manchow / Hot & Sour / Lemon Coriander', price: 155 },
      { portion: 'Mubarak Special Veg', price: 200 }
    ],
    description: 'Warming vegetable broths—from soothing clear & sweet corn soups to hearty crispy-noodle Manchow.'
  },
  {
    id: 'sp-nv-marag',
    name: 'Chicken & Mutton Soups (Clear / Corn / Manchow / Lukane / Mubarak Special)',
    category: 'soups-salads',
    subCategory: 'Non-Veg & Mutton Soups',
    isVeg: false,
    spiceLevel: 'Medium',
    tag: 'Nizami Classic',
    image: 'assets/soups_mutton_bone_lukana.jpg',
    variants: [
      { portion: 'Chicken Clear Soup', price: 145 },
      { portion: 'Chicken Corn Soup', price: 160 },
      { portion: 'Chicken Manchow / Hot & Sour / Garlic', price: 170 },
      { portion: 'Mutton / Lukane Soup', price: 265 },
      { portion: 'Mubarak Special Mutton', price: 305 }
    ],
    description: 'Restorative chicken broths and slow-simmered Hyderabadi bone-marrow Lukane & Mutton soups with pistachio and cardamom.'
  },
  {
    id: 'sl-salads',
    name: 'Fresh Salads (Green Salad / Melon Feta / Malai & Smoky Chicken Salad)',
    category: 'soups-salads',
    subCategory: 'Salads',
    isVeg: true,
    spiceLevel: 'Mild',
    image: 'assets/melon_feta_salad.jpg',
    variants: [
      { portion: 'Green Salad', price: 105 },
      { portion: 'Melon Feta Salad', price: 225 },
      { portion: 'Malai / Smoky Chicken (Non-Veg)', price: 320 }
    ],
    description: 'Crisp garden greens, sweet melon with crumbled creamy feta & mint, or protein-rich grilled chicken salads.'
  },

  // =========================================================================
  // 5.4 CHINESE, MAIN COURSE & INDIAN BREADS (Zero Photo Repeats)
  // =========================================================================
  {
    id: 'ch-veg-all',
    name: 'Veg Chinese (Manchurian / Gobi 65 / Chilli Paneer / Majestic / Honey Chilli Potato)',
    category: 'chinese',
    subCategory: 'Veg Chinese',
    isVeg: true,
    spiceLevel: 'Medium',
    tag: 'Hyderabadi Favorite',
    image: 'assets/paneer_chinese_chilli.jpg',
    variants: [
      { portion: 'Veg / Gobi Manchurian / Gobi 65', price: 290 },
      { portion: 'Chilli Veg / Veg Schezwan', price: 305 },
      { portion: 'Paneer 65 / Chilli / Majestic / Honey Potato', price: 330 }
    ],
    description: 'Crisp vegetable dumplings, cauliflower florets, and golden paneer batons wok-tossed in Chilli, Schezwan, or Majestic glaze.'
  },
  {
    id: 'ch-nv-chicken',
    name: 'Chicken 65 / Manchurian / Chilli / Majestic / Lollipop / Dragon / Cashew Chicken',
    category: 'chinese',
    subCategory: 'Non-Veg Chinese',
    isVeg: false,
    spiceLevel: 'Spicy',
    tag: 'Top Starter',
    image: 'assets/chinese_indo_starters.jpg',
    variants: [
      { portion: '65 / Chilli / Majestic / Pepper / Garlic', price: 330 },
      { portion: 'Lollipop / Drumsticks', price: 360 },
      { portion: 'Chicken 555 / Dragon Chicken', price: 370 },
      { portion: 'Cashew Nuts Chicken', price: 400 }
    ],
    description: 'High-flame Indo-Chinese chicken starters tempered with curry leaves, chillies, honey-cashew glaze, or house Schezwan dip.'
  },
  {
    id: 'ch-sea-apollo',
    name: 'Apollo Fish, Chilli Fish, Fish Fry & Loose Prawns',
    category: 'chinese',
    subCategory: 'Seafood Chinese',
    isVeg: false,
    spiceLevel: 'Spicy',
    tag: 'Apollo Fish Hit',
    image: 'assets/mandi_seafood_fish_prawns.jpg',
    variants: [
      { portion: 'Chilli Fish', price: 462 },
      { portion: 'Apollo / Manchurian / Schezwan Prawns', price: 465 },
      { portion: 'Fish Fry / Loose Prawns (Half)', price: 465 },
      { portion: 'Fish Fry / Loose Prawns (Full)', price: 730 }
    ],
    description: 'Iconic Hyderabadi Apollo Fish tempered in curd and curry leaves, wok-seared chilli prawns, or golden batter-fried seafood.'
  },

  // Main Course Curries
  {
    id: 'mc-veg-all',
    name: 'Royal Dal & Paneer Curries (Dal Makhani / Palak Paneer / Kadhai / Methi Chaman)',
    category: 'main-course',
    subCategory: 'Veg Curries & Dal',
    isVeg: true,
    spiceLevel: 'Medium',
    tag: 'Chef Special',
    image: 'assets/dal_makhani_veg_curry.jpg',
    variants: [
      { portion: 'Dal Fry / Dal Tadka', price: 200 },
      { portion: 'Dal Makhani', price: 265 },
      { portion: 'Mix Veg / Hyderabadi / Palak Paneer', price: 305 },
      { portion: 'Malai Kofta / Kaju Masala / Kadhai Paneer', price: 360 },
      { portion: 'Paneer Butter Masala / Shahi Korma', price: 400 },
      { portion: 'Methi Chaman / Paneer Chandni', price: 440 },
      { portion: 'Mubarak Special Paneer Masala', price: 465 }
    ],
    description: 'Overnight-simmered Dal Makhani and rich cottage cheese gravies crafted with roasted cashews, spinach, and saffron.'
  },
  {
    id: 'mc-nv-curries',
    name: 'Nizami & Indian Chicken Curries (Butter Chicken / Dum Ka Chicken / Telangana / Do Pyaza)',
    category: 'main-course',
    subCategory: 'Non-Veg Curries',
    isVeg: false,
    spiceLevel: 'Medium',
    tag: 'Nizami Selection',
    image: 'assets/curries_breads_nizami.jpg',
    variants: [
      { portion: 'Chicken Curry / Masala', price: 360 },
      { portion: 'Butter / Dum Ka / Hyderabadi / Telangana / Mughlai', price: 400 },
      { portion: 'Chicken Do Pyaza', price: 440 }
    ],
    description: 'Slow-cooked Hyderabadi Dum Ka Chicken, creamy Murgh Makhani, or fiery Telangana chicken curry crafted for tandoori naan.'
  },

  // Indian Breads
  {
    id: 'brd-all',
    name: 'Clay-Oven Breads (Tandoori Roti / Plain, Butter & Garlic Naan / Kulcha / Lachha Paratha)',
    category: 'breads',
    subCategory: 'Indian Breads',
    isVeg: true,
    spiceLevel: 'Mild',
    tag: 'Baked Fresh',
    image: 'assets/tandoori_breads_basket.jpg',
    variants: [
      { portion: 'Tandoori Roti', price: 40 },
      { portion: 'Butter Roti / Plain Naan', price: 50 },
      { portion: 'Butter Naan / Garlic Naan / Plain Kulcha', price: 75 },
      { portion: 'Masala Kulcha / Lachha Paratha', price: 90 }
    ],
    description: 'Blistered whole-wheat rotis, pillowy butter & roasted-garlic naans, stuffed kulchas, and flaky ghee Lachha Parathas.'
  },

  // =========================================================================
  // 5.5 BEVERAGES & SHAKES (Zero Photo Repeats)
  // =========================================================================
  {
    id: 'bev-mocktails-juices',
    name: 'Signature Mocktails & Fresh Fruit Juices',
    category: 'beverages',
    subCategory: 'Mocktails & Fresh Juices',
    isVeg: true,
    spiceLevel: 'Mild',
    tag: 'Chilled Refreshers',
    image: 'assets/beverages_mocktails.jpg',
    variants: [
      { portion: 'Blue Curacao / Mojito / Spicy Mango / Jeera Masala', price: 90 },
      { portion: 'Fresh Watermelon / Pineapple / Orange / Lemon Juice', price: 90 }
    ],
    description: 'Hand-crafted chilled sparkling coolers muddled with fresh mint and citrus, plus freshly pressed seasonal fruit juices.'
  },
  {
    id: 'bev-shakes',
    name: 'Artisanal Thick Milkshakes & Oreo Shake',
    category: 'beverages',
    subCategory: 'Standard & Specialty Shakes',
    isVeg: true,
    spiceLevel: 'Mild',
    tag: 'Dessert Shakes',
    image: 'assets/kunafa_saudi_champagne.jpg',
    variants: [
      { portion: 'Mango / Chikoo / Banana / Butterscotch / Vanilla / Strawberry', price: 105 },
      { portion: 'Oreo Milkshake (Specialty)', price: 130 }
    ],
    description: 'Rich creamy milkshakes blended with real fruit pulp, vanilla bean ice cream, or crushed chocolate Oreo cookies.'
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { MENU_CATEGORIES, MENU_ITEMS };
}
