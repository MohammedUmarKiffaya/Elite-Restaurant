/* ==========================================
   ELITE RESTAURANT - SCRIPT.JS
   BIRIYANI | CHETTINAD | CHINESE | TANDOORI | BBQ
   Kakkalur, Thiruvallur 602001
   NEXABITE AI Hospitality OS - State & Logic Engine
=========================================== */

// 1. OFFICIAL MENU DATABASE (Elite Restaurant Exact Items & Prices)
const eliteRestaurantMenu = [
  // WONDERFULL BIRIYANI
  {
    id: "chicken_biriyani",
    name: "Chicken Biriyani",
    price: 190,
    category: "Biriyani",
    description: "Traditional aromatic basmati chicken biriyani served with brinjal gravy and raita.",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80",
    rating: 4.9,
    prepTime: "15 mins",
    calories: "620 kcal",
    spiceLevel: 2,
    isVeg: false,
    isChefSpecial: true,
    isBestSeller: true,
    ingredients: ["Basmati Rice", "Tender Chicken", "Biriyani Masala", "Brinjal Gravy", "Onion Raita"],
    aiPairing: "Best paired with crispy Chilly Chicken (₹190) or smoky Tandoori Chicken Half (₹250)."
  },
  {
    id: "mutton_biriyani",
    name: "Mutton Biriyani",
    price: 320,
    category: "Biriyani",
    description: "Rich, slow-cooked biriyani layered with tender mutton pieces.",
    image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=600&q=80",
    rating: 4.95,
    prepTime: "20 mins",
    calories: "740 kcal",
    spiceLevel: 2,
    isVeg: false,
    isChefSpecial: true,
    isBestSeller: true,
    ingredients: ["Aged Basmati Rice", "Succulent Mutton", "Ghee", "Mint & Coriander", "Brinjal Gravy"],
    aiPairing: "Pairs extraordinarily well with Chilly Chicken or Tandoori Chicken Half."
  },
  {
    id: "elite_spl_tandoori_chicken_biriyani",
    name: "Elite Spl. Tandoori Chicken Biriyani (Wings 2 Pcs)",
    price: 350,
    category: "Biriyani",
    description: "House signature biriyani topped with smoky tandoori chicken wings.",
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=600&q=80",
    rating: 4.95,
    prepTime: "20 mins",
    calories: "780 kcal",
    spiceLevel: 2,
    isVeg: false,
    isChefSpecial: true,
    isBestSeller: true,
    ingredients: ["Signature Dum Rice", "2 Tandoori Wings", "Saffron Essence", "Egg", "Raita"],
    aiPairing: "Elite Signature favorite — complete the feast with Chilly Chicken or Garlic Naan."
  },
  {
    id: "spl_65_biriyani",
    name: "Spl 65 Biriyani",
    price: 270,
    category: "Biriyani",
    description: "Flavorful biriyani served with crispy Chicken 65 pieces.",
    image: "https://images.unsplash.com/photo-1642821373181-696a54913e93?auto=format&fit=crop&w=600&q=80",
    rating: 4.85,
    prepTime: "18 mins",
    calories: "690 kcal",
    spiceLevel: 2,
    isVeg: false,
    isChefSpecial: false,
    isBestSeller: true,
    ingredients: ["Basmati Rice", "Crispy Chicken 65", "Curry Leaves", "Raita", "Gravy"],
    aiPairing: "Great with Tandoori Chicken Half (₹250) for spice lovers."
  },
  {
    id: "prawn_biriyani",
    name: "Prawn Biriyani",
    price: 260,
    category: "Biriyani",
    description: "Spiced coastal prawns layered with fragrant biriyani rice.",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80",
    rating: 4.8,
    prepTime: "20 mins",
    calories: "580 kcal",
    spiceLevel: 2,
    isVeg: false,
    isChefSpecial: true,
    isBestSeller: false,
    ingredients: ["Coastal Prawns", "Basmati Rice", "Fennel Spices", "Ghee", "Raita"],
    aiPairing: "Pairs wonderfully with Chilly Chicken or Dynamite Prawns."
  },
  {
    id: "chicken_bucket_biriyani_small",
    name: "Chicken Bucket Biriyani (Small)",
    price: 650,
    category: "Biriyani",
    description: "Family pack bucket biriyani with raita, gravy, and boiled eggs.",
    image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&w=600&q=80",
    rating: 4.9,
    prepTime: "20 mins",
    calories: "2100 kcal",
    spiceLevel: 2,
    isVeg: false,
    isChefSpecial: true,
    isBestSeller: true,
    ingredients: ["Family Bucket Rice", "Chicken Pieces", "Boiled Eggs", "Brinjal Gravy", "Raita"],
    aiPairing: "Ideal for 3–4 guests — add Tandoori Chicken (Half) to complete the table."
  },
  {
    id: "chicken_bucket_biriyani_big",
    name: "Chicken Bucket Biriyani (Big)",
    price: 1250,
    category: "Biriyani",
    description: "Party-size bucket biriyani ideal for large groups and family gatherings.",
    image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&w=600&q=80",
    rating: 4.95,
    prepTime: "25 mins",
    calories: "4200 kcal",
    spiceLevel: 2,
    isVeg: false,
    isChefSpecial: true,
    isBestSeller: true,
    ingredients: ["Jumbo Party Bucket", "Tender Chicken", "Boiled Eggs", "Gravy & Raita"],
    aiPairing: "Best group combo with Tandoori Chicken Full (₹450) & Chilly Chicken."
  },

  // KABAB SPECIALS & BBQ
  {
    id: "tandoori_chicken_half",
    name: "Tandoori Chicken (Half)",
    price: 250,
    category: "Kabab & BBQ",
    description: "Classic clay-oven roasted chicken marinated in yogurt and spices.",
    image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=600&q=80",
    rating: 4.9,
    prepTime: "18 mins",
    calories: "510 kcal",
    spiceLevel: 2,
    isVeg: false,
    isChefSpecial: true,
    isBestSeller: true,
    ingredients: ["Half Chicken", "Hung Curd", "Kashmiri Chilli", "Garam Masala", "Mint Chutney"],
    aiPairing: "Classic match with Chicken Biriyani or Butter Naan."
  },
  {
    id: "tandoori_chicken_full",
    name: "Tandoori Chicken (Full)",
    price: 450,
    category: "Kabab & BBQ",
    description: "Full charcoal-smoked tandoori chicken served with mint chutney.",
    image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=600&q=80",
    rating: 4.9,
    prepTime: "22 mins",
    calories: "980 kcal",
    spiceLevel: 2,
    isVeg: false,
    isChefSpecial: true,
    isBestSeller: false,
    ingredients: ["Full Bird", "Tandoori Marinade", "Butter Baste", "Mint Chutney", "Onion Rings"],
    aiPairing: "Share alongside Chicken Bucket Biriyani or Garlic Naan."
  },
  {
    id: "alfaham_chicken_half",
    name: "Alfaham Chicken (Half)",
    price: 250,
    category: "Kabab & BBQ",
    description: "Arabian-style charcoal grilled chicken with garlic mayo.",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80",
    rating: 4.9,
    prepTime: "20 mins",
    calories: "530 kcal",
    spiceLevel: 1,
    isVeg: false,
    isChefSpecial: true,
    isBestSeller: true,
    ingredients: ["Half Chicken", "Arabian Pepper Rub", "Garlic Mayo", "Charcoal Smoke"],
    aiPairing: "Delicious with Butter Naan or Mutton Biriyani."
  },
  {
    id: "grill_chicken_half",
    name: "Grill Chicken (Half)",
    price: 250,
    category: "Kabab & BBQ",
    description: "Juicy rotisserie grilled chicken served with mayonnaise and salad.",
    image: "https://images.unsplash.com/photo-1594221708779-94832f4320d1?auto=format&fit=crop&w=600&q=80",
    rating: 4.8,
    prepTime: "18 mins",
    calories: "520 kcal",
    spiceLevel: 1,
    isVeg: false,
    isChefSpecial: false,
    isBestSeller: true,
    ingredients: ["Half Rotisserie Chicken", "Pepper Glaze", "Creamy Mayonnaise", "Fresh Salad"],
    aiPairing: "Great with Chicken Tikka Roll or Chicken Biriyani."
  },
  {
    id: "peri_peri_bbq_chicken_half",
    name: "Peri Peri BBQ Chicken (Half)",
    price: 280,
    category: "Kabab & BBQ",
    description: "Spicy peri-peri glazed charcoal BBQ chicken.",
    image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=600&q=80",
    rating: 4.85,
    prepTime: "20 mins",
    calories: "550 kcal",
    spiceLevel: 3,
    isVeg: false,
    isChefSpecial: true,
    isBestSeller: false,
    ingredients: ["BBQ Chicken", "Fiery Peri-Peri Glaze", "Garlic Dip", "Lemon"],
    aiPairing: "Cool down the heat with Butter Naan or Garlic Naan."
  },
  {
    id: "chicken_tikka_8pcs",
    name: "Chicken Tikka (8 Pcs)",
    price: 260,
    category: "Kabab & BBQ",
    description: "Boneless chicken cubes skewered and roasted to perfection.",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=600&q=80",
    rating: 4.85,
    prepTime: "16 mins",
    calories: "420 kcal",
    spiceLevel: 2,
    isVeg: false,
    isChefSpecial: false,
    isBestSeller: true,
    ingredients: ["Boneless Chicken", "Yogurt Spices", "Butter", "Mint Chutney"],
    aiPairing: "Pairs nicely with Manchow Soup or Garlic Naan."
  },

  // CHINESE STARTERS (NON-VEG)
  {
    id: "chilly_chicken",
    name: "Chilly Chicken",
    price: 190,
    category: "Non-Veg Starters",
    description: "Crispy diced chicken tossed with capsicum, onions, and spicy soy-chili sauce.",
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80",
    rating: 4.9,
    prepTime: "14 mins",
    calories: "460 kcal",
    spiceLevel: 2,
    isVeg: false,
    isChefSpecial: true,
    isBestSeller: true,
    ingredients: ["Boneless Chicken", "Capsicum", "Green Chillies", "Soy Chili Sauce", "Spring Onion"],
    aiPairing: "Thiruvallur's favorite sidekick for Chicken Biriyani!"
  },
  {
    id: "dragon_chicken",
    name: "Dragon Chicken",
    price: 220,
    category: "Non-Veg Starters",
    description: "Crispy chicken strips tossed in fiery red dragon sauce with cashews.",
    image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=600&q=80",
    rating: 4.85,
    prepTime: "15 mins",
    calories: "510 kcal",
    spiceLevel: 3,
    isVeg: false,
    isChefSpecial: true,
    isBestSeller: true,
    ingredients: ["Crispy Chicken Strips", "Roasted Cashews", "Red Dragon Sauce", "Bell Peppers"],
    aiPairing: "Pairs brilliantly with Chicken Biriyani or Chicken Tikka Roll."
  },
  {
    id: "lollipop_saucy_6pcs",
    name: "Lollipop Saucy (6 Pcs)",
    price: 280,
    category: "Non-Veg Starters",
    description: "Crispy chicken drumettes glazed in sweet and spicy Schezwan sauce.",
    image: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=600&q=80",
    rating: 4.9,
    prepTime: "16 mins",
    calories: "540 kcal",
    spiceLevel: 2,
    isVeg: false,
    isChefSpecial: false,
    isBestSeller: true,
    ingredients: ["6 Chicken Drumettes", "Schezwan Glaze", "Garlic", "Spring Onion"],
    aiPairing: "Crowd-pleasing starter before Dum Biriyani."
  },
  {
    id: "dynamite_prawns",
    name: "Dynamite Prawns",
    price: 380,
    category: "Non-Veg Starters",
    description: "Crispy golden prawns coated in creamy, spicy dynamite sauce.",
    image: "https://images.unsplash.com/photo-1553659971-f01207815844?auto=format&fit=crop&w=600&q=80",
    rating: 4.95,
    prepTime: "16 mins",
    calories: "490 kcal",
    spiceLevel: 2,
    isVeg: false,
    isChefSpecial: true,
    isBestSeller: false,
    ingredients: ["Golden Fried Prawns", "Creamy Sriracha Mayo", "Scallions", "Sesame"],
    aiPairing: "Pairs wonderfully with Prawn Biriyani or Manchow Soup."
  },
  {
    id: "crab_lolipop",
    name: "Crab Lollipop",
    price: 280,
    category: "Non-Veg Starters",
    description: "Crunchy fried crab claws served with tangy dip.",
    image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=600&q=80",
    rating: 4.75,
    prepTime: "15 mins",
    calories: "410 kcal",
    spiceLevel: 1,
    isVeg: false,
    isChefSpecial: false,
    isBestSeller: false,
    ingredients: ["Crab Claws", "Crispy Breadcrumb Crust", "Tangy Garlic Dip"],
    aiPairing: "Great starter alongside Mutton Bone Soup."
  },

  // CHINESE STARTERS & OIL FRY (VEG)
  {
    id: "gobi_manchurian",
    name: "Gobi Manchurian",
    price: 180,
    category: "Veg Starters",
    description: "Crispy cauliflower florets tossed in tangy Indo-Chinese Manchurian sauce.",
    image: "https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?auto=format&fit=crop&w=600&q=80",
    rating: 4.8,
    prepTime: "14 mins",
    calories: "340 kcal",
    spiceLevel: 2,
    isVeg: true,
    isChefSpecial: false,
    isBestSeller: true,
    ingredients: ["Cauliflower Florets", "Soy Garlic Sauce", "Spring Onions", "Ginger"],
    aiPairing: "100% Veg hit — pairs well with Garlic Naan or Bread Basket."
  },
  {
    id: "chilly_paneer",
    name: "Chilly Paneer",
    price: 220,
    category: "Veg Starters",
    description: "Soft paneer cubes stir-fried with bell peppers, green chilies, and soy glaze.",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80",
    rating: 4.85,
    prepTime: "15 mins",
    calories: "420 kcal",
    spiceLevel: 2,
    isVeg: true,
    isChefSpecial: true,
    isBestSeller: true,
    ingredients: ["Fresh Paneer", "Bell Peppers", "Green Chillies", "Soy Chili Glaze"],
    aiPairing: "Enjoy with Butter Naan for a rich vegetarian combo."
  },
  {
    id: "paneer_65",
    name: "Paneer 65",
    price: 250,
    category: "Veg Starters",
    description: "Deep-fried spiced cottage cheese bites tempered with curry leaves.",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80",
    rating: 4.8,
    prepTime: "14 mins",
    calories: "440 kcal",
    spiceLevel: 2,
    isVeg: true,
    isChefSpecial: false,
    isBestSeller: false,
    ingredients: ["Paneer Cubes", "South Indian 65 Masala", "Crispy Curry Leaves", "Ginger Garlic"],
    aiPairing: "Great starter alongside Bread Basket (6 Variety Items)."
  },

  // INDIAN SPECIAL GRAVY (NON-VEG)
  {
    id: "chicken_chettinadu_masala",
    name: "Chicken Chettinadu Masala",
    price: 250,
    category: "Indian Gravy",
    description: "Authentic Tamil-style spicy roasted coconut and pepper chicken gravy.",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80",
    rating: 4.95,
    prepTime: "18 mins",
    calories: "560 kcal",
    spiceLevel: 3,
    isVeg: false,
    isChefSpecial: true,
    isBestSeller: true,
    ingredients: ["Chicken", "Roasted Coconut", "Kalpasi & Star Anise", "Black Pepper", "Curry Leaves"],
    aiPairing: "Must-have with fluffy Butter Naan (₹50) or Garlic Naan (₹60)!"
  },
  {
    id: "pepper_chicken_masala",
    name: "Pepper Chicken Masala",
    price: 250,
    category: "Indian Gravy",
    description: "Rich black pepper gravy slow-cooked with tender chicken.",
    image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=600&q=80",
    rating: 4.85,
    prepTime: "18 mins",
    calories: "540 kcal",
    spiceLevel: 3,
    isVeg: false,
    isChefSpecial: false,
    isBestSeller: true,
    ingredients: ["Tender Chicken", "Cracked Black Pepper", "Shallots", "Fennel", "Curry Leaves"],
    aiPairing: "Dip with hot Butter Naan or Garlic Naan."
  },
  {
    id: "mutton_chettinadu",
    name: "Mutton Chettinadu",
    price: 300,
    category: "Indian Gravy",
    description: "Traditional aromatic Chettinad mutton curry.",
    image: "https://images.unsplash.com/photo-1545247181-516773cae754?auto=format&fit=crop&w=600&q=80",
    rating: 4.95,
    prepTime: "22 mins",
    calories: "640 kcal",
    spiceLevel: 3,
    isVeg: false,
    isChefSpecial: true,
    isBestSeller: true,
    ingredients: ["Bone-in Mutton", "Chettinad Whole Spices", "Gingelly Oil", "Fresh Coriander"],
    aiPairing: "Best enjoyed with Garlic Naan (₹60) or Bread Basket."
  },

  // SPECIAL ROLLS & TANDOORI BREADS
  {
    id: "chicken_tikka_roll",
    name: "Chicken Tikka Roll",
    price: 150,
    category: "Rolls & Breads",
    description: "Soft flatbread rolled with smoky chicken tikka, onions, and mint sauce.",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=600&q=80",
    rating: 4.8,
    prepTime: "12 mins",
    calories: "390 kcal",
    spiceLevel: 2,
    isVeg: false,
    isChefSpecial: false,
    isBestSeller: true,
    ingredients: ["Soft Flatbread", "Charcoal Chicken Tikka", "Red Onions", "Mint Chutney"],
    aiPairing: "Quick favorite with Manchow Soup (Non-Veg)."
  },
  {
    id: "butter_naan",
    name: "Butter Naan",
    price: 50,
    category: "Rolls & Breads",
    description: "Tandoor-baked soft naan brushed with melted butter.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80",
    rating: 4.9,
    prepTime: "8 mins",
    calories: "240 kcal",
    spiceLevel: 0,
    isVeg: true,
    isChefSpecial: false,
    isBestSeller: true,
    ingredients: ["Refined Flour Dough", "Milk", "Melted Butter", "Tandoor Crust"],
    aiPairing: "Essential accompaniment for Chicken Chettinadu Masala."
  },
  {
    id: "garlic_naan",
    name: "Garlic Naan",
    price: 60,
    category: "Rolls & Breads",
    description: "Fluffy naan topped with roasted garlic and fresh coriander.",
    image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=600&q=80",
    rating: 4.9,
    prepTime: "8 mins",
    calories: "260 kcal",
    spiceLevel: 1,
    isVeg: true,
    isChefSpecial: false,
    isBestSeller: true,
    ingredients: ["Tandoori Dough", "Minced Roasted Garlic", "Fresh Coriander", "Butter"],
    aiPairing: "Incomparable with Mutton Chettinadu or Pepper Chicken Masala."
  },
  {
    id: "bread_basket_6_items",
    name: "Bread Basket (6 Variety Items)",
    price: 300,
    category: "Rolls & Breads",
    description: "Assorted basket of 6 popular tandoori rotis, naans, and kulchas.",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80",
    rating: 4.85,
    prepTime: "15 mins",
    calories: "1250 kcal",
    spiceLevel: 0,
    isVeg: true,
    isChefSpecial: true,
    isBestSeller: false,
    ingredients: ["Butter Naan", "Garlic Naan", "Tandoori Roti", "Masala Kulcha", "Lacha Parotta"],
    aiPairing: "Best for families sharing multiple Chettinad gravies."
  },

  // TASTY SOUPS
  {
    id: "manchow_soup_nonveg",
    name: "Manchow Soup (Non-Veg)",
    price: 150,
    category: "Soups",
    description: "Spicy Indo-Chinese chicken soup topped with crispy fried noodles.",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=600&q=80",
    rating: 4.8,
    prepTime: "10 mins",
    calories: "190 kcal",
    spiceLevel: 2,
    isVeg: false,
    isChefSpecial: false,
    isBestSeller: true,
    ingredients: ["Chicken Broth", "Shredded Chicken", "Garlic & Soy", "Crispy Noodles"],
    aiPairing: "Start your meal warm before Chilly Chicken."
  },
  {
    id: "mutton_bone_soup",
    name: "Mutton Bone Soup",
    price: 160,
    category: "Soups",
    description: "Hearty, spiced mutton bone broth.",
    image: "https://images.unsplash.com/photo-1604152135912-04a022e23696?auto=format&fit=crop&w=600&q=80",
    rating: 4.9,
    prepTime: "12 mins",
    calories: "230 kcal",
    spiceLevel: 2,
    isVeg: false,
    isChefSpecial: true,
    isBestSeller: true,
    ingredients: ["Slow-simmered Mutton Bones", "Black Pepper", "Cumin", "Coriander"],
    aiPairing: "Traditional Thiruvallur favorite starter before Mutton Biriyani."
  }
];

// Keep alias for compatibility
const menuItems = eliteRestaurantMenu;

// 2. APP GLOBAL STATE (Clean Hydration)
function loadValidCart() {
    try {
        const raw = JSON.parse(localStorage.getItem('elite_cart') || '[]');
        return raw.filter(c => eliteRestaurantMenu.some(m => m.id === c.foodId));
    } catch {
        return [];
    }
}

function loadValidFavorites() {
    try {
        const raw = JSON.parse(localStorage.getItem('elite_favorites') || '[]');
        return raw.filter(id => eliteRestaurantMenu.some(m => m.id === id));
    } catch {
        return [];
    }
}

const state = {
    currentView: 'welcome',
    activeCategory: 'All',
    dietFilter: 'all',
    chefOnly: false,
    searchQuery: '',
    sortBy: 'popular',
    cart: loadValidCart(),
    favorites: loadValidFavorites(),
    activeLanguage: localStorage.getItem('nexabite_lang') || localStorage.getItem('elite_lang') || 'en',
    theme: localStorage.getItem('elite_theme') || 'dark',
    tableNumber: localStorage.getItem('elite_table_number') || localStorage.getItem('ag_table_number') || null,
    activeCoupon: null,
    discountAmount: 0,
    currentDetailFood: null,
    detailQty: 1,
    activeOrder: null,
    trackingInterval: null,
    activeComboPair: null
};

// KITCHEN TRACKER LOAD & DELAY BUFFER STATE
let kitchenLoadMode = 'normal'; // 'normal' (20m), 'peak' (+5m -> 25m), 'heavy' (+10m -> 30m)
let delayBufferSeconds = 0;

// 3. COMPLETE CATEGORY TRANSLATIONS FOR ALL 12 LANGUAGES
const categoryTranslations = {
    en: {
        "All": "All Items",
        "Biriyani": "Wonderfull Biriyani",
        "Kabab & BBQ": "Kabab & BBQ",
        "Non-Veg Starters": "Non-Veg Starters",
        "Veg Starters": "Veg Starters",
        "Indian Gravy": "Indian Gravy",
        "Rolls & Breads": "Rolls & Breads",
        "Soups": "Tasty Soups",
        "Favorites": "Saved Favorites"
    },
    ta: {
        "All": "அனைத்து உணவுகள்",
        "Biriyani": "சிறப்பு பிரியாணி",
        "Kabab & BBQ": "கபாப் & பார்பிக்யூ",
        "Non-Veg Starters": "சைனீஸ் ஸ்டார்ட்டர் (அசைவம்)",
        "Veg Starters": "சைனீஸ் ஸ்டார்ட்டர் (சைவம்)",
        "Indian Gravy": "செட்டிநாடு & கிரேவி",
        "Rolls & Breads": "ரோல்ஸ் & தந்தூரி நான்",
        "Soups": "சூடான சூப் வகைகள்",
        "Favorites": "பிடித்த உணவுகள்"
    },
    hi: {
        "All": "सभी व्यंजन",
        "Biriyani": "बिरयानी",
        "Kabab & BBQ": "कबाब और तंदूरी",
        "Non-Veg Starters": "नॉन-वेज स्टार्टर्स",
        "Veg Starters": "वेज स्टार्टर्स",
        "Indian Gravy": "इंडियन ग्रेवी",
        "Rolls & Breads": "रोल्स और नान",
        "Soups": "सूप",
        "Favorites": "पसंदीदा"
    },
    ar: {
        "All": "جميع الأطباق",
        "Biriyani": "برياني",
        "Kabab & BBQ": "كباب ومشويات",
        "Non-Veg Starters": "مقبلات لحوم",
        "Veg Starters": "مقبلات نباتية",
        "Indian Gravy": "كاري هندي",
        "Rolls & Breads": "رولز وخبز تنوري",
        "Soups": "شوربة ساخنة",
        "Favorites": "المفضلة"
    },
    ml: {
        "All": "എല്ലാം",
        "Biriyani": "ബിരിയാണി",
        "Kabab & BBQ": "കബാബ് & തന്തൂരി",
        "Non-Veg Starters": "നോൺ-വെജ് സ്റ്റാർട്ടേഴ്സ്",
        "Veg Starters": "വെജ് സ്റ്റാർട്ടേഴ്സ്",
        "Indian Gravy": "ഇന്ത്യൻ ഗ്രേവി",
        "Rolls & Breads": "റോൾസ് & നാൻ",
        "Soups": "സൂപ്പ്",
        "Favorites": "പ്രിയപ്പെട്ടവ"
    },
    te: {
        "All": "అన్నీ",
        "Biriyani": "బిర్యానీ",
        "Kabab & BBQ": "కబాబ్ & తందూరి",
        "Non-Veg Starters": "నాన్-వెజ్ స్టార్టర్స్",
        "Veg Starters": "వెజ్ స్టార్టర్స్",
        "Indian Gravy": "ఇండియన్ గ్రేవీ",
        "Rolls & Breads": "రోల్స్ & నాన్",
        "Soups": "సూప్స్",
        "Favorites": "ఇష్టమైనవి"
    },
    kn: {
        "All": "ಎಲ್ಲವೂ",
        "Biriyani": "ಬಿರಿಯಾನಿ",
        "Kabab & BBQ": "ಕಬಾಬ್ & ತಂದೂರಿ",
        "Non-Veg Starters": "ನಾನ್-ವೆಜ್ ಸ್ಟಾರ್ಟರ್ಸ್",
        "Veg Starters": "ವೆಜ್ ಸ್ಟಾರ್ಟರ್ಸ್",
        "Indian Gravy": "ಇಂಡಿಯನ್ ಗ್ರೇವಿ",
        "Rolls & Breads": "ರೋಲ್ಸ್ & ನಾನ್",
        "Soups": "ಸೂಪ್",
        "Favorites": "ಮೆಚ್ಚಿನವು"
    },
    fr: {
        "All": "Tous les plats",
        "Biriyani": "Biriyani",
        "Kabab & BBQ": "Kabab & BBQ",
        "Non-Veg Starters": "Entrées Non-Vég",
        "Veg Starters": "Entrées Vég",
        "Indian Gravy": "Currys Indiens",
        "Rolls & Breads": "Rolls & Naans",
        "Soups": "Soupes",
        "Favorites": "Favoris"
    },
    de: {
        "All": "Alle Gerichte",
        "Biriyani": "Biriyani",
        "Kabab & BBQ": "Kebab & BBQ",
        "Non-Veg Starters": "Vorspeisen (Fleisch)",
        "Veg Starters": "Vorspeisen (Veg)",
        "Indian Gravy": "Indische Currys",
        "Rolls & Breads": "Rollen & Naan",
        "Soups": "Suppen",
        "Favorites": "Favoriten"
    },
    es: {
        "All": "Todos",
        "Biriyani": "Biriyani",
        "Kabab & BBQ": "Kabab y BBQ",
        "Non-Veg Starters": "Entrantes Carne",
        "Veg Starters": "Entrantes Veg",
        "Indian Gravy": "Salsas Indias",
        "Rolls & Breads": "Rolls y Panes",
        "Soups": "Sopas",
        "Favorites": "Favoritos"
    },
    ja: {
        "All": "すべて",
        "Biriyani": "ビリヤニ",
        "Kabab & BBQ": "カバブ＆BBQ",
        "Non-Veg Starters": "肉系前菜",
        "Veg Starters": "野菜前菜",
        "Indian Gravy": "インドカレー",
        "Rolls & Breads": "ロール＆ナン",
        "Soups": "スープ",
        "Favorites": "お気に入り"
    },
    zh: {
        "All": "全部菜品",
        "Biriyani": "印度香饭",
        "Kabab & BBQ": "炭火烤肉",
        "Non-Veg Starters": "荤菜前菜",
        "Veg Starters": "素菜前菜",
        "Indian Gravy": "印度咖喱",
        "Rolls & Breads": "卷饼与烤饼",
        "Soups": "热汤",
        "Favorites": "我的收藏"
    }
};

// 4. COMPLETE TAMIL (AND FALLBACK) ITEM TRANSLATIONS FOR ALL 30 OFFICIAL ITEMS
const itemTranslations = {
    ta: {
        "chicken_biriyani": { name: "சிக்கன் பிரியாணி", description: "கத்திரிக்காய் கிரேவி மற்றும் தயிர் பச்சடியுடன் பரிமாறப்படும் பாரம்பரிய பாஸ்மதி சிக்கன் பிரியாணி." },
        "mutton_biriyani": { name: "மட்டன் பிரியாணி", description: "மென்மையான ஆட்டுக்கறி துண்டுகளுடன் மெதுவாக தம் போட்டு சமைக்கப்பட்ட சுவையான பிரியாணி." },
        "elite_spl_tandoori_chicken_biriyani": { name: "எலைட் ஸ்பெஷல் தந்தூரி சிக்கன் பிரியாணி (2 விங்ஸ்)", description: "புகைமணக்கும் தந்தூரி சிக்கன் விங்ஸுடன் கூடிய எலைட் உணவகத்தின் சிறப்பு பிரியாணி." },
        "spl_65_biriyani": { name: "ஸ்பெஷல் 65 பிரியாணி", description: "மொறுமொறுப்பான சிக்கன் 65 துண்டுகளுடன் பரிமாறப்படும் மணமணக்கும் பிரியாணி." },
        "prawn_biriyani": { name: "இறால் பிரியாணி", description: "மசாலா கலந்த கடல் இறாலுடன் பாஸ்மதி அரிசியில் செய்யப்பட்ட சுவையான பிரியாணி." },
        "chicken_bucket_biriyani_small": { name: "சிக்கன் பக்கெட் பிரியாணி (சிறியது)", description: "பச்சடி, கிரேவி மற்றும் வேகவைத்த முட்டையுடன் கூடிய குடும்ப பக்கெட் பிரியாணி." },
        "chicken_bucket_biriyani_big": { name: "சிக்கன் பக்கெட் பிரியாணி (பெரியது)", description: "குடும்ப விழாக்கள் மற்றும் நண்பர்கள் விருந்துக்கு ஏற்ற மெகா பக்கெட் பிரியாணி." },
        "tandoori_chicken_half": { name: "தந்தூரி சிக்கன் (அரை)", description: "தயிர் மற்றும் மசாலாக்களில் ஊறவைத்து களிமண் அடுப்பில் சுட்ட கிளாசிக் தந்தூரி சிக்கன்." },
        "tandoori_chicken_full": { name: "தந்தூரி சிக்கன் (முழு)", description: "புதினா சட்னியுடன் பரிமாறப்படும் கரி அடுப்பில் சுட்ட முழு தந்தூரி சிக்கன்." },
        "alfaham_chicken_half": { name: "அல்பஹாம் சிக்கன் (அரை)", description: "பூண்டு மயோனைஸுடன் பரிமாறப்படும் அரேபிய ஸ்டைல் கரியடுப்பு கிரில் சிக்கன்." },
        "grill_chicken_half": { name: "கிரில் சிக்கன் (அரை)", description: "மயோனைஸ் மற்றும் சாலட்டுடன் ஜூஸியாக சுட்ட ரோட்டிசெரி கிரில் சிக்கன்." },
        "peri_peri_bbq_chicken_half": { name: "பெரி பெரி BBQ சிக்கன் (அரை)", description: "காரசாரமான பெரி-பெரி சாஸ் தடவி சுட்ட கரியடுப்பு BBQ சிக்கன்." },
        "chicken_tikka_8pcs": { name: "சிக்கன் டிக்கா (8 துண்டுகள்)", description: "எலும்பில்லாத கோழி துண்டுகளை கம்பியில் கோர்த்து நேர்த்தியாக சுட்ட கபாப்." },
        "chilly_chicken": { name: "சில்லி சிக்கன்", description: "குடைமிளகாய், வெங்காயம் மற்றும் காரமான சோயா-சில்லி சாஸில் வதக்கிய மொறுமொறு சிக்கன்." },
        "dragon_chicken": { name: "டிராகன் சிக்கன்", description: "முந்திரி மற்றும் காரமான சிவப்பு டிராகன் சாஸில் பிரட்டிய மொறுமொறு சிக்கன்." },
        "lollipop_saucy_6pcs": { name: "சாஸி சிக்கன் லாலிபாப் (6 துண்டுகள்)", description: "இனிப்பு மற்றும் காரமான செஷ்வான் சாஸில் பிரட்டிய மொறுமொறு சிக்கன் லாலிபாப்." },
        "dynamite_prawns": { name: "டைனமைட் இறால்", description: "கிரீமி மற்றும் காரசாரமான டைனமைட் சாஸில் பிரட்டிய பொன்னிற மொறுமொறு இறால்." },
        "crab_lolipop": { name: "நண்டு லாலிபாப்", description: "டேங்கி டிப் சாஸுடன் பரிமாறப்படும் மொறுமொறுப்பாக பொரித்த நண்டு கால்." },
        "gobi_manchurian": { name: "கோபி மஞ்சூரியன்", description: "இந்தோ-சைனீஸ் மஞ்சூரியன் சாஸில் வதக்கிய மொறுமொறு காலிஃபிளவர்." },
        "chilly_paneer": { name: "சில்லி பன்னீர்", description: "குடைமிளகாய், பச்சை மிளகாய் மற்றும் சோயா சாஸில் வதக்கிய மென்மையான பன்னீர்." },
        "paneer_65": { name: "பன்னீர் 65", description: "கறிவேப்பிலை தாளிப்புடன் மொறுமொறுப்பாக பொரித்த மசாலா பன்னீர்." },
        "chicken_chettinadu_masala": { name: "சிக்கன் செட்டிநாடு மசாலா", description: "வறுத்த தேங்காய் மற்றும் மிளகு சேர்த்து சமைத்த அசல் தமிழ்நாட்டு செட்டிநாடு சிக்கன் கிரேவி." },
        "pepper_chicken_masala": { name: "மிளகு சிக்கன் மசாலா", description: "கருமிளகு சேர்த்து மென்மையான சிக்கனுடன் மெதுவாக சமைக்கப்பட்ட காரசார மசாலா." },
        "mutton_chettinadu": { name: "மட்டன் செட்டிநாடு", description: "பாரம்பரிய நறுமண செட்டிநாடு ஆட்டுக்கறி குழம்பு." },
        "chicken_tikka_roll": { name: "சிக்கன் டிக்கா ரோல்", description: "புகைமணக்கும் சிக்கன் டிக்கா, வெங்காயம் மற்றும் புதினா சட்னி சுற்றிய ரோல்." },
        "butter_naan": { name: "பட்டர் நான்", description: "உருக்கிய வெண்ணெய் தடவிய மென்மையான தந்தூரி நான்." },
        "garlic_naan": { name: "பூண்டு (கார்லிக்) நான்", description: "வறுத்த பூண்டு மற்றும் கொத்தமல்லி தூவிய மென்மையான நான்." },
        "bread_basket_6_items": { name: "பிரெட் பாஸ்கெட் (6 வகை ரொட்டி/நான்)", description: "பிரபலமான தந்தூரி ரொட்டி, நான் மற்றும் குல்சா 6 வகைகளின் தொகுப்பு." },
        "manchow_soup_nonveg": { name: "மன்சோவ் சூப் (சிக்கன்)", description: "மொறுமொறுப்பான நூடுல்ஸ் தூவிய காரமான இந்தோ-சைனீஸ் சிக்கன் சூப்." },
        "mutton_bone_soup": { name: "ஆட்டுக்கால் / எலும்பு சூப்", description: "மிளகு, சீரகம் சேர்த்து சுடச்சுட தயாரிக்கப்பட்ட சத்தான மட்டன் எலும்பு சூப்." }
    },
    hi: {
        "chicken_biriyani": { name: "चिकन बिरयानी", description: "बैंगन ग्रेवी और रायता के साथ परोसी गई खुशबूदार बासमती चिकन बिरयानी।" },
        "mutton_biriyani": { name: "मटन बिरयानी", description: "नरम मटन के टुकड़ों के साथ धीमी आंच पर पकी शाही बिरयानी।" },
        "chilly_chicken": { name: "चिली चिकन", description: "शिमला मिर्च और स्पाइसी सोया-चिली सॉस में बना क्रिस्पी चिकन।" },
        "tandoori_chicken_half": { name: "तंदूरी चिकन (हाफ)", description: "दही और मसालों में मैरिनेट करके तंदूर में भुना चिकन।" },
        "chicken_chettinadu_masala": { name: "चिकन चेट्टीनाड मसाला", description: "भुने नारियल और काली मिर्च से बनी दक्षिण भारतीय स्पाइसी चिकन करी।" },
        "butter_naan": { name: "बटर नान", description: "मक्खन लगा नरम तंदूरी नान।" },
        "garlic_naan": { name: "गार्लिक नान", description: "भुने लहसुन और धनिये वाला तंदूरी नान।" }
    }
};

// 5. FULL UI DICTIONARY FOR ALL 12 LANGUAGES
const translations = {
    en: {
        welcome_title: "Welcome to Elite Restaurant",
        welcome_subtitle: "Authentic Dum Biriyani, fiery Chettinad masalas, sizzling Chinese starters & smoky Charcoal BBQ in Kakkalur, Thiruvallur.",
        table_select: "Confirm Your Table Number",
        start_ordering: "START ORDERING NOW",
        vip_lounge: "Kakkalur, Thiruvallur",
        call_waiter: "Call Waiter",
        request_bill: "Request Bill",
        track_order: "Track Order",
        share: "Share Menu",
        todays_special: "Elite Chef Specials",
        todays_special_desc: "Signature Biriyanis, Charcoal Tandoori & Chettinad house favorites",
        explore_categories: "Explore Menu Categories",
        sort_by: "Sort By:",
        cart_title: "Your Order Basket",
        checkout: "Proceed to Checkout",
        checkout_title: "Dining Checkout",
        tracker_title: "Live Kitchen Progress",
        stage_1: "Stage 1: Order Sent",
        stage_2: "Stage 2: Kitchen Prep & Tandoor",
        stage_3: "Stage 3: Plating & Garnish",
        stage_4: "Stage 4: Ready for Table",
        call_waiter_title: "Call Table Steward",
        request_bill_title: "Request Final Bill",
        combo_badge: "ELITE CHEF COMBO UPSELL",
        combo_title: "Complete Your Meal!",
        skip_combo: "Skip Pairing",
        add_combo: "+ Add Combo Pair",
        invoice_title: "TAX INVOICE RECEIPT",
        order_ref: "ORDER REFERENCE",
        table_no: "TABLE NUMBER",
        date_time: "DATE & TIME",
        subtotal: "Subtotal",
        gst: "GST (5%)",
        service_charge: "Service Charge (2.5%)",
        discount: "Promo Discount",
        grand_total: "Grand Total"
    },
    ta: {
        welcome_title: "எலைட் உணவகத்திற்கு நல்வரவு",
        welcome_subtitle: "திருவள்ளூர் காக்களூரில் அசல் தம் பிரியாணி, காரசாரமான செட்டிநாடு, சைனீஸ் மற்றும் தந்தூரி BBQ சுவைகள்.",
        table_select: "உங்கள் மேஜை எண்ணை உறுதிப்படுத்தவும்",
        start_ordering: "ஆர்டர் செய்யத் தொடங்குங்கள்",
        vip_lounge: "காக்களூர், திருவள்ளூர்",
        call_waiter: "சர்வரை அழைக்க",
        request_bill: "பில் கோர",
        track_order: "ஆர்டர் நிலை",
        share: "பகிரவும்",
        todays_special: "எலைட் செஃப் ஸ்பெஷல்",
        todays_special_desc: "சிறப்பு பிரியாணி, தந்தூரி மற்றும் செட்டிநாடு உணவுகள்",
        explore_categories: "உணவு வகைகள்",
        sort_by: "வரிசைப்படுத்து:",
        cart_title: "உங்கள் ஆர்டர் கூடை",
        checkout: "செக்அவுட் செய்ய",
        checkout_title: "பணம் செலுத்துதல்",
        tracker_title: "சமையலறை நேரடி நிலை",
        stage_1: "நிலை 1: ஆர்டர் சமையலறைக்கு சென்றது",
        stage_2: "நிலை 2: தந்தூரி & சமையல் தயாரிப்பு",
        stage_3: "நிலை 3: பரிமாறத் தயார் படுத்தல்",
        stage_4: "நிலை 4: மேஜைக்கு வரத் தயார்",
        call_waiter_title: "மேஜை சர்வரை அழைக்கவும்",
        request_bill_title: "இறுதி பில் கோரிக்கை",
        combo_badge: "எலைட் காம்போ பரிந்துரை",
        combo_title: "உங்கள் உணவை முழுமையாக்குங்கள்!",
        skip_combo: "தவிர்க்கவும்",
        add_combo: "+ காம்போ சேர்க்க",
        invoice_title: "வரி விலைப்பட்டியல் ரசீது",
        order_ref: "ஆர்டர் எண்",
        table_no: "மேஜை எண்",
        date_time: "தேதி & நேரம்",
        subtotal: "கூட்டுத் தொகை",
        gst: "ஜிஎஸ்டி (5%)",
        service_charge: "சேவைக் கட்டணம் (2.5%)",
        discount: "தள்ளுபடி",
        grand_total: "மொத்த தொகை"
    },
    hi: {
        welcome_title: "एलीट रेस्टोरेंट में आपका स्वागत है",
        welcome_subtitle: "काक्कलूर, तिरुवल्लूर में प्रामाणिक दम बिरयानी, चेट्टीनाड मसाले, चाइनीज और तंदूरी बारबेक्यू।",
        table_select: "अपनी टेबल संख्या की पुष्टि करें",
        start_ordering: "ऑर्डर करना शुरू करें",
        vip_lounge: "काक्कलूर, तिरुवल्लूर",
        call_waiter: "वेटर बुलाएं",
        request_bill: "बिल मांगें",
        track_order: "ऑर्डर ट्रैक",
        share: "शेयर करें",
        todays_special: "एलीट शेफ स्पेशल",
        todays_special_desc: "सिग्नेचर बिरयानी, चारकोल तंदूरी और चेट्टीनाड व्यंजन",
        explore_categories: "मेनू श्रेणियां",
        sort_by: "क्रमबद्ध करें:",
        cart_title: "आपका ऑर्डर",
        checkout: "चेकआउट करें",
        checkout_title: "भुगतान और चेकआउट",
        tracker_title: "लाइव किचन प्रगति",
        stage_1: "चरण 1: ऑर्डर प्राप्त",
        stage_2: "चरण 2: किचन तैयारी",
        stage_3: "चरण 3: प्लेटिंग",
        stage_4: "चरण 4: टेबल के लिए तैयार",
        call_waiter_title: "वेटर को बुलाएं",
        request_bill_title: "अंतिम बिल मांगें",
        combo_badge: "एलीट कॉम्बो सुझाव",
        combo_title: "अपना भोजन पूरा करें!",
        skip_combo: "छोड़ें",
        add_combo: "+ कॉम्बो जोड़ें",
        invoice_title: "टैक्स इनवॉइस रसीद",
        order_ref: "ऑर्डर संदर्भ",
        table_no: "टेबल संख्या",
        date_time: "दिनांक और समय",
        subtotal: "उप-योग",
        gst: "जीएसटी (5%)",
        service_charge: "सर्विस चार्ज (2.5%)",
        discount: "प्रोमो छूट",
        grand_total: "कुल भुगतान"
    },
    ar: {
        welcome_title: "أهلاً بكم في مطعم إيليت",
        welcome_subtitle: "أشهى أنواع البرياني والماسالا الهندية والمقبلات الصينية والمشاوي على الفحم.",
        table_select: "تأكيد رقم الطاولة الخاصة بك",
        start_ordering: "ابدأ الطلب الآن",
        vip_lounge: "كاكالور، تيروفالور",
        call_waiter: "استدعاء النادل",
        request_bill: "طلب الفاتورة",
        track_order: "تتبع الطلب",
        share: "مشاركة",
        todays_special: "أطباق الشيف الخاصة",
        todays_special_desc: "برياني مميز، تندوري ومشاوي على الفحم",
        explore_categories: "تصفح القائمة",
        sort_by: "ترتيب حسب:",
        cart_title: "سلة طلباتك",
        checkout: "إتمام الطلب",
        checkout_title: "الدفع وإنهاء الطلب",
        tracker_title: "تقدم التحضير في المطبخ",
        stage_1: "المرحلة 1: تم إرسال الطلب",
        stage_2: "المرحلة 2: التحضير والشواء",
        stage_3: "المرحلة 3: التجهيز والتزيين",
        stage_4: "المرحلة 4: جاهز للتقديم",
        call_waiter_title: "طلب النادل",
        request_bill_title: "طلب الفاتورة النهائية",
        combo_badge: "عرض كومبو مقترح",
        combo_title: "أكمل وجبتك الآن!",
        skip_combo: "تخطي",
        add_combo: "+ إضافة الكومبو",
        invoice_title: "فاتورة ضريبية",
        order_ref: "رقم الطلب",
        table_no: "رقم الطاولة",
        date_time: "التاريخ والوقت",
        subtotal: "المجموع الفرعي",
        gst: "الضريبة (5%)",
        service_charge: "رسوم الخدمة (2.5%)",
        discount: "الخصم",
        grand_total: "المجموع الكلي"
    },
    ml: {
        welcome_title: "എലൈറ്റ് റെസ്റ്റോറന്റിലേക്ക് സ്വാഗതം",
        welcome_subtitle: "കാക്കല്ലൂർ, തിരുവള്ളൂരിൽ രുചികരമായ ബിരിയാണി, ചെട്ടിനാട്, ചൈനീസ് & തന്തൂരി വിഭവങ്ങൾ.",
        table_select: "ടേബിൾ നമ്പർ സ്ഥിരീകരിക്കുക",
        start_ordering: "ഓർഡർ ചെയ്യാൻ തുടങ്ങൂ",
        vip_lounge: "കാക്കല്ലൂർ, തിരുവള്ളൂർ",
        call_waiter: "വെയ്റ്ററെ വിളിക്കാം",
        request_bill: "ബിൽ ചോദിക്കാം",
        track_order: "ഓർഡർ ട്രാക്ക്",
        share: "പങ്കിടുക",
        todays_special: "എലൈറ്റ് ഷെഫ് സ്പെഷ്യൽ",
        todays_special_desc: "സ്പെഷ്യൽ ബിരിയാണി, തന്തൂരി & ചെട്ടിനാട് വിഭവങ്ങൾ",
        explore_categories: "വിഭാഗങ്ങൾ കാണുക",
        sort_by: "ക്രമീകരിക്കുക:",
        cart_title: "നിങ്ങളുടെ കാർട്ട്",
        checkout: "ചെക്ക്ഔട്ട് ചെയ്യുക",
        checkout_title: "ചെക്ക്ഔട്ട്",
        tracker_title: "തത്സമയ കിച്ചൺ സ്റ്റാറ്റസ്",
        stage_1: "ഘട്ടം 1: ഓർഡർ സ്വീകരിച്ചു",
        stage_2: "ഘട്ടം 2: പാചകം നടക്കുന്നു",
        stage_3: "ഘട്ടം 3: പ്ലേറ്റിംഗ്",
        stage_4: "ഘട്ടം 4: ടേബിളിലേക്ക് തയ്യാർ",
        call_waiter_title: "വെയ്റ്ററെ വിളിക്കുക",
        request_bill_title: "ബിൽ ആവശ്യപ്പെടുക",
        combo_badge: "കോമ്പോ ഓഫർ",
        combo_title: "രുചി പൂർണ്ണമാക്കൂ!",
        skip_combo: "ഒഴിവാക്കുക",
        add_combo: "+ കോമ്പോ ചേർക്കൂ",
        invoice_title: "ടാക്സ് ഇൻവോയ്സ്",
        order_ref: "ഓർഡർ നമ്പർ",
        table_no: "ടേബിൾ നമ്പർ",
        date_time: "തീയതി & സമയം",
        subtotal: "സബ്‌ടോട്ടൽ",
        gst: "ജിഎസ്ടി (5%)",
        service_charge: "സർവീസ് ചാർജ് (2.5%)",
        discount: "ഇളവ്",
        grand_total: "ആകെ തുക"
    },
    te: {
        welcome_title: "ఎలైట్ రెస్టారెంట్‌కు స్వాగతం",
        welcome_subtitle: "కాక్కలూర్, తిరువళ్లూరులో రుచికరమైన బిర్యానీ, చెట్టినాడ్, చైనీస్ & తందూరి BBQ.",
        table_select: "మీ టేబుల్ సంఖ్యను నిర్ధారించండి",
        start_ordering: "ఆర్డర్ చేయడం ప్రారంభించండి",
        vip_lounge: "కాక్కలూర్, తిరువళ్లూరు",
        call_waiter: "వెయిటర్‌ను పిలవండి",
        request_bill: "బిల్ అడగండి",
        track_order: "ఆర్డర్ ట్రాక్",
        share: "షేర్ చేయండి",
        todays_special: "ఎలైట్ చెఫ్ స్పెషల్స్",
        todays_special_desc: "సిగ్నేచర్ బిర్యానీ, తందూరి & చెట్టినాడ్ వంటకాలు",
        explore_categories: "మెనూ విభాగాలు",
        sort_by: "క్రమబద్ధీకరించు:",
        cart_title: "మీ ఆర్డర్ బాస్కెట్",
        checkout: "చెక్‌అవుట్ చేయండి",
        checkout_title: "చెల్లింపు వివరాలు",
        tracker_title: "లైవ్ కిచెన్ ప్రోగ్రెస్",
        stage_1: "దశ 1: ఆర్డర్ పంపబడింది",
        stage_2: "దశ 2: వంట తయారీ",
        stage_3: "దశ 3: ప్లేటింగ్",
        stage_4: "దశ 4: టేబుల్‌కి సిద్ధం",
        call_waiter_title: "వెయిటర్‌ను పిలవండి",
        request_bill_title: "తుది బిల్ అడగండి",
        combo_badge: "ఎలైట్ కాంబో సూచన",
        combo_title: "మీ భోజనాన్ని పూర్తి చేయండి!",
        skip_combo: "దాటవేయి",
        add_combo: "+ కాంబో జోడించు",
        invoice_title: "టాక్స్ ఇన్వాయిస్ రసీదు",
        order_ref: "ఆర్డర్ నంబర్",
        table_no: "టేబుల్ సంఖ్య",
        date_time: "తేదీ & సమయం",
        subtotal: "సబ్‌టోటల్",
        gst: "జీఎస్టీ (5%)",
        service_charge: "సర్వీస్ ఛార్జ్ (2.5%)",
        discount: "డిస్కౌంట్",
        grand_total: "మొత్తం చెల్లింపు"
    },
    kn: {
        welcome_title: "ಎಲೈಟ್ ರೆಸ್ಟೋರೆಂಟ್‌ಗೆ ಸುಸ್ವಾಗತ",
        welcome_subtitle: "ಕಕ್ಕಲೂರು, ತಿರುವಳ್ಳೂರಿನಲ್ಲಿ ಅಧಿಕೃತ ದಮ್ ಬಿರಿಯಾನಿ, ಚೆಟ್ಟಿನಾಡ್, ಚೈನೀಸ್ ಮತ್ತು ತಂದೂರಿ BBQ.",
        table_select: "ನಿಮ್ಮ ಟೇಬಲ್ ಸಂಖ್ಯೆಯನ್ನು ಖಚಿತಪಡಿಸಿ",
        start_ordering: "ಆರ್ಡರ್ ಪ್ರಾರಂಭಿಸಿ",
        vip_lounge: "ಕಕ್ಕಲೂರು, ತಿರುವಳ್ಳೂರು",
        call_waiter: "ವೇಟರ್ ಕರೆಸಿ",
        request_bill: "ಬಿಲ್ ಕೇಳಿ",
        track_order: "ಆರ್ಡರ್ ಟ್ರ್ಯಾಕ್",
        share: "ಹಂಚಿಕೊಳ್ಳಿ",
        todays_special: "ಎಲೈಟ್ ಷೆಫ್ ಸ್ಪೆಷಲ್ಸ್",
        todays_special_desc: "ವಿಶೇಷ ಬಿರಿಯಾನಿ, ತಂದೂರಿ & ಚೆಟ್ಟಿನಾಡ್ ಖಾದ್ಯಗಳು",
        explore_categories: "ಮೆನು ವಿಭಾಗಗಳು",
        sort_by: "ವಿಂಗಡಿಸಿ:",
        cart_title: "ನಿಮ್ಮ ಆರ್ಡರ್ ಬುಟ್ಟಿ",
        checkout: "ಚೆಕ್‌ಔಟ್ ಮಾಡಿ",
        checkout_title: "ಪಾವತಿ ವಿವರಗಳು",
        tracker_title: "ಲೈವ್ ಕಿಚನ್ ಸ್ಥಿತಿ",
        stage_1: "ಹಂತ 1: ಆರ್ಡರ್ ಸ್ವೀಕರಿಸಲಾಗಿದೆ",
        stage_2: "ಹಂತ 2: ಅಡುಗೆ ಸಿದ್ಧತೆ",
        stage_3: "ಹಂತ 3: ಪ್ಲೇಟಿಂಗ್",
        stage_4: "ಹಂತ 4: ಟೇಬಲ್‌ಗೆ ಸಿದ್ಧ",
        call_waiter_title: "ವೇಟರ್ ಕರೆಸಿ",
        request_bill_title: "ಬಿಲ್ ಕೇಳಿ",
        combo_badge: "ಕಾಂಬೋ ಸಲಹೆ",
        combo_title: "ನಿಮ್ಮ ಊಟವನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ!",
        skip_combo: "ಬಿಡಿ",
        add_combo: "+ ಕಾಂಬೋ ಸೇರಿಸಿ",
        invoice_title: "ಟ್ಯಾಕ್ಸ್ ಇನ್ವಾಯ್ಸ್ ರಶೀದಿ",
        order_ref: "ಆರ್ಡರ್ ಸಂಖ್ಯೆ",
        table_no: "ಟೇಬಲ್ ಸಂಖ್ಯೆ",
        date_time: "ದಿನಾಂಕ & ಸಮಯ",
        subtotal: "ಉಪಮೊತ್ತ",
        gst: "ಜಿಎಸ್ಟಿ (5%)",
        service_charge: "ಸೇವೆ ಶುಲ್ಕ (2.5%)",
        discount: "ರಿಯಾಯಿತಿ",
        grand_total: "ಒಟ್ಟು ಮೊತ್ತ"
    },
    fr: {
        welcome_title: "Bienvenue à Elite Restaurant",
        welcome_subtitle: "Biriyani authentique, currys Chettinad, cuisine chinoise et grillades Tandoori BBQ à Kakkalur.",
        table_select: "Confirmez votre numéro de table",
        start_ordering: "COMMENCER LA COMMANDE",
        vip_lounge: "Kakkalur, Thiruvallur",
        call_waiter: "Serveur",
        request_bill: "Addition",
        track_order: "Suivi",
        share: "Partager",
        todays_special: "Spécialités du Chef",
        todays_special_desc: "Nos incontournables Biriyani, Tandoori et Chettinad",
        explore_categories: "Catégories du Menu",
        sort_by: "Trier par:",
        cart_title: "Votre Panier",
        checkout: "Passer à la caisse",
        checkout_title: "Paiement",
        tracker_title: "Suivi Cuisine en Direct",
        stage_1: "Étape 1: Commande envoyée",
        stage_2: "Étape 2: Préparation & Tandoor",
        stage_3: "Étape 3: Dressage",
        stage_4: "Étape 4: Prêt à servir",
        call_waiter_title: "Appeler votre serveur",
        request_bill_title: "Demander l'addition",
        combo_badge: "SUGGESTION DU CHEF",
        combo_title: "Complétez votre repas !",
        skip_combo: "Ignorer",
        add_combo: "+ Ajouter le Duo",
        invoice_title: "FACTURE FISCALE",
        order_ref: "RÉF COMMANDE",
        table_no: "TABLE N°",
        date_time: "DATE ET HEURE",
        subtotal: "Sous-total",
        gst: "TVA (5%)",
        service_charge: "Service (2.5%)",
        discount: "Remise",
        grand_total: "Total à payer"
    },
    de: {
        welcome_title: "Willkommen im Elite Restaurant",
        welcome_subtitle: "Authentisches Biriyani, würziges Chettinad, chinesische Vorspeisen & Tandoori BBQ in Kakkalur.",
        table_select: "Tischnummer bestätigen",
        start_ordering: "BESTELLUNG STARTEN",
        vip_lounge: "Kakkalur, Thiruvallur",
        call_waiter: "Kellner",
        request_bill: "Rechnung",
        track_order: "Bestellstatus",
        share: "Teilen",
        todays_special: "Empfehlungen des Chefs",
        todays_special_desc: "Beliebte Biriyani-, Tandoori- & Chettinad-Klassiker",
        explore_categories: "Kategorien",
        sort_by: "Sortieren nach:",
        cart_title: "Ihr Warenkorb",
        checkout: "Zur Kasse",
        checkout_title: "Kasse",
        tracker_title: "Live-Küchenstatus",
        stage_1: "Schritt 1: Bestellung gesendet",
        stage_2: "Schritt 2: Zubereitung",
        stage_3: "Schritt 3: Anrichten",
        stage_4: "Schritt 4: Servierbereit",
        call_waiter_title: "Kellner rufen",
        request_bill_title: "Rechnung anfordern",
        combo_badge: "KOMBO-EMPFEHLUNG",
        combo_title: "Mahlzeit vervollständigen!",
        skip_combo: "Überspringen",
        add_combo: "+ Kombo hinzufügen",
        invoice_title: "STEUERRECHNUNG",
        order_ref: "BESTELL-NR.",
        table_no: "TISCH-NR.",
        date_time: "DATUM & ZEIT",
        subtotal: "Zwischensumme",
        gst: "MwSt. (5%)",
        service_charge: "Servicegebühr (2.5%)",
        discount: "Rabatt",
        grand_total: "Gesamtbetrag"
    },
    es: {
        welcome_title: "Bienvenido a Elite Restaurant",
        welcome_subtitle: "Auténtico Biriyani, Chettinad picante, cocina china y barbacoa Tandoori en Kakkalur.",
        table_select: "Confirme su número de mesa",
        start_ordering: "COMENZAR PEDIDO",
        vip_lounge: "Kakkalur, Thiruvallur",
        call_waiter: "Mesero",
        request_bill: "Cuenta",
        track_order: "Seguir Pedido",
        share: "Compartir",
        todays_special: "Especiales del Chef",
        todays_special_desc: "Favoritos de Biriyani, Tandoori y Chettinad",
        explore_categories: "Categorías",
        sort_by: "Ordenar por:",
        cart_title: "Su Pedido",
        checkout: "Pagar",
        checkout_title: "Finalizar Compra",
        tracker_title: "Progreso en Cocina",
        stage_1: "Paso 1: Pedido recibido",
        stage_2: "Paso 2: Preparación",
        stage_3: "Paso 3: Emplatado",
        stage_4: "Paso 4: Listo para servir",
        call_waiter_title: "Llamar al Mesero",
        request_bill_title: "Solicitar Cuenta",
        combo_badge: "SUGERENCIA DEL CHEF",
        combo_title: "¡Completa tu comida!",
        skip_combo: "Omitir",
        add_combo: "+ Agregar Combo",
        invoice_title: "RECIBO FISCAL",
        order_ref: "REF. PEDIDO",
        table_no: "N° DE MESA",
        date_time: "FECHA Y HORA",
        subtotal: "Subtotal",
        gst: "Impuesto (5%)",
        service_charge: "Servicio (2.5%)",
        discount: "Descuento",
        grand_total: "Total"
    },
    ja: {
        welcome_title: "エリートレストランへようこそ",
        welcome_subtitle: "カッカルール・ティルヴァッルールで味わう本格ビリヤニ、チェッティナード、中華、タンドリーBBQ。",
        table_select: "テーブル番号をご確認ください",
        start_ordering: "注文を開始する",
        vip_lounge: "カッカルール、ティルヴァッルール",
        call_waiter: "店員を呼ぶ",
        request_bill: "お会計",
        track_order: "調理状況",
        share: "共有",
        todays_special: "シェフおすすめ料理",
        todays_special_desc: "人気のビリヤニ＆炭火タンドリーBBQ",
        explore_categories: "カテゴリー",
        sort_by: "並び替え:",
        cart_title: "ご注文バスケット",
        checkout: "レジに進む",
        checkout_title: "お会計",
        tracker_title: "キッチン調理状況",
        stage_1: "ステップ 1: 注文受付",
        stage_2: "ステップ 2: 調理・タンドール",
        stage_3: "ステップ 3: 盛り付け",
        stage_4: "ステップ 4: お届け準備完了",
        call_waiter_title: "スタッフ呼び出し",
        request_bill_title: "お会計のお願い",
        combo_badge: "おすすめコンボ",
        combo_title: "ご一緒にいかがですか？",
        skip_combo: "スキップ",
        add_combo: "+ コンボを追加",
        invoice_title: "領収書",
        order_ref: "注文番号",
        table_no: "テーブル番号",
        date_time: "日時",
        subtotal: "小計",
        gst: "消費税 (5%)",
        service_charge: "サービス料 (2.5%)",
        discount: "割引",
        grand_total: "合計金額"
    },
    zh: {
        welcome_title: "欢迎光临 Elite Restaurant",
        welcome_subtitle: "地道印式香饭、切蒂纳德风味、中式炒菜与炭火烤肉 — 卡卡卢尔，蒂鲁瓦卢尔。",
        table_select: "请确认您的桌号",
        start_ordering: "立即开始点餐",
        vip_lounge: "卡卡卢尔，蒂鲁瓦卢尔",
        call_waiter: "呼叫服务员",
        request_bill: "申请结账",
        track_order: "查看进度",
        share: "分享菜单",
        todays_special: "主厨招牌推荐",
        todays_special_desc: "招牌焖饭、炭火烤鸡与切蒂纳德风味",
        explore_categories: "浏览菜单分类",
        sort_by: "排序:",
        cart_title: "您的购物车",
        checkout: "去结账",
        checkout_title: "结账确认",
        tracker_title: "厨房实时进度",
        stage_1: "第1阶段: 已接单",
        stage_2: "第2阶段: 烹饪与烧烤中",
        stage_3: "第3阶段: 装盘中",
        stage_4: "第4阶段: 准备上菜",
        call_waiter_title: "呼叫服务员",
        request_bill_title: "索取最终账单",
        combo_badge: "超值搭配推荐",
        combo_title: "完美搭配您的主食！",
        skip_combo: "跳过",
        add_combo: "+ 加入搭配",
        invoice_title: "电子结账单",
        order_ref: "订单号",
        table_no: "桌号",
        date_time: "日期与时间",
        subtotal: "小计",
        gst: "税费 (5%)",
        service_charge: "服务费 (2.5%)",
        discount: "优惠",
        grand_total: "应付总额"
    }
};

// INITIALIZATION & EVENT LISTENERS
document.addEventListener('DOMContentLoaded', () => {
    initTableNumber();
    initSplash();
    initTheme();
    setupSearchListeners();
    applyLanguage(state.activeLanguage);
    updateCartUI();
    updateFavBadge();
    setupBackdropAndEscHandlers();
});

function setupBackdropAndEscHandlers() {
    const backdropClosers = {
        'cart-drawer': closeCartDrawer,
        'food-detail-modal': closeFoodDetail,
        'language-modal': closeLanguageModal,
        'call-waiter-modal': closeCallWaiterModal,
        'request-bill-modal': closeRequestBillModal,
        'invoice-modal': closeInvoiceModal
    };

    Object.entries(backdropClosers).forEach(([id, fn]) => {
        const el = document.getElementById(id);
        if (el) {
            el.addEventListener('click', (e) => {
                if (e.target === el) fn();
            });
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeCartDrawer();
            closeFoodDetail();
            closeLanguageModal();
            closeCallWaiterModal();
            closeRequestBillModal();
            closeInvoiceModal();
            closeLightbox();
        }
    });
}

// NAVIGATION HELPER
function navigateTo(section) {
    if (section === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        resetAllFilters();
    }
}

// DYNAMIC TABLE NUMBER SELECTION & PERSISTENCE ENGINE
function initTableNumber() {
    const urlParams = new URLSearchParams(window.location.search);
    const paramTable = urlParams.get('table') || urlParams.get('table_id') || urlParams.get('t') || urlParams.get('tbl');

    if (paramTable) {
        const lower = paramTable.toLowerCase();
        state.tableNumber = lower.includes('table') || lower.includes('vip') || lower.includes('ac')
            ? paramTable
            : `Table ${paramTable}`;
        localStorage.setItem('elite_table_number', state.tableNumber);
        localStorage.setItem('ag_table_number', state.tableNumber);
    } else {
        const savedTable = localStorage.getItem('elite_table_number') || localStorage.getItem('ag_table_number');
        state.tableNumber = savedTable || null;
    }

    syncTableNumberDOM();

    const welcomeInput = document.getElementById('welcome-table-num');
    if (welcomeInput) {
        welcomeInput.addEventListener('change', (e) => updateTableNumber(e.target.value));
    }
    const custInput = document.getElementById('cust-table');
    if (custInput) {
        custInput.addEventListener('change', (e) => updateTableNumber(e.target.value));
    }
}

function updateTableNumber(val) {
    if (!val || !val.trim()) return;
    const clean = val.trim();
    const lower = clean.toLowerCase();
    const formatted = lower.includes('table') || lower.includes('vip') || lower.includes('ac')
        ? clean
        : `Table ${clean}`;
    state.tableNumber = formatted;
    localStorage.setItem('elite_table_number', formatted);
    localStorage.setItem('ag_table_number', formatted);
    syncTableNumberDOM();
}

function syncTableNumberDOM() {
    const displayTable = state.tableNumber || "Select Table";

    const headerEl = document.getElementById('header-table-num');
    if (headerEl) headerEl.innerText = displayTable;

    const bannerBtn = document.getElementById('banner-table-btn');
    if (bannerBtn) bannerBtn.innerText = state.tableNumber ? state.tableNumber : 'Select Table';

    const welcomeLabel = document.getElementById('welcome-table-num-label');
    if (welcomeLabel) welcomeLabel.innerText = displayTable;

    const welcomeInput = document.getElementById('welcome-table-num');
    if (welcomeInput && state.tableNumber) welcomeInput.value = state.tableNumber;

    const custInput = document.getElementById('cust-table');
    if (custInput && state.tableNumber) custInput.value = state.tableNumber;

    const successTable = document.getElementById('success-table');
    if (successTable) successTable.innerText = displayTable;

    const invTable = document.getElementById('inv-table-num');
    if (invTable) invTable.innerText = displayTable;

    const trackTable = document.getElementById('tracking-table-label');
    if (trackTable) trackTable.innerText = displayTable;

    const billModalTable = document.getElementById('bill-modal-table');
    if (billModalTable) billModalTable.innerText = displayTable;
}

function openTableSelectModal() {
    const modal = document.getElementById('table-select-modal');
    if (modal) {
        modal.classList.remove('hidden');
        setTimeout(() => modal.classList.remove('opacity-0'), 50);
    }
}

function closeTableSelectModal() {
    const modal = document.getElementById('table-select-modal');
    if (modal) {
        modal.classList.add('opacity-0');
        setTimeout(() => modal.classList.add('hidden'), 300);
    }
}

function quickSelectTable(numStr) {
    const input = document.getElementById('modal-table-input');
    if (input) input.value = numStr;
    confirmModalTable();
}

function confirmModalTable() {
    const input = document.getElementById('modal-table-input');
    const val = input ? input.value.trim() : '';
    if (!val && !state.tableNumber) {
        showToast('Please specify a Table Number!');
        return;
    }

    const tableToSet = val || state.tableNumber || 'Table 5';
    updateTableNumber(tableToSet);
    closeTableSelectModal();
    showToast(`Dining Table Locked: ${state.tableNumber}`);

    if (state.currentView === 'welcome') {
        enterMainApp();
    }
}

function enterMainApp() {
    const welcome = document.getElementById('welcome-screen');
    const app = document.getElementById('app-container');
    if (welcome && !welcome.classList.contains('hidden')) {
        welcome.classList.add('opacity-0');
        setTimeout(() => {
            welcome.classList.add('hidden');
            if (app) app.classList.remove('hidden');
            state.currentView = 'home';
        }, 450);
    } else if (app) {
        app.classList.remove('hidden');
        state.currentView = 'home';
    }
}

// SPLASH SCREEN TIMER
function initSplash() {
    const splash = document.getElementById('splash-screen');
    const welcome = document.getElementById('welcome-screen');
    const progress = document.getElementById('splash-progress');
    const skipBtn = document.getElementById('skip-splash-btn');

    let width = 0;
    const interval = setInterval(() => {
        width += 25;
        if (progress) progress.style.width = width + '%';
        if (width >= 100) {
            clearInterval(interval);
            finishSplash();
        }
    }, 280);

    if (skipBtn) {
        skipBtn.addEventListener('click', () => {
            clearInterval(interval);
            finishSplash();
        });
    }

    function finishSplash() {
        if (splash) {
            splash.classList.add('opacity-0');
            setTimeout(() => {
                splash.classList.add('hidden');
                if (welcome) {
                    welcome.classList.remove('hidden');
                    setTimeout(() => welcome.classList.remove('opacity-0'), 50);
                }
            }, 600);
        }
    }

    document.getElementById('start-ordering-btn')?.addEventListener('click', () => {
        const inputVal = document.getElementById('welcome-table-num')?.value;
        if (inputVal && inputVal.trim()) {
            updateTableNumber(inputVal);
        } else if (!state.tableNumber) {
            openTableSelectModal();
            return;
        }

        enterMainApp();
    });
}

// THEME TOGGLE
function initTheme() {
    const icon = document.getElementById('theme-icon');
    if (state.theme === 'light') {
        document.documentElement.classList.add('light');
        if (icon) icon.className = 'fa-solid fa-sun text-lime-500';
    } else {
        document.documentElement.classList.remove('light');
        if (icon) icon.className = 'fa-solid fa-moon text-gray-300';
    }
}

function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('elite_theme', state.theme);
    const icon = document.getElementById('theme-icon');
    if (state.theme === 'light') {
        document.documentElement.classList.add('light');
        if (icon) icon.className = 'fa-solid fa-sun text-lime-600';
        showToast('Light Mode Activated');
    } else {
        document.documentElement.classList.remove('light');
        if (icon) icon.className = 'fa-solid fa-moon text-gray-300';
        showToast('Charcoal Dark Mode Activated');
    }
}

// CATEGORIES TABS RENDERER
const categoriesList = [
    "All",
    "Biriyani",
    "Kabab & BBQ",
    "Non-Veg Starters",
    "Veg Starters",
    "Indian Gravy",
    "Rolls & Breads",
    "Soups"
];

function renderCategories() {
    const container = document.getElementById('categories-tabs');
    if (!container) return;

    const lang = state.activeLanguage;
    const catMap = categoryTranslations[lang] || categoryTranslations['en'];

    container.innerHTML = categoriesList.map(cat => {
        const label = catMap[cat] || cat;
        const isActive = state.activeCategory === cat;
        return `
        <button onclick="selectCategory('${cat}')" class="category-btn px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition border ${
            isActive
            ? 'bg-gradient-to-r from-lime-500 to-lime-400 text-charcoal-950 border-lime-300 font-bold shadow-md shadow-lime-500/20'
            : 'bg-charcoal-800/90 text-gray-300 border-charcoal-600 hover:border-lime-400/50 hover:text-white'
        }">
            ${getCategoryIcon(cat, isActive)} ${label}
        </button>
        `;
    }).join('');
}

function getCategoryIcon(cat, isActive) {
    const iconColor = isActive ? 'text-charcoal-950' : 'text-lime-400';
    switch (cat) {
        case 'Biriyani': return `<i class="fa-solid fa-bowl-rice ${iconColor}"></i>`;
        case 'Kabab & BBQ': return `<i class="fa-solid fa-fire-flame-curved ${iconColor}"></i>`;
        case 'Non-Veg Starters': return `<i class="fa-solid fa-drumstick-bite ${iconColor}"></i>`;
        case 'Veg Starters': return `<i class="fa-solid fa-leaf ${isActive ? 'text-charcoal-950' : 'text-emerald-400'}"></i>`;
        case 'Indian Gravy': return `<i class="fa-solid fa-pepper-hot ${isActive ? 'text-charcoal-950' : 'text-amber-400'}"></i>`;
        case 'Rolls & Breads': return `<i class="fa-solid fa-bread-slice ${iconColor}"></i>`;
        case 'Soups': return `<i class="fa-solid fa-mug-hot ${iconColor}"></i>`;
        default: return `<i class="fa-solid fa-utensils ${iconColor}"></i>`;
    }
}

function selectCategory(cat) {
    state.activeCategory = cat;
    updateCategoryHeaderLabel();
    renderCategories();
    renderMenu();
}

function updateCategoryHeaderLabel() {
    const labelEl = document.getElementById('active-category-label');
    if (!labelEl) return;
    const lang = state.activeLanguage;
    const catMap = categoryTranslations[lang] || categoryTranslations['en'];
    const translatedLabel = catMap[state.activeCategory] || state.activeCategory;
    labelEl.innerText = translatedLabel;
}

function resetAllFilters() {
    state.activeCategory = 'All';
    state.dietFilter = 'all';
    state.chefOnly = false;
    state.searchQuery = '';
    const desktopSearch = document.getElementById('desktop-search');
    const mobileSearch = document.getElementById('mobile-search');
    const clearBtn = document.getElementById('clear-search-btn');
    if (desktopSearch) desktopSearch.value = '';
    if (mobileSearch) mobileSearch.value = '';
    if (clearBtn) clearBtn.classList.add('hidden');
    setDietFilter('all');
    const chefBtn = document.getElementById('filter-chef');
    if (chefBtn) chefBtn.className = 'px-3 py-1.5 rounded-xl border border-charcoal-600 bg-charcoal-800 text-lime-300 hover:border-lime-400/50 transition';
    updateCategoryHeaderLabel();
    renderCategories();
    renderMenu();
}

// MENU CARDS RENDERER
function renderMenu() {
    const grid = document.getElementById('menu-grid');
    const emptyState = document.getElementById('empty-menu-state');
    if (!grid) return;

    const lang = state.activeLanguage;
    const translationsForLang = itemTranslations[lang] || {};

    let filtered = eliteRestaurantMenu.filter(item => {
        if (state.activeCategory === 'Favorites') {
            if (!state.favorites.includes(item.id)) return false;
        } else if (state.activeCategory !== 'All' && item.category !== state.activeCategory) {
            return false;
        }

        if (state.dietFilter === 'veg' && !item.isVeg) return false;
        if (state.dietFilter === 'nonveg' && item.isVeg) return false;
        if (state.chefOnly && !item.isChefSpecial) return false;

        if (state.searchQuery.trim() !== '') {
            const q = state.searchQuery.toLowerCase();
            const localizedName = translationsForLang[item.id]?.name || item.name;
            const localizedDesc = translationsForLang[item.id]?.description || item.description;

            const matchName = localizedName.toLowerCase().includes(q) || item.name.toLowerCase().includes(q);
            const matchDesc = localizedDesc.toLowerCase().includes(q) || item.description.toLowerCase().includes(q);
            const matchCat = item.category.toLowerCase().includes(q);
            if (!matchName && !matchDesc && !matchCat) return false;
        }

        return true;
    });

    if (state.sortBy === 'price-low') filtered.sort((a, b) => a.price - b.price);
    if (state.sortBy === 'price-high') filtered.sort((a, b) => b.price - a.price);
    if (state.sortBy === 'rating') filtered.sort((a, b) => b.rating - a.rating);
    if (state.sortBy === 'prep-time') filtered.sort((a, b) => parseInt(a.prepTime) - parseInt(b.prepTime));

    if (filtered.length === 0) {
        grid.innerHTML = '';
        if (emptyState) emptyState.classList.remove('hidden');
        return;
    } else {
        if (emptyState) emptyState.classList.add('hidden');
    }

    grid.innerHTML = filtered.map(item => {
        const isFav = state.favorites.includes(item.id);
        const inCartItem = state.cart.find(c => c.foodId === item.id);
        const cartQty = inCartItem ? inCartItem.qty : 0;

        const displayName = translationsForLang[item.id]?.name || item.name;
        const displayDesc = translationsForLang[item.id]?.description || item.description;

        return `
        <div class="food-card glass-card-hover group rounded-3xl bg-charcoal-800/85 border border-charcoal-700 hover:border-lime-400/50 overflow-hidden shadow-xl flex flex-col justify-between">
            <div class="relative h-48 w-full overflow-hidden bg-charcoal-950 cursor-pointer" onclick="openFoodDetail('${item.id}')">
                <img src="${item.image}" alt="${displayName}" loading="lazy" class="food-img-zoom w-full h-full object-cover">
                <div class="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-transparent to-transparent opacity-85"></div>
                
                <div class="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-charcoal-950/90 border border-charcoal-600 backdrop-blur-md">
                    ${item.isVeg
                        ? '<span class="w-3 h-3 border border-emerald-400 p-0.5 flex items-center justify-center"><span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span></span>'
                        : '<span class="w-3 h-3 border border-rose-500 p-0.5 flex items-center justify-center"><span class="w-0 h-0 border-l-[3px] border-r-[3px] border-b-[5px] border-l-transparent border-r-transparent border-b-rose-500"></span></span>'
                    }
                    <span class="text-[10px] font-bold text-gray-200">${item.isVeg ? 'VEG' : 'NON-VEG'}</span>
                </div>

                <button onclick="event.stopPropagation(); toggleFavorite('${item.id}')" aria-label="Favorite" class="absolute top-3 right-3 w-8 h-8 rounded-full bg-charcoal-950/80 hover:bg-charcoal-950 text-gray-300 hover:text-rose-500 backdrop-blur-md flex items-center justify-center transition">
                    <i class="${isFav ? 'fa-solid text-rose-500' : 'fa-regular'} fa-heart text-sm"></i>
                </button>

                ${item.isChefSpecial ? `
                    <div class="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-full bg-lime-400/20 border border-lime-400/45 text-lime-300 text-[10px] font-bold flex items-center gap-1 backdrop-blur-md">
                        <i class="fa-solid fa-award"></i> ELITE SPECIAL
                    </div>
                ` : ''}
            </div>

            <div class="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div class="space-y-1.5 cursor-pointer" onclick="openFoodDetail('${item.id}')">
                    <div class="flex items-start justify-between gap-2">
                        <h3 class="font-display text-base sm:text-lg font-bold text-white group-hover:text-lime-400 transition leading-snug tracking-wide line-clamp-2">${displayName}</h3>
                    </div>
                    <p class="text-xs text-gray-400 line-clamp-2 leading-relaxed">${displayDesc}</p>
                </div>

                <div class="flex items-center gap-3 text-[11px] text-gray-400 pt-1">
                    <span class="flex items-center gap-1"><i class="fa-solid fa-clock text-lime-400"></i> ${item.prepTime}</span>
                    <span>•</span>
                    <span class="flex items-center gap-1"><i class="fa-solid fa-fire text-amber-400"></i> ${item.calories}</span>
                    <span>•</span>
                    <span class="flex items-center gap-1 text-amber-400 font-semibold"><i class="fa-solid fa-star"></i> ${item.rating}</span>
                </div>

                <div class="pt-3 border-t border-charcoal-700 flex items-center justify-between gap-2">
                    <div class="text-lg font-extrabold text-lime-400">₹${item.price.toLocaleString('en-IN')}</div>
                    
                    ${cartQty > 0 ? `
                        <div class="flex items-center border border-lime-400 rounded-xl bg-charcoal-900 p-0.5">
                            <button onclick="updateCartQty('${item.id}', ${cartQty - 1})" class="w-7 h-7 rounded-lg hover:bg-lime-400/20 text-lime-400 font-bold flex items-center justify-center">-</button>
                            <span class="w-7 text-center text-xs font-bold text-white">${cartQty}</span>
                            <button onclick="updateCartQty('${item.id}', ${cartQty + 1})" class="w-7 h-7 rounded-lg hover:bg-lime-400/20 text-lime-400 font-bold flex items-center justify-center">+</button>
                        </div>
                    ` : `
                        <button onclick="addToCart('${item.id}')" class="px-4 py-2 rounded-xl bg-lime-400 hover:bg-lime-300 text-charcoal-950 font-extrabold text-xs shadow-md shadow-lime-500/15 transition flex items-center gap-1.5">
                            <i class="fa-solid fa-plus"></i> Add
                        </button>
                    `}
                </div>
            </div>
        </div>
        `;
    }).join('');
}

// TODAY'S SPECIAL CAROUSEL
function renderCarousel() {
    const container = document.getElementById('special-carousel');
    if (!container) return;

    const lang = state.activeLanguage;
    const translationsForLang = itemTranslations[lang] || {};
    const specials = eliteRestaurantMenu.filter(i => i.isChefSpecial);

    container.innerHTML = specials.map(item => {
        const displayName = translationsForLang[item.id]?.name || item.name;
        const displayDesc = translationsForLang[item.id]?.description || item.description;

        return `
        <div onclick="openFoodDetail('${item.id}')" class="shrink-0 w-72 p-4 rounded-3xl bg-charcoal-800/90 border border-lime-500/30 hover:border-lime-400 shadow-xl cursor-pointer transition transform hover:-translate-y-1 space-y-3">
            <div class="relative h-36 rounded-2xl overflow-hidden">
                <img src="${item.image}" alt="${displayName}" class="w-full h-full object-cover">
                <span class="absolute top-2 left-2 px-2.5 py-0.5 rounded-full bg-black/75 text-lime-300 border border-lime-400/40 text-[10px] font-bold">
                    <i class="fa-solid fa-fire text-lime-400"></i> ${item.category}
                </span>
            </div>
            <div>
                <h4 class="font-display text-sm font-bold text-white line-clamp-1 tracking-wide">${displayName}</h4>
                <p class="text-xs text-gray-400 line-clamp-1">${displayDesc}</p>
            </div>
            <div class="flex items-center justify-between text-xs pt-1">
                <span class="font-extrabold text-lime-400 text-sm">₹${item.price.toLocaleString('en-IN')}</span>
                <button onclick="event.stopPropagation(); addToCart('${item.id}')" class="px-3 py-1 rounded-lg bg-lime-400 hover:bg-lime-300 text-charcoal-950 font-extrabold text-[11px] transition">Order Now</button>
            </div>
        </div>
        `;
    }).join('');
}

function scrollCarousel(id, direction) {
    const el = document.getElementById(id);
    if (el) el.scrollBy({ left: direction * 300, behavior: 'smooth' });
}

// SEARCH LISTENERS
function setupSearchListeners() {
    const desktopSearch = document.getElementById('desktop-search');
    const mobileSearch = document.getElementById('mobile-search');
    const clearBtn = document.getElementById('clear-search-btn');

    const handleSearch = (e) => {
        state.searchQuery = e.target.value;
        if (desktopSearch && desktopSearch.value !== state.searchQuery) desktopSearch.value = state.searchQuery;
        if (mobileSearch && mobileSearch.value !== state.searchQuery) mobileSearch.value = state.searchQuery;
        if (clearBtn) {
            if (state.searchQuery) clearBtn.classList.remove('hidden');
            else clearBtn.classList.add('hidden');
        }
        renderMenu();
    };

    if (desktopSearch) desktopSearch.addEventListener('input', handleSearch);
    if (mobileSearch) mobileSearch.addEventListener('input', handleSearch);
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            state.searchQuery = '';
            if (desktopSearch) desktopSearch.value = '';
            if (mobileSearch) mobileSearch.value = '';
            clearBtn.classList.add('hidden');
            renderMenu();
        });
    }
}

// DIETARY, CHEF & FAVORITE FILTERS
function setDietFilter(filter) {
    state.dietFilter = filter;
    if (state.activeCategory === 'Favorites') {
        state.activeCategory = 'All';
        updateCategoryHeaderLabel();
        renderCategories();
    }
    ['all', 'veg', 'nonveg'].forEach(f => {
        const btn = document.getElementById(`filter-${f}`);
        if (btn) {
            if (f === filter) {
                btn.className = 'px-3 py-1.5 rounded-xl border border-lime-400 bg-lime-400/20 text-lime-300 font-semibold transition';
            } else {
                btn.className = 'px-3 py-1.5 rounded-xl border border-charcoal-600 bg-charcoal-800 text-gray-300 hover:border-lime-400/50 transition';
            }
        }
    });
    renderMenu();
}

function toggleChefFilter() {
    state.chefOnly = !state.chefOnly;
    const btn = document.getElementById('filter-chef');
    if (btn) {
        if (state.chefOnly) btn.className = 'px-3 py-1.5 rounded-xl border border-lime-400 bg-lime-400/20 text-lime-300 font-bold transition';
        else btn.className = 'px-3 py-1.5 rounded-xl border border-charcoal-600 bg-charcoal-800 text-lime-300 hover:border-lime-400/50 transition';
    }
    renderMenu();
}

function filterFavorites() {
    if (state.favorites.length === 0) {
        showToast('No saved dishes yet! Tap the heart icon on any dish.');
        return;
    }
    state.activeCategory = 'Favorites';
    updateCategoryHeaderLabel();
    renderCategories();
    renderMenu();
}

function updateFavBadge() {
    const badge = document.getElementById('fav-count-badge');
    if (!badge) return;
    if (state.favorites.length > 0) {
        badge.innerText = state.favorites.length;
        badge.classList.remove('hidden');
    } else {
        badge.classList.add('hidden');
    }
}

function toggleFavorite(id) {
    const idx = state.favorites.indexOf(id);
    if (idx > -1) {
        state.favorites.splice(idx, 1);
        showToast('Removed from Favorites');
    } else {
        state.favorites.push(id);
        showToast('Added to Favorites ❤️');
    }
    localStorage.setItem('elite_favorites', JSON.stringify(state.favorites));
    updateFavBadge();
    renderMenu();
}

// CART MANAGEMENT & ELITE SMART UPSELL ENGINE
function addToCart(foodId, qtyToAdd = 1, skipComboCheck = false) {
    const food = eliteRestaurantMenu.find(m => m.id === foodId);
    if (!food) return;

    const existing = state.cart.find(c => c.foodId === foodId);
    if (existing) {
        existing.qty += qtyToAdd;
    } else {
        state.cart.push({ foodId, qty: qtyToAdd });
    }
    updateCartUI();
    renderMenu();
    showToast(`${food.name} added to order`);

    // Exact Smart Upsell Rules:
    // 1. Any Biriyani -> suggest Chilly Chicken (₹190) or Tandoori Chicken (Half) (₹250)
    // 2. Any Indian Gravy -> suggest Butter Naan (₹50) or Garlic Naan (₹60)
    if (!skipComboCheck) {
        if (food.category === "Biriyani" || food.category === "Indian Gravy") {
            triggerComboPairing(food);
        }
    }
}

function triggerComboPairing(mainFood, selectedOptionIndex = 0) {
    let options = [];
    let subtitle = "Pair your main dish with a crowd-favorite side.";

    if (mainFood.category === "Biriyani") {
        options = [
            eliteRestaurantMenu.find(m => m.id === "chilly_chicken"),
            eliteRestaurantMenu.find(m => m.id === "tandoori_chicken_half")
        ].filter(Boolean);
        subtitle = "Customers ordering Biriyani love pairing it with Chilly Chicken or Tandoori Chicken!";
    } else if (mainFood.category === "Indian Gravy") {
        options = [
            eliteRestaurantMenu.find(m => m.id === "butter_naan"),
            eliteRestaurantMenu.find(m => m.id === "garlic_naan")
        ].filter(Boolean);
        subtitle = "Complete your Chettinad gravy with freshly baked Tandoori Naan!";
    }

    if (options.length === 0) return;

    const pairFood = options[selectedOptionIndex] || options[0];
    state.activeComboPair = { mainFood, pairFood, options, selectedOptionIndex };

    const lang = state.activeLanguage;
    const translationsForLang = itemTranslations[lang] || {};

    const mainName = translationsForLang[mainFood.id]?.name || mainFood.name;
    const pairName = translationsForLang[pairFood.id]?.name || pairFood.name;
    const pairDesc = translationsForLang[pairFood.id]?.description || pairFood.description;

    const comboTotal = mainFood.price + pairFood.price;

    const subtitleEl = document.getElementById('combo-subtitle');
    if (subtitleEl) subtitleEl.innerText = subtitle;

    document.getElementById('combo-main-name').innerText = mainName;
    document.getElementById('combo-main-price').innerText = `₹${mainFood.price.toLocaleString('en-IN')}`;
    document.getElementById('combo-pair-img').src = pairFood.image;
    document.getElementById('combo-pair-name').innerText = pairName;
    document.getElementById('combo-pair-desc').innerText = pairDesc;
    document.getElementById('combo-pair-price').innerText = `₹${pairFood.price.toLocaleString('en-IN')}`;
    document.getElementById('combo-total-price').innerText = `₹${comboTotal.toLocaleString('en-IN')}`;

    // Render 2-choice selector buttons inside the combo modal
    const optionsContainer = document.getElementById('combo-pair-options');
    if (optionsContainer) {
        optionsContainer.innerHTML = options.map((opt, idx) => {
            const optName = translationsForLang[opt.id]?.name || opt.name;
            const isSelected = idx === selectedOptionIndex;
            return `
            <button type="button" onclick="selectComboOption(${idx})" class="p-2.5 rounded-xl border text-left transition ${
                isSelected
                ? 'bg-lime-400/20 border-lime-400 text-lime-300 font-bold'
                : 'bg-charcoal-800 border-charcoal-600 text-gray-300 hover:border-lime-400/50'
            }">
                <span class="block truncate text-[11px]">${optName}</span>
                <span class="text-xs font-extrabold ${isSelected ? 'text-lime-400' : 'text-gray-200'}">₹${opt.price}</span>
            </button>
            `;
        }).join('');
    }

    const modal = document.getElementById('combo-pairing-modal');
    if (modal) {
        modal.classList.remove('hidden');
        setTimeout(() => modal.classList.remove('opacity-0'), 50);
    }
}

function selectComboOption(idx) {
    if (state.activeComboPair && state.activeComboPair.mainFood) {
        triggerComboPairing(state.activeComboPair.mainFood, idx);
    }
}

function acceptComboPairing() {
    if (state.activeComboPair && state.activeComboPair.pairFood) {
        const pair = state.activeComboPair.pairFood;
        addToCart(pair.id, 1, true);
        showToast(`Added ${pair.name} (₹${pair.price}) to your order!`);
    }
    closeComboModal();
}

function closeComboModal() {
    state.activeComboPair = null;
    const modal = document.getElementById('combo-pairing-modal');
    if (modal) {
        modal.classList.add('opacity-0');
        setTimeout(() => modal.classList.add('hidden'), 300);
    }
}

function updateCartQty(foodId, newQty) {
    if (newQty <= 0) {
        state.cart = state.cart.filter(c => c.foodId !== foodId);
    } else {
        const item = state.cart.find(c => c.foodId === foodId);
        if (item) item.qty = newQty;
    }
    updateCartUI();
    renderMenu();
}

function updateCartUI() {
    localStorage.setItem('elite_cart', JSON.stringify(state.cart));
    const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const badge = document.getElementById('cart-count-badge');
    if (badge) badge.innerText = totalCount;

    const itemCountEl = document.getElementById('cart-item-count');
    if (itemCountEl) itemCountEl.innerText = totalCount;

    renderCartItems();
    calculateCartTotals();
}

function renderCartItems() {
    const container = document.getElementById('cart-items-container');
    if (!container) return;

    const lang = state.activeLanguage;
    const translationsForLang = itemTranslations[lang] || {};

    if (state.cart.length === 0) {
        container.innerHTML = `
            <div class="py-12 text-center text-gray-500 space-y-3">
                <i class="fa-solid fa-basket-shopping text-4xl text-charcoal-600"></i>
                <p class="text-xs font-semibold text-gray-400">Your Order Basket is Empty</p>
                <button onclick="closeCartDrawer()" class="px-4 py-2 rounded-xl bg-lime-400 text-charcoal-950 font-extrabold text-xs hover:bg-lime-300 transition">Explore Elite Menu</button>
            </div>
        `;
        return;
    }

    container.innerHTML = state.cart.map(c => {
        const food = eliteRestaurantMenu.find(m => m.id === c.foodId);
        if (!food) return '';

        const displayName = translationsForLang[food.id]?.name || food.name;

        return `
        <div class="p-3 rounded-2xl bg-charcoal-800/90 border border-charcoal-700 flex items-center justify-between gap-3">
            <img src="${food.image}" alt="${displayName}" class="w-14 h-14 rounded-xl object-cover shrink-0">
            <div class="flex-1 min-w-0">
                <h4 class="text-xs font-bold text-white truncate">${displayName}</h4>
                <p class="text-[11px] text-lime-400 font-semibold">₹${food.price.toLocaleString('en-IN')} × ${c.qty} = ₹${(food.price * c.qty).toLocaleString('en-IN')}</p>
            </div>
            <div class="flex items-center border border-charcoal-600 rounded-xl bg-charcoal-900 p-0.5 shrink-0">
                <button onclick="updateCartQty('${food.id}', ${c.qty - 1})" class="w-6 h-6 rounded hover:bg-charcoal-700 text-white font-bold flex items-center justify-center text-xs">-</button>
                <span class="w-6 text-center text-xs font-bold text-white">${c.qty}</span>
                <button onclick="updateCartQty('${food.id}', ${c.qty + 1})" class="w-6 h-6 rounded hover:bg-charcoal-700 text-white font-bold flex items-center justify-center text-xs">+</button>
            </div>
        </div>
        `;
    }).join('');
}

function calculateCartTotals() {
    let subtotal = 0;
    state.cart.forEach(c => {
        const food = eliteRestaurantMenu.find(m => m.id === c.foodId);
        if (food) subtotal += food.price * c.qty;
    });

    const gst = Math.round(subtotal * 0.05);
    const service = Math.round(subtotal * 0.025);
    let discount = 0;

    if (state.activeCoupon === 'ELITE10' || state.activeCoupon === 'NEXABITE10') discount = Math.round(subtotal * 0.10);
    if (state.activeCoupon === 'ELITE20' || state.activeCoupon === 'LUXURY20') discount = Math.round(subtotal * 0.20);

    state.discountAmount = discount;
    const grandTotal = Math.max(0, subtotal + gst + service - discount);

    const subEl = document.getElementById('cart-subtotal');
    const gstEl = document.getElementById('cart-gst');
    const srvEl = document.getElementById('cart-service');
    const totEl = document.getElementById('cart-grandtotal');
    const chkEl = document.getElementById('checkout-total-payable');

    if (subEl) subEl.innerText = `₹${subtotal.toLocaleString('en-IN')}`;
    if (gstEl) gstEl.innerText = `₹${gst.toLocaleString('en-IN')}`;
    if (srvEl) srvEl.innerText = `₹${service.toLocaleString('en-IN')}`;
    if (totEl) totEl.innerText = `₹${grandTotal.toLocaleString('en-IN')}`;
    if (chkEl) chkEl.innerText = `₹${grandTotal.toLocaleString('en-IN')}`;

    const discountRow = document.getElementById('discount-row');
    if (discountRow) {
        if (discount > 0) {
            discountRow.classList.remove('hidden');
            document.getElementById('cart-discount').innerText = `-₹${discount.toLocaleString('en-IN')}`;
        } else {
            discountRow.classList.add('hidden');
        }
    }
    return grandTotal;
}

function applyCoupon() {
    const input = document.getElementById('coupon-input');
    const msg = document.getElementById('coupon-msg');
    if (!input || !msg) return;

    const code = input.value.trim().toUpperCase();
    if (['ELITE10', 'ELITE20', 'NEXABITE10', 'LUXURY20'].includes(code)) {
        state.activeCoupon = code;
        msg.innerText = `Coupon ${code} Applied!`;
        msg.className = 'text-[11px] text-lime-400';
        msg.classList.remove('hidden');
        calculateCartTotals();
        showToast(`Promo ${code} Applied!`);
    } else {
        msg.innerText = 'Invalid code. Try ELITE20 or ELITE10';
        msg.className = 'text-[11px] text-rose-400';
        msg.classList.remove('hidden');
    }
}

function openCartDrawer() {
    const drawer = document.getElementById('cart-drawer');
    if (drawer) {
        drawer.classList.remove('hidden');
        setTimeout(() => {
            drawer.classList.remove('opacity-0');
            drawer.firstElementChild.classList.remove('translate-x-full');
        }, 50);
    }
}

function closeCartDrawer() {
    const drawer = document.getElementById('cart-drawer');
    if (drawer) {
        drawer.firstElementChild.classList.add('translate-x-full');
        drawer.classList.add('opacity-0');
        setTimeout(() => drawer.classList.add('hidden'), 300);
    }
}

// FOOD DETAIL MODAL
function openFoodDetail(foodId) {
    const food = eliteRestaurantMenu.find(m => m.id === foodId);
    if (!food) return;

    state.currentDetailFood = food;
    state.detailQty = 1;

    const lang = state.activeLanguage;
    const translationsForLang = itemTranslations[lang] || {};
    const displayName = translationsForLang[food.id]?.name || food.name;
    const displayDesc = translationsForLang[food.id]?.description || food.description;

    document.getElementById('detail-img').src = food.image;
    document.getElementById('detail-title').innerText = displayName;
    document.getElementById('detail-category').innerText = `${food.category} • ${food.isVeg ? 'Veg' : 'Non-Veg'}`;
    document.getElementById('detail-price').innerText = `₹${food.price.toLocaleString('en-IN')}`;
    document.getElementById('detail-rating').innerText = food.rating;
    document.getElementById('detail-desc').innerText = displayDesc;
    document.getElementById('detail-prep').innerText = food.prepTime;
    document.getElementById('detail-cal').innerText = food.calories;
    document.getElementById('detail-spice').innerText = food.spiceLevel === 0 ? 'Mild / None' : food.spiceLevel === 1 ? 'Mild 🌶️' : food.spiceLevel === 2 ? 'Medium 🌶️' : 'Spicy 🌶️🌶️';
    document.getElementById('detail-ingredients').innerText = (food.ingredients || []).join(', ');
    document.getElementById('detail-ai-pairing').innerText = food.aiPairing || 'Pairs wonderfully with Elite Biriyani & Naan.';
    document.getElementById('detail-qty').innerText = '1';

    const addBtn = document.getElementById('detail-add-btn');
    if (addBtn) {
        addBtn.onclick = () => {
            addToCart(food.id, state.detailQty);
            closeFoodDetail();
        };
    }

    const modal = document.getElementById('food-detail-modal');
    if (modal) {
        modal.classList.remove('hidden');
        setTimeout(() => modal.classList.remove('opacity-0'), 50);
    }
}

function closeFoodDetail() {
    const modal = document.getElementById('food-detail-modal');
    if (modal) {
        modal.classList.add('opacity-0');
        setTimeout(() => modal.classList.add('hidden'), 300);
    }
}

function changeDetailQty(delta) {
    state.detailQty = Math.max(1, state.detailQty + delta);
    const el = document.getElementById('detail-qty');
    if (el) el.innerText = state.detailQty;
}

// PAYMENT RADIO HIGHLIGHT HELPER
function selectPaymentOption(labelEl) {
    document.querySelectorAll('.payment-radio').forEach(el => el.classList.remove('active-payment'));
    if (labelEl) labelEl.classList.add('active-payment');
}

// CHECKOUT & PLACE ORDER WITH TABLE CHECK
function proceedToCheckout() {
    if (state.cart.length === 0) {
        showToast('Your Order Basket is Empty!');
        return;
    }
    if (!state.tableNumber) {
        openTableSelectModal();
        return;
    }
    closeCartDrawer();
    syncTableNumberDOM();
    calculateCartTotals();
    const modal = document.getElementById('checkout-modal');
    if (modal) {
        modal.classList.remove('hidden');
        setTimeout(() => modal.classList.remove('opacity-0'), 50);
    }
}

function closeCheckoutModal() {
    const modal = document.getElementById('checkout-modal');
    if (modal) {
        modal.classList.add('opacity-0');
        setTimeout(() => modal.classList.add('hidden'), 300);
    }
}

function handlePlaceOrder(e) {
    e.preventDefault();
    closeCheckoutModal();

    const name = document.getElementById('cust-name').value || 'Valued Guest';
    const table = document.getElementById('cust-table').value || state.tableNumber;
    const notes = document.getElementById('cust-notes')?.value || '';
    const paymentMode = document.querySelector('input[name="payment"]:checked')?.value || 'upi';
    updateTableNumber(table);

    const orderId = `#EL-${Math.floor(10000 + Math.random() * 90000)}`;

    state.activeOrder = {
        id: orderId,
        customerName: name,
        table: state.tableNumber,
        notes,
        paymentMode,
        discountAmount: state.discountAmount || 0,
        items: [...state.cart],
        timestamp: new Date()
    };

    generateBillData();

    // Show live tracker badge in header
    const trackBtn = document.getElementById('header-track-btn');
    if (trackBtn) {
        trackBtn.classList.remove('hidden');
        trackBtn.classList.add('flex');
    }

    // Clear Cart
    state.cart = [];
    updateCartUI();
    renderMenu();

    // Show Success Modal
    document.getElementById('success-order-num').innerText = orderId;
    document.getElementById('success-table').innerText = state.tableNumber;
    const successModal = document.getElementById('success-modal');
    if (successModal) {
        successModal.classList.remove('hidden');
        setTimeout(() => successModal.classList.remove('opacity-0'), 50);
    }
}

function closeSuccessAndTrack() {
    const successModal = document.getElementById('success-modal');
    if (successModal) {
        successModal.classList.add('opacity-0');
        setTimeout(() => {
            successModal.classList.add('hidden');
            openOrderTracking();
        }, 300);
    }
}

// BILL GENERATION & INVOICE ENGINE
function generateBillData() {
    let itemsToBill = [];
    let discount = state.discountAmount || 0;
    let paymentMode = document.querySelector('input[name="payment"]:checked')?.value || 'UPI / QR';

    if (state.cart.length > 0) {
        itemsToBill = [...state.cart];
    } else if (state.activeOrder && state.activeOrder.items && state.activeOrder.items.length > 0) {
        itemsToBill = state.activeOrder.items;
        discount = state.activeOrder.discountAmount || 0;
        paymentMode = state.activeOrder.paymentMode || paymentMode;
    }

    if (itemsToBill.length === 0) {
        showToast('Add dishes to your basket first to view the bill.');
        return false;
    }

    const orderId = state.activeOrder ? state.activeOrder.id : `#EL-${Math.floor(10000 + Math.random() * 90000)}`;
    const lang = state.activeLanguage;
    const translationsForLang = itemTranslations[lang] || {};

    let subtotal = 0;
    const tableBody = document.getElementById('inv-items-table');

    if (tableBody) {
        tableBody.innerHTML = itemsToBill.map(c => {
            const food = eliteRestaurantMenu.find(m => m.id === c.foodId);
            if (!food) return '';

            const displayName = translationsForLang[food.id]?.name || food.name;
            const lineTotal = food.price * c.qty;
            subtotal += lineTotal;

            return `
            <tr>
                <td class="py-1.5 font-medium text-gray-900">${displayName}</td>
                <td class="py-1.5 text-center text-gray-700">${c.qty}</td>
                <td class="py-1.5 text-right text-gray-700">₹${food.price.toLocaleString('en-IN')}</td>
                <td class="py-1.5 text-right font-semibold text-gray-900">₹${lineTotal.toLocaleString('en-IN')}</td>
            </tr>
            `;
        }).join('');
    }

    const gst = Math.round(subtotal * 0.05);
    const service = Math.round(subtotal * 0.025);
    const grandtotal = Math.max(0, subtotal + gst + service - discount);

    document.getElementById('inv-order-id').innerText = orderId;
    document.getElementById('inv-table-num').innerText = state.tableNumber || 'Select Table';
    document.getElementById('inv-date-time').innerText = new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
    document.getElementById('inv-payment-mode').innerText = paymentMode.toUpperCase();

    document.getElementById('inv-subtotal').innerText = `₹${subtotal.toLocaleString('en-IN')}`;
    document.getElementById('inv-gst').innerText = `₹${gst.toLocaleString('en-IN')}`;
    document.getElementById('inv-service').innerText = `₹${service.toLocaleString('en-IN')}`;

    const discountRow = document.getElementById('inv-discount-row');
    if (discountRow) {
        if (discount > 0) {
            discountRow.classList.remove('hidden');
            document.getElementById('inv-discount').innerText = `-₹${discount.toLocaleString('en-IN')}`;
        } else {
            discountRow.classList.add('hidden');
        }
    }

    document.getElementById('inv-grandtotal').innerText = `₹${grandtotal.toLocaleString('en-IN')}`;
    return true;
}

function openInvoiceModal() {
    if (generateBillData() === false) return;

    const modal = document.getElementById('invoice-modal');
    if (modal) {
        modal.classList.remove('hidden');
        setTimeout(() => modal.classList.remove('opacity-0'), 50);
    }
}

function closeInvoiceModal() {
    const modal = document.getElementById('invoice-modal');
    if (modal) {
        modal.classList.add('opacity-0');
        setTimeout(() => modal.classList.add('hidden'), 300);
    }
}

function printInvoice() {
    if (generateBillData() === false) return;
    const modal = document.getElementById('invoice-modal');
    if (modal && modal.classList.contains('hidden')) {
        modal.classList.remove('hidden');
        modal.classList.remove('opacity-0');
    }
    setTimeout(() => {
        window.print();
    }, 200);
}

// DYNAMIC 20-MINUTE ANTIGRAVITY KITCHEN TRACKER ENGINE
function setKitchenLoad(mode) {
    kitchenLoadMode = mode;
    const badge = document.getElementById('kitchen-load-badge');
    if (badge) {
        if (mode === 'normal') {
            badge.className = 'px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold uppercase';
            badge.innerHTML = '<i class="fa-solid fa-microchip"></i> Kitchen Queue: Normal Load (20 Mins)';
        } else if (mode === 'peak') {
            badge.className = 'px-2.5 py-1 rounded-full bg-lime-400/10 border border-lime-400/30 text-lime-300 text-[10px] font-bold uppercase';
            badge.innerHTML = '<i class="fa-solid fa-fire"></i> Kitchen Queue: Peak Hours (+5 Mins)';
        } else if (mode === 'heavy') {
            badge.className = 'px-2.5 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 text-[10px] font-bold uppercase';
            badge.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> Kitchen Queue: Heavy Load (+10 Mins)';
        }
    }
    showToast(`Kitchen queue set to ${mode.toUpperCase()} load`);
}

function addKitchenDelayBuffer() {
    delayBufferSeconds += 300;
    showToast('Kitchen Notice: +5 min buffer added for fresh Charcoal & Dum finish.');
}

function openOrderTracking() {
    if (!state.activeOrder) {
        showToast('Place an order first to activate live kitchen tracking!');
        return;
    }

    document.getElementById('tracking-order-id').innerText = state.activeOrder.id;
    syncTableNumberDOM();

    const modal = document.getElementById('tracking-modal');
    if (modal) {
        modal.classList.remove('hidden');
        setTimeout(() => modal.classList.remove('opacity-0'), 50);
    }

    let baseMins = 20;
    if (kitchenLoadMode === 'peak') baseMins = 25;
    if (kitchenLoadMode === 'heavy') baseMins = 30;

    let totalSeconds = baseMins * 60 + delayBufferSeconds;
    let secondsLeft = Math.max(60, totalSeconds - 120);

    clearInterval(state.trackingInterval);
    state.trackingInterval = setInterval(() => {
        const currentBase = kitchenLoadMode === 'heavy' ? 30 : kitchenLoadMode === 'peak' ? 25 : 20;
        const currentTargetTotal = (currentBase * 60) + delayBufferSeconds;

        secondsLeft--;
        const m = Math.floor(secondsLeft / 60);
        const s = secondsLeft % 60;
        const timerEl = document.getElementById('tracking-timer');
        if (timerEl) timerEl.innerText = `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;

        const elapsed = Math.max(0, currentTargetTotal - secondsLeft);
        const pct = Math.min(100, Math.max(8, Math.round((elapsed / currentTargetTotal) * 100)));
        const progressBar = document.getElementById('tracking-progress-bar');
        if (progressBar) progressBar.style.width = pct + '%';

        const stage1 = document.getElementById('stage-sent');
        const stage2 = document.getElementById('stage-prep');
        const stage3 = document.getElementById('stage-plating');
        const stage4 = document.getElementById('stage-ready');

        if (stage1) stage1.className = "flex items-center gap-3 p-3 rounded-xl bg-charcoal-800/80 border border-emerald-500/40 text-emerald-400 text-xs";

        if (stage2) {
            if (pct >= 25) stage2.className = "flex items-center gap-3 p-3 rounded-xl bg-charcoal-800/80 border border-emerald-500/40 text-emerald-400 text-xs";
            else stage2.className = "flex items-center gap-3 p-3 rounded-xl bg-charcoal-800/80 border border-lime-400/50 text-lime-300 text-xs animate-pulse";
        }

        if (stage3) {
            if (pct >= 75) stage3.className = "flex items-center gap-3 p-3 rounded-xl bg-charcoal-800/80 border border-emerald-500/40 text-emerald-400 text-xs";
            else if (pct >= 25) stage3.className = "flex items-center gap-3 p-3 rounded-xl bg-charcoal-800/80 border border-lime-400/50 text-lime-300 text-xs animate-pulse";
            else stage3.className = "flex items-center gap-3 p-3 rounded-xl bg-charcoal-950/50 border border-charcoal-700 text-gray-500 text-xs";
        }

        if (stage4) {
            if (pct >= 75) stage4.className = "flex items-center gap-3 p-3 rounded-xl bg-charcoal-800/80 border border-emerald-500/50 text-emerald-400 text-xs animate-bounce";
            else stage4.className = "flex items-center gap-3 p-3 rounded-xl bg-charcoal-950/50 border border-charcoal-700 text-gray-500 text-xs";
        }

        if (secondsLeft <= 0) {
            clearInterval(state.trackingInterval);
            if (timerEl) timerEl.innerText = "00:00 - SERVED!";
            showToast(`Order ready & served to ${state.tableNumber || 'Table'}!`);
        }
    }, 1000);
}

function closeTrackingModal() {
    const modal = document.getElementById('tracking-modal');
    if (modal) {
        modal.classList.add('opacity-0');
        setTimeout(() => modal.classList.add('hidden'), 300);
    }
}

// NEXABITE AI WAITER CHATBOT ENGINE (ELITE RESTAURANT SPECIALIST)
function toggleAiWaiterChat() {
    const chatWin = document.getElementById('chat-window');
    if (!chatWin) return;
    if (chatWin.classList.contains('hidden')) {
        chatWin.classList.remove('hidden');
        chatWin.classList.add('flex');
    } else {
        chatWin.classList.add('hidden');
        chatWin.classList.remove('flex');
    }
}

function sendAiPrompt(promptText) {
    const input = document.getElementById('chat-input');
    if (input) input.value = promptText;
    sendUserChat();
}

function sendUserChat() {
    const input = document.getElementById('chat-input');
    const msgContainer = document.getElementById('chat-messages');
    if (!input || !msgContainer) return;

    const query = input.value.trim();
    if (!query) return;

    msgContainer.innerHTML += `
        <div class="flex items-end justify-end gap-2">
            <div class="p-3 rounded-2xl bg-lime-400 text-charcoal-950 font-semibold max-w-[85%] leading-relaxed">
                ${query}
            </div>
        </div>
    `;
    input.value = '';
    msgContainer.scrollTop = msgContainer.scrollHeight;

    setTimeout(() => {
        let aiResponse = generateAiResponse(query);
        msgContainer.innerHTML += `
            <div class="flex items-start gap-2 max-w-[90%]">
                <div class="w-6 h-6 rounded-full bg-lime-400/20 text-lime-400 flex items-center justify-center text-[10px] shrink-0 mt-1">AI</div>
                <div class="p-3 rounded-2xl bg-charcoal-800 border border-charcoal-700 text-gray-200 leading-relaxed space-y-2">
                    ${aiResponse}
                </div>
            </div>
        `;
        msgContainer.scrollTop = msgContainer.scrollHeight;
    }, 500);
}

function generateAiResponse(q) {
    const lower = q.toLowerCase();

    if (lower.includes('biriyani') || lower.includes('biryani')) {
        const chickenBiriyani = eliteRestaurantMenu.find(i => i.id === 'chicken_biriyani');
        const eliteSpl = eliteRestaurantMenu.find(i => i.id === 'elite_spl_tandoori_chicken_biriyani');
        return `
            <p>Our #1 crowd favorite is <strong>${chickenBiriyani.name} (₹${chickenBiriyani.price})</strong> or try our signature <strong>${eliteSpl.name} (₹${eliteSpl.price})</strong>!</p>
            <p class="text-[11px] text-gray-400">${eliteSpl.description}</p>
            <div class="pt-1 flex flex-wrap gap-1.5">
                <button onclick="addToCart('${chickenBiriyani.id}')" class="px-3 py-1.5 rounded-xl bg-lime-400 text-charcoal-950 font-bold text-[11px]">+ Chicken Biriyani ₹190</button>
                <button onclick="addToCart('${eliteSpl.id}')" class="px-3 py-1.5 rounded-xl bg-charcoal-700 border border-lime-400/40 text-lime-300 font-bold text-[11px]">+ Elite Spl ₹350</button>
            </div>
        `;
    }

    if (lower.includes('tandoori') || lower.includes('bbq') || lower.includes('alfaham') || lower.includes('grill')) {
        const tandoori = eliteRestaurantMenu.find(i => i.id === 'tandoori_chicken_half');
        const alfaham = eliteRestaurantMenu.find(i => i.id === 'alfaham_chicken_half');
        return `
            <p>Fresh off our charcoal pit: <strong>${tandoori.name} (₹${tandoori.price})</strong> and <strong>${alfaham.name} (₹${alfaham.price})</strong>!</p>
            <div class="pt-1 flex flex-wrap gap-1.5">
                <button onclick="addToCart('${tandoori.id}')" class="px-3 py-1.5 rounded-xl bg-lime-400 text-charcoal-950 font-bold text-[11px]">+ Tandoori Half ₹250</button>
                <button onclick="addToCart('${alfaham.id}')" class="px-3 py-1.5 rounded-xl bg-charcoal-700 border border-lime-400/40 text-lime-300 font-bold text-[11px]">+ Alfaham ₹250</button>
            </div>
        `;
    }

    if (lower.includes('spicy') || lower.includes('chettinad') || lower.includes('gravy')) {
        const chettinad = eliteRestaurantMenu.find(i => i.id === 'chicken_chettinadu_masala');
        return `
            <p>For authentic spice, order our <strong>${chettinad.name} (₹${chettinad.price})</strong> paired with Butter Naan (₹50)!</p>
            <button onclick="addToCart('${chettinad.id}')" class="mt-1 px-3 py-1.5 rounded-xl bg-lime-400 text-charcoal-950 font-bold text-[11px]">+ Add Chicken Chettinadu ₹250</button>
        `;
    }

    if (lower.includes('veg')) {
        const chillyPaneer = eliteRestaurantMenu.find(i => i.id === 'chilly_paneer');
        const gobi = eliteRestaurantMenu.find(i => i.id === 'gobi_manchurian');
        return `
            <p>Our top pure-veg picks are <strong>${chillyPaneer.name} (₹${chillyPaneer.price})</strong> and <strong>${gobi.name} (₹${gobi.price})</strong>!</p>
            <div class="pt-1 flex gap-1.5">
                <button onclick="addToCart('${chillyPaneer.id}')" class="px-3 py-1.5 rounded-xl bg-lime-400 text-charcoal-950 font-bold text-[11px]">+ Chilly Paneer ₹220</button>
                <button onclick="addToCart('${gobi.id}')" class="px-3 py-1.5 rounded-xl bg-charcoal-700 border border-lime-400/40 text-lime-300 font-bold text-[11px]">+ Gobi Manchurian ₹180</button>
            </div>
        `;
    }

    if (lower.includes('200') || lower.includes('cheap') || lower.includes('budget')) {
        return `
            <p>Top value picks under ₹200: <strong>Chicken Biriyani (₹190)</strong>, <strong>Chilly Chicken (₹190)</strong>, <strong>Gobi Manchurian (₹180)</strong>, and <strong>Chicken Tikka Roll (₹150)</strong>!</p>
            <button onclick="addToCart('chilly_chicken')" class="mt-1 px-3 py-1.5 rounded-xl bg-lime-400 text-charcoal-950 font-bold text-[11px]">+ Add Chilly Chicken ₹190</button>
        `;
    }

    if (lower.includes('soup')) {
        const boneSoup = eliteRestaurantMenu.find(i => i.id === 'mutton_bone_soup');
        return `
            <p>Warm up with our <strong>${boneSoup.name} (₹${boneSoup.price})</strong> or <strong>Manchow Soup (₹150)</strong>!</p>
            <button onclick="addToCart('${boneSoup.id}')" class="mt-1 px-3 py-1.5 rounded-xl bg-lime-400 text-charcoal-950 font-bold text-[11px]">+ Add Mutton Bone Soup ₹160</button>
        `;
    }

    return `
        <p>Welcome to Elite Restaurant! Try our <strong>Chicken Biriyani (₹190)</strong> with <strong>Chilly Chicken (₹190)</strong>, or <strong>Chicken Chettinadu Masala (₹250)</strong> with <strong>Butter Naan (₹50)</strong>.</p>
        <button onclick="addToCart('chicken_biriyani')" class="mt-1 px-3 py-1.5 rounded-xl bg-lime-400 text-charcoal-950 font-bold text-[11px]">+ Try Chicken Biriyani ₹190</button>
    `;
}

// CALL WAITER & REQUEST BILL
function openCallWaiterModal() {
    if (!state.tableNumber) {
        openTableSelectModal();
        return;
    }
    const modal = document.getElementById('call-waiter-modal');
    if (modal) {
        modal.classList.remove('hidden');
        setTimeout(() => modal.classList.remove('opacity-0'), 50);
    }
}

function closeCallWaiterModal() {
    const modal = document.getElementById('call-waiter-modal');
    if (modal) {
        modal.classList.add('opacity-0');
        setTimeout(() => modal.classList.add('hidden'), 300);
    }
}

function confirmWaiterCall(reason) {
    closeCallWaiterModal();
    showToast(`Steward notified for "${reason}" at ${state.tableNumber}. Arriving shortly!`);
}

function openRequestBillModal() {
    if (!state.tableNumber) {
        openTableSelectModal();
        return;
    }

    // Compute live estimate for #bill-modal-total
    let itemsToSum = state.cart.length > 0 ? state.cart : (state.activeOrder?.items || []);
    let sub = 0;
    itemsToSum.forEach(c => {
        const f = eliteRestaurantMenu.find(m => m.id === c.foodId);
        if (f) sub += f.price * c.qty;
    });
    const estTotal = Math.max(0, sub + Math.round(sub * 0.05) + Math.round(sub * 0.025) - (state.discountAmount || 0));

    const totEl = document.getElementById('bill-modal-total');
    if (totEl) totEl.innerText = `₹${estTotal.toLocaleString('en-IN')}`;
    syncTableNumberDOM();

    const modal = document.getElementById('request-bill-modal');
    if (modal) {
        modal.classList.remove('hidden');
        setTimeout(() => modal.classList.remove('opacity-0'), 50);
    }
}

function closeRequestBillModal() {
    const modal = document.getElementById('request-bill-modal');
    if (modal) {
        modal.classList.add('opacity-0');
        setTimeout(() => modal.classList.add('hidden'), 300);
    }
}

function confirmBillRequest() {
    closeRequestBillModal();
    openInvoiceModal();
}

function notifyPhysicalBill() {
    closeRequestBillModal();
    showToast(`Bill request sent for ${state.tableNumber}. Your steward is bringing the bill!`);
}

// FULL DOM & DATA DYNAMIC TRANSLATION ENGINE (Supports All 12 Languages & RTL)
function openLanguageModal() {
    const modal = document.getElementById('language-modal');
    if (modal) {
        modal.classList.remove('hidden');
        setTimeout(() => modal.classList.remove('opacity-0'), 50);
    }
}

function closeLanguageModal() {
    const modal = document.getElementById('language-modal');
    if (modal) {
        modal.classList.add('opacity-0');
        setTimeout(() => modal.classList.add('hidden'), 300);
    }
}

function selectLanguage(langCode) {
    state.activeLanguage = langCode;
    localStorage.setItem('nexabite_lang', langCode);
    localStorage.setItem('elite_lang', langCode);
    updateLanguage(langCode);
    closeLanguageModal();
    showToast(`Language switched to ${langCode === 'ta' ? 'தமிழ் (Tamil)' : langCode.toUpperCase()}`);
}

function updateLanguage(langCode) {
    applyLanguage(langCode);
}

function applyLanguage(langCode) {
    state.activeLanguage = langCode;
    const dict = translations[langCode] || translations['en'];

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) el.innerText = dict[key];
    });

    const codeEl = document.getElementById('current-lang-code');
    if (codeEl) codeEl.innerText = langCode.toUpperCase();

    const welcomeLangEl = document.getElementById('current-lang-welcome');
    if (welcomeLangEl) {
        const langNames = {
            en: 'English', ta: 'தமிழ்', hi: 'हिंदी', ar: 'العربية',
            ml: 'മലയാളം', te: 'తెలుగు', kn: 'ಕನ್ನಡ', fr: 'Français',
            de: 'Deutsch', es: 'Español', ja: '日本語', zh: '中文'
        };
        welcomeLangEl.innerText = langNames[langCode] || 'English';
    }

    if (langCode === 'ar') {
        document.documentElement.dir = 'rtl';
        document.body.setAttribute('dir', 'rtl');
    } else {
        document.documentElement.dir = 'ltr';
        document.body.setAttribute('dir', 'ltr');
    }

    updateCategoryHeaderLabel();
    renderCategories();
    renderMenu();
    renderCarousel();
    renderCartItems();
    calculateCartTotals();

    const comboModal = document.getElementById('combo-pairing-modal');
    if (state.activeComboPair && comboModal && !comboModal.classList.contains('hidden')) {
        triggerComboPairing(state.activeComboPair.mainFood, state.activeComboPair.selectedOptionIndex || 0);
    }
}

// LIGHTBOX GALLERY
function openLightbox(src) {
    const img = document.getElementById('lightbox-img');
    const modal = document.getElementById('lightbox-modal');
    if (img) img.src = src;
    if (modal) {
        modal.classList.remove('hidden');
        setTimeout(() => modal.classList.remove('opacity-0'), 50);
    }
}

function closeLightbox() {
    const modal = document.getElementById('lightbox-modal');
    if (modal) {
        modal.classList.add('opacity-0');
        setTimeout(() => modal.classList.add('hidden'), 300);
    }
}

// SHARE & UTILS
function shareMenu() {
    if (navigator.share) {
        navigator.share({
            title: 'Elite Restaurant — Kakkalur, Thiruvallur',
            text: `Ordering at ${state.tableNumber || 'Elite Restaurant'} — BIRIYANI | CHETTINAD | CHINESE | TANDOORI | BBQ`,
            url: window.location.href
        }).catch(() => {});
    } else if (navigator.clipboard) {
        navigator.clipboard.writeText(window.location.href).then(() => {
            showToast('Menu link copied to clipboard!');
        }).catch(() => {
            showToast('Share link ready!');
        });
    } else {
        showToast('Share link ready!');
    }
}

function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'px-4 py-3 rounded-2xl bg-charcoal-800 border border-lime-400/45 text-white text-xs font-semibold shadow-2xl backdrop-blur-md flex items-center gap-2 transform translate-y-2 opacity-0 transition duration-300 pointer-events-auto';
    toast.innerHTML = `<i class="fa-solid fa-circle-check text-lime-400"></i> ${message}`;

    container.appendChild(toast);
    setTimeout(() => {
        toast.classList.remove('translate-y-2', 'opacity-0');
    }, 50);

    setTimeout(() => {
        toast.classList.add('opacity-0');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}
