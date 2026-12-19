// Kitchen converter: amounts (volume, weight, cups <-> grams) and oven temperatures.
// Exact US and metric definitions, so unit-to-unit math has no rounding until display.

(function () {
  // ---------- Exact unit definitions ----------
  var TSP_ML = 4.92892159375;   // 1 US teaspoon
  var CUP_ML = 236.5882365;     // 1 US cup = 48 tsp
  var UNITS = {
    cup:  { label: "cup",   plural: "cups",   type: "vol", ml: CUP_ML },
    tbsp: { label: "tbsp",  plural: "tbsp",   type: "vol", ml: TSP_ML * 3 },
    tsp:  { label: "tsp",   plural: "tsp",    type: "vol", ml: TSP_ML },
    floz: { label: "fl oz", plural: "fl oz",  type: "vol", ml: TSP_ML * 6 },
    ml:   { label: "ml",    plural: "ml",     type: "vol", ml: 1, metric: true },
    l:    { label: "L",     plural: "L",      type: "vol", ml: 1000, metric: true },
    g:    { label: "g",     plural: "g",      type: "wt",  g: 1, metric: true },
    kg:   { label: "kg",    plural: "kg",     type: "wt",  g: 1000, metric: true },
    oz:   { label: "oz",    plural: "oz",     type: "wt",  g: 28.349523125 },
    lb:   { label: "lb",    plural: "lb",     type: "wt",  g: 453.59237 }
  };
  var PINT_ML = CUP_ML * 2;
  var QUART_ML = CUP_ML * 4;
  var STICK_G = 113.398;          // 1 stick of butter = 4 oz

  var INGREDIENTS = window.INGREDIENTS || [];

  // ---------- State (remembered on this phone) ----------
  var state = { unit: "cup", ing: -1 };
  try {
    var saved = JSON.parse(localStorage.getItem("moon-convert") || "null");
    if (saved) {
      if (UNITS[saved.unit]) state.unit = saved.unit;
      if (typeof saved.ing === "number" && saved.ing < INGREDIENTS.length) state.ing = saved.ing;
    }
  } catch (e) {}
  function remember() {
    try { localStorage.setItem("moon-convert", JSON.stringify({ unit: state.unit, ing: state.ing })); } catch (e) {}
  }

  // ---------- Number helpers ----------
  var FRAC_CHARS = { "1/8": "⅛", "1/4": "¼", "3/8": "⅜", "1/2": "½", "5/8": "⅝", "3/4": "¾", "7/8": "⅞", "1/3": "⅓", "2/3": "⅔" };
  var UNICODE_FRACS = { "⅛": 1 / 8, "¼": 1 / 4, "⅜": 3 / 8, "½": 1 / 2, "⅝": 5 / 8, "¾": 3 / 4, "⅞": 7 / 8, "⅓": 1 / 3, "⅔": 2 / 3 };

  // Reads "1.5", "1 1/2", "3/4", "1½", ",5"
  function parseAmount(text) {
    var s = String(text || "").trim().replace(",", ".");
    if (!s) return 0;
    var extra = 0;
    s = s.replace(/[⅛¼⅜½⅝¾⅞⅓⅔]/g, function (ch) { extra += UNICODE_FRACS[ch]; return " "; }).trim();
    var total = 0;
    var parts = s.split(/\s+/).filter(Boolean);
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      if (p.indexOf("/") > -1) {
        var ab = p.split("/");
        var a = parseFloat(ab[0]), b = parseFloat(ab[1]);
        if (isNaN(a) || isNaN(b) || b === 0) return NaN;
        total += a / b;
      } else {
        var n = parseFloat(p);
        if (isNaN(n)) return NaN;
        total += n;
      }
    }
    return total + extra;
  }

  function trimZeros(str) {
    return str.indexOf(".") > -1 ? str.replace(/\.?0+$/, "") : str;
  }

  function withCommas(str) {
    var parts = str.split(".");
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return parts.join(".");
  }

  // Sensible decimals for each kind of unit
  function fmt(x, unit) {
    var d;
    if (unit === "g" || unit === "ml") d = x < 1 ? 2 : x < 10 ? 1 : 0;
    else if (unit === "kg" || unit === "l") d = 3;
    else if (unit === "oz") d = x < 10 ? 2 : 1;
    else if (unit === "lb") d = x < 0.1 ? 3 : 2;
    else d = x < 0.1 ? 3 : 2; // tsp, tbsp, cups, fl oz, sticks
    return withCommas(trimZeros(x.toFixed(d)));
  }

  // Nearest kitchen fraction (eighths and thirds), if it's close
  function kitchenFraction(x) {
    if (x <= 0) return null;
    var best = null;
    [2, 3, 4, 8].forEach(function (den) {
      var n = Math.round(x * den);
      if (n === 0) return;
      var err = Math.abs(n / den - x);
      if (!best || err < best.err - 1e-12) best = { n: n, den: den, err: err };
    });
    if (!best) return null;
    if (best.err > Math.max(0.02 * x, 0.004)) return null;
    var whole = Math.floor(best.n / best.den);
    var rem = best.n - whole * best.den;
    var g = gcd(rem, best.den);
    var fracKey = rem ? (rem / g) + "/" + (best.den / g) : "";
    var fracChar = fracKey ? FRAC_CHARS[fracKey] : "";
    var str = (whole ? String(whole) : "") + fracChar;
    return { text: str || "0", exact: best.err < 1e-9 };
  }

  function gcd(a, b) { return b ? gcd(b, a % b) : a; }

  // ---------- Measuring-cup breakdown ----------
  // Finds the simplest set of standard cups and spoons that adds up to the amount.
  var CUP_FRACS = [
    { tsp: 0, text: "" },
    { tsp: 12, text: "¼ cup" },
    { tsp: 16, text: "⅓ cup" },
    { tsp: 24, text: "½ cup" },
    { tsp: 32, text: "⅔ cup" },
    { tsp: 36, text: "¾ cup" }
  ];
  var EIGHTH_TEXT = ["", "⅛", "¼", "⅜", "½", "⅝", "¾", "⅞"];

  function bits(n) { var c = 0; while (n) { c += n & 1; n >>= 1; } return c; }

  function breakdown(ml) {
    var T = ml / TSP_ML; // total in teaspoons
    if (!(T > 0)) return null;
    if (T < 1 / 16) return { text: "A pinch (less than ⅛ tsp)", approx: true };
    if (T > 48 * 40) return null;

    var tol = Math.max(T * 0.015, 1 / 16);
    var c0 = Math.floor(T / 48);
    var best = null;
    for (var c = Math.max(0, c0 - 1); c <= c0 + 1; c++) {
      for (var f = 0; f < CUP_FRACS.length; f++) {
        for (var n = 0; n <= 3; n++) {
          for (var e = 0; e <= 23; e++) {
            var total = c * 48 + CUP_FRACS[f].tsp + n * 3 + e / 8;
            var err = Math.abs(total - T);
            var pieces = c + (f ? 1 : 0) + n + Math.floor(e / 8) + bits(e % 8);
            if (pieces === 0) continue;
            var ok = err <= tol;
            var cand = { c: c, f: f, n: n, e: e, err: err, pieces: pieces, ok: ok };
            if (!best || better(cand, best)) best = cand;
          }
        }
      }
    }
    if (!best) return null;

    var parts = [];
    if (best.c && best.f) parts.push(best.c + CUP_FRACS[best.f].text.replace(" cup", "") + " cups");
    else if (best.c) parts.push(best.c + (best.c === 1 ? " cup" : " cups"));
    else if (best.f) parts.push(CUP_FRACS[best.f].text);
    if (best.n) parts.push(best.n + " tbsp");
    if (best.e) {
      var wholeTsp = Math.floor(best.e / 8);
      var rem = best.e % 8;
      parts.push((wholeTsp ? wholeTsp : "") + EIGHTH_TEXT[rem] + " tsp");
    }
    return { text: parts.join(" + "), approx: best.err > T * 0.005 };
  }

  function better(a, b) {
    if (a.ok !== b.ok) return a.ok;
    if (a.ok) {
      if (a.pieces !== b.pieces) return a.pieces < b.pieces;
      return a.err < b.err - 1e-9;
    }
    if (Math.abs(a.err - b.err) > 1e-9) return a.err < b.err;
    return a.pieces < b.pieces;
  }

  // ---------- Building the page ----------
  var $ = function (id) { return document.getElementById(id); };

  function buildUnitChips() {
    var vol = $("units-vol"), wt = $("units-wt");
    Object.keys(UNITS).forEach(function (key) {
      var u = UNITS[key];
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.textContent = u.label;
      b.setAttribute("data-unit", key);
      b.addEventListener("click", function () {
        state.unit = key;
        remember();
        render();
      });
      (u.type === "vol" ? vol : wt).appendChild(b);
    });
  }

  function buildIngredientPicker() {
    var sel = $("ingredient");
    var none = document.createElement("option");
    none.value = "-1";
    none.textContent = "No ingredient";
    sel.appendChild(none);
    var groups = {};
    INGREDIENTS.forEach(function (ing, i) {
      if (!groups[ing.group]) {
        groups[ing.group] = document.createElement("optgroup");
        groups[ing.group].label = ing.group;
        sel.appendChild(groups[ing.group]);
      }
      var o = document.createElement("option");
      o.value = String(i);
      o.textContent = ing.name;
      groups[ing.group].appendChild(o);
    });
    sel.addEventListener("change", function () {
      state.ing = parseInt(sel.value, 10);
      remember();
      render();
    });
  }

  function row(list, value, unitText, note) {
    var li = document.createElement("li");
    var v = document.createElement("span");
    v.className = "val";
    v.textContent = value;
    var u = document.createElement("span");
    u.className = "unit";
    u.textContent = unitText;
    li.appendChild(v);
    li.appendChild(u);
    if (note) {
      var n = document.createElement("span");
      n.className = "approx";
      n.textContent = note;
      li.appendChild(n);
    }
    list.appendChild(li);
  }

  function volNote(x) {
    var f = kitchenFraction(x);
    if (!f) return "";
    // Only show when it adds something beyond the decimal
    if (f.text === fmt(x, "cup")) return "";
    return (f.exact ? "= " : "≈ ") + f.text;
  }

  // Puts the main answer on screen, keeping "1 tbsp" etc. from splitting across lines
  function setBig(el, text) {
    el.textContent = "";
    String(text).split(" + ").forEach(function (part, i) {
      if (i) el.appendChild(document.createTextNode(" + "));
      var span = document.createElement("span");
      span.className = "nowrap";
      span.textContent = part;
      el.appendChild(span);
    });
  }

  function render() {
    // Chips
    Array.prototype.forEach.call(document.querySelectorAll("[data-unit]"), function (b) {
      b.classList.toggle("on", b.getAttribute("data-unit") === state.unit);
    });
    $("ingredient").value = String(state.ing);

    var typed = parseAmount($("amount").value);
    var bad = isNaN(typed);
    $("amount").classList.toggle("bad", bad);
    var amount = bad ? 0 : typed;

    var unit = UNITS[state.unit];
    var ing = state.ing >= 0 ? INGREDIENTS[state.ing] : null;

    // Echo what was entered, e.g. "1½ cups of Bread flour"
    var amtText = kitchenFraction(amount);
    var amtStr = amtText && amtText.exact ? amtText.text : fmt(amount, state.unit);
    $("echo").textContent = amount > 0
      ? amtStr + " " + (amount === 1 ? unit.label : unit.plural) + (ing ? " of " + ing.name.toLowerCase() : "")
      : "";

    var big = $("big"), bigSub = $("big-sub"), list = $("results"), hint = $("hint");
    list.innerHTML = "";
    big.textContent = "";
    bigSub.textContent = "";
    hint.textContent = "";
    $("answer").classList.toggle("empty", !(amount > 0));
    if (!(amount > 0)) return;

    var ml = null, g = null;
    if (unit.type === "vol") {
      ml = amount * unit.ml;
      if (ing) g = ml / CUP_ML * ing.g;
    } else {
      g = amount * unit.g;
      if (ing) ml = g / ing.g * CUP_ML;
    }

    // ---- The main answer ----
    if (unit.type === "vol" && g != null) {
      setBig(big, fmt(g, "g") + " g");
      bigSub.textContent = fmt(g / UNITS.oz.g, "oz") + " oz by weight";
    } else if (unit.type === "wt" && ml != null) {
      var bd = breakdown(ml);
      setBig(big, bd ? (bd.approx ? "About " : "") + bd.text : fmt(ml / CUP_ML, "cup") + " cups");
      var cupsVal = ml / CUP_ML;
      bigSub.textContent = cupsVal >= 0.25
        ? "That's " + fmt(cupsVal, "cup") + (fmt(cupsVal, "cup") === "1" ? " cup" : " cups")
        : "That's " + fmt(ml / TSP_ML, "tsp") + " tsp";
    } else if (unit.type === "vol") {
      if (unit.metric) {
        var bd2 = breakdown(ml);
        setBig(big, bd2 ? (bd2.approx ? "About " : "") + bd2.text : fmt(ml / CUP_ML, "cup") + " cups");
        bigSub.textContent = "With US measuring cups and spoons";
      } else {
        setBig(big, fmt(ml, "ml") + " ml");
        var bd3 = breakdown(ml);
        if (bd3 && bd3.text !== $("echo").textContent) {
          bigSub.textContent = "Measure: " + (bd3.approx ? "about " : "") + bd3.text;
        }
      }
      hint.textContent = "Pick an ingredient to see the weight in grams.";
    } else {
      if (unit.metric) {
        var oz = g / UNITS.oz.g;
        if (oz >= 16) {
          var lbs = Math.floor(oz / 16);
          var restOz = oz - lbs * 16;
          setBig(big, lbs + " lb " + fmt(restOz, "oz") + " oz");
        } else {
          setBig(big, fmt(oz, "oz") + " oz");
        }
        bigSub.textContent = "Weight ounces, not fluid ounces";
      } else {
        setBig(big, fmt(g, "g") + " g");
      }
      hint.textContent = "Pick an ingredient to see it in cups and spoons.";
    }

    // ---- Everything else ----
    if (ml != null) {
      var cups = ml / CUP_ML;
      if (state.unit !== "cup") row(list, fmt(cups, "cup"), cups === 1 ? "cup" : "cups", volNote(cups));
      if (state.unit !== "tbsp") row(list, fmt(ml / UNITS.tbsp.ml, "tbsp"), "tbsp", volNote(ml / UNITS.tbsp.ml));
      if (state.unit !== "tsp") row(list, fmt(ml / TSP_ML, "tsp"), "tsp", volNote(ml / TSP_ML));
      if (state.unit !== "floz") row(list, fmt(ml / UNITS.floz.ml, "floz"), "fl oz");
      if (state.unit !== "ml") row(list, fmt(ml, "ml"), "ml");
      if (state.unit !== "l") row(list, fmt(ml / 1000, "l"), "L");
      if (ml >= PINT_ML) {
        row(list, fmt(ml / PINT_ML, "cup"), "pints", volNote(ml / PINT_ML));
        row(list, fmt(ml / QUART_ML, "cup"), "quarts", volNote(ml / QUART_ML));
      }
    }
    if (g != null) {
      if (state.unit !== "g") row(list, fmt(g, "g"), "g");
      if (state.unit !== "oz") row(list, fmt(g / UNITS.oz.g, "oz"), "oz (weight)");
      if (state.unit !== "lb") row(list, fmt(g / UNITS.lb.g, "lb"), "lb");
      if (state.unit !== "kg") row(list, fmt(g / 1000, "kg"), "kg");
      if (ing && ing.butter) {
        var sticks = g / STICK_G;
        row(list, fmt(sticks, "cup"), fmt(sticks, "cup") === "1" ? "stick of butter" : "sticks of butter", volNote(sticks));
      }
    }
  }

  // ---------- Oven temperatures ----------
  var tempUnit = "F";
  function renderTemp() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-temp]"), function (b) {
      b.classList.toggle("on", b.getAttribute("data-temp") === tempUnit);
    });
    var v = parseAmount($("temp").value);
    var out = $("temp-out"), sub = $("temp-sub");
    $("temp-answer").classList.toggle("empty", !$("temp").value.trim() || isNaN(v));
    if (!$("temp").value.trim() || isNaN(v)) { out.textContent = ""; sub.textContent = ""; return; }
    if (tempUnit === "F") {
      var c = (v - 32) * 5 / 9;
      out.textContent = trimZeros(c.toFixed(1)) + "°C";
      sub.textContent = "Convection oven: " + Math.round(v - 25) + "°F";
    } else {
      var f = v * 9 / 5 + 32;
      out.textContent = trimZeros(f.toFixed(1)) + "°F";
      sub.textContent = "Set a US oven to " + Math.round(f / 5) * 5 + "°F" +
        "  ·  Convection: " + (Math.round(f / 5) * 5 - 25) + "°F";
    }
  }

  function buildOvenTable() {
    var tbody = $("oven-rows");
    [250, 275, 300, 325, 350, 375, 400, 425, 450, 475, 500].forEach(function (f) {
      var tr = document.createElement("tr");
      [f + "°F", Math.round((f - 32) * 5 / 9) + "°C", (f - 25) + "°F"].forEach(function (t) {
        var td = document.createElement("td");
        td.textContent = t;
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
  }

  // ---------- Tabs ----------
  function showTab(name) {
    Array.prototype.forEach.call(document.querySelectorAll("[data-tab]"), function (b) {
      b.classList.toggle("on", b.getAttribute("data-tab") === name);
    });
    $("panel-amounts").hidden = name !== "amounts";
    $("panel-temps").hidden = name !== "temps";
  }

  // ---------- Start ----------
  buildUnitChips();
  buildIngredientPicker();
  buildOvenTable();

  $("amount").addEventListener("input", render);
  $("clear").addEventListener("click", function () {
    $("amount").value = "";
    render();
    $("amount").focus();
  });
  $("temp").addEventListener("input", renderTemp);
  Array.prototype.forEach.call(document.querySelectorAll("[data-temp]"), function (b) {
    b.addEventListener("click", function () { tempUnit = b.getAttribute("data-temp"); renderTemp(); });
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-tab]"), function (b) {
    b.addEventListener("click", function () { showTab(b.getAttribute("data-tab")); });
  });

  showTab("amounts");
  render();
  renderTemp();

  // Exposed for testing
  window.__convert = { parseAmount: parseAmount, breakdown: breakdown, kitchenFraction: kitchenFraction, UNITS: UNITS };
})();
