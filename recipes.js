// All of the recipes live in this one file.
//
// Each recipe looks like this (everything but slug, title and ingredients
// is optional):
//
// {
//   slug: "lasagna",                    // end of the link: /r/lasagna
//   title: "Lasagna",
//   category: "dinners",                // one of the CATEGORIES slugs below
//   serves: "8 servings",
//   time: "1 hour 30 minutes",
//   icon: "bowl",                       // any name from RECIPE_ICONS in site.js
//   ingredients: [
//     "## Sauce",                       // a line starting with ## is a small heading
//     "1 lb ground beef"
//   ],
//   steps: [
//     "Brown the beef."                 // ## headings work here too
//   ],
//   notes: [
//     "Double the sauce if you like it saucy."
//   ]
// },

window.SITE_NAME = "Recipes To The Moon & Back";
window.SITE_TAGLINE = "Love, Charisse";

// Each category gets its own magnet: /c/dinners, /c/brunch, /c/salads, ...
window.CATEGORIES = [
  { slug: "dinners", title: "Dinners",            icon: "cloche" },
  { slug: "brunch",  title: "Breakfast & Lunch",  icon: "egg" },
  { slug: "salads",  title: "Salads",             icon: "salad" },
  { slug: "sides",   title: "Sides & Apps",       icon: "cheese" },
  { slug: "sauces",  title: "Sauces & Dressings", icon: "jar" },
  { slug: "sweets",  title: "Sweets",             icon: "cookie" }
];

window.RECIPES = [

  // ---------------- Dinners ----------------

  {
    slug: "lemon-paprika-chicken",
    category: "dinners",
    icon: "drumstick",
    title: "Lemon Paprika Chicken with Avocado & Feta",
    serves: "4 servings",
    time: "30 minutes, plus marinating",
    ingredients: [
      "## For the chicken",
      "1½ lbs boneless skinless chicken thighs",
      "2 tbsp olive oil",
      "2 tbsp lemon juice",
      "1 tsp lemon zest",
      "5 garlic cloves, minced",
      "1 tbsp paprika",
      "½ tbsp dried oregano",
      "1 tsp salt",
      "¼ tsp black pepper",
      "## For the avocado-feta topping",
      "2 large avocados, diced",
      "⅔ cup crumbled feta (from a block)",
      "2 tbsp fresh dill, chopped",
      "2 tbsp chives, chopped",
      "1 lemon, juiced",
      "Salt and black pepper, to taste"
    ],
    steps: [
      "Marinate the chicken. In a large bowl, whisk the olive oil, lemon juice, lemon zest, garlic, paprika, oregano, salt and pepper. Add the chicken thighs and toss until they're fully coated. Cover and marinate for 2 hours or up to overnight.",
      "Make the topping a few minutes before cooking. In a medium bowl, gently mix the avocado, feta, dill and chives. Squeeze the lemon juice over it and season with salt and pepper. Cover and chill until it's time to serve.",
      "Cook the chicken. Heat the oven to 400°F and spray a baking dish with cooking spray. Lay the thighs in the dish and bake 20 to 22 minutes, until they reach 165°F inside. For a golden, slightly charred top, broil on high for a few minutes at the end.",
      "Plate the chicken and spoon the avocado-feta topping over each thigh just before serving."
    ]
  },

  {
    slug: "miso-butter-beans",
    category: "dinners",
    icon: "leek",
    title: "Miso & Leek Butter Beans",
    serves: "4 servings",
    time: "45 minutes",
    ingredients: [
      "## Butter beans",
      "1 jar butter beans, with their liquid (Bold Bean Co. Queen beans are great)",
      "2 tsp miso paste",
      "2 leeks, finely sliced",
      "3 garlic cloves, finely chopped",
      "100 ml (about ⅓ cup plus 1 tbsp) white wine",
      "A squeeze of lemon",
      "75 g (about 3 big handfuls) spring greens, like arugula",
      "40 g (about ½ cup) Parmesan, grated",
      "75 ml (about ⅓ cup) water",
      "2 tbsp olive oil",
      "Salt and black pepper",
      "## Soy-glazed chicken",
      "4 chicken thighs",
      "2 tsp garlic granules",
      "1 tbsp miso paste",
      "2 tbsp ponzu or regular soy sauce",
      "1 tbsp honey",
      "2 tbsp sesame seeds"
    ],
    steps: [
      "Heat the oven to 400°F (200°C). Mix the miso, soy sauce, honey, garlic granules and sesame seeds into a marinade. Coat the chicken thighs all over and bake 25 to 30 minutes, until golden and a little charred.",
      "Meanwhile, warm the olive oil in a pan over medium heat. Add the leeks with a small pinch of salt and cook gently for 10 minutes until soft. Stir in the garlic and cook 2 more minutes.",
      "Pour in the wine and let it bubble for 2 to 3 minutes. Stir in the miso, the butter beans with their liquid, and the water. Season with black pepper and simmer for 10 minutes.",
      "Stir in about half the Parmesan and a squeeze of lemon. Add the arugula and stir just until it wilts. Taste and adjust the seasoning.",
      "Spoon the creamy beans onto plates, top with the soy-glazed chicken, and finish with the rest of the Parmesan."
    ]
  },

  {
    slug: "black-bean-birria",
    category: "dinners",
    icon: "pepper",
    title: "Vegetarian Black Bean Birria",
    serves: "4 servings",
    time: "40 minutes",
    ingredients: [
      "2 tbsp oil",
      "½ onion, minced",
      "1 celery stick, minced",
      "4 garlic cloves, minced",
      "1 tsp cumin seeds",
      "1 tsp chile powder",
      "2 dried ancho chiles, cut into pieces (optional)",
      "2 tbsp tomato paste",
      "⅛ tsp ground cinnamon",
      "A little less than 2 tbsp adobo sauce (from a can of chipotles in adobo)",
      "2 cans black beans, with their liquid",
      "1 cup stock, or water with bouillon",
      "½ tbsp red wine vinegar",
      "## Toppings (pick your favorites)",
      "Warm tortillas",
      "Sliced avocado",
      "Crumbled cheese, like feta",
      "Lime wedges",
      "Diced raw onion",
      "Fresh cilantro"
    ],
    steps: [
      "## Cook the vegetables",
      "Heat the oil in a pot and cook the onion and celery for 5 minutes.",
      "## Add the spices",
      "Add the garlic, cumin seeds and chile powder. Cook for 2 minutes.",
      "## Build the flavor",
      "Stir in the ancho chiles (if using), tomato paste, cinnamon and adobo sauce. Cook until the tomato paste turns a shade darker.",
      "## Simmer",
      "Add the black beans with their liquid and the stock. Cover and simmer for 20 minutes, stirring now and then. Add a splash more stock if it gets too thick.",
      "Stir in the red wine vinegar.",
      "## Serve",
      "Spoon into bowls and serve with tortillas and your toppings."
    ]
  },

  {
    slug: "garlic-butter-linguini",
    category: "dinners",
    icon: "noodles",
    title: "Spicy Garlic Butter Linguini",
    serves: "2 servings",
    time: "20 minutes",
    ingredients: [
      "200 g (7 oz) linguine or spaghetti",
      "75 g (about 5 tbsp) unsalted butter",
      "4 garlic cloves, finely chopped",
      "1 tsp chili flakes",
      "2½ tbsp soy sauce",
      "2½ tbsp oyster sauce",
      "3 tbsp finely grated Parmesan, plus more to serve",
      "2 tbsp finely sliced green onions",
      "## Garlic oil",
      "4 tbsp extra virgin olive oil",
      "6 garlic cloves, finely sliced"
    ],
    steps: [
      "Make the garlic oil. Warm the olive oil and sliced garlic over medium heat for 2 to 3 minutes, just until the garlic edges start turning golden. Pour it into a heatproof bowl right away. It keeps cooking there and turns evenly golden.",
      "Boil the pasta in a big pot of salted water until al dente.",
      "While it cooks, melt the butter in a large frying pan over medium-high heat with the chopped garlic and chili flakes. Don't let the garlic brown. Add the soy and oyster sauces, let it bubble for about a minute, then take it off the heat.",
      "Scoop out about a cup of the pasta water, then drain the pasta. Put the sauce back on the heat, add the pasta, and toss for 3 to 4 minutes until the sauce is thick and glossy. Toss in the Parmesan, adding a splash of pasta water if it looks dry.",
      "Serve topped with a drizzle of the garlic oil and its crispy garlic, the green onions, and extra Parmesan."
    ],
    notes: [
      "Chicken, shrimp or broccoli are all great additions.",
      "The sauce is on the salty side, so go easy on salt in the pasta water."
    ]
  },

  {
    slug: "golden-lentil-soup",
    category: "dinners",
    icon: "pot",
    title: "1-Pot Golden Curry Lentil Soup",
    serves: "4 bowls",
    time: "30 minutes",
    ingredients: [
      "¼ cup water (or 2 tbsp oil)",
      "¼ cup thinly sliced shallot or onion",
      "3 garlic cloves, minced",
      "1 tbsp fresh ginger, minced",
      "1 small serrano pepper, seeds removed, minced",
      "2 cups thinly sliced carrots",
      "1 pinch sea salt",
      "3 cups vegetable broth",
      "¾ cup canned light coconut milk",
      "1 cup red or golden lentils, rinsed",
      "2 tbsp coconut aminos",
      "1 tbsp curry powder",
      "## For serving (optional)",
      "Lemon or lime juice",
      "Cilantro",
      "Coconut cream"
    ],
    steps: [
      "Heat a large pot over medium. Add the water (or oil) and shallot and cook about 3 minutes, until soft and a little browned.",
      "Add the garlic, ginger and serrano and cook 2 to 3 minutes. Add the carrots and salt and cook 1 to 2 minutes more.",
      "Pour in the broth and coconut milk, turn the heat up, and bring to a low boil. Stir in the lentils, then turn it down to a gentle simmer.",
      "Stir in the coconut aminos and curry powder. Simmer uncovered for 12 to 16 minutes, stirring now and then, until the carrots and lentils are tender. Thin with more broth or coconut milk if it gets too thick.",
      "Taste and add salt, more aminos, or more curry powder as you like.",
      "Ladle into bowls and top with a squeeze of lemon or lime, cilantro and a swirl of coconut cream."
    ],
    notes: [
      "Keeps up to 5 days in the fridge or a month in the freezer. Reheat on the stove with a splash of broth."
    ]
  },

  {
    slug: "lemony-orzo",
    category: "dinners",
    icon: "lemon",
    title: "Lemony Orzo with Asparagus & Garlic Bread Crumbs",
    serves: "4 servings",
    ingredients: [
      "Kosher salt and black pepper",
      "1 cup orzo",
      "1 lb asparagus, trimmed and thinly sliced on a diagonal (about ¼ inch thick)",
      "5 tbsp extra-virgin olive oil, plus a little for the asparagus",
      "1 tsp lemon zest plus 3 tbsp lemon juice, plus more as needed (about 1 large lemon)",
      "½ cup panko or homemade bread crumbs",
      "1 small garlic clove, finely grated",
      "¼ cup finely grated Parmesan, plus more for serving",
      "½ cup fresh dill, mint or parsley leaves (or a mix), torn if large"
    ],
    steps: [
      "Heat the oven to 425°F. Toss the asparagus with a little olive oil, salt and pepper, spread it on a baking sheet, and roast about 10 minutes until tender.",
      "Meanwhile, cook the orzo in a pot of salted boiling water until tender. Drain it and keep the pot for the bread crumbs.",
      "Make the dressing in a large bowl: stir together 3 tbsp of the olive oil with the lemon zest and juice, and season with salt and pepper. Add the orzo and roasted asparagus and toss to coat.",
      "In the same pot, heat the last 2 tbsp of olive oil over medium. Add the panko and stir for 3 to 5 minutes until golden. Take it off the heat, stir in the garlic, and season with salt and pepper.",
      "Stir the Parmesan and herbs into the orzo. Taste and add salt, pepper or more lemon if you like. Top with the garlic bread crumbs and extra Parmesan. Serve warm or at room temperature."
    ]
  },

  {
    slug: "vegan-scallops",
    category: "dinners",
    icon: "shell",
    title: "Vegan Scallops with Garlic Butter Sauce",
    serves: "2 to 4 servings",
    time: "35 minutes, plus marinating",
    ingredients: [
      "## Scallops",
      "6 large king oyster mushrooms",
      "1 cup vegetable broth, hot",
      "2 tbsp white miso",
      "1 tbsp soy sauce or tamari",
      "1½ tsp seaweed or kelp granules",
      "1 tbsp olive oil",
      "## Lemon butter sauce",
      "3 tbsp vegan butter (1 for searing, 2 for the sauce)",
      "2 garlic cloves, minced",
      "1 lemon, juiced",
      "Sea salt and black pepper, to taste",
      "2 tbsp fresh parsley, chopped"
    ],
    steps: [
      "Scrub the mushrooms, trim off the woody ends, and cut off the caps (save them for a stir-fry). Cut the stems into 1-inch rounds.",
      "Whisk the hot broth, miso, soy sauce, kelp granules and olive oil until the miso dissolves. Add the mushrooms and marinate 15 minutes to 2 hours, or overnight for the most flavor.",
      "Melt 1 tbsp vegan butter in a large skillet over medium-high heat. Pat the mushrooms dry, then sear them flat side down in batches, 6 to 8 minutes per side, until deeply browned. Keep them warm.",
      "Wipe out the skillet if needed and melt the other 2 tbsp vegan butter. Add the garlic and stir about 1 minute until fragrant. Stir in the lemon juice and season with salt and pepper.",
      "Arrange the scallops on a plate, pour the sauce over them, and sprinkle with parsley."
    ],
    notes: [
      "Great as an appetizer, or over pasta for dinner.",
      "Leftover marinade keeps in the fridge for another batch."
    ]
  },

  {
    slug: "vodka-pasta",
    category: "dinners",
    icon: "tomato",
    title: "Vegan Penne alla Vodka",
    serves: "4 servings",
    time: "35 minutes",
    ingredients: [
      "3 tbsp olive oil",
      "1 medium sweet onion, diced",
      "4 garlic cloves, minced",
      "¼ tsp red pepper flakes",
      "1 can (28 oz) whole San Marzano tomatoes in juice",
      "⅓ cup good vodka",
      "1 tbsp tomato paste",
      "1 tbsp balsamic vinegar",
      "1 tsp salt",
      "½ tsp cracked black pepper",
      "¼ cup fresh basil, chopped",
      "½ cup coconut cream (the thick part from a can of coconut milk)",
      "1 to 2 tsp sugar",
      "½ cup grated vegan Parmesan",
      "16 oz penne"
    ],
    steps: [
      "Heat the olive oil in a large sauté pan over medium heat. Cook the onion and garlic 3 to 4 minutes until soft. Add the pepper flakes and cook 1 minute more.",
      "Add the tomatoes and vodka. Cook 5 to 7 minutes, stirring now and then, until it reduces a little.",
      "Stir in the tomato paste, balsamic, salt and pepper. Turn the heat to low, partly cover, and simmer 20 minutes until reduced by about half, stirring every few minutes.",
      "Meanwhile, cook the penne in salted water according to the package, then drain.",
      "Blend the sauce with the basil until smooth. Pour it back in the pan, stir in the coconut cream and sugar, and warm it through.",
      "Stir in the vegan Parmesan and the pasta, and toss to coat."
    ],
    notes: [
      "The sauce keeps up to a week in the fridge. It thickens as it sits, so loosen it with a splash of water or coconut milk when reheating."
    ]
  },

  {
    slug: "coconut-couscous",
    category: "dinners",
    icon: "bowl",
    title: "Coconut Couscous with Roasted Cauliflower & Chickpeas",
    serves: "4 servings",
    time: "1 hour",
    ingredients: [
      "## Spice blend",
      "1½ tsp ground cumin",
      "1½ tsp paprika",
      "1 tsp ground coriander",
      "1 tsp ground turmeric",
      "1 tsp garlic powder",
      "1 tsp onion powder",
      "½ tsp ground fennel seed",
      "½ tsp ground ginger",
      "½ tsp ground cinnamon",
      "½ tsp sumac",
      "## Cauliflower & couscous",
      "1 medium head cauliflower, cut into florets",
      "3 tbsp olive oil, divided",
      "Salt and black pepper",
      "1 small red onion, finely diced",
      "2 garlic cloves, minced",
      "1¼ cups pearl couscous",
      "1½ cups cooked or canned chickpeas, drained and rinsed",
      "2¼ cups vegetable stock",
      "1 cup full-fat coconut milk",
      "1 tbsp lime juice, plus lime wedges for serving",
      "¼ cup cilantro, chopped"
    ],
    steps: [
      "Heat the oven to 425°F and line a big baking sheet with parchment if you like. Stir all the spice blend ingredients together in a small bowl.",
      "Toss the cauliflower on the sheet with 2 tbsp olive oil, half the spice blend, and salt and pepper. Roast in a single layer 35 to 40 minutes, flipping once, until deeply golden.",
      "While it roasts, heat the last 1 tbsp oil in a deep skillet over medium. Cook the onion 6 to 7 minutes until soft. Add the garlic and the rest of the spice blend and cook 1 minute.",
      "Add the couscous and toast it for about a minute. Add the chickpeas and stock, season with salt and pepper, and bring to a boil.",
      "Lower to a simmer and cook uncovered 8 to 10 minutes, stirring often, until most of the liquid is absorbed and the couscous is tender.",
      "Stir in the coconut milk and lime juice and simmer until thick and creamy. Taste and adjust the salt and lime.",
      "Serve topped with the roasted cauliflower and cilantro, with lime wedges on the side."
    ],
    notes: [
      "Orzo works in place of the pearl couscous.",
      "A drizzle of chili crisp on top is delicious."
    ]
  },

  {
    slug: "sweet-potatoes-tahini",
    category: "dinners",
    icon: "potato",
    title: "Sweet Potatoes with Tahini Butter Chickpeas",
    serves: "4 servings",
    time: "50 minutes",
    ingredients: [
      "4 sweet potatoes",
      "Olive oil, salt and black pepper",
      "2 cans (400 g / 15 oz each) chickpeas",
      "5¼ oz kale",
      "## Tahini butter",
      "1½ oz (3 tbsp) vegan butter",
      "3 tbsp tahini",
      "½ tbsp soy sauce",
      "1 tsp maple syrup",
      "1 tbsp lime juice",
      "1 tbsp warm water, plus more as needed",
      "## To finish",
      "3 tbsp sesame seeds",
      "2 green onions, finely sliced",
      "1 tbsp crispy chili oil (optional)"
    ],
    steps: [
      "Prick the sweet potatoes all over with a fork and rub them with a little olive oil, salt and pepper. Cook them one of these ways, checking at the shorter time so they don't burn:",
      "Oven: 400°F (200°C) for 40 to 50 minutes. Air fryer: 375°F (190°C) for 30 to 35 minutes, turning once or twice. Microwave: 9 minutes on a plate lined with a kitchen towel, turning every 3 minutes. More than one potato takes longer, so keep going in 3-minute turns until they're soft.",
      "Make the tahini butter. Melt the butter, then mix it in a bowl with the tahini, soy sauce, maple syrup, lime juice and 1 tbsp warm water. It may look split or curdled at first. Keep whisking with a fork for about 2 minutes until smooth, adding a little more water if it's too thick.",
      "Drain the chickpeas and fry them in a large pan with a drizzle of olive oil and a good pinch of salt and pepper, about 8 minutes over medium heat, until they brown and start to pop. Add the kale and stir a few minutes until it wilts.",
      "When the potatoes are very tender, split each one down the middle. Add a little vegan butter inside if you like, then mash them flat with a fork and season with salt and pepper.",
      "Pile the chickpeas and kale on top, drizzle with plenty of tahini butter, and finish with chili oil (if using), sesame seeds and green onions."
    ]
  },

  // ---------------- Breakfast & Lunch ----------------

  {
    slug: "avocado-egg-salad",
    category: "brunch",
    icon: "egg",
    title: "Herby Avocado Egg Salad",
    serves: "2 servings",
    time: "10 minutes",
    ingredients: [
      "4 hard boiled eggs, chopped",
      "¼ cup finely chopped red onion",
      "¼ cup finely chopped celery",
      "¼ cup fresh parsley, packed and chopped",
      "1½ tbsp dried dill (or 3 tbsp fresh)",
      "2 tbsp plain Greek yogurt",
      "1 tsp Dijon mustard",
      "½ tsp kosher salt",
      "Lots of freshly ground black pepper, to taste",
      "2 small ripe avocados (a heaping ¾ cup)",
      "2 tbsp fresh lemon juice"
    ],
    steps: [
      "Put the eggs, onion, celery, parsley, dill, yogurt, Dijon, salt and pepper in a medium bowl. Have the lemon juice ready.",
      "Add the avocado last and pour the lemon juice right over it. Mash everything together with a fork, leaving some avocado chunks. Taste and add another pinch of salt if it needs it."
    ],
    notes: [
      "Best the day you make it, while it's bright green. It still tastes great for 2 more days. Just scrape off any browned layer on top and add a squeeze of lemon."
    ]
  },

  {
    slug: "savory-oats",
    category: "brunch",
    icon: "bowl",
    title: "Savory Oats with Spinach",
    serves: "1 serving",
    time: "15 minutes",
    ingredients: [
      "1 small shallot, minced",
      "½ cup (40 g) old-fashioned oats",
      "1½ cups (350 ml) vegetable or chicken broth",
      "1 tbsp reduced-sodium soy sauce",
      "1 generous cup baby spinach",
      "1 tbsp butter (optional)",
      "1 tbsp white miso paste (optional)",
      "Sriracha, for serving (optional)",
      "1 soft boiled egg, about 7 minutes (optional)"
    ],
    steps: [
      "Put the shallot, oats, broth, soy sauce and spinach in a small pot.",
      "Bring to a boil over high heat.",
      "Turn it down to a simmer and cook about 5 minutes, until the oats soften into a porridge.",
      "Turn off the heat and stir in the butter and miso.",
      "Spoon into a bowl and top with a drizzle of sriracha and a boiled egg if you like."
    ]
  },

  // ---------------- Salads ----------------

  {
    slug: "thai-cucumber-salad",
    category: "salads",
    icon: "cucumber",
    title: "Thai Cucumber Salad with Chicken",
    serves: "4 servings",
    time: "15 minutes",
    ingredients: [
      "## Salad",
      "1½ cups shredded chicken",
      "2 English cucumbers",
      "3 green onions, sliced",
      "Chili crisp and toasted sesame seeds, for topping",
      "## Peanut dressing",
      "¼ cup crunchy peanut butter",
      "1 tbsp fresh lime juice",
      "1 tbsp rice vinegar",
      "1 tbsp low-sodium soy sauce or tamari",
      "1 tbsp honey",
      "2 tsp toasted sesame oil",
      "1 tbsp chili crisp",
      "1 garlic clove, minced",
      "2 tsp toasted sesame seeds",
      "1 to 2 tbsp water or coconut milk, if needed"
    ],
    steps: [
      "Slice the cucumbers thin and even, with a mandoline or a sharp knife.",
      "Lay the slices out on paper towels, roll them up, and let them sit a few minutes to soak up extra water.",
      "Whisk all the dressing ingredients in a large bowl until smooth, thinning with a little water or coconut milk if needed.",
      "Add the cucumbers, chicken and green onions and toss until everything is coated.",
      "Top with more green onions, sesame seeds and a drizzle of chili crisp."
    ],
    notes: [
      "Rotisserie chicken makes this super quick.",
      "Skip the chicken and add another 1½ cups cucumber for a side salad.",
      "Keeps 3 days in the fridge. Pour off any liquid at the bottom before serving."
    ]
  },

  {
    slug: "quinoa-salad",
    category: "salads",
    icon: "salad",
    title: "Favorite Quinoa Salad",
    serves: "4 meal servings or 8 sides",
    time: "40 minutes",
    ingredients: [
      "1 cup quinoa, rinsed",
      "2 cups water",
      "1 can (15 oz) chickpeas, rinsed and drained",
      "1 medium cucumber, seeded and chopped",
      "1 medium red bell pepper, chopped",
      "¾ cup chopped red onion (about 1 small)",
      "1 cup finely chopped flat-leaf parsley (about 1 large bunch)",
      "## Dressing",
      "¼ cup olive oil",
      "¼ cup lemon juice (2 to 3 lemons)",
      "1 tbsp red wine vinegar",
      "2 garlic cloves, pressed or minced",
      "½ tsp fine sea salt",
      "Black pepper, to taste"
    ],
    steps: [
      "Bring the quinoa and water to a boil in a saucepan, then lower to a gentle simmer. Cook uncovered about 15 minutes until the water is absorbed. Take it off the heat, cover, and let it rest 5 minutes, then fluff with a fork.",
      "In a large bowl, combine the chickpeas, cucumber, bell pepper, red onion and parsley.",
      "Whisk the olive oil, lemon juice, vinegar, garlic and salt in a small bowl.",
      "When the quinoa has mostly cooled, add it to the big bowl, pour on the dressing, and toss well. Season with pepper and more salt if needed. Let it sit 5 to 10 minutes before serving."
    ],
    notes: [
      "Serve chilled or at room temperature. Keeps about 4 days in the fridge.",
      "Crumbled feta on top is a nice extra."
    ]
  },

  {
    slug: "kale-salad",
    category: "salads",
    icon: "leaf",
    title: "Easy Kale Salad",
    serves: "4 servings",
    time: "20 minutes",
    ingredients: [
      "## Salad",
      "½ lb chopped kale (about 1 bunch)",
      "1 medium Granny Smith apple",
      "1 lemon (optional)",
      "½ cup walnut halves",
      "¼ cup raisins",
      "## Dijon vinaigrette",
      "¼ cup apple cider vinegar",
      "1 garlic clove, minced",
      "1½ tbsp Dijon mustard",
      "¼ tsp salt",
      "¼ tsp freshly cracked black pepper",
      "⅓ cup olive oil"
    ],
    steps: [
      "Strip out the thick kale stems and tear the leaves into small pieces. Rinse and dry them well.",
      "Dice the apple. If you're using the lemon, squeeze its juice over the apple and toss so it doesn't brown.",
      "Whisk the vinegar, mustard, garlic, salt and pepper. Slowly whisk in the olive oil until smooth.",
      "Put the kale in a big bowl, pour on half the dressing, and massage it with clean hands for 1 to 3 minutes, until it turns darker, glossier and softer.",
      "Add the apple, walnuts and raisins and toss. Taste and add more dressing as you like."
    ],
    notes: [
      "Keeps 3 to 4 days in the fridge.",
      "Try pears instead of apple, dried cranberries instead of raisins, or a teaspoon of honey in the dressing."
    ]
  },

  // ---------------- Sides & Apps ----------------

  {
    slug: "baked-brie",
    category: "sides",
    icon: "cheese",
    title: "Brie with Caramelized Onions, Pistachio & Cranberry",
    serves: "10 servings",
    time: "30 minutes",
    ingredients: [
      "2 tbsp butter",
      "1 medium onion, cut into fourths and thinly sliced",
      "½ cup dried cranberries",
      "1 tbsp packed brown sugar",
      "1 tbsp balsamic vinegar",
      "Vegetable oil, for the plate",
      "1 round (15 oz) Brie",
      "¼ cup coarsely chopped pistachios (or slivered almonds or walnuts)",
      "Crackers, for serving"
    ],
    steps: [
      "Heat the oven to 350°F.",
      "Melt the butter in a 10-inch skillet over medium heat. Cook the onion for 10 minutes, stirring often. Stir in the cranberries, brown sugar and vinegar, and cook about 5 minutes more, stirring often, until thick and caramelized.",
      "Lightly brush an ovenproof plate with oil and set the Brie in the center. Bake uncovered 8 to 10 minutes, until soft and partly melted.",
      "Spoon the onion mixture over the Brie, sprinkle with the nuts, and serve with crackers."
    ]
  },

  {
    slug: "esquites",
    category: "sides",
    icon: "corn",
    title: "Esquites (Mexican Corn in a Cup)",
    serves: "6 servings",
    time: "25 minutes",
    ingredients: [
      "6 ears of corn, or 20 oz good frozen corn",
      "2 tbsp safflower oil",
      "1 garlic clove, minced",
      "2 tbsp mayonnaise",
      "½ tsp chili powder",
      "½ tsp fine sea salt",
      "¼ tsp freshly ground black pepper",
      "2 tbsp fresh lime juice",
      "2 green onions, sliced",
      "A handful of cilantro, chopped",
      "2 oz cotija cheese, grated"
    ],
    steps: [
      "Shuck the corn and cut the kernels off the cobs.",
      "Heat the oil in a cast iron or other heavy skillet over medium-high. When it shimmers, add the corn and leave it alone a few minutes to brown. Stir and let it sit again. Keep going until it's browned in lots of spots, 10 to 15 minutes total.",
      "Add the garlic and stir for 30 seconds. Take it off the heat and let it cool at least 10 minutes, until just warm.",
      "In a serving bowl, mix the mayonnaise, chili powder, salt, pepper and lime juice.",
      "Add the corn, green onions, cilantro and cotija and toss gently. Taste and add more of anything you like. Serve warm or at room temperature."
    ]
  },

  {
    slug: "bruschetta",
    category: "sides",
    icon: "tomato",
    title: "Bruschetta",
    time: "15 minutes",
    ingredients: [
      "5 roma tomatoes",
      "5 basil leaves",
      "4 garlic cloves",
      "Olive oil (just eyeball it)",
      "3 to 4 caps of balsamic vinegar",
      "Sliced French bread, toasted, or crackers"
    ],
    steps: [
      "Chop the tomatoes and basil, and mince the garlic.",
      "Mix everything together with a drizzle of olive oil and the balsamic.",
      "Let it sit for 10 minutes.",
      "Serve on toasted French bread slices or crackers."
    ]
  },

  {
    slug: "pan-con-tomate",
    category: "sides",
    icon: "toast",
    title: "Pan con Tomate (Spanish Tomato Bread)",
    serves: "10 slices",
    time: "10 minutes",
    ingredients: [
      "1 loaf ciabatta or other hearty bread",
      "3 large, very ripe tomatoes",
      "Extra virgin olive oil",
      "1 to 2 garlic cloves, halved",
      "Sea salt or kosher salt",
      "A small splash of lime juice (optional)"
    ],
    steps: [
      "Turn on the broiler with a rack about 6 inches below it.",
      "Cut the loaf in half lengthwise, then into 2-inch pieces. Brush generously with olive oil and broil on a sheet pan up to 3 minutes, until lightly golden.",
      "Slice a little off the end of each tomato and grate the cut side on the big holes of a box grater into a bowl, until only the skin is left. Toss the skins. Season the tomato with salt, and a splash of lime juice if you like.",
      "While the bread is hot, rub it with the cut side of the garlic. Spoon the tomato on top and serve right away."
    ],
    notes: [
      "Serve it immediately, before the tomato makes the bread soggy."
    ]
  },

  {
    slug: "focaccia",
    category: "sides",
    icon: "focaccia",
    title: "No-Fuss Focaccia",
    serves: "One 9x13 pan",
    time: "1 hour 30 minutes",
    ingredients: [
      "## Dough",
      "5 tbsp (60 g) olive oil, divided",
      "1½ cups (340 g) warm water",
      "1¼ tsp (8 g) table salt",
      "3½ cups (420 g) all-purpose flour",
      "1 tbsp instant yeast",
      "4 tsp pizza dough flavor (optional)",
      "¼ cup cheddar cheese powder (optional)",
      "## Topping",
      "1 tbsp olive oil, for drizzling",
      "Pizza seasoning or dried herbs (optional)"
    ],
    steps: [
      "Lightly grease a 9x13 pan with nonstick spray, then drizzle about 2 tbsp of the olive oil over it.",
      "Weigh the flour, or spoon it into the cup and level it off. Add the other 3 tbsp olive oil and the rest of the dough ingredients, and beat on high speed with an electric mixer for 60 seconds.",
      "Scrape the sticky dough into the pan, cover, and let it rise at room temperature for 60 minutes, until puffy.",
      "While it rises, heat the oven to 375°F.",
      "Poke the dough all over with your fingertip. Drizzle with olive oil and sprinkle with seasoning if you like.",
      "Bake 25 to 30 minutes, until golden brown. Let it sit in the pan 5 minutes, then move it to a rack. Serve warm or at room temperature."
    ],
    notes: [
      "For a cheesy version, mix 1 cup diced or crumbled cheese into the dough after beating it.",
      "For whole wheat, swap 1½ cups of the flour for 1½ cups (170 g) whole wheat flour."
    ]
  },

  // ---------------- Sauces & Dressings ----------------

  {
    slug: "spinach-basil-pesto",
    category: "sauces",
    icon: "jar",
    title: "Spinach Basil Pesto",
    serves: "24 servings",
    time: "20 minutes",
    ingredients: [
      "1½ cups baby spinach",
      "¾ cup fresh basil leaves",
      "½ cup toasted pine nuts",
      "½ cup grated Parmesan",
      "½ cup extra-virgin olive oil, divided",
      "4 garlic cloves, peeled and quartered",
      "1 tbsp fresh lemon juice",
      "¾ tsp kosher salt",
      "½ tsp lemon zest",
      "½ tsp freshly ground black pepper"
    ],
    steps: [
      "Put the spinach, basil, pine nuts, Parmesan, 2 tbsp of the olive oil, garlic, lemon juice, salt, lemon zest and pepper in a food processor. Blend until nearly smooth, scraping down the sides as needed.",
      "With the processor running, drizzle in the rest of the olive oil until smooth."
    ]
  },

  {
    slug: "pesto-vinaigrette",
    category: "sauces",
    icon: "bottle",
    title: "Pesto Vinaigrette",
    serves: "About 3 cups",
    time: "5 minutes",
    ingredients: [
      "1 tbsp salt",
      "4 cups basil",
      "1 tbsp smashed garlic",
      "⅓ cup extra virgin olive oil",
      "½ cup apple cider vinegar",
      "½ cup water",
      "½ cup grapeseed oil",
      "A pinch of umami seasoning"
    ],
    steps: [
      "Put everything except the two oils in a blender or food processor.",
      "Blend on high for 1 minute.",
      "Turn it off and scrape down the sides with a spatula.",
      "Blend on low and slowly pour in both oils until it's well combined.",
      "Taste and adjust the seasoning."
    ]
  },

  {
    slug: "chimichurri",
    category: "sauces",
    icon: "sprig",
    title: "Chimichurri",
    time: "10 minutes",
    ingredients: [
      "1 cup fresh flat-leaf parsley, finely chopped",
      "3 to 4 garlic cloves, minced",
      "2 tbsp fresh oregano, chopped (or 2 tsp dried)",
      "½ tsp red pepper flakes (more if you like heat)",
      "½ tsp kosher salt, plus more to taste",
      "¼ tsp freshly ground black pepper",
      "2 tbsp red wine vinegar",
      "½ cup extra-virgin olive oil"
    ],
    steps: [
      "Chop the parsley and mince the garlic, and put them in a bowl.",
      "Add the rest of the ingredients except the olive oil.",
      "Slowly stir in the olive oil."
    ]
  },

  // ---------------- Sweets ----------------

  {
    slug: "chocolate-chip-cookies",
    category: "sweets",
    icon: "cookie",
    title: "Chewy Chocolate Chip Cookies",
    serves: "About 20 cookies",
    time: "40 minutes",
    ingredients: [
      "½ cup unsalted butter, melted and cooled 5 minutes",
      "¾ cup light brown sugar, packed",
      "½ cup granulated sugar",
      "1 large egg",
      "1 tsp vanilla extract",
      "1⅓ cups all-purpose flour",
      "½ tsp baking soda",
      "A pinch of salt",
      "1 cup chopped dark chocolate (or any chocolate you like)",
      "Flaky sea salt, for the tops (optional)"
    ],
    steps: [
      "Beat the cooled melted butter with both sugars until combined.",
      "Mix in the egg and vanilla until smooth.",
      "Add the flour, baking soda and salt and stir by hand just until combined. Fold in the chocolate. Don't overmix.",
      "Roll the dough into balls of about 1½ tbsp each.",
      "Chill the dough balls at least 20 minutes. Longer is even better, and you can freeze them too.",
      "Heat the oven to 350°F and line a baking sheet with parchment.",
      "Bake 10 to 11 minutes, until the edges are golden. Sprinkle with flaky salt if you like. They'll look a little underdone, but they keep baking as they cool.",
      "Let them cool on the sheet for 5 minutes."
    ],
    notes: [
      "To freeze dough: chill the scooped balls on a lined sheet until firm, about 1 hour, then bag them. Bake straight from frozen, adding about a minute. Keeps 3 months.",
      "Baked cookies stay soft in an airtight container for up to a week. Warm one for 10 seconds in the microwave."
    ]
  },

  {
    slug: "sweet-potato-brownies",
    category: "sweets",
    icon: "brownie",
    title: "Healthy Sweet Potato Brownies",
    serves: "12 brownies",
    time: "45 minutes, plus cooling",
    ingredients: [
      "1 cup mashed sweet potato",
      "1 cup unsweetened almond butter",
      "2 large eggs",
      "⅔ cup pure maple syrup",
      "2 tsp vanilla extract",
      "⅔ cup cocoa powder",
      "½ tsp baking soda",
      "½ tsp ground cinnamon (optional)",
      "1 tsp sea salt",
      "1 cup chocolate chips"
    ],
    steps: [
      "Boil peeled sweet potato chunks for 15 to 20 minutes until very tender, then mash and measure 1 cup. You can do this up to 5 days ahead.",
      "Heat the oven to 350°F and line a 9-inch square pan with parchment.",
      "In a large bowl, mix the sweet potato, almond butter, eggs, maple syrup and vanilla until smooth.",
      "Stir in the cocoa powder, baking soda, salt and cinnamon until thick and creamy.",
      "Fold in the chocolate chips and spread the batter evenly in the pan. Sprinkle a few extra chips on top if you like.",
      "Bake on the middle rack 23 to 28 minutes. Take them out at 23 minutes for fudgy brownies.",
      "Cool at least an hour before slicing, or they'll be crumbly."
    ],
    notes: [
      "Keeps 5 days in the fridge, or freeze individual pieces for a couple of months."
    ]
  }
];
