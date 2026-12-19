// Weekly cards. Add a new object at the top each week; the first one is "this week".
window.CARDS = [
  {
    id: 'card-02',
    no: '02',
    date: 'Sat 19 Dec',
    brewer: 'Chemex + V60',
    title: 'Chemex vs V60, Same Bean',
    source: 'After Lance Hedrick\'s "Two and Through" V60 · half batch on each brewer',
    question: 'Same bean, same recipe: which brewer gives you more sweetness and clearer notes?',
    look: ['V60: brighter, clearer', 'Chemex: cleaner, rounder', 'honey sweetness', 'soft acidity'],
    stats: { dose: '2×16.5g', water: '2×250g', temp: '87°C', grind: '4.5 / 6.5', time: 'V60 ~2:00 · Chemex ~3:00', cup: '~430' },
    note: '<b>Prep:</b> rinse both filters hot. Grind 16.5 g at Ode 4.5 for the V60 and 16.5 g at Ode 6.5 for the Chemex. Brew the V60 first, then the Chemex with the same steps. <b>Water in</b> 2 × 250 g → <b>in the cups</b> about 430 mL (~215 each). Ratio 1:15.',
    stepsTitle: 'Pour steps · same on both brewers',
    steps: [
      { at: 0, end: 20, t: '0:00', title: 'Gentle spirals', text: 'Pour gently in spirals, wet all the grounds', w: '→ 50 g' },
      { at: 20, end: 40, t: '0:20', title: 'Gentle spirals', text: 'Pour gently in spirals', w: '→ 85 g' },
      { at: 40, end: 60, t: '0:40', title: 'Gentle spirals', text: 'Pour gently in spirals', w: '→ 115 g' },
      { at: 60, end: 120, t: '1:00', title: 'Fast centre pour', text: 'Pour fast into the centre. No swirl.', w: '→ 250 g' },
      { at: 120, end: 180, t: '~2:00', title: 'Drawdown', text: 'V60 done ~1:45–2:10 · Chemex ~2:45–3:15', w: '250 g', stop: true }
    ],
    finish: 'Now brew the second one, then taste both side by side',
    fixes: [['Both thin or sour?', 'One step finer on both'], ['Both bitter or dry?', 'One step coarser on both, or 85°C']]
  },
  {
    id: 'card-02-breakfast',
    no: '02',
    date: 'Fri 18 Dec',
    brewer: 'Chemex',
    title: 'Breakfast Chemex, Mumtd Colombia',
    source: 'Breakfast pairing with eggs, toast, cheese and butter',
    question: 'Does the caramel sweetness carry through next to butter and cheese?',
    look: ['caramel', 'brown sugar', 'blackberry', 'rich body'],
    stats: { dose: '32g', water: '500g', temp: '93°C', grind: '~7', time: '4:00–4:45', cup: '~430' },
    note: '<b>Prep:</b> rinse the filter with hot water and pour the rinse water away. <b>Water in</b> 500 g → <b>in the cup</b> about 430 mL. Ratio 1:15.6.',
    stepsTitle: 'Brew steps',
    steps: [
      { at: 0, end: 45, t: '0:00', title: 'Bloom', text: 'Bloom to 70 g and swirl', w: '70 g' },
      { at: 45, end: 90, t: '0:45', title: 'Pour to 250 g', text: 'Pour slowly in circles', w: '→ 250 g' },
      { at: 90, end: 135, t: '1:30', title: 'Pour to 400 g', text: 'Pour slowly in circles', w: '→ 400 g' },
      { at: 135, end: 240, t: '2:15', title: 'Pour to 500 g', text: 'Final pour, then let it draw down', w: '→ 500 g' },
      { at: 240, end: 285, t: '4:00', title: 'Drawdown done', text: 'Drawdown done by 4:00–4:45. Lift the filter.', w: '', stop: true }
    ],
    finish: 'Swirl, pour and taste with breakfast',
    fixes: [['Bitter or drying?', 'One step coarser: Ode 8'], ['Thin or sour?', 'One step finer: Ode 6']]
  },
  {
    id: 'card-01',
    no: '01',
    date: 'Fri 18 Dec',
    brewer: 'AeroPress XL',
    title: 'AeroPress XL Concentrate + Bypass',
    source: 'After Paulina Miczka, 2017 World AeroPress Champion · scaled to 500 mL',
    question: 'At what dilution is the cup strong enough while every note stays clear?',
    look: ['cocoa', 'caramel', 'ripe fruit', 'round body', 'soft acidity'],
    stats: { dose: '60g', water: '260g', temp: '84°C', grind: '6.5', time: '1:45', cup: '~455' },
    note: '<b>Water in</b> 520–600 g → <b>in the cup</b> 415–495 mL. Ratio 1:4.3 brew, about 1:9.5 final. The grounds keep about 100 g.',
    stepsTitle: 'Brew steps · upright, no flip',
    steps: [
      { at: 0, end: 15, t: '0:00', title: 'Pour all the water', text: 'Pour water steadily over all the grounds', w: '260 g' },
      { at: 15, end: 35, t: '0:15', title: 'Stir gently, keep stirring', text: 'Stir gently, and keep stirring', w: '' },
      { at: 35, end: 65, t: '0:35', title: 'Plunger in, pull back', text: 'Plunger in 1 cm, pull back a little so it stops dripping', w: '' },
      { at: 65, end: 105, t: '1:05', title: 'Press slowly', text: 'Set on the carafe and press slowly, 30–40 s', w: '' },
      { at: 105, end: 135, t: '~1:45', title: 'Stop at the hiss', text: 'Stop at the hiss. Leave the last bit.', w: '~158 g', stop: true }
    ],
    finish: 'Dilute: +260 g, then taste',
    diluteTitle: 'Dilute in three tastings',
    dilute: [['Step 1', '415 mL', '+260 g water'], ['Step 2', '455 mL', '+40 g more'], ['Step 3', '495 mL', '+40 g more']],
    fixes: [['Bitter or drying?', 'One step coarser: Ode 7'], ['Thin or sour?', 'One step finer: Ode 6']],
    bestStep: true
  }
];

// On-demand recipe builder ("Coffee now"). Simple, offline rules from the recipe library.
window.buildRecipe = function (o) {
  const water = { '1 cup': 250, '500 mL': 500, '750 mL': 750 }[o.size];
  let [r, temp] = { 'Smooth & sweet': [16, 90], 'Bright & clear': [16.5, 94], 'Bold': [15, 93], 'Iced': [15, 93] }[o.mood];
  if (o.when === 'Evening') r += 1;
  if (o.brewer === 'AeroPress XL') temp -= 5;
  if (o.alt % 2) { r += 0.5; temp -= 2; }
  const iced = o.mood === 'Iced';
  const f = (s) => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  const base = { id: 'now-' + Date.now(), no: '★', date: 'Coffee now', look: [], fixes: [['Bitter or drying?', 'One step coarser on the Ode'], ['Thin or sour?', 'One step finer on the Ode']], question: '' };

  if (o.brewer === 'LatteGo') {
    const drink = iced ? 'Iced latte' : o.mood === 'Bold' ? 'Cortado' : o.mood === 'Bright & clear' ? 'Long black (Americano)' : 'Flat white';
    const milk = { '1 cup': 110, '500 mL': 220, '750 mL': 330 }[o.size];
    return Object.assign(base, {
      brewer: 'LatteGo', title: 'LatteGo ' + drink.toLowerCase(), source: 'Philips 5400 LatteGo · machine settings',
      question: 'Can you still taste the coffee clearly through the milk?',
      stats: { dose: '4/5', water: '40 mL', temp: 'High', grind: 'Shot+', time: '—', cup: String(40 + (drink.startsWith('Long') ? 120 : milk)) },
      statLabels: ['Strength', 'Coffee', 'Temp', 'Extra shot', 'Time', 'mL in cup'],
      note: drink.startsWith('Long') ? '<b>Long black:</b> fill the cup with 120 mL hot water first, then brew a strong espresso on top. No milk.' : '<b>' + drink + ':</b> aroma strength 4 of 5 with an extra shot, about 40 mL coffee and ' + milk + ' mL milk' + (iced ? ' poured over a glass of ice' : '') + '.',
      steps: [], fixes: [['Milk hides the coffee?', 'Strength 5, or less milk'], ['Too harsh?', 'Strength 3, no extra shot']]
    });
  }

  const dose = Math.round(water / r), ice = iced ? Math.round(water * 0.4) : 0, hot = water - ice, cup = Math.round(water - dose * 2);
  const grind = { Chemex: '7', V60: '5.5', 'AeroPress XL': '5' }[o.brewer];
  let steps;
  if (o.brewer === 'AeroPress XL') {
    steps = [
      { at: 0, end: 10, title: 'Pour all the water', text: 'Pour ' + hot + ' g steadily over the grounds', w: hot + ' g' },
      { at: 10, end: 20, title: 'Stir three times', text: 'Stir gently three times, then plunger in 1 cm', w: '' },
      { at: 20, end: 120, title: 'Steep', text: 'Leave it to steep', w: '' },
      { at: 120, end: 135, title: 'Swirl', text: 'Lift and swirl gently', w: '' },
      { at: 135, end: 165, title: 'Press slowly', text: 'Press slowly, stop at the hiss', w: '', stop: true }
    ];
  } else {
    const bloom = dose * 2, mid = Math.round(hot * 0.6);
    const v60 = o.brewer === 'V60';
    const p2 = v60 ? 45 : 50, p3 = v60 ? 75 : 100, end = v60 ? 195 : 255;
    steps = [
      { at: 0, end: p2, title: 'Bloom', text: 'Pour ' + bloom + ' g to wet all the grounds, swirl', w: bloom + ' g' },
      { at: p2, end: p3, title: 'Second pour', text: 'Pour in slow circles', w: '→ ' + mid + ' g' },
      { at: p3, end: p3 + 30, title: 'Final pour', text: 'Pour to the total, then a gentle swirl', w: '→ ' + hot + ' g' },
      { at: p3 + 30, end: end, title: 'Let it drain', text: 'Let it draw down', w: '' },
      { at: end, end: end + 30, title: 'Done by ' + f(end), text: 'Drawdown done by about ' + f(end) + '. Lift the filter.', w: '', stop: true }
    ];
  }
  steps.forEach((s) => { s.t = f(s.at); });
  return Object.assign(base, {
    brewer: o.brewer, title: o.brewer + ' · ' + o.mood.toLowerCase(),
    source: o.size + ' · ' + o.when.toLowerCase() + ' · built on demand',
    question: o.mood === 'Bright & clear' ? 'Which fruit note shows up first as it cools?' : o.mood === 'Bold' ? 'Is it strong without turning bitter?' : 'Does the sweetness stay as it cools?',
    stats: { dose: dose + 'g', water: hot + 'g', temp: temp + '°C', grind, time: f(steps[steps.length - 1].at), cup: '~' + cup },
    note: 'Ratio 1:' + r + '. ' + (ice ? '<b>Put ' + ice + ' g ice in the carafe first.</b> ' : '') + '<b>Water in</b> ' + water + ' g → <b>in the cup</b> about ' + cup + ' mL.' + (o.when === 'Evening' ? ' A lighter ratio for the evening; decaf beans work well here.' : ''),
    steps, finish: iced ? 'Swirl over the ice and taste' : 'Swirl, pour and taste'
  });
};
