(function () {
  "use strict";

  const DAYS = [
    "Day 1 (Monday)",
    "Day 2 (Tuesday)",
    "Day 3 (Wednesday)",
    "Day 4 (Thursday)",
    "Day 5 (Friday)",
    "Day 6 (Saturday)",
    "Day 7 (Sunday)"
  ];

  // Authentic Kerala fat-loss meals with diet tags:
  // "veg" = Vegetarian, "egg" = Eggetarian, "fish" = Fish & Veg, "nonveg" = Non-Vegetarian
  const KERALA_MEALS = {
    breakfast: [
      {
        id: "bf-puttu-kadala",
        name: "Red Rice Puttu + Kadala Curry",
        baseDesc: "1 small cylinder red rice/wheat puttu with lightly tempered black chickpea curry.",
        baseKcal: 340,
        protein: 12,
        diets: ["veg", "egg", "fish", "nonveg"],
        scaleText: {
          light: "¾ cylinder puttu + ½ cup kadala curry",
          moderate: "1 cylinder puttu + ¾ cup kadala curry",
          high: "1.5 cylinders puttu + 1 cup kadala curry"
        }
      },
      {
        id: "bf-idli-sambar",
        name: "Steamed Idli + Vegetable Sambar",
        baseDesc: "Soft steamed idlis paired with drumstick & pumpkin sambar and mint-coriander chutney.",
        baseKcal: 310,
        protein: 10,
        diets: ["veg", "egg", "fish", "nonveg"],
        scaleText: {
          light: "2 idlis + 1 cup veggie sambar",
          moderate: "3 idlis + 1 cup veggie sambar",
          high: "4 idlis + 1.5 cups veggie sambar"
        }
      },
      {
        id: "bf-appam-vegstew",
        name: "Palappam + Light Vegetable Stew",
        baseDesc: "Lacy fermented rice appams with potato, carrot & green peas stew in thin coconut milk.",
        baseKcal: 330,
        protein: 8,
        diets: ["veg", "egg", "fish", "nonveg"],
        scaleText: {
          light: "2 small appams + ¾ cup veg stew",
          moderate: "2 appams + 1 cup veg stew",
          high: "3 appams + 1.25 cups veg stew"
        }
      },
      {
        id: "bf-appam-eggroast",
        name: "Appam + Nadan Egg Roast (Low Oil)",
        baseDesc: "Fermented appams with onion-tomato pepper egg roast cooked in minimal coconut oil.",
        baseKcal: 370,
        protein: 17,
        diets: ["egg", "nonveg"],
        scaleText: {
          light: "2 appams + 1 egg roast",
          moderate: "2 appams + 2 egg roast",
          high: "3 appams + 2 egg roast"
        }
      },
      {
        id: "bf-idiyappam-peas",
        name: "Wheat Idiyappam + Green Peas Curry",
        baseDesc: "Whole-wheat string hoppers served with spiced green peas & tomato masala.",
        baseKcal: 325,
        protein: 11,
        diets: ["veg", "egg", "fish", "nonveg"],
        scaleText: {
          light: "2 wheat idiyappam nests + ½ cup peas curry",
          moderate: "3 wheat idiyappam nests + ¾ cup peas curry",
          high: "4 wheat idiyappam nests + 1 cup peas curry"
        }
      },
      {
        id: "bf-gothambu-dosa",
        name: "Gothambu (Wheat) Dosa + Chammanthi",
        baseDesc: "Crisp whole-wheat dosas with roasted coconut-shallot chammanthi & sambar.",
        baseKcal: 320,
        protein: 9,
        diets: ["veg", "egg", "fish", "nonveg"],
        scaleText: {
          light: "2 thin wheat dosas + 1 tbsp chammanthi",
          moderate: "3 thin wheat dosas + 1.5 tbsp chammanthi",
          high: "4 thin wheat dosas + sambar & chammanthi"
        }
      },
      {
        id: "bf-oats-upma-egg",
        name: "Kerala Oats Upma + Boiled Eggs",
        baseDesc: "Savory oats tempered with mustard, curry leaves & carrots alongside boiled eggs.",
        baseKcal: 350,
        protein: 18,
        diets: ["egg", "nonveg"],
        scaleText: {
          light: "¾ cup oats upma + 1 boiled egg",
          moderate: "1 cup oats upma + 2 boiled eggs",
          high: "1.25 cups oats upma + 2 boiled eggs"
        }
      },
      {
        id: "bf-ragi-puttu-moong",
        name: "Ragi Puttu + Cherupayar (Green Gram)",
        baseDesc: "Finger-millet puttu paired with steamed green gram & a pinch of grated coconut.",
        baseKcal: 345,
        protein: 14,
        diets: ["veg", "egg", "fish", "nonveg"],
        scaleText: {
          light: "¾ cylinder ragi puttu + ½ cup cherupayar",
          moderate: "1 cylinder ragi puttu + ¾ cup cherupayar",
          high: "1.25 cylinders ragi puttu + 1 cup cherupayar"
        }
      },
      {
        id: "bf-pathiri-chicken",
        name: "Ari Pathiri + Light Nadan Chicken Stew",
        baseDesc: "Thin rice-flour pathiris with ginger-pepper chicken stew in second-press coconut milk.",
        baseKcal: 380,
        protein: 22,
        diets: ["nonveg"],
        scaleText: {
          light: "2 pathiris + ¾ cup chicken stew",
          moderate: "3 pathiris + 1 cup chicken stew",
          high: "4 pathiris + 1.25 cups chicken stew"
        }
      },
      {
        id: "bf-dosa-fishmappas",
        name: "Plain Dosa + Light Fish Curry",
        baseDesc: "Crisp fermented dosas paired with tangy kudampuli fish curry (zero excess oil).",
        baseKcal: 365,
        protein: 20,
        diets: ["fish", "nonveg"],
        scaleText: {
          light: "2 dosas + 1 piece fish curry",
          moderate: "2.5 dosas + 2 small pieces fish curry",
          high: "3 dosas + 2 pieces fish curry"
        }
      },
      {
        id: "bf-oats-upma-veg",
        name: "Vegetable Oats Upma + Spiced Buttermilk",
        baseDesc: "Fiber-rich oats cooked with beans, carrots, curry leaves & a glass of unsweetened moru.",
        baseKcal: 300,
        protein: 10,
        diets: ["veg", "egg", "fish", "nonveg"],
        scaleText: {
          light: "¾ cup oats upma + 1 glass moru",
          moderate: "1 cup oats upma + 1 glass moru + 5 almonds",
          high: "1.5 cups oats upma + 1 glass moru + 8 almonds"
        }
      }
    ],

    lunch: [
      {
        id: "ln-matta-mathi",
        name: "Matta Rice + Tawa Mathi (Sardine) + Cabbage Thoran",
        baseDesc: "Wholesome red matta rice, pan-seared turmeric sardines, cabbage thoran & moru.",
        baseKcal: 480,
        protein: 27,
        diets: ["fish", "nonveg"],
        scaleText: {
          light: "1 cup matta rice + 2 tawa sardines + 1 cup thoran",
          moderate: "1.25 cups matta rice + 2 sardines + 1 cup thoran + moru",
          high: "1.5 cups matta rice + 3 sardines + 1 cup thoran + moru"
        }
      },
      {
        id: "ln-matta-chicken",
        name: "Matta Rice + Nadan Chicken Roast + Beans Thoran",
        baseDesc: "Red matta rice with pepper-curry-leaf chicken breast roast, green beans thoran & rasam.",
        baseKcal: 500,
        protein: 32,
        diets: ["nonveg"],
        scaleText: {
          light: "1 cup matta rice + 100g chicken roast + 1 cup thoran",
          moderate: "1.25 cups matta rice + 130g chicken roast + thoran & rasam",
          high: "1.5 cups matta rice + 160g chicken roast + thoran & rasam"
        }
      },
      {
        id: "ln-matta-avial-parippu",
        name: "Matta Rice + Avial + Parippu Curry + Moru",
        baseDesc: "Traditional Kerala oonu with mixed-vegetable avial, protein-rich dal curry & buttermilk.",
        baseKcal: 450,
        protein: 15,
        diets: ["veg", "egg", "fish", "nonveg"],
        scaleText: {
          light: "1 cup matta rice + ½ cup parippu + 1 cup avial",
          moderate: "1.25 cups matta rice + ¾ cup parippu + 1 cup avial + moru",
          high: "1.5 cups matta rice + 1 cup parippu + 1.25 cups avial + moru"
        }
      },
      {
        id: "ln-matta-meenmulak",
        name: "Matta Rice + Meen Mulakittathu + Kovakka Thoran",
        baseDesc: "Red rice with oil-free kudampuli fish curry, ivy gourd stir-fry & cucumber pachadi.",
        baseKcal: 470,
        protein: 26,
        diets: ["fish", "nonveg"],
        scaleText: {
          light: "1 cup matta rice + 120g fish curry + 1 cup thoran",
          moderate: "1.25 cups matta rice + 150g fish curry + thoran & pachadi",
          high: "1.5 cups matta rice + 180g fish curry + thoran & pachadi"
        }
      },
      {
        id: "ln-matta-sambar-soya",
        name: "Matta Rice + Sambar + Soya Chunks Thoran",
        baseDesc: "High-protein soya chunks stir-fried Kerala style with shallots & curry leaves alongside sambar.",
        baseKcal: 465,
        protein: 24,
        diets: ["veg", "egg", "fish", "nonveg"],
        scaleText: {
          light: "1 cup matta rice + ¾ cup sambar + ¾ cup soya thoran",
          moderate: "1.25 cups matta rice + 1 cup sambar + 1 cup soya thoran",
          high: "1.5 cups matta rice + 1 cup sambar + 1.25 cups soya thoran"
        }
      },
      {
        id: "ln-matta-omelette",
        name: "Matta Rice + Kootu Curry + Spinach Egg Omelette",
        baseDesc: "Red matta rice with chana-yam kootu curry, fluffy spinach omelette & tomato rasam.",
        baseKcal: 490,
        protein: 22,
        diets: ["egg", "nonveg"],
        scaleText: {
          light: "1 cup matta rice + ½ cup kootu + 1-egg omelette",
          moderate: "1.25 cups matta rice + ¾ cup kootu + 2-egg omelette",
          high: "1.5 cups matta rice + 1 cup kootu + 2-egg omelette"
        }
      },
      {
        id: "ln-matta-paneer",
        name: "Matta Rice + Moru Curry + Pepper Paneer Roast",
        baseDesc: "Red rice with ash-gourd buttermilk curry, pan-seared pepper paneer & carrot thoran.",
        baseKcal: 495,
        protein: 23,
        diets: ["veg", "egg", "fish", "nonveg"],
        scaleText: {
          light: "1 cup matta rice + 75g paneer roast + moru curry",
          moderate: "1.25 cups matta rice + 100g paneer roast + moru curry",
          high: "1.5 cups matta rice + 125g paneer roast + thoran & moru"
        }
      },
      {
        id: "ln-matta-ayala",
        name: "Matta Rice + Grilled Ayala (Mackerel) + Beetroot Thoran",
        baseDesc: "Red matta rice with masala-rubbed tawa mackerel, beetroot thoran & spiced buttermilk.",
        baseKcal: 485,
        protein: 28,
        diets: ["fish", "nonveg"],
        scaleText: {
          light: "1 cup matta rice + 1 small grilled ayala + thoran",
          moderate: "1.25 cups matta rice + 1 medium grilled ayala + thoran",
          high: "1.5 cups matta rice + 1 large grilled ayala + thoran & moru"
        }
      },
      {
        id: "ln-matta-olan-rajma",
        name: "Matta Rice + Olan + Kerala Chana Masala",
        baseDesc: "Ash gourd & cowpea olan in light coconut milk with protein-packed chana curry.",
        baseKcal: 455,
        protein: 16,
        diets: ["veg", "egg", "fish", "nonveg"],
        scaleText: {
          light: "1 cup matta rice + ¾ cup olan + ½ cup chana",
          moderate: "1.25 cups matta rice + 1 cup olan + ¾ cup chana",
          high: "1.5 cups matta rice + 1 cup olan + 1 cup chana"
        }
      },
      {
        id: "ln-chapati-chicken",
        name: "Wheat Chapatis + Nadan Chicken Curry + Salad",
        baseDesc: "Soft whole-wheat chapatis with lean Kerala chicken curry & cucumber-tomato salad.",
        baseKcal: 475,
        protein: 30,
        diets: ["nonveg"],
        scaleText: {
          light: "2 chapatis + ¾ cup chicken curry + salad",
          moderate: "2.5 chapatis + 1 cup chicken curry + salad",
          high: "3 chapatis + 1.25 cups chicken curry + salad"
        }
      },
      {
        id: "ln-matta-theeyal-chana",
        name: "Matta Rice + Vendakka Theeyal + Cheera Thoran",
        baseDesc: "Red matta rice with roasted-coconut okra curry, iron-rich spinach thoran & boiled chickpeas.",
        baseKcal: 460,
        protein: 16,
        diets: ["veg", "egg", "fish", "nonveg"],
        scaleText: {
          light: "1 cup matta rice + ½ cup chana + cheera thoran",
          moderate: "1.25 cups matta rice + ¾ cup chana + theeyal & thoran",
          high: "1.5 cups matta rice + 1 cup chana + theeyal & thoran"
        }
      },
      {
        id: "ln-matta-eriserry-rasam",
        name: "Matta Rice + Pumpkin Erissery + Tomato Rasam",
        baseDesc: "Wholesome mathanga (pumpkin) & vanpayar erissery with peppery rasam & kovakka fry.",
        baseKcal: 455,
        protein: 15,
        diets: ["veg", "egg", "fish", "nonveg"],
        scaleText: {
          light: "1 cup matta rice + ¾ cup erissery + rasam",
          moderate: "1.25 cups matta rice + 1 cup erissery + rasam & salad",
          high: "1.5 cups matta rice + 1.25 cups erissery + rasam"
        }
      },
      {
        id: "ln-chapati-vegkurma",
        name: "Wheat Chapatis + Kerala Veg Kurma + Cabbage Thoran",
        baseDesc: "Whole-wheat chapatis with spiced mixed-vegetable kurma (light coconut) & cabbage thoran.",
        baseKcal: 450,
        protein: 14,
        diets: ["veg", "egg", "fish", "nonveg"],
        scaleText: {
          light: "2 chapatis + ¾ cup veg kurma + 1 cup thoran",
          moderate: "2.5 chapatis + 1 cup veg kurma + 1 cup thoran",
          high: "3 chapatis + 1.25 cups veg kurma + 1 cup thoran"
        }
      }
    ],

    dinner: [
      {
        id: "dn-chapati-egg",
        name: "Wheat Chapatis + Egg Bhurji (Mutta Thoran)",
        baseDesc: "Light whole-wheat chapatis with Kerala-style scrambled eggs, shallots, green chili & curry leaves.",
        baseKcal: 360,
        protein: 19,
        diets: ["egg", "nonveg"],
        scaleText: {
          light: "1.5 chapatis + 2-egg thoran + cucumber slices",
          moderate: "2 chapatis + 2-egg thoran + cucumber salad",
          high: "3 chapatis + 2-egg thoran + salad"
        }
      },
      {
        id: "dn-kanji-payar",
        name: "Broken Wheat Kanji + Cherupayar + Chammanthi",
        baseDesc: "Warm, comforting broken-wheat porridge with boiled green gram & 1 tsp dry coconut chammanthi.",
        baseKcal: 330,
        protein: 14,
        diets: ["veg", "egg", "fish", "nonveg"],
        scaleText: {
          light: "1 bowl wheat kanji + ½ cup cherupayar",
          moderate: "1.5 bowls wheat kanji + ¾ cup cherupayar",
          high: "2 bowls wheat kanji + 1 cup cherupayar"
        }
      },
      {
        id: "dn-grilled-fish-salad",
        name: "Pepper Tawa Fish + Stir-Fried Cabbage & Carrot",
        baseDesc: "Low-carb dinner of masala-seared seer/tilapia fillet with crisp veggie thoran.",
        baseKcal: 350,
        protein: 29,
        diets: ["fish", "nonveg"],
        scaleText: {
          light: "120g tawa fish + 1.5 cups veggie thoran",
          moderate: "160g tawa fish + 1.5 cups veggie thoran + 1 chapati",
          high: "180g tawa fish + veggie thoran + 2 chapatis"
        }
      },
      {
        id: "dn-chapati-chicken-pepper",
        name: "Wheat Chapatis + Kerala Pepper Chicken",
        baseDesc: "Whole-wheat chapatis with dry-roasted pepper chicken breast & sliced onions.",
        baseKcal: 380,
        protein: 30,
        diets: ["nonveg"],
        scaleText: {
          light: "1.5 chapatis + 100g pepper chicken + salad",
          moderate: "2 chapatis + 120g pepper chicken + salad",
          high: "2.5 chapatis + 150g pepper chicken + salad"
        }
      },
      {
        id: "dn-ragi-dosa-sambar",
        name: "Ragi Dosa + Light Vegetable Sambar",
        baseDesc: "Calcium- and fiber-rich ragi dosas paired with clear vegetable sambar.",
        baseKcal: 325,
        protein: 10,
        diets: ["veg", "egg", "fish", "nonveg"],
        scaleText: {
          light: "2 thin ragi dosas + ¾ cup sambar",
          moderate: "2.5 thin ragi dosas + 1 cup sambar",
          high: "3 thin ragi dosas + 1.25 cups sambar"
        }
      },
      {
        id: "dn-chapati-mushroom",
        name: "Wheat Chapatis + Mushroom Pepper Roast",
        baseDesc: "Soft chapatis with aromatic button mushroom & bell pepper roast in 1 tsp coconut oil.",
        baseKcal: 340,
        protein: 12,
        diets: ["veg", "egg", "fish", "nonveg"],
        scaleText: {
          light: "2 chapatis + ¾ cup mushroom roast",
          moderate: "2 chapatis + 1 cup mushroom roast + salad",
          high: "3 chapatis + 1.25 cups mushroom roast"
        }
      },
      {
        id: "dn-pathiri-fishmolee",
        name: "Ari Pathiri + Light Fish Molee",
        baseDesc: "Light steamed rice pathiris with ginger-turmeric fish molee in diluted coconut milk.",
        baseKcal: 370,
        protein: 24,
        diets: ["fish", "nonveg"],
        scaleText: {
          light: "2 pathiris + 100g fish molee",
          moderate: "2.5 pathiris + 130g fish molee",
          high: "3 pathiris + 150g fish molee"
        }
      },
      {
        id: "dn-paneer-salad-soup",
        name: "Grilled Paneer Tikka (Kerala Spices) + Veg Soup",
        baseDesc: "Turmeric-pepper marinated tawa paneer with a warm bowl of clear vegetable pepper soup.",
        baseKcal: 355,
        protein: 21,
        diets: ["veg", "egg", "fish", "nonveg"],
        scaleText: {
          light: "90g grilled paneer + 1 bowl veg pepper soup",
          moderate: "120g grilled paneer + 1 bowl soup + 1 chapati",
          high: "140g grilled paneer + 1 bowl soup + 1.5 chapatis"
        }
      },
      {
        id: "dn-idiyappam-eggcurry",
        name: "Wheat Idiyappam + Light Egg Curry",
        baseDesc: "Steamed whole-wheat string hoppers with mild coconut-spiced boiled egg curry.",
        baseKcal: 365,
        protein: 16,
        diets: ["egg", "nonveg"],
        scaleText: {
          light: "2 wheat idiyappams + 1 egg curry",
          moderate: "2.5 wheat idiyappams + 2 egg curry",
          high: "3 wheat idiyappams + 2 egg curry"
        }
      },
      {
        id: "dn-chapati-dal-thoran",
        name: "Wheat Chapatis + Parippu Curry + Spinach Thoran",
        baseDesc: "Simple comforting dinner of chapatis, yellow moong dal & cheera (spinach) thoran.",
        baseKcal: 345,
        protein: 14,
        diets: ["veg", "egg", "fish", "nonveg"],
        scaleText: {
          light: "2 chapatis + ½ cup parippu + 1 cup cheera thoran",
          moderate: "2 chapatis + ¾ cup parippu + 1 cup cheera thoran",
          high: "3 chapatis + 1 cup parippu + 1 cup cheera thoran"
        }
      },
      {
        id: "dn-wheat-upma-sundal",
        name: "Gothambu (Broken Wheat) Upma + Moong Sundal",
        baseDesc: "Warm cracked-wheat upma with curry leaves, ginger & protein-packed green moong sundal.",
        baseKcal: 335,
        protein: 13,
        diets: ["veg", "egg", "fish", "nonveg"],
        scaleText: {
          light: "1 cup wheat upma + ½ cup moong sundal",
          moderate: "1.25 cups wheat upma + ¾ cup moong sundal",
          high: "1.5 cups wheat upma + 1 cup moong sundal"
        }
      },
      {
        id: "dn-pathiri-vegkurma",
        name: "Ari Pathiri + Light Mixed Veg Kurma",
        baseDesc: "Soft steamed rice pathiris paired with carrot, beans & green peas kurma in thin coconut milk.",
        baseKcal: 340,
        protein: 10,
        diets: ["veg", "egg", "fish", "nonveg"],
        scaleText: {
          light: "2 pathiris + ¾ cup veg kurma",
          moderate: "2.5 pathiris + 1 cup veg kurma",
          high: "3 pathiris + 1.25 cups veg kurma"
        }
      }
    ]
  };

  const EVENING_REFRESHERS = {
    veg: "Evening bite: Unsweetened Kattan Chaya (black tea) + 1 small Njalipoovan banana or handful of roasted chana",
    egg: "Evening bite: Plain black tea/coffee + 1 boiled egg white or handful of roasted peanuts",
    fish: "Evening bite: Unsweetened Kattan Chaya + 1 small guava or roasted makhana",
    nonveg: "Evening bite: Unsweetened Kattan Chaya + 1 small fruit (papaya/apple) or roasted chana"
  };

  const PREFERENCE_LABELS = {
    nonveg: "Non-Vegetarian",
    fish: "Fish & Veg (Pescatarian)",
    egg: "Eggetarian",
    veg: "Vegetarian"
  };

  const ACTIVITY_MULTIPLIERS = {
    sedentary: { factor: 1.2, label: "Sedentary", waterBonus: 0.0 },
    light: { factor: 1.375, label: "Lightly Active", waterBonus: 0.25 },
    moderate: { factor: 1.55, label: "Moderately Active", waterBonus: 0.5 },
    very: { factor: 1.725, label: "Very Active", waterBonus: 0.75 }
  };

  const SPEED_CONFIG = {
    gentle: { deficit: 275, label: "Gentle (~0.25 kg/week)" },
    steady: { deficit: 500, label: "Steady (~0.5 kg/week)" },
    focused: { deficit: 700, label: "Focused (~0.75 kg/week)" }
  };

  // DOM Elements
  const form = document.getElementById("diet-form");
  const ageInput = document.getElementById("age");
  const weightInput = document.getElementById("weight");
  const heightInput = document.getElementById("height");
  const genderSelect = document.getElementById("gender");
  const activitySelect = document.getElementById("activity");
  const ageError = document.getElementById("age-error");
  const weightError = document.getElementById("weight-error");
  const heightError = document.getElementById("height-error");

  const formSection = document.getElementById("planner-form-section");
  const resultsSection = document.getElementById("results-section");
  const resultsProfileSummary = document.getElementById("results-profile-summary");
  const calorieTargetEl = document.getElementById("calorie-target");
  const calorieDetailsEl = document.getElementById("calorie-details");
  const calorieTipEl = document.getElementById("calorie-tip");
  const waterTargetEl = document.getElementById("water-target");
  const waterGlassesEl = document.getElementById("water-glasses");
  const waterQualityListEl = document.getElementById("water-quality-list");
  const weekGridEl = document.getElementById("week-grid");

  const regenerateBtn = document.getElementById("regenerate-btn");
  const printBtn = document.getElementById("print-btn");
  const editDetailsBtn = document.getElementById("edit-details-btn");

  let lastState = null;

  function shuffleArray(items) {
    const copy = items.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function validateForm() {
    let valid = true;
    ageError.textContent = "";
    weightError.textContent = "";
    heightError.textContent = "";
    ageInput.classList.remove("invalid");
    weightInput.classList.remove("invalid");
    heightInput.classList.remove("invalid");

    const age = Number(ageInput.value);
    if (!ageInput.value.trim() || Number.isNaN(age) || age < 16 || age > 85) {
      ageError.textContent = "Please enter an age between 16 and 85.";
      ageInput.classList.add("invalid");
      valid = false;
    }

    const weight = Number(weightInput.value);
    if (!weightInput.value.trim() || Number.isNaN(weight) || weight < 35 || weight > 220) {
      weightError.textContent = "Please enter a weight between 35 and 220 kg.";
      weightInput.classList.add("invalid");
      valid = false;
    }

    const rawHeight = heightInput.value.trim();
    if (rawHeight !== "") {
      const height = Number(rawHeight);
      if (Number.isNaN(height) || height < 120 || height > 225) {
        heightError.textContent = "Optional height must be between 120 and 225 cm.";
        heightInput.classList.add("invalid");
        valid = false;
      }
    }

    return valid;
  }

  function getSelectedRadio(name) {
    const checked = form.querySelector(`input[name="${name}"]:checked`);
    return checked ? checked.value : null;
  }

  function calculateNutritionPlan(input) {
    // Mifflin-St Jeor equation with sensible default height/neutral offset when omitted
    const effectiveHeight = input.height || (input.gender === "female" ? 158 : input.gender === "male" ? 172 : 165);
    const sexOffset = input.gender === "male" ? 5 : input.gender === "female" ? -161 : -78;
    const bmr = 10 * input.weight + 6.25 * effectiveHeight - 5 * input.age + sexOffset;

    const activity = ACTIVITY_MULTIPLIERS[input.activity];
    const tdee = Math.round(bmr * activity.factor);
    const speed = SPEED_CONFIG[input.speed];

    // Safe calorie floor
    const safeMin = input.gender === "male" ? 1500 : input.gender === "female" ? 1200 : 1350;
    const rawTarget = tdee - speed.deficit;
    const targetCalories = Math.max(safeMin, Math.round(rawTarget / 10) * 10);
    const floored = rawTarget < safeMin;

    // Portion tier & calorie scaling factor so 3 meals + evening bite match targetCalories
    let tier = "moderate";
    let snackKcal = 120;
    if (targetCalories <= 1450) {
      tier = "light";
      snackKcal = 90;
    } else if (targetCalories <= 1850) {
      tier = "moderate";
      snackKcal = 120;
    } else {
      tier = "high";
      snackKcal = 150;
    }
    const scaleFactor = Math.min(1.9, Math.max(0.85, (targetCalories - snackKcal) / 1165));

    // Water calculation: ~35 ml per kg + activity bonus, clamped to 2.2L - 4.5L
    const rawWaterLiters = input.weight * 0.035 + activity.waterBonus;
    const waterLiters = Math.min(4.5, Math.max(2.2, Math.round(rawWaterLiters * 10) / 10));
    const glasses = Math.round((waterLiters * 1000) / 250);

    return {
      tdee,
      targetCalories,
      floored,
      safeMin,
      tier,
      scaleFactor,
      waterLiters,
      glasses,
      activityLabel: activity.label,
      speedLabel: speed.label
    };
  }

  function buildWeeklySchedule(preference, prevSignature) {
    const pools = {
      breakfast: KERALA_MEALS.breakfast.filter((m) => m.diets.includes(preference)),
      lunch: KERALA_MEALS.lunch.filter((m) => m.diets.includes(preference)),
      dinner: KERALA_MEALS.dinner.filter((m) => m.diets.includes(preference))
    };

    function pickSeven(pool) {
      const selected = [];
      let bag = shuffleArray(pool);
      for (let day = 0; day < 7; day += 1) {
        if (bag.length === 0) {
          bag = shuffleArray(pool);
        }
        // Avoid back-to-back repeat when pool has > 1 item
        if (pool.length > 1 && selected.length > 0 && bag[0].id === selected[selected.length - 1].id) {
          const first = bag.shift();
          bag.push(first);
        }
        selected.push(bag.shift());
      }
      return selected;
    }

    let plan = [];
    for (let attempt = 0; attempt < 5; attempt += 1) {
      const bf = pickSeven(pools.breakfast);
      const ln = pickSeven(pools.lunch);
      const dn = pickSeven(pools.dinner);
      plan = DAYS.map((dayName, idx) => ({
        dayName,
        breakfast: bf[idx],
        lunch: ln[idx],
        dinner: dn[idx]
      }));
      const sig = plan.map((d) => `${d.breakfast.id}-${d.lunch.id}-${d.dinner.id}`).join("|");
      if (!prevSignature || sig !== prevSignature) {
        break;
      }
    }
    return plan;
  }

  function getMealCalories(meal, scaleFactor) {
    return Math.round((meal.baseKcal * scaleFactor) / 5) * 5;
  }

  function getMealProtein(meal, scaleFactor) {
    return Math.round(meal.protein * Math.min(1.35, Math.max(0.85, scaleFactor * 0.9)));
  }

  function renderPlan(state) {
    const { input, metrics, plan } = state;

    const heightPart = input.height ? ` • ${input.height} cm` : "";
    resultsProfileSummary.textContent =
      `Age ${input.age} • ${input.weight} kg${heightPart} • ${metrics.activityLabel} • ${PREFERENCE_LABELS[input.preference]} • ${metrics.speedLabel}`;

    calorieTargetEl.textContent = `${metrics.targetCalories.toLocaleString()} kcal / day`;
    calorieDetailsEl.textContent = `Estimated maintenance: ~${metrics.tdee.toLocaleString()} kcal/day`;
    calorieTipEl.textContent = metrics.floored
      ? `Adjusted to a safe minimum floor of ${metrics.safeMin} kcal/day so your energy and nutrition stay protected.`
      : `Includes a steady ${metrics.tdee - metrics.targetCalories} kcal daily deficit for sustainable Kerala-meal fat loss.`;

    waterTargetEl.textContent = `${metrics.waterLiters.toFixed(1)} Liters / day`;
    waterGlassesEl.textContent = `About ${metrics.glasses} glasses (250 ml each), spaced evenly across the day`;

    waterQualityListEl.innerHTML = `
      <li><strong>Clean base water:</strong> Drink filtered or boiled &amp; cooled water (traditional <em>Jeeraka Vellam</em> / cumin water or plain warm water).</li>
      <li><strong>Pre-meal habit:</strong> Have 1 glass 20 minutes before lunch and dinner to support digestion and portion control.</li>
      <li><strong>Zero/low-cal Kerala options:</strong> Unsweetened <em>Sambharam</em> (spiced buttermilk) or plain black tea (<em>Kattan Chaya</em>).</li>
      <li><strong>Avoid liquid calories:</strong> Skip sugary milk tea, bottled juices, and sweetened sodas.</li>
    `;

    renderWeekCards(state);

    resultsSection.classList.remove("hidden");
  }

  function renderWeekCards(state) {
    const { input, metrics, plan } = state;
    weekGridEl.innerHTML = "";

    const snackNote = EVENING_REFRESHERS[input.preference];
    const snackKcal = metrics.tier === "light" ? 90 : metrics.tier === "moderate" ? 120 : 150;

    plan.forEach((dayObj, dayIdx) => {
      const bfKcal = getMealCalories(dayObj.breakfast, metrics.scaleFactor);
      const lnKcal = getMealCalories(dayObj.lunch, metrics.scaleFactor);
      const dnKcal = getMealCalories(dayObj.dinner, metrics.scaleFactor);
      const dayTotal = bfKcal + lnKcal + dnKcal + snackKcal;

      const card = document.createElement("article");
      card.className = "day-card";

      card.innerHTML = `
        <div class="day-card-header">
          <h4 class="day-title">${dayObj.dayName}</h4>
          <span class="day-total-kcal">~${dayTotal} kcal</span>
        </div>
        ${renderMealSlotHTML("Breakfast", "breakfast", dayIdx, dayObj.breakfast, bfKcal, metrics)}
        ${renderMealSlotHTML("Lunch", "lunch", dayIdx, dayObj.lunch, lnKcal, metrics)}
        ${renderMealSlotHTML("Dinner", "dinner", dayIdx, dayObj.dinner, dnKcal, metrics)}
        <div class="day-snack-note">${snackNote} (~${snackKcal} kcal)</div>
      `;

      weekGridEl.appendChild(card);
    });
  }

  function renderMealSlotHTML(label, slotKey, dayIdx, meal, kcal, metrics) {
    const portionText = meal.scaleText[metrics.tier];
    const protein = getMealProtein(meal, metrics.scaleFactor);
    return `
      <div class="meal-slot">
        <div class="meal-slot-top">
          <span class="meal-type">${label}</span>
          <div class="meal-right">
            <span class="meal-kcal">~${kcal} kcal • ${protein}g protein</span>
            <button
              type="button"
              class="swap-btn"
              data-day="${dayIdx}"
              data-slot="${slotKey}"
              aria-label="Swap ${label} for ${DAYS[dayIdx]}"
            >
              Swap
            </button>
          </div>
        </div>
        <div class="meal-name">${meal.name}</div>
        <div class="meal-desc"><strong>Portion:</strong> ${portionText}. ${meal.baseDesc}</div>
      </div>
    `;
  }

  function handleFormSubmit(event) {
    event.preventDefault();
    if (!validateForm()) {
      return;
    }

    const input = {
      age: Number(ageInput.value),
      weight: Number(weightInput.value),
      height: heightInput.value.trim() ? Number(heightInput.value) : null,
      gender: genderSelect.value,
      activity: activitySelect.value,
      preference: getSelectedRadio("preference"),
      speed: getSelectedRadio("speed")
    };

    const metrics = calculateNutritionPlan(input);
    const prevSig = lastState
      ? lastState.plan.map((d) => `${d.breakfast.id}-${d.lunch.id}-${d.dinner.id}`).join("|")
      : null;
    const plan = buildWeeklySchedule(input.preference, prevSig);

    lastState = { input, metrics, plan };
    renderPlan(lastState);
    resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  form.addEventListener("submit", handleFormSubmit);

  regenerateBtn.addEventListener("click", function () {
    if (!lastState) {
      return;
    }
    const prevSig = lastState.plan.map((d) => `${d.breakfast.id}-${d.lunch.id}-${d.dinner.id}`).join("|");
    lastState.plan = buildWeeklySchedule(lastState.input.preference, prevSig);
    renderPlan(lastState);
  });

  weekGridEl.addEventListener("click", function (event) {
    const btn = event.target.closest(".swap-btn");
    if (!btn || !lastState) {
      return;
    }
    const dayIdx = Number(btn.dataset.day);
    const slotKey = btn.dataset.slot;
    const currentMeal = lastState.plan[dayIdx][slotKey];
    const pool = KERALA_MEALS[slotKey].filter(
      (m) => m.diets.includes(lastState.input.preference) && m.id !== currentMeal.id
    );
    if (pool.length === 0) {
      return;
    }
    const replacement = pool[Math.floor(Math.random() * pool.length)];
    lastState.plan[dayIdx][slotKey] = replacement;
    renderWeekCards(lastState);
  });

  printBtn.addEventListener("click", function () {
    window.print();
  });

  editDetailsBtn.addEventListener("click", function () {
    formSection.scrollIntoView({ behavior: "smooth", block: "start" });
    ageInput.focus();
  });
})();
