(() => {
  'use strict';

  // Ingredient quantities and recipe metadata are transcribed from the linked original recipes.
  // The widget does not invent recipe methods or attribute fictional notes to Luuk or Rover.
  const recipes = [
    {
      id: 'apple-pie', title: 'Apple Pie', category: 'bakes', categoryLabel: 'BAKES', image: '06_apple_pie_dish.png',
      prep: '45 min', cook: '55–65 min', total: '2 hr', yield: '1 × 9-inch pie',
      sourceName: 'King Arthur Baking', sourceTitle: 'Apple Pie', author: 'Susan Reid',
      sourceUrl: 'https://www.kingarthurbaking.com/recipes/apple-pie-recipe',
      ingredientGroups: [
        { name: 'Crust', items: ['2½ cups (300 g) all-purpose flour', '¾ tsp table salt', '⅓ cup (60 g) vegetable shortening', '8 tbsp (113 g) cold unsalted butter', '7–10 tbsp (99–142 g) ice water'] },
        { name: 'Filling', items: ['8 cups (904 g) peeled, sliced apples', '2 tbsp (28 g) lemon juice', '¾ cup (149 g) granulated sugar', '2 tbsp (14 g) all-purpose flour', '2 tbsp (14 g) cornstarch or 2 tbsp (22 g) Instant Clearjel', '½ tsp table salt', '1 tsp ground cinnamon', '¼ tsp ground nutmeg', '¼ tsp ground allspice', '¼ cup (85 g) boiled cider or ¼ cup (80 g) apple juice concentrate (optional)', '2 tsp vanilla extract (optional)', '2 tbsp (28 g) butter, diced'] }
      ]
    },
    {
      id: 'milk-bread', title: 'Japanese Milk Bread', category: 'bakes', categoryLabel: 'BAKES', image: '66_loafbread_dish.png',
      prep: '30 min hands-on', cook: '30–35 min', total: '3 hr 25 min', yield: '1 sandwich loaf',
      sourceName: 'King Arthur Baking', sourceTitle: 'Japanese Milk Bread', author: 'Charlotte Rutledge',
      sourceUrl: 'https://www.kingarthurbaking.com/recipes/japanese-milk-bread-recipe',
      ingredientGroups: [
        { name: 'Tangzhong', items: ['3 tbsp (43 g) water', '3 tbsp (43 g) whole milk', '2 tbsp (14 g) bread flour'] },
        { name: 'Dough', items: ['2½ cups (300 g) bread flour', '2 tbsp (14 g) dry milk', '¼ cup (50 g) granulated sugar', '1 tsp (6 g) table salt', '1 tbsp instant yeast', '½ cup (113 g) whole milk', '1 large egg', '4 tbsp (57 g) unsalted butter, melted'] }
      ]
    },
    {
      id: 'lemon-pie', title: 'Lemon Cream Pie', category: 'sweets', categoryLabel: 'SWEETS', image: '64_lemonpie_dish.png',
      prep: '40 min hands-on', cook: '32–40 min', total: '5 hr 30 min', yield: '1 × 9-inch pie',
      sourceName: 'King Arthur Baking', sourceTitle: 'Lemon Cream Pie', author: 'Yossy Arefi',
      sourceUrl: 'https://www.kingarthurbaking.com/recipes/lemon-cream-pie-recipe',
      ingredientGroups: [
        { name: 'Graham cracker crust', items: ['1½ cups (150 g) graham cracker crumbs', '2 tbsp (25 g) granulated sugar', 'Zest of 1 lemon', '⅛ tsp table salt', '6 tbsp (85 g) unsalted butter, melted'] },
        { name: 'Lemon cream filling', items: ['1 package (227 g) cream cheese, room temperature', '¾ cup (149 g) granulated sugar', 'Zest of 1 lemon', '½ cup (113 g) fresh lemon juice', '½ tsp lemon extract', '⅛ tsp table salt', '3 large eggs, room temperature'] },
        { name: 'Topping', items: ['1 cup (227 g) cold heavy cream', '2 tbsp (25 g) granulated sugar', '½ tsp lemon extract', 'Zest of 1 lemon (optional garnish)'] }
      ]
    },
    {
      id: 'doughnuts', title: 'Yeast-Raised Doughnuts', category: 'sweets', categoryLabel: 'SWEETS', image: '35_donut_dish.png',
      prep: '40 min hands-on', cook: 'Frying time varies', total: '2 hr 16 min', yield: '16 doughnuts',
      sourceName: 'King Arthur Baking', sourceTitle: 'Yeast-Raised Doughnuts', author: 'Susan Reid',
      sourceUrl: 'https://www.kingarthurbaking.com/recipes/yeast-raised-doughnuts-recipe',
      ingredientGroups: [
        { name: 'Dough', items: ['3 cups (360 g) all-purpose flour', '¼ cup (50 g) granulated sugar', '½ tsp table salt', '2 tsp instant yeast or active dry yeast', '¼ tsp ground nutmeg', '1 large egg', '1 cup (227 g) milk', '2 tbsp (28 g) butter, melted', '½ tsp vanilla extract'] },
        { name: 'For frying', items: ['6 cups (907 g) peanut oil or vegetable shortening'] }
      ]
    },
    {
      id: 'cookies', title: 'Brown Butter Chocolate Chip Cookies', category: 'sweets', categoryLabel: 'SWEETS', image: '29_cookies_dish.png',
      prep: '45 min', cook: '13 min', total: '5 hr (includes chilling)', yield: '26–28 cookies',
      sourceName: "Sally's Baking Addiction", sourceTitle: 'Brown Butter Chocolate Chip Cookies', author: 'Sally McKenney',
      sourceUrl: 'https://sallysbakingaddiction.com/brown-butter-chocolate-chip-cookies/',
      ingredientGroups: [
        { name: 'Ingredients', items: ['1 cup (226 g) unsalted butter', '½ cup (100 g) granulated sugar', '1 cup (200 g) packed light or dark brown sugar', '1 large egg + 1 egg yolk, room temperature', '2 tsp pure vanilla extract', '2½ cups (313 g) all-purpose flour', '1 tsp cornstarch', '1 tsp baking soda', '½ tsp salt', '2 tbsp (30 ml) milk', '1½ cups (270 g) semi-sweet chocolate chips', 'Flaky sea salt (optional topping)'] }
      ]
    },
    {
      id: 'cheesecake', title: 'New York Cheesecake', category: 'sweets', categoryLabel: 'SWEETS', image: '23_cheesecake_dish.png',
      prep: '30 min hands-on', cook: '45 min–1 hr 55 min', yield: '1 × 10-inch cheesecake',
      sourceName: 'King Arthur Baking', sourceTitle: 'NY Cheesecake', author: 'Susan Reid',
      sourceUrl: 'https://www.kingarthurbaking.com/recipes/ny-cheesecake-recipe',
      ingredientGroups: [
        { name: 'Crust', items: ['1½ cups (180 g) all-purpose flour', '⅓ cup (67 g) granulated sugar', '¼ tsp table salt', '8 tbsp (113 g) unsalted butter, softened', '1 large egg, room temperature'] },
        { name: 'Filling', items: ['4 packages (908 g) cream cheese, room temperature', '1¾ cups (347 g) granulated sugar', '3 tbsp (24 g) all-purpose flour', 'Zest of 1 lemon', '¼ tsp table salt', '1 tsp vanilla extract', '5 large eggs, room temperature', '½ cup (113 g) sour cream, room temperature'] },
        { name: 'Fruit glaze (optional)', items: ['1–2 cans (14.5 oz each) tart cherries in water, or 4 cups (454 g) fresh or frozen fruit', '1 cup (227 g) water', '½ cup (99 g) granulated sugar', '1½–2 tbsp cornstarch'] }
      ]
    },
    {
      id: 'pancakes', title: 'Buttermilk Pancakes', category: 'bakes', categoryLabel: 'BAKES', image: '80_pancakes_dish.png',
      prep: '10 min hands-on', cook: 'Not specified', total: '45 min', yield: '14–16 medium pancakes',
      sourceName: 'King Arthur Baking', sourceTitle: 'Buttermilk Pancakes', author: 'Charlotte Rutledge',
      sourceUrl: 'https://www.kingarthurbaking.com/recipes/buttermilk-pancakes-recipe',
      ingredientGroups: [
        { name: 'Ingredients', items: ['2 cups (240 g) all-purpose flour', '3 tbsp (35 g) granulated sugar', '1 tsp baking powder', '1 tsp baking soda', '½ tsp table salt', '1 large egg', '2 cups (454 g) buttermilk', '2 tbsp (28 g) melted butter or 2 tbsp (25 g) vegetable oil', '1½ tsp vanilla extract (optional)'] }
      ]
    },
    {
      id: 'strawberry-cake', title: 'Strawberry Cream Cake', category: 'sweets', categoryLabel: 'SWEETS', image: '91_strawberrycake_dish.png',
      prep: '40 min hands-on', cook: '35–40 min', total: '1 hr 25 min', yield: '1 × 8-inch cake',
      sourceName: 'King Arthur Baking', sourceTitle: 'Strawberry Cream Cake', author: 'Susan Reid',
      sourceUrl: 'https://www.kingarthurbaking.com/recipes/strawberry-cream-cake-recipe',
      ingredientGroups: [
        { name: 'Cake', items: ['3 large eggs', '¾ cup (149 g) granulated sugar', '¼ cup (50 g) olive oil', '¼ tsp almond emulsion', '1 cup (120 g) all-purpose flour', '½ cup (48 g) almond flour', '2 tbsp (14 g) dry milk', '¾ tsp baking powder', '½ tsp table salt', '½ cup (113 g) water'] },
        { name: 'Filling', items: ['¼ cup (57 g) sour cream, room temperature', '½ cup (57 g) confectioners’ sugar, divided', '½ cup (113 g) strawberry purée', '3 tsp Instant Clearjel, divided', '⅔ cup (151 g) heavy cream', '½ tsp vanilla extract', '½ cup (170 g) strawberry preserves', '1 cup (113 g) fresh strawberries'] }
      ]
    },
    {
      id: 'garlic-bread', title: 'Garlic Bread', category: 'savoury', categoryLabel: 'SAVOURY', image: '49_garlicbread_dish.png',
      prep: '10 min', cook: '15 min', total: '25 min', yield: '6 servings',
      sourceName: 'RecipeTin Eats', sourceTitle: 'Garlic Bread', author: 'Nagi Maehashi',
      sourceUrl: 'https://www.recipetineats.com/garlic-bread/',
      ingredientGroups: [
        { name: 'Ingredients', items: ['1 French stick / baguette (about 60 cm / 2 ft)', '125 g unsalted butter, softened', '2 tsp fresh garlic, very finely minced', '½ tsp cooking salt / kosher salt', '2 tsp finely chopped parsley (optional)'] }
      ]
    },
    {
      id: 'beef-curry', title: 'Beef Curry', category: 'savoury', categoryLabel: 'SAVOURY', image: '33_curry_dish.png',
      prep: '20 min', cook: '2–2½ hr', yield: '4 servings',
      sourceName: 'BBC Good Food', sourceTitle: 'Beef Curry', author: 'Esther Clark',
      sourceUrl: 'https://www.bbcgoodfood.com/recipes/beef-curry',
      ingredientGroups: [
        { name: 'Ingredients', items: ['2 tbsp oil', '500 g diced braising steak', '1 tbsp butter', '1 large onion, chopped', '2 garlic cloves, crushed', '1 thumb-sized piece of ginger, finely grated', '¼ tsp hot chilli powder', '1 tsp turmeric', '2 tsp ground coriander', '3 cardamom pods, crushed', '1 × 400 g can chopped tomatoes', '300 ml beef stock', '1 tsp sugar', '2 tsp garam masala', '2 tbsp double cream (optional)', '½ small bunch coriander, roughly chopped', 'Naan bread or rice, to serve'] }
      ]
    },
    {
      id: 'roast-chicken', title: 'Roast Chicken', category: 'savoury', categoryLabel: 'SAVOURY', image: '86_roastedchicken_dish.png',
      prep: '15 min', cook: '1 hr 30 min', yield: '4 servings',
      sourceName: 'BBC Good Food', sourceTitle: 'Roast Chicken', author: 'Good Food team',
      sourceUrl: 'https://www.bbcgoodfood.com/recipes/roast-chicken',
      ingredientGroups: [
        { name: 'Ingredients', items: ['2 unwaxed lemons', '1 organic or free-range chicken (about 1.8 kg / 4 lb)', '6 bay leaves', '1 small bunch rosemary, broken into sprigs', '2 whole garlic heads, halved across the middle', '1½ kg potatoes, peeled and quartered', '2 tbsp sunflower, vegetable or mild olive oil', '50 g very soft butter'] }
      ]
    },
    {
      id: 'mac-cheese', title: 'Easy Mac and Cheese', category: 'savoury', categoryLabel: 'SAVOURY', image: '68_macncheese_dish.png',
      prep: '15 min', cook: '30 min + infusing', yield: '4 servings',
      sourceName: 'BBC Good Food', sourceTitle: 'Easy Mac and Cheese', author: 'Good Food team',
      sourceUrl: 'https://www.bbcgoodfood.com/recipes/5240/macaroni-cheese-in-4-easy-steps',
      ingredientGroups: [
        { name: 'Ingredients', items: ['700 ml full-fat milk', '1 onion, peeled and halved', '1 garlic clove, peeled', '1 bay leaf', '350 g macaroni', '50 g butter, plus extra for greasing', '50 g plain flour', '175 g cheddar cheese, grated', '1 tsp English mustard', '50 g parmesan, grated', '50 g coarse white breadcrumbs'] }
      ]
    },
    {
      id: 'dumplings', title: 'Pork and Cabbage Potstickers', category: 'savoury', categoryLabel: 'SAVOURY', image: '37_dumplings_dish.png',
      prep: '25 min', cook: '10 min', total: '35 min', yield: '6 servings',
      sourceName: 'The Woks of Life', sourceTitle: 'Easiest Pork and Cabbage Potstickers Recipe Ever', author: 'Bill',
      sourceUrl: 'https://thewoksoflife.com/easiest-pork-and-cabbage-potstickers-ever/',
      ingredientGroups: [
        { name: 'Ingredients', items: ['3 cups shredded napa cabbage', '8 oz (225 g) ground pork', '½ cup leeks or scallions', '1 egg, beaten', '1 tbsp sesame oil', '1 tsp soy sauce', '¾ tsp salt', '¼ tsp sugar', '⅛ tsp ground white pepper', '1 pack round egg dumpling skins', 'Vegetable oil'] }
      ]
    }
  ];

  const scaleInfo = {
    'apple-pie': { base: 1, unit: '9-inch pie' },
    'milk-bread': { base: 1, unit: 'loaf' },
    'lemon-pie': { base: 1, unit: '9-inch pie' },
    'doughnuts': { base: 16, unit: 'doughnuts' },
    'cookies': { min: 26, max: 28, unit: 'cookies' },
    'cheesecake': { base: 1, unit: '10-inch cheesecake' },
    'pancakes': { min: 14, max: 16, unit: 'medium pancakes' },
    'strawberry-cake': { base: 1, unit: '8-inch cake' },
    'garlic-bread': { base: 6, unit: 'servings' },
    'beef-curry': { base: 4, unit: 'servings' },
    'roast-chicken': { base: 4, unit: 'servings' },
    'mac-cheese': { base: 4, unit: 'servings' },
    'dumplings': { base: 6, unit: 'servings' }
  };
  recipes.forEach(recipe => Object.assign(recipe, scaleInfo[recipe.id] || {}));

  const $ = id => document.getElementById(id);
  const coverView = $('cover-view');
  const bookView = $('book-view');
  const recipeList = $('recipe-list');
  const recipeContent = $('recipe-content');
  const searchInput = $('recipe-search');
  const tabs = $('category-tabs');
  const listCount = $('list-count');
  const toast = $('toast');
  const STORAGE_KEY = 'luuks-recipe-book-v5';
  const toastTimers = { toast: null, note: null };
  const timerPreset = 15 * 60;
  let timerSeconds = timerPreset;
  let timerInterval = null;
  let timerRunning = false;

  // Original close-miked cookbook foley, composed with short, distinct Web Audio voices.
  // AudioContext is created/resumed only in response to a user gesture.
  const SOUND_PREF_KEY = 'luuks-recipe-book-sound-v1';
  const VOLUME_PREF_KEY = 'luuks-recipe-book-volume-v1';
  function readSoundPreference(key) { try { return localStorage.getItem(key); } catch (error) { return null; } }
  let soundEnabled = readSoundPreference(SOUND_PREF_KEY) !== 'off';
  const savedVolume = readSoundPreference(VOLUME_PREF_KEY);
  let soundVolume = savedVolume === null ? 34 : Number(savedVolume);
  if (!Number.isFinite(soundVolume) || soundVolume < 0 || soundVolume > 100) soundVolume = 34;
  let audioContext = null;
  let activeSoundVoice = null;
  let lastSoundAt = 0;

  function saveSoundPreferences() {
    try {
      localStorage.setItem(SOUND_PREF_KEY, soundEnabled ? 'on' : 'off');
      localStorage.setItem(VOLUME_PREF_KEY, String(soundVolume));
    } catch (error) { /* Audio preferences are optional when storage is unavailable. */ }
  }
  function syncSoundControls() {
    const toggle = $('sound-toggle');
    const volume = $('sound-volume');
    const volumeWrap = volume?.closest('.sound-volume-wrap');
    if (toggle) {
      toggle.setAttribute('aria-pressed', String(soundEnabled));
      toggle.setAttribute('aria-label', soundEnabled ? 'Turn sound off' : 'Turn sound on');
      toggle.title = soundEnabled ? 'Sound on' : 'Sound off';
    }
    if (volume) volume.value = String(soundVolume);
    if (volumeWrap) volumeWrap.hidden = !bookView || bookView.classList.contains('is-hidden');
  }
  function playSound(kind = 'tap') {
    if (!soundEnabled || soundVolume <= 0) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const nowMs = performance.now();
    if (nowMs - lastSoundAt < 58) return;
    lastSoundAt = nowMs;
    try {
      if (!audioContext) audioContext = new AudioContextClass();
      const ctx = audioContext;
      const render = () => {
        const now = ctx.currentTime;
        const master = (soundVolume / 100) * 0.22;
        // Fade the previous short foley tail before starting another sound.
        if (activeSoundVoice) {
          activeSoundVoice.gain.cancelScheduledValues(now);
          activeSoundVoice.gain.setValueAtTime(Math.max(.0001, activeSoundVoice.gain.value), now);
          activeSoundVoice.gain.linearRampToValueAtTime(.0001, now + .012);
        }
        const voice = ctx.createGain();
        activeSoundVoice = voice;
        voice.gain.value = master;
        voice.connect(ctx.destination);
        const tone = (freq, delay, duration, peak = .3, wave = 'sine', endFreq = freq, detune = 0) => {
          const osc = ctx.createOscillator();
          const env = ctx.createGain();
          osc.type = wave;
          osc.frequency.setValueAtTime(freq, now + delay);
          if (endFreq !== freq) osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + delay + duration);
          osc.detune.setValueAtTime(detune, now + delay);
          env.gain.setValueAtTime(.0001, now + delay);
          env.gain.exponentialRampToValueAtTime(Math.max(.0002, peak), now + delay + Math.min(.006, duration * .22));
          env.gain.exponentialRampToValueAtTime(.0001, now + delay + duration);
          osc.connect(env); env.connect(voice);
          osc.start(now + delay); osc.stop(now + delay + duration + .018);
        };
        const texture = (delay, duration, peak, highpass, band = 0, attack = .012) => {
          const count = Math.max(1, Math.floor(ctx.sampleRate * duration));
          const buffer = ctx.createBuffer(1, count, ctx.sampleRate);
          const samples = buffer.getChannelData(0);
          for (let i = 0; i < count; i++) {
            const t = i / count;
            const grain = (Math.random() * 2 - 1);
            const shaped = Math.pow(Math.sin(Math.PI * Math.min(1, t)), .7) * (1 - t * .24);
            samples[i] = grain * shaped;
          }
          const src = ctx.createBufferSource(); src.buffer = buffer;
          const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = highpass;
          let last = hp;
          if (band) { const bp = ctx.createBiquadFilter(); bp.type = 'peaking'; bp.frequency.value = band; bp.Q.value = .8; bp.gain.value = 2.5; hp.connect(bp); last = bp; }
          const env = ctx.createGain();
          env.gain.setValueAtTime(.0001, now + delay);
          env.gain.linearRampToValueAtTime(peak, now + delay + attack);
          env.gain.exponentialRampToValueAtTime(.0001, now + delay + duration);
          src.connect(hp); last.connect(env); env.connect(voice);
          src.start(now + delay); src.stop(now + delay + duration + .02);
        };

        if (kind === 'open') {
          // Soft leather flex, then a delicate flutter of lifted pages.
          tone(178, 0, .17, .25, 'triangle', 126);
          tone(286, .035, .13, .10, 'sine', 214);
          texture(.045, .29, .19, 1250, 2350, .045);
          texture(.19, .12, .07, 1900, 3100, .012);
        } else if (kind === 'close') {
          // Muted cover contact, without a bass-heavy thump.
          tone(224, 0, .105, .23, 'triangle', 164);
          tone(392, .018, .075, .07, 'sine', 310);
          texture(.025, .14, .10, 1450, 2050, .008);
        } else if (kind === 'paper') {
          // Crisp, airy page edge sweep; deliberately bright rather than low-pass filtered.
          texture(0, .19, .20, 1050, 2650, .018);
          texture(.055, .105, .075, 2200, 3900, .008);
          tone(510, .055, .055, .045, 'sine', 420);
        } else if (kind === 'select') {
          // A cute recipe-pick signature: a tiny airy page flick followed by a three-note sparkle.
          texture(0, .075, .045, 2100, 3600, .009);
          tone(1046.5, .018, .105, .105, 'sine', 988);
          tone(1318.5, .075, .14, .095, 'sine', 1174.7);
          tone(1760, .135, .19, .075, 'sine', 1568);
        } else if (kind === 'tick') {
          // A tiny wooden/ceramic control tap.
          tone(620, 0, .052, .17, 'triangle', 470);
          tone(1040, .006, .036, .08, 'sine', 880);
        } else if (kind === 'confirm') {
          // Delicate glassy ingredient tick.
          tone(1175, 0, .105, .17, 'sine', 1110);
          tone(1760, .012, .09, .065, 'sine', 1580);
        } else if (kind === 'uncheck') {
          tone(980, 0, .075, .11, 'sine', 760);
          tone(720, .018, .065, .035, 'sine', 620);
        } else if (kind === 'pencil') {
          texture(0, .15, .13, 1750, 3200, .025);
          tone(640, .105, .055, .035, 'triangle', 520);
        } else if (kind === 'timer') {
          tone(880, 0, .23, .16, 'sine');
          tone(1175, .16, .27, .14, 'sine');
          tone(1568, .34, .34, .13, 'sine');
        } else {
          tone(480, 0, .045, .12, 'triangle', 390);
          tone(720, .008, .032, .035, 'sine', 610);
        }
        // Release the shared voice after the longest designed tail.
        const tail = kind === 'timer' ? .78 : kind === 'open' ? .42 : kind === 'paper' ? .27 : kind === 'select' ? .36 : .22;
        voice.gain.setValueAtTime(master, now + tail);
        voice.gain.linearRampToValueAtTime(.0001, now + tail + .035);
      };
      if (ctx.state === 'suspended') ctx.resume().then(render).catch(() => {});
      else render();
    } catch (error) { /* Audio is an enhancement; interaction must never depend on it. */ }
  }
  function setSoundEnabled(enabled) {
    soundEnabled = !!enabled;
    saveSoundPreferences();
    syncSoundControls();
    if (soundEnabled) playSound('confirm');
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
  }
  function readStorage(key) {
    try { return JSON.parse(localStorage.getItem(key) || '{}'); }
    catch (error) { return {}; }
  }
  const savedV5 = readStorage(STORAGE_KEY);
  const saved = Object.keys(savedV5).length ? savedV5 : (Object.keys(readStorage('luuks-recipe-book-v4')).length ? readStorage('luuks-recipe-book-v4') : (Object.keys(readStorage('luuks-recipe-book-v3')).length ? readStorage('luuks-recipe-book-v3') : readStorage('luuks-recipe-book-v2')));
  const state = {
    selectedId: recipes.some(recipe => recipe.id === saved.selectedId) ? saved.selectedId : recipes[0].id,
    category: 'all',
    query: '',
    checked: saved.checked && typeof saved.checked === 'object' ? saved.checked : {},
    notes: saved.notes && typeof saved.notes === 'object' ? saved.notes : {},
    shoppingList: Array.isArray(saved.shoppingList) ? saved.shoppingList : [],
    scaleFactors: saved.scaleFactors && typeof saved.scaleFactors === 'object' ? saved.scaleFactors : {}
  };
  state.shoppingList = migrateShoppingList(state.shoppingList);

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        selectedId: state.selectedId,
        checked: state.checked,
        notes: state.notes,
        shoppingList: state.shoppingList,
        scaleFactors: state.scaleFactors
      }));
      return true;
    } catch (error) {
      console.warn('Recipe book changes could not be saved in this browser.', error);
      return false;
    }
  }
  function assetPath(file) { return `assets/foods/${encodeURIComponent(file)}`; }
  function currentRecipe() { return recipes.find(recipe => recipe.id === state.selectedId) || recipes[0]; }
  function checkedKey(groupIndex, itemIndex) { return `${groupIndex}:${itemIndex}`; }
  function scaleFactor(recipe) {
    const value = Number(state.scaleFactors[recipe.id] ?? 1);
    return Number.isFinite(value) ? Math.max(.5, Math.min(3, value)) : 1;
  }

  const fractions = [
    [0, ''], [1/16, '1/16'], [1/12, '1/12'], [1/10, '1/10'], [1/8, '⅛'], [1/6, '1/6'],
    [1/5, '1/5'], [1/4, '¼'], [1/3, '⅓'], [3/8, '⅜'], [2/5, '2/5'], [1/2, '½'],
    [3/5, '3/5'], [5/8, '⅝'], [2/3, '⅔'], [3/4, '¾'], [4/5, '4/5'], [5/6, '5/6'],
    [7/8, '⅞'], [9/10, '9/10'], [11/12, '11/12'], [15/16, '15/16'], [1, '']
  ];
  function formatQuantity(value) {
    if (Math.abs(value) < .000001) return '0';
    const whole = Math.floor(value + 0.0000001);
    const decimal = value - whole;
    if (decimal < .0005) return String(whole);
    let closest = fractions[0];
    for (const candidate of fractions) if (Math.abs(candidate[0] - decimal) < Math.abs(closest[0] - decimal)) closest = candidate;
    let fraction = closest[1];
    if (Math.abs(closest[0] - decimal) > .018) return String(Number(value.toFixed(2)));
    if (!fraction) return String(whole + (closest[0] >= .98 ? 1 : 0));
    return `${whole ? whole : ''}${fraction}`;
  }
  function parseQuantity(raw) {
    const value = raw.replace(/\s+/g, '');
    const fractionChar = { '½': .5, '⅓': 1/3, '⅔': 2/3, '¼': .25, '¾': .75, '⅛': .125, '⅜': .375, '⅝': .625, '⅞': .875 };
    const mixed = value.match(/^(\d+)([½⅓⅔¼¾⅛⅜⅝⅞])$/);
    if (mixed) return Number(mixed[1]) + fractionChar[mixed[2]];
    if (fractionChar[value] !== undefined) return fractionChar[value];
    if (/^\d+\/\d+$/.test(value)) {
      const [n, d] = value.split('/').map(Number);
      return d ? n / d : Number(value);
    }
    return Number(value);
  }
  const quantityPattern = /(?<![\w/])((?:\d+\s*[½⅓⅔¼¾⅛⅜⅝⅞]|\d+\/\d+|[½⅓⅔¼¾⅛⅜⅝⅞]|\d+(?:\.\d+)?))(?:\s*([–—-])\s*((?:\d+\s*[½⅓⅔¼¾⅛⅝⅞]|\d+\/\d+|[½⅓⅔¼¾⅛⅝⅞]|\d+(?:\.\d+)?)))?/gu;
  const quantityUnit = /^(?:\s*)(?:cups?|tablespoons?|tbsp\.?|teaspoons?|tsp\.?|grams?|g\b|kilograms?|kg\b|millilit(?:er|re)s?|ml\b|lit(?:er|re)s?|l\b|ounces?|oz\b|pounds?|lbs?\b|packages?|packets?|cans?|eggs?\b|egg yolks?\b|cloves?\b|onions?\b|lemons?\b|apples?\b|leaves?\b|heads?\b|sprigs?\b|potatoes?\b|pods?\b|servings?\b|doughnuts?\b|cookies?\b|pancakes?\b|sticks?\b|skins?\b|loaves?\b|loaf\b|french sticks?\b|baguettes?\b|cherries?\b|fruits?\b|bunch(?:es)?\b|pieces?\b)/i;
  const singularToPlural = {
    cup: 'cups', tablespoon: 'tablespoons', teaspoon: 'teaspoons', gram: 'grams', kilogram: 'kilograms', milliliter: 'milliliters', millilitre: 'millilitres', liter: 'liters', litre: 'litres', ounce: 'ounces', pound: 'pounds',
    'egg yolk': 'egg yolks', egg: 'eggs', package: 'packages', packet: 'packets', can: 'cans', clove: 'cloves', onion: 'onions', lemon: 'lemons', apple: 'apples', leaf: 'leaves', head: 'heads', sprig: 'sprigs', potato: 'potatoes', pod: 'pods', serving: 'servings', doughnut: 'doughnuts', cookie: 'cookies', pancake: 'pancakes', stick: 'sticks', skin: 'skins', loaf: 'loaves', 'french stick': 'French sticks', baguette: 'baguettes', cherry: 'cherries', fruit: 'fruits', bunch: 'bunches', 'piece of': 'pieces of', chicken: 'chickens', pack: 'packs'
  };
  const pluralToSingular = Object.fromEntries(Object.entries(singularToPlural).map(([singular, plural]) => [plural.toLocaleLowerCase(), singular]));
  const fixedUnits = new Set(['tbsp', 'tbsp.', 'tsp', 'tsp.', 'g', 'kg', 'ml', 'l', 'oz', 'lb', 'lbs']);
  function pluralizedNounAfter(suffix, amount) {
    // Container counts are scaled, while the weight printed after × remains fixed.
    const pack = suffix.match(/^(\s*[×x]\s*\d+(?:\.\d+)?\s*(?:g|kg|ml|l|oz|lb|lbs)\s+)(can|cans|package|packages|packet|packets|pack|packs)\b/i);
    if (pack) {
      const token = pack[2].toLocaleLowerCase();
      const singular = pluralToSingular[token] || token;
      const wanted = amount > 1.001 ? (singularToPlural[singular] || `${singular}s`) : singular;
      if (wanted === token) return null;
      return { length: pack[0].length, replacement: `${pack[1]}${wanted}` };
    }
    const match = suffix.match(/^(\s*)(?:(large|small|medium|whole|free-range|thumb-sized)\s+)?(french sticks?|egg yolks?|packages?|packets?|cherries?|baguettes?|doughnuts?|pancakes?|cookies?|servings?|potatoes?|lemons?|apples?|onions?|cloves?|sprigs?|loaves?|loaf|leaves?|leaf|heads?|skins?|sticks?|eggs?|cans?|packs?|pods?|chickens?|cups?|tablespoons?|tbsp\.?|teaspoons?|tsp\.?|grams?|g|kilograms?|kg|milliliters?|millilitres?|ml|liters?|litres?|l|ounces?|oz|pounds?|lbs?|bunch(?:es)?|pieces? of)\b/i);
    if (!match) return null;
    const token = match[3].toLocaleLowerCase();
    if (fixedUnits.has(token)) return null;
    const singular = pluralToSingular[token] || token;
    const wanted = amount > 1.001 ? (singularToPlural[singular] || `${singular}s`) : singular;
    if (wanted === token) return null;
    const adjective = match[2] ? `${match[2]} ` : '';
    return { length: match[0].length, replacement: `${match[1]}${adjective}${wanted}` };
  }
  function scaleIngredient(text, factor) {
    if (Math.abs(factor - 1) < .001) return text;
    const matches = [...text.matchAll(quantityPattern)];
    let result = text;
    // Work from right to left so each replacement keeps the earlier source offsets stable.
    for (const match of matches.reverse()) {
      const [fullMatch, first, separator, second] = match;
      const offset = match.index;
      const before = text.slice(Math.max(0, offset - 35), offset);
      const after = text.slice(offset + fullMatch.length);
      const atStart = before.trim() === '';
      const unitMatch = quantityUnit.exec(after);
      if (!atStart && !unitMatch) continue;
      // Keep per-container weights such as "14.5 oz each" unchanged when scaling can quantities.
      if (/^\s*(?:oz|ounces?)\s+each\b/i.test(after)) continue;
      if (/[×x]\s*$/.test(before)) continue;
      const leftValue = parseQuantity(first) * factor;
      const rightValue = second ? parseQuantity(second) * factor : null;
      const left = formatQuantity(leftValue);
      const right = second ? formatQuantity(rightValue) : '';
      const scaled = second ? `${left}${separator}${right}` : left;
      const largest = rightValue === null ? leftValue : Math.max(leftValue, rightValue);
      const noun = pluralizedNounAfter(after, largest);
      const end = offset + fullMatch.length + (noun ? noun.length : 0);
      result = result.slice(0, offset) + scaled + (noun ? noun.replacement : '') + result.slice(end);
    }
    return result;
  }
  function formatYield(recipe, factor) {
    const unit = recipe.unit || 'servings';
    const pluralUnit = { '9-inch pie': '9-inch pies', loaf: 'loaves', '10-inch cheesecake': '10-inch cheesecakes', '8-inch cake': '8-inch cakes' };
    const plural = amount => `${formatQuantity(amount)} ${amount > 1.001 ? (pluralUnit[unit] || unit) : unit}`;
    if (recipe.min !== undefined && recipe.max !== undefined) {
      const max = recipe.max * factor;
      const rangeUnit = max > 1.001 ? (pluralUnit[unit] || unit) : unit;
      return `${formatQuantity(recipe.min * factor)}–${formatQuantity(max)} ${rangeUnit}`;
    }
    return plural((recipe.base || 1) * factor);
  }
  function allIngredients(recipe, factor) {
    return recipe.ingredientGroups.flatMap((group, groupIndex) => group.items.map((text, itemIndex) => ({
      id: `${recipe.id}|${groupIndex}|${itemIndex}`,
      groupIndex,
      itemIndex,
      groupName: group.name,
      rawText: text,
      text: scaleIngredient(text, factor)
    })));
  }

  function filteredRecipes() {
    const query = state.query.trim().toLocaleLowerCase();
    return recipes.filter(recipe => {
      const categoryMatch = state.category === 'all' || recipe.category === state.category;
      const ingredientText = recipe.ingredientGroups.flatMap(group => group.items).join(' ');
      const haystack = `${recipe.title} ${recipe.categoryLabel} ${recipe.sourceName} ${recipe.sourceTitle} ${ingredientText}`.toLocaleLowerCase();
      return categoryMatch && (!query || haystack.includes(query));
    });
  }
  function renderTabs() {
    tabs.querySelectorAll('.category-tab').forEach(tab => tab.classList.toggle('active', tab.dataset.category === state.category));
  }
  function updateShoppingCount() {
    $('shopping-count').textContent = String(state.shoppingList.length);
  }
  function renderList() {
    const visible = filteredRecipes();
    if (visible.length && !visible.some(recipe => recipe.id === state.selectedId)) {
      state.selectedId = visible[0].id;
      persist();
    }
    recipeList.replaceChildren();
    if (!visible.length) {
      const empty = document.createElement('p');
      empty.className = 'no-results';
      empty.textContent = 'No matching recipes.';
      recipeList.appendChild(empty);
    } else {
      visible.forEach(recipe => {
        const item = document.createElement('button');
        item.type = 'button';
        item.className = `recipe-card${recipe.id === state.selectedId ? ' selected' : ''}`;
        item.setAttribute('aria-current', String(recipe.id === state.selectedId));
        item.innerHTML = `
          <span class="recipe-thumb"><img src="${assetPath(recipe.image)}" alt="" loading="lazy"></span>
          <span class="recipe-card-copy"><span class="recipe-card-title">${escapeHTML(recipe.title)}</span><span class="recipe-card-sub">${escapeHTML(recipe.categoryLabel)} · ${escapeHTML(recipe.sourceName)}</span></span>
          <span class="recipe-card-arrow" aria-hidden="true">›</span>`;
        item.addEventListener('click', () => selectRecipe(recipe.id));
        recipeList.appendChild(item);
      });
    }
    listCount.textContent = `${visible.length} ${visible.length === 1 ? 'recipe' : 'recipes'}`;
    updateShoppingCount();
    renderTabs();
  }

  function renderRecipe() {
    const recipe = currentRecipe();
    const factor = scaleFactor(recipe);
    const checked = new Set(Array.isArray(state.checked[recipe.id]) ? state.checked[recipe.id] : []);
    const meta = [
      recipe.prep ? `<span>PREP<strong>${escapeHTML(recipe.prep)}</strong></span>` : '',
      recipe.cook ? `<span>COOK<strong>${escapeHTML(recipe.cook)}</strong></span>` : '',
      recipe.total ? `<span>TOTAL<strong>${escapeHTML(recipe.total)}</strong></span>` : ''
    ].filter(Boolean).join('');

    const groups = recipe.ingredientGroups.map((group, groupIndex) => `
      <section class="ingredient-group" aria-label="${escapeHTML(group.name)}">
        ${recipe.ingredientGroups.length > 1 ? `<h3 class="ingredient-group-title">${escapeHTML(group.name)}</h3>` : ''}
        <ul class="ingredient-list">${group.items.map((ingredient, itemIndex) => {
          const key = checkedKey(groupIndex, itemIndex);
          return `<li class="ingredient-item"><label><input type="checkbox" data-ingredient="${key}" ${checked.has(key) ? 'checked' : ''}><span>${escapeHTML(scaleIngredient(ingredient, factor))}</span></label></li>`;
        }).join('')}</ul>
      </section>`).join('');

    recipeContent.innerHTML = `
      <div class="recipe-head">
        <div class="recipe-title-block${recipe.id === 'cookies' ? ' recipe-title-long' : ''}"><p class="recipe-kicker">${escapeHTML(recipe.categoryLabel)}</p><h2 class="recipe-title">${escapeHTML(recipe.title)}</h2></div>
        <div class="recipe-image"><img src="${assetPath(recipe.image)}" alt="Pixel-art ${escapeHTML(recipe.title)}"></div>
      </div>
      <div class="recipe-meta">${meta}</div>
      <div class="recipe-utility-row">
        <div class="scale-control" aria-label="Adjust recipe yield">
          <span class="scale-label">YIELD</span>
          <button class="scale-step" id="scale-down" type="button" aria-label="Scale recipe down" ${factor <= .5 ? 'disabled' : ''}>−</button>
          <span class="scale-value">${formatQuantity(factor)}×</span>
          <button class="scale-step" id="scale-up" type="button" aria-label="Scale recipe up" ${factor >= 3 ? 'disabled' : ''}>+</button>
          <span class="scale-yield" id="yield-display">Makes ${escapeHTML(formatYield(recipe, factor))}</span>
        </div>
        <div class="recipe-quick-links">
          <button class="inline-action" id="start-cooking" type="button">Cook along ↗</button>
          <button class="inline-action" id="add-to-shopping-list" type="button">Add to shopping list +</button>
        </div>
      </div>
      <div class="ingredients-heading"><h2>Ingredients</h2></div>
      <div class="ingredient-groups">${groups}</div>
      <section class="kitchen-notes" aria-label="Your kitchen notes">
        <div class="kitchen-notes-heading"><h3>YOUR KITCHEN NOTES</h3><span class="notes-saved" id="notes-saved">${state.notes[recipe.id] ? 'Saved in this browser' : 'Private to this browser'}</span></div>
        <textarea id="kitchen-note" rows="3" placeholder="Your substitutions, adjustments, or how it turned out…">${escapeHTML(state.notes[recipe.id] || '')}</textarea>
      </section>
      <div class="recipe-source">
        <span class="source-label">ORIGINAL RECIPE</span>
        <a class="source-link" href="${escapeHTML(recipe.sourceUrl)}" target="_blank" rel="noopener noreferrer">${escapeHTML(recipe.sourceName)} ↗</a>
        <span class="source-author">${escapeHTML(recipe.sourceTitle)}${recipe.author ? ` · ${escapeHTML(recipe.author)}` : ''}</span>
        <button class="copy-link" id="copy-ingredients" type="button">Copy list</button>
      </div>`;
    recipeContent.scrollTop = 0;

    recipeContent.querySelectorAll('[data-ingredient]').forEach(checkbox => {
      checkbox.addEventListener('change', () => toggleIngredient(recipe.id, checkbox.dataset.ingredient, checkbox.checked));
    });
    $('copy-ingredients').addEventListener('click', () => copyIngredients(recipe));
    $('scale-down').addEventListener('click', () => changeScale(recipe, -.5));
    $('scale-up').addEventListener('click', () => changeScale(recipe, .5));
    $('start-cooking').addEventListener('click', openCookingMode);
    $('add-to-shopping-list').addEventListener('click', () => addRecipeToShoppingList(recipe));
    let noteAtFocus = $('kitchen-note').value;
    $('kitchen-note').addEventListener('focus', event => { noteAtFocus = event.target.value; });
    $('kitchen-note').addEventListener('input', event => {
      state.notes[recipe.id] = event.target.value;
      const didSave = persist();
      const label = $('notes-saved');
      if (label) label.textContent = didSave ? 'Saved in this browser' : 'Could not save in this browser';
    });
    $('kitchen-note').addEventListener('blur', event => {
      if (event.target.value !== noteAtFocus && event.target.value.trim()) playSound('pencil');
    });
  }

  function syncShoppingUsesForRecipe(recipe) {
    const factor = scaleFactor(recipe);
    recipe.ingredientGroups.forEach((group, groupIndex) => group.items.forEach((rawText, itemIndex) => {
      const id = `${recipe.id}|${groupIndex}|${itemIndex}`;
      const entry = state.shoppingList.find(item => item.uses?.some(use => use.id === id));
      const use = entry?.uses.find(item => item.id === id);
      if (use) {
        use.text = scaleIngredient(rawText, factor);
        use.recipeTitle = recipe.title;
        use.groupName = group.name;
      }
    }));
  }
  function changeScale(recipe, delta) {
    const next = Math.max(.5, Math.min(3, Math.round((scaleFactor(recipe) + delta) * 2) / 2));
    state.scaleFactors[recipe.id] = next;
    syncShoppingUsesForRecipe(recipe);
    persist();
    renderRecipe();
  }
  function toggleIngredient(recipeId, key, isChecked) {
    const values = new Set(Array.isArray(state.checked[recipeId]) ? state.checked[recipeId] : []);
    isChecked ? values.add(key) : values.delete(key);
    state.checked[recipeId] = [...values];
    persist();
    recipeContent.querySelectorAll(`[data-ingredient="${CSS.escape(key)}"]`).forEach(input => { input.checked = isChecked; });
    $('cook-ingredients-list').querySelectorAll(`[data-cook-ingredient="${CSS.escape(key)}"]`).forEach(input => { input.checked = isChecked; });
    updateCookProgress();
  }
  function selectRecipe(id) {
    if (!recipes.some(recipe => recipe.id === id)) return;
    state.selectedId = id;
    persist();
    renderList();
    renderRecipe();
  }
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimers.toast);
    toastTimers.toast = setTimeout(() => toast.classList.remove('show'), 1900);
  }
  async function copyText(text, successMessage) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMessage);
    } catch (error) {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        showToast(successMessage);
      } catch (copyError) {
        showToast('Copy is not available in this browser.');
      }
      textarea.remove();
    }
  }
  function copyIngredients(recipe) {
    const factor = scaleFactor(recipe);
    const lines = [recipe.title, `Makes ${formatYield(recipe, factor)}`];
    recipe.ingredientGroups.forEach(group => {
      if (recipe.ingredientGroups.length > 1) lines.push('', group.name);
      group.items.forEach(item => lines.push(scaleIngredient(item, factor)));
    });
    lines.push('', `Source: ${recipe.sourceName} — ${recipe.sourceUrl}`);
    return copyText(lines.join('\n'), 'Ingredient list copied.');
  }

  function cleanIngredientName(text) {
    let value = String(text || '').trim();
    // Keep the ingredient identity, not the quantity or preparation instruction.
    value = value.replace(/^\s*(?:\d+\s*[½⅓⅔¼¾⅛⅜⅝⅞]?|[½⅓⅔¼¾⅛⅜⅝⅞])(?:\s*[–—-]\s*(?:\d+\s*[½⅓⅔¼¾⅛⅜⅝⅞]?|[½⅓⅔¼¾⅝⅞]))?\s*/u, '');
    value = value.replace(/^\s*(?:[×x]\s*)?\d+(?:\.\d+)?\s*(?:g|kg|ml|l|oz|lb|lbs)\s+/i, '');
    value = value.replace(/^\s*(?:cups?|tablespoons?|tbsp\.?|teaspoons?|tsp\.?|grams?|g\b|kilograms?|kg\b|millilit(?:er|re)s?|ml\b|liters?|ounces?|oz\b|pounds?|lbs?\b|packages?|packets?|cans?|sticks?)\s+/i, '');
    value = value.replace(/\([^)]*\)/g, ' ');
    value = value.split(',')[0];
    value = value.replace(/\s*\/\s*.*$/, '');
    value = value.replace(/\b(room temperature|softened|melted|cold|chopped|peeled|sliced|diced|finely minced|finely grated|roughly chopped|crushed|divided|optional|to serve|for garnish|for frying|to taste|freshly ground|very finely)\b/gi, ' ');
    value = value.replace(/^(large|small|medium|whole|packed|fresh|dried|shredded|grated|roughly|finely|peeled|sliced|diced|crushed)\s+/i, '');
    value = value.replace(/\s+/g, ' ').replace(/^[\s,;:–—-]+|[\s,;:–—-]+$/g, '');
    return value || String(text || '').trim();
  }

  function ingredientKey(text) {
    return cleanIngredientName(text).toLocaleLowerCase().replace(/[^\p{L}\p{N} ]/gu, '').replace(/\s+/g, ' ').trim();
  }

  function migrateShoppingList(items) {
    const grouped = new Map();
    (Array.isArray(items) ? items : []).forEach(item => {
      if (!item || typeof item !== 'object') return;
      // New grouped format is already ready to use.
      if (item.key && Array.isArray(item.uses)) {
        const entry = grouped.get(item.key) || { key: item.key, name: item.name || item.key, checked: !!item.checked, uses: [] };
        entry.checked = entry.checked || !!item.checked;
        item.uses.forEach(use => { if (use && use.id && !entry.uses.some(existing => existing.id === use.id)) entry.uses.push(use); });
        grouped.set(item.key, entry);
        return;
      }
      // Upgrade the earlier per-recipe list without discarding checked items.
      if (!item.id || !item.text) return;
      const name = cleanIngredientName(item.text);
      const key = ingredientKey(item.text);
      const entry = grouped.get(key) || { key, name, checked: false, uses: [] };
      if (!entry.uses.some(use => use.id === item.id)) entry.uses.push({
        id: item.id, recipeId: item.recipeId || 'saved', recipeTitle: item.recipeTitle || 'Saved recipe',
        groupName: item.groupName || '', text: item.text
      });
      entry.checked = entry.checked || !!item.checked;
      grouped.set(key, entry);
    });
    return [...grouped.values()];
  }

  function addRecipeToShoppingList(recipe) {
    const factor = scaleFactor(recipe);
    let added = 0;
    recipe.ingredientGroups.forEach((group, groupIndex) => group.items.forEach((rawText, itemIndex) => {
      const id = `${recipe.id}|${groupIndex}|${itemIndex}`;
      const text = scaleIngredient(rawText, factor);
      const key = ingredientKey(rawText);
      const name = cleanIngredientName(rawText);
      let entry = state.shoppingList.find(item => item.key === key);
      if (!entry) {
        entry = { key, name, checked: false, uses: [] };
        state.shoppingList.push(entry);
      }
      const existingUse = entry.uses.find(use => use.id === id);
      if (existingUse) {
        existingUse.text = text;
        existingUse.recipeTitle = recipe.title;
        existingUse.groupName = group.name;
      } else {
        entry.uses.push({ id, recipeId: recipe.id, recipeTitle: recipe.title, groupName: group.name, text });
        added += 1;
      }
    }));
    persist();
    updateShoppingCount();
    showToast(added ? `${added} ingredients added to your kitchen list.` : 'This recipe is already on your list; its quantities are up to date.');
  }

  function renderShoppingList() {
    const container = $('shopping-list-content');
    container.replaceChildren();
    const checkedCount = state.shoppingList.filter(item => item.checked).length;
    $('shopping-summary-count').textContent = state.shoppingList.length ? `${state.shoppingList.length} ingredients` : 'No ingredients yet';
    $('shopping-summary-progress').textContent = state.shoppingList.length ? `${checkedCount} gathered` : '';
    if (!state.shoppingList.length) {
      const empty = document.createElement('p');
      empty.className = 'shopping-empty';
      empty.textContent = 'Your list is empty. Add ingredients from any recipe to collect them here.';
      container.appendChild(empty);
    } else {
      state.shoppingList.forEach(item => {
        const section = document.createElement('section');
        section.className = `shopping-group${item.checked ? ' is-checked' : ''}`;
        const useMarkup = item.uses.map(use => `<li><span class="shopping-recipe-name">${escapeHTML(use.recipeTitle)}</span><span class="shopping-use-text">${escapeHTML(use.text)}</span></li>`).join('');
        section.innerHTML = `
          <label class="shopping-item">
            <input type="checkbox" data-shopping-key="${escapeHTML(item.key)}" ${item.checked ? 'checked' : ''}>
            <span class="shopping-item-main"><strong>${escapeHTML(item.name)}</strong><small>${item.uses.length} ${item.uses.length === 1 ? 'recipe entry' : 'recipe entries'}</small></span>
          </label>
          <ul class="shopping-uses">${useMarkup}</ul>`;
        container.appendChild(section);
      });
    }
    updateShoppingCount();
    container.querySelectorAll('[data-shopping-key]').forEach(input => input.addEventListener('change', () => {
      const item = state.shoppingList.find(entry => entry.key === input.dataset.shoppingKey);
      if (!item) return;
      item.checked = input.checked;
      persist();
      renderShoppingList();
    }));
  }

  function openShoppingList() {
    renderShoppingList();
    $('shopping-modal').classList.remove('is-hidden');
    $('shopping-modal').querySelector('.modal-close').focus();
  }

  function copyShoppingList() {
    const lines = ['Shopping list'];
    state.shoppingList.forEach(item => {
      lines.push('', `${item.checked ? '[x]' : '[ ]'} ${item.name}`);
      item.uses.forEach(use => lines.push(`  ${use.recipeTitle}: ${use.text}`));
    });
    return copyText(lines.join('\n'), 'Shopping list copied.');
  }

  function updateCookProgress() {
    const recipe = currentRecipe();
    const checked = new Set(Array.isArray(state.checked[recipe.id]) ? state.checked[recipe.id] : []);
    const total = recipe.ingredientGroups.reduce((sum, group) => sum + group.items.length, 0);
    $('cook-progress').textContent = `${checked.size} / ${total} gathered`;
  }
  function renderCookingMode() {
    const recipe = currentRecipe();
    const factor = scaleFactor(recipe);
    $('cook-title').textContent = recipe.title;
    $('cook-source').innerHTML = `<p>The full cooking method stays with the original publisher. Your ingredient checks are shared with the recipe page.</p><a href="${escapeHTML(recipe.sourceUrl)}" target="_blank" rel="noopener noreferrer">Open ${escapeHTML(recipe.sourceName)} instructions ↗</a>`;
    const checked = new Set(Array.isArray(state.checked[recipe.id]) ? state.checked[recipe.id] : []);
    $('cook-ingredients-list').innerHTML = recipe.ingredientGroups.map((group, groupIndex) => `
      <section class="cook-group"><h4 class="cook-group-title">${escapeHTML(group.name)}</h4><div class="cook-ingredient-items">${group.items.map((text, itemIndex) => {
        const key = checkedKey(groupIndex, itemIndex);
        return `<label class="cook-ingredient"><input type="checkbox" data-cook-ingredient="${key}" ${checked.has(key) ? 'checked' : ''}><span>${escapeHTML(scaleIngredient(text, factor))}</span></label>`;
      }).join('')}</div></section>`).join('');
    $('cook-ingredients-list').querySelectorAll('[data-cook-ingredient]').forEach(input => input.addEventListener('change', () => toggleIngredient(recipe.id, input.dataset.cookIngredient, input.checked)));
    updateCookProgress();
    $('cook-modal').classList.remove('is-hidden');
    $('cook-modal').querySelector('.modal-close').focus();
  }
  function openCookingMode() { renderCookingMode(); }

  function timerDisplay() {
    const minutes = Math.floor(timerSeconds / 60);
    const seconds = timerSeconds % 60;
    $('timer-readout').textContent = `${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}`;
    $('timer-toggle').textContent = timerRunning ? 'Pause timer' : (timerSeconds === 0 ? 'Start again' : 'Start timer');
    $('timer-state').textContent = timerSeconds === 0 ? "Time's up" : timerRunning ? 'Timer running' : timerSeconds === timerPreset ? 'Ready when you are' : 'Paused';
    $('timer-readout').setAttribute('aria-label', `${minutes} minutes and ${seconds} seconds remaining`);
  }
  function stopTimer() {
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = null;
    timerRunning = false;
    timerDisplay();
  }
  function startTimer() {
    if (timerRunning) { stopTimer(); return; }
    if (timerSeconds <= 0) timerSeconds = timerPreset;
    timerRunning = true;
    timerDisplay();
    timerInterval = setInterval(() => {
      timerSeconds = Math.max(0, timerSeconds - 1);
      if (timerSeconds === 0) {
        stopTimer();
        playSound('timer');
        showToast('Kitchen timer finished.');
      } else timerDisplay();
    }, 1000);
  }
  function adjustTimer(delta) {
    if (timerRunning) return;
    timerSeconds = Math.max(60, Math.min(99 * 60 + 59, timerSeconds + delta));
    timerDisplay();
  }
  function resetTimer() {
    stopTimer();
    timerSeconds = timerPreset;
    timerDisplay();
  }

  function setBookOpen(isOpen) {
    coverView.classList.toggle('is-hidden', isOpen);
    bookView.classList.toggle('is-hidden', !isOpen);
    $('print-recipe').hidden = !isOpen;
    $('close-book').hidden = !isOpen;
    $('sound-toggle').hidden = !isOpen;
    $('sound-volume').closest('.sound-volume-wrap').hidden = !isOpen;
    if (isOpen) { renderList(); renderRecipe(); }
  }
  function closeOverlay(id) { $(id).classList.add('is-hidden'); }

  // Dark-only presentation: no theme switcher or system-theme override.

  $('open-book').addEventListener('click', () => { playSound('open'); setBookOpen(true); });
  $('close-book').addEventListener('click', () => { playSound('close'); setBookOpen(false); });
  $('sound-toggle').addEventListener('click', () => setSoundEnabled(!soundEnabled));
  $('sound-volume').addEventListener('input', event => { soundVolume = Math.max(0, Math.min(100, Number(event.target.value) || 0)); saveSoundPreferences(); if (soundVolume > 0) playSound('tap'); });
  $('print-recipe').addEventListener('click', () => window.print());
  $('open-shopping').addEventListener('click', openShoppingList);
  tabs.addEventListener('click', event => {
    const tab = event.target.closest('.category-tab');
    if (!tab) return;
    state.category = tab.dataset.category;
    renderList();
    renderRecipe();
  });
  searchInput.addEventListener('input', () => {
    state.query = searchInput.value;
    renderList();
    renderRecipe();
  });
  document.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', () => closeOverlay(button.dataset.close)));
  ['cook-modal','shopping-modal'].forEach(id => $(id).addEventListener('click', event => { if (event.target === $(id)) closeOverlay(id); }));
  $('timer-toggle').addEventListener('click', startTimer);
  $('timer-minus').addEventListener('click', () => adjustTimer(-60));
  $('timer-plus').addEventListener('click', () => adjustTimer(60));
  $('timer-reset').addEventListener('click', resetTimer);
  $('copy-shopping').addEventListener('click', copyShoppingList);
  $('remove-checked').addEventListener('click', () => {
    state.shoppingList = state.shoppingList.filter(item => !item.checked);
    persist();
    renderShoppingList();
    showToast('Checked ingredients removed.');
  });
  $('clear-shopping').addEventListener('click', () => {
    state.shoppingList = [];
    persist();
    renderShoppingList();
    showToast('Shopping list cleared.');
  });
  // Delegated foley keeps dynamically-rendered recipe controls covered without duplicating handlers.
  document.addEventListener('click', event => {
    const target = event.target.closest('button, [role="button"]');
    if (!target || target.disabled || target.id === 'open-book' || target.id === 'close-book' || target.id === 'sound-toggle') return;
    if (target.matches('[data-close], .modal-close') || target.id === 'clear-shopping') playSound('close');
    else if (target.matches('.recipe-card')) playSound('select');
    else if (target.matches('.category-tab, #open-shopping, #copy-shopping, #copy-ingredients, #print-recipe')) playSound('paper');
    else if (target.matches('#timer-toggle, #timer-minus, #timer-plus, #timer-reset, .scale-step, [data-category]')) playSound('tick');
    else playSound('tap');
  });
  document.addEventListener('change', event => {
    if (event.target.matches('[data-ingredient], [data-cook-ingredient], [data-shopping-key]')) playSound(event.target.checked ? 'confirm' : 'uncheck');
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      if (!$('cook-modal').classList.contains('is-hidden')) closeOverlay('cook-modal');
      else if (!$('shopping-modal').classList.contains('is-hidden')) closeOverlay('shopping-modal');
      else if (!bookView.classList.contains('is-hidden')) setBookOpen(false);
    }
    if (event.key === '/' && !bookView.classList.contains('is-hidden') && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
      event.preventDefault();
      searchInput.focus();
    }
  });

  renderList();
  renderRecipe();
  timerDisplay();
  syncSoundControls();
  if (new URLSearchParams(window.location.search).get('view') === 'book') setBookOpen(true);
})();
