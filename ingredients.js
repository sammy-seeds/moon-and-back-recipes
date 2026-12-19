// Ingredient weights for the converter, in grams per 1 US cup (236.59 ml).
//
// Dry and solid ingredients come from King Arthur Baking's ingredient weight
// chart, which assumes the spoon-and-level method (spoon it into the cup,
// sweep off the top). Liquids use their measured density (USDA values),
// which is more exact than the chart's rounded 8 oz per cup.
//
// To add one: { name: "Name", g: grams per cup, group: "Group" }

window.INGREDIENTS = [
  // Flours and starches
  { name: "All-purpose flour",          g: 120,   group: "Flours & starches" },
  { name: "Bread flour",                g: 120,   group: "Flours & starches" },
  { name: "Cake flour",                 g: 120,   group: "Flours & starches" },
  { name: "Whole wheat flour",          g: 113,   group: "Flours & starches" },
  { name: "'00' pizza flour",           g: 116,   group: "Flours & starches" },
  { name: "Almond flour",               g: 96,    group: "Flours & starches" },
  { name: "Semolina",                   g: 163,   group: "Flours & starches" },
  { name: "Cornmeal",                   g: 138,   group: "Flours & starches" },
  { name: "Cornstarch",                 g: 112,   group: "Flours & starches" },
  { name: "Cocoa powder",               g: 84,    group: "Flours & starches" },

  // Sugars and sweeteners
  { name: "Granulated sugar",           g: 198,   group: "Sugars & sweeteners" },
  { name: "Brown sugar (packed)",       g: 213,   group: "Sugars & sweeteners" },
  { name: "Powdered sugar",             g: 113,   group: "Sugars & sweeteners" },
  { name: "Honey",                      g: 336,   group: "Sugars & sweeteners" },
  { name: "Maple syrup",                g: 312,   group: "Sugars & sweeteners" },
  { name: "Molasses",                   g: 340,   group: "Sugars & sweeteners" },
  { name: "Corn syrup",                 g: 312,   group: "Sugars & sweeteners" },
  { name: "Agave syrup",                g: 336,   group: "Sugars & sweeteners" },
  { name: "Jam or preserves",           g: 340,   group: "Sugars & sweeteners" },

  // Fats and oils
  { name: "Butter",                     g: 226,   group: "Fats & oils", butter: true },
  { name: "Olive oil",                  g: 216,   group: "Fats & oils" },
  { name: "Vegetable or canola oil",    g: 218,   group: "Fats & oils" },
  { name: "Coconut oil (solid)",        g: 226,   group: "Fats & oils" },
  { name: "Shortening",                 g: 184,   group: "Fats & oils" },
  { name: "Peanut butter",              g: 270,   group: "Fats & oils" },
  { name: "Mayonnaise",                 g: 226,   group: "Fats & oils" },

  // Dairy
  { name: "Milk",                       g: 244,   group: "Dairy" },
  { name: "Buttermilk",                 g: 245,   group: "Dairy" },
  { name: "Heavy cream",                g: 238,   group: "Dairy" },
  { name: "Half and half",              g: 242,   group: "Dairy" },
  { name: "Sour cream",                 g: 230,   group: "Dairy" },
  { name: "Plain yogurt",               g: 245,   group: "Dairy" },
  { name: "Cream cheese",               g: 227,   group: "Dairy" },
  { name: "Cottage cheese",             g: 226,   group: "Dairy" },
  { name: "Ricotta",                    g: 246,   group: "Dairy" },
  { name: "Parmesan (grated)",          g: 100,   group: "Dairy" },
  { name: "Cheddar (shredded)",         g: 113,   group: "Dairy" },

  // Liquids
  { name: "Water",                      g: 236.6, group: "Liquids" },
  { name: "Broth or stock",             g: 240,   group: "Liquids" },
  { name: "Wine",                       g: 236,   group: "Liquids" },
  { name: "Soy sauce",                  g: 256,   group: "Liquids" },
  { name: "Vinegar",                    g: 239,   group: "Liquids" },
  { name: "Balsamic vinegar",           g: 256,   group: "Liquids" },
  { name: "Vanilla extract",            g: 208,   group: "Liquids" },

  // Salt, leavening and spices
  { name: "Table salt",                 g: 288,   group: "Salt, yeast & leavening" },
  { name: "Kosher salt (Diamond Crystal)", g: 128, group: "Salt, yeast & leavening" },
  { name: "Kosher salt (Morton)",       g: 256,   group: "Salt, yeast & leavening" },
  { name: "Instant yeast",              g: 149,   group: "Salt, yeast & leavening" },
  { name: "Active dry yeast",           g: 149,   group: "Salt, yeast & leavening" },
  { name: "Baking powder",              g: 192,   group: "Salt, yeast & leavening" },
  { name: "Baking soda",                g: 288,   group: "Salt, yeast & leavening" },
  { name: "Ground cinnamon",            g: 125,   group: "Salt, yeast & leavening" },
  { name: "Miso paste",                 g: 272,   group: "Salt, yeast & leavening" },

  // Grains, nuts and extras
  { name: "White rice (uncooked)",      g: 198,   group: "Grains, nuts & extras" },
  { name: "Rolled oats",                g: 80,    group: "Grains, nuts & extras" },
  { name: "Chocolate chips",            g: 170,   group: "Grains, nuts & extras" },
  { name: "Walnuts (chopped)",          g: 113,   group: "Grains, nuts & extras" },
  { name: "Pecans (chopped)",           g: 114,   group: "Grains, nuts & extras" },
  { name: "Raisins",                    g: 149,   group: "Grains, nuts & extras" },
  { name: "Sesame seeds",               g: 142,   group: "Grains, nuts & extras" },
  { name: "Shredded coconut (sweetened)", g: 85,  group: "Grains, nuts & extras" }
];
