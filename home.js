'use strict';
const byId = id => document.getElementById(id);
const icon = name => '<svg class="icon" aria-hidden="true"><use href="#' + name + '"/></svg>';
const groups = { dessert: 'Ice cream scoops', coffee: 'Coffee & tea', tech: 'Everyday tech' };
const catalog = {
  scoop: {
    title: 'Heated Ice Cream Scoop', category: 'dessert', sub: 'Three heat settings · Two colors',
    image: 'black.jpg', asin: 'B0GVRZC23Z', tags: 'dessert gelato sorbet frozen spoon black cream USB-C rechargeable icecream',
    colors: [
      {name: 'Black', hex: '#292725', image: 'black.jpg', asin: 'B0GVRZC23Z'},
      {name: 'Cream', hex: '#f8e4bd', image: 'cream.jpg', asin: 'B0GVRTNDP9'}
    ],
    description: 'A warm stainless steel scoop glides through firm ice cream, gelato and sorbet straight from the freezer.',
    facts: ['120°F, 140°F and 160°F settings', '2,600 mAh rechargeable battery', 'USB-C charging cable included'],
    guide: [
      ['Charge the handle', 'Use the included USB-C cable to charge the scoop. Disconnect it before serving.'],
      ['Choose your setting', 'Use the button on the handle to select 120°F, 140°F or 160°F. Start low and increase the heat for firmer ice cream.'],
      ['Roll a scoop', 'Rest the warm edge against the ice cream for a moment. Draw it across the surface in a gentle curve, then lift and serve.']
    ]
  },
  mill: {
    title: 'Manual Coffee Grinder', category: 'coffee', sub: 'Ceramic burr · Six grind settings',
    image: 'mill.jpg', asin: 'B0H33DWN7S', tags: 'coffee beans hand mill ceramic glass jar espresso french press pour over',
    description: 'Dial in your grind with a twist of the outer ring. A clear glass jar lets you see how much coffee you’ve ground.',
    facts: ['Six settings from fine to coarse', 'Ceramic burr and stainless steel body', 'Hand crank with a wooden knob'],
    guide: [
      ['Add your beans', 'Fill the top chamber with whole beans and fit the handle in place.'],
      ['Set the grind', 'Turn the outer ring to one of six settings. Try fine for espresso, medium for pour-over and coarse for French press.'],
      ['Turn the handle', 'Keep the grinder upright and crank steadily. Remove the glass jar and tip the grounds into your brewer.']
    ]
  },
  froth: {
    title: 'Rechargeable Milk Frother', category: 'coffee', sub: 'Three speeds · Two whisk heads',
    image: 'froth.jpg', asin: 'B0H6WRN8LR', tags: 'matcha latte whisk tea foam electric handheld cappuccino MF-500 USB-C',
    description: 'Whisk matcha or finish a morning latte with a layer of foam. Switch between two attachments and three speeds with a cordless handle.',
    facts: ['Spring frother and balloon whisk', 'Three speeds from 6,000 to 8,000 rpm', 'USB-C charging and countertop stand'],
    guide: [
      ['Choose a whisk', 'Attach the spring whisk for milk foam or the balloon whisk for matcha and light mixing.'],
      ['Start low', 'Leave room in the cup for foam. Submerge the whisk before switching it on at the lowest speed.'],
      ['Build the texture', 'Raise the whisk toward the surface and increase the speed as needed. Switch it off before lifting it out.']
    ]
  },
  drive: {
    title: 'External Blu-ray Drive', category: 'tech', sub: '6× BD-RE · USB-C & USB 3.0',
    image: 'drive.webp', asin: 'B0G8KZSYRV', tags: 'disc reader writer burner CD DVD laptop GBX-BD100 optical bluray blu ray',
    description: 'Bring your disc library back to your laptop or desktop. Read and write Blu-ray discs, DVDs and CDs with one slim external drive.',
    facts: ['6× Blu-ray drive', 'USB-C and USB 3.0 connections', 'Windows, macOS and Linux'],
    guide: [
      ['Connect to a computer', 'Use the USB-C or USB-A connector that fits your laptop or desktop.'],
      ['Load a disc', 'Place your Blu-ray disc, DVD or CD in the tray, label facing up, and close it gently.'],
      ['Choose your software', 'Use a compatible app to read files or burn a disc. Blu-ray movies may require separate playback software.']
    ]
  },
  digital: {
    title: 'Digital Ice Cream Scoop', category: 'dessert', sub: 'Digital display · Three heat settings',
    image: 'digital.jpg', asin: 'B0H8XM7ZHB', tags: 'white heated electric display frozen icecream gelato sorbet dessert',
    description: 'Read the temperature right on the handle. Three selectable heat levels help the scoop slide through everything from soft gelato to a firm frozen pint.',
    facts: ['Built-in temperature display', '120°F, 140°F and 160°F settings', 'One-button control with °F and °C modes'],
    guide: [
      ['Switch on', 'Press and hold the power button for two seconds to turn on the display.'],
      ['Choose a temperature', 'Press briefly to switch heat settings. Double-click to change between Fahrenheit and Celsius.'],
      ['Scoop gently', 'Let the warm edge soften the surface before pulling the scoop through the ice cream.']
    ]
  },
  portable: {
    title: 'Portable Coffee Grinder', category: 'coffee', sub: 'Steel burr · Click adjustment',
    image: 'portable.jpg', asin: 'B0H4XG2DGB', tags: 'travel espresso manual black hand mill stainless steel burr camping',
    description: 'Pack a hand grinder with a textured aluminum body and a stainless steel burr. The click dial lets you repeat a favorite grind when you travel.',
    facts: ['Adjustable conical steel burr', 'Textured aluminum grip', 'Hand-powered with a wooden crank knob'],
    guide: [
      ['Choose a starting point', 'With the lid on, try 3–10 clicks for espresso, 11–20 for pour-over or 21–28 for French press.'],
      ['Grind by hand', 'Load the chamber, secure the handle and turn it steadily. Adjust clockwise for a finer grind or counterclockwise for a coarser one.'],
      ['Brush out the burr', 'Use a dry cleaning brush to remove leftover grounds. Keep the grinding mechanism dry.']
    ]
  }
};
const ids = Object.keys(catalog);
const slides = [
  ['scoop', 'The perfect', 'scoop.', 'Glide through hard ice cream with three heat settings and a rechargeable handle.'],
  ['mill', 'Freshly', 'ground.', 'Six grind settings take you from fine espresso to coarse French press, all by hand.'],
  ['froth', 'A little', 'more foam.', 'Whisk matcha or froth milk for your latte with three speeds and two whisk heads.']
];
const hero = byId('hero');
const heroBuy = byId('hero-buy');
const steps = [...hero.querySelectorAll('.steps button')];
let current = 0;
function selectSlide(index) {
  current = (index + slides.length) % slides.length;
  const [id, first, last, description] = slides[current];
  hero.dataset.slide = current;
  byId('hero-label').textContent = catalog[id].title;
  byId('title-first').textContent = first;
  byId('title-last').textContent = last;
  byId('hero-description').textContent = description;
  heroBuy.dataset.product = byId('hero-guide').dataset.guide = id;
  heroBuy.dataset.color = byId('hero-guide').dataset.color = id === 'scoop' ? 1 : 0;
  steps.forEach((step, i) => step.setAttribute('aria-current', i === current));
}
steps.forEach((step, i) => step.onclick = () => selectSlide(i));
byId('next').onclick = () => selectSlide(current + 1);
byId('prev').onclick = () => selectSlide(current - 1);
hero.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') selectSlide(current+1);
  if (e.key === 'ArrowLeft') selectSlide(current-1);
});
let touch;
hero.addEventListener('touchstart', e => { touch = e.touches[0]; }, {passive:true});
hero.addEventListener('touchend', e => {
  if (!touch) return;
  const dx = e.changedTouches[0].clientX - touch.clientX;
  const dy = e.changedTouches[0].clientY - touch.clientY;
  if (Math.abs(dx)>55 && Math.abs(dx)>1.6*Math.abs(dy)) selectSlide(current + (dx>0?-1:1));
  touch = null;
}, {passive:true});

const shopToggle = byId('shop-toggle');
const mobileToggle = byId('mobile-toggle');
const nav = byId('main-nav');
function dropdown(on) {
  byId('shop-list').hidden = !on;
  shopToggle.setAttribute('aria-expanded', on);
}
function mobileMenu(on) {
  nav.classList.toggle('open', on);
  mobileToggle.setAttribute('aria-expanded', on);
  mobileToggle.setAttribute('aria-label', on ? 'Close menu' : 'Open menu');
  mobileToggle.querySelector('use').setAttribute('href', on ? '#close' : '#menu-icon');
}
function closeNavigation() { dropdown(false); mobileMenu(false); }
shopToggle.onclick = () => dropdown(byId('shop-list').hidden);
mobileToggle.onclick = () => {
  dropdown(false);
  mobileMenu(!nav.classList.contains('open'));
};
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape' || panel.open) return;
  if (!byId('shop-list').hidden) {dropdown(false); shopToggle.focus();}
  else if (nav.classList.contains('open')) {mobileMenu(false); mobileToggle.focus();}
});
document.addEventListener('focusin', e => {
  if (!e.target.closest('.nav-wrap')) dropdown(false);
  if (!e.target.closest('.topbar')) mobileMenu(false);
});
window.matchMedia('(max-width: 850px)').addEventListener('change', closeNavigation);

const filters = document.querySelector('.filter-row');
const viewAll = byId('view-all');
function productCard(id) {
  const p = catalog[id];
  return '<button class="product" data-product="' + id + '">' +
    '<span class="photo"><span class="tile tile-' + id + '"></span><span class="quick">' + icon('plus') + '</span></span>' +
    '<span class="product-title">' + p.title + '</span><span class="sub">' + p.sub + '</span></button>';
}
function showProducts(filter, scroll = true) {
  const featured = filter === 'featured';
  const visible = featured ? ids.slice(0,4) : ids.filter(id=> filter === 'all' || catalog[id].category === filter);
  byId('collection-title').textContent = featured ? 'Featured products' : 'Our products';
  filters.hidden = featured;
  filters.querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',btn.dataset.category===filter));
  viewAll.innerHTML = (featured ? 'View all products ' : 'Back to featured ') + icon('arrow');
  viewAll.dataset.category = featured ? 'all' : 'featured';
  byId('product-grid').classList.toggle('expanded', !featured);
  byId('product-grid').innerHTML = visible.map(productCard).join('');
  if (scroll) byId('products').scrollIntoView({block:'start'});
}
showProducts('featured', false);

const panel = byId('panel');
const contents = byId('panel-contents');
let returnFocus;
function display(mode, markup) {
  panel.className = mode;
  contents.innerHTML = markup;
  if (!panel.open) {
    returnFocus = document.activeElement;
    panel.showModal();
    document.documentElement.classList.add('in-panel');
  }
  panel.scrollTop = 0;
  if (mode === 'search-panel') byId('query').focus();
  else byId('close-panel').focus({preventScroll:true});
}
function dismiss() {
  panel.close();
  document.documentElement.classList.remove('in-panel');
  if (returnFocus && returnFocus.getClientRects().length) returnFocus.focus({preventScroll:true});
  else mobileToggle.focus({preventScroll:true});
}
byId('close-panel').onclick = dismiss;
panel.oncancel = e => {e.preventDefault(); dismiss();};
panel.addEventListener('click', e => {
  if (e.target !== panel) return;
  const r = panel.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dismiss();
});
function showProduct(id, color=0) {
  const p = catalog[id];
  const swatches = p.colors ? '<div class="selection">Color <strong id="color-name"></strong>' +
    p.colors.map((v,i)=>'<button class="swatch" style="--swatch:' + v.hex + '" data-swatch="' + i + '" aria-label="' + v.name + '"></button>').join('') + '</div>' : '';
  display('detail-panel',
    '<div class="detail-grid"><div class="product-image"><img id="item-image" alt=""></div>' +
    '<div class="detail-copy"><p class="eyebrow">' + groups[p.category] + '</p>' +
    '<h2 id="panel-title">' + p.title + '</h2><p>' + p.description + '</p>' + swatches +
    '<ul>' + p.facts.map(f=>'<li>'+f+'</li>').join('') + '</ul>' +
    '<a class="pill amazon" id="buy-item" target="_blank" rel="noopener noreferrer">Shop on Amazon ' + icon('external') + '</a>' +
    '<button class="text-link" id="read-guide" data-guide="' + id + '">How it works</button></div></div>');
  function select(index) {
    const v = p.colors ? p.colors[index] : p;
    byId('item-image').src = 'assets/'+v.image;
    byId('item-image').alt = p.title+(v.name ? ', '+v.name : '');
    byId('buy-item').href = 'https://www.amazon.com/dp/'+v.asin;
    byId('read-guide').dataset.color = index;
    if (v.name) {
      byId('color-name').textContent = v.name;
      contents.querySelectorAll('.swatch').forEach((btn,i)=>btn.setAttribute('aria-pressed',index===i));
    }
  }
  select(color);
  contents.querySelectorAll('.swatch').forEach(btn=>btn.onclick=()=>select(Number(btn.dataset.swatch)));
}
function showGuide(id, color=0) {
  const p = catalog[id];
  display('guide-panel','<div class="guide-title"><p class="eyebrow">Product guides</p><h2 id="panel-title">How it works</h2></div>' +
    '<label class="select-wrap"><select id="pick-guide" aria-label="Choose a product">' +
    ids.map(k=>'<option value="'+k+'" '+(id===k?'selected':'')+'>'+catalog[k].title+'</option>').join('') +
    '</select>'+ icon('chevron') +'</label>' +
    '<ol>'+p.guide.map(([title,desc])=>'<li><div><strong>'+title+'</strong><p>'+desc+'</p></div></li>').join('')+'</ol>'+
    '<button class="pill" data-product="'+id+'" data-color="'+color+'">View product '+icon('arrow')+'</button>');
  byId('pick-guide').onchange = e=>{showGuide(e.target.value);byId('pick-guide').focus();};
}
function showSearch() {
  display('search-panel','<h2 id="panel-title">Search products</h2><label class="search-field">'+icon('magnify')+
    '<input id="query" type="search" placeholder="Try “coffee” or “ice cream”" autocomplete="off" aria-label="Search products"></label>' +
    '<div id="results" aria-live="polite"></div>');
  function render() {
    const terms=byId('query').value.trim().toLowerCase().split(/\s+/);
    const matches = ids.filter(id=>{
      const p=catalog[id];
      const haystack=[p.title, p.sub, p.tags, groups[p.category], p.asin, ...(p.colors || []).map(v=>v.asin)].join(' ').toLowerCase();
      return terms.every(word=>haystack.includes(word));
    });
    byId('results').innerHTML = matches.map(id=>'<button data-product="'+id+'"><span class="thumb tile tile-'+id+'"></span>'+catalog[id].title+icon('arrow')+'</button>').join('') ||
      '<div class="no-result">No matches. Try “scoop”, “grinder” or “Blu-ray”. <button class="text-link" id="clear">Clear search</button></div>';
    if (byId('clear')) byId('clear').onclick = ()=>{byId('query').value=''; render(); byId('query').focus();};
  }
  render();
  byId('query').oninput = render;
  byId('query').onkeydown = e=>{if(e.key==='Enter') byId('results').querySelector('[data-product]')?.click();};
}
document.addEventListener('click', e=>{
  const target=e.target.closest('button,a');
  if (!e.target.closest('#shop-toggle,#mobile-toggle')) closeNavigation();
  if (!target) return;
  const {category,product,guide,color} = target.dataset;
  if (category) showProducts(category, !target.closest('.filter-row'));
  if (product) showProduct(product, Number(color||0));
  if (guide) showGuide(guide, Number(color||0));
  if (target.id==='search-open') showSearch();
});
