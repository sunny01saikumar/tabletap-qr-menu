(function () {
  'use strict';

  var R = window.RESTAURANT;
  var M = window.MENU;

  var UI = {
    en: {
      menu: 'Menu', search: 'Search dishes', vegOnly: 'Veg only', all: 'All', add: 'Add',
      popular: 'Popular', spicy: 'Spicy', viewOrder: 'View order', items: 'items', item: 'item',
      yourOrder: 'Your order', close: 'Close', name: 'Your name', table: 'Table number',
      orderType: 'Order type', dinein: 'Dine-in', takeaway: 'Takeaway',
      note: 'Note for the kitchen (optional)', total: 'Total', send: 'Send order on WhatsApp',
      empty: 'Your order is empty. Add dishes from the menu.',
      needName: 'Enter your name to continue.', needTable: 'Enter your table number to continue.',
      clear: 'Clear order', noResults: 'No dishes match your search.',
      inc: 'Add one', dec: 'Remove one', vegLabel: 'Vegetarian', nonLabel: 'Non-vegetarian',
      hint: 'WhatsApp opens with your order ready to send. The restaurant confirms it there.',
      demo: 'Demo menu for a sample restaurant. Dishes, prices and numbers are examples.',
      address: 'Address', hours: 'Open', phone: 'Phone',
      by: 'Digital menu by', getOwn: 'Get a menu like this for your restaurant'
    },
    te: {
      menu: 'మెనూ', search: 'వంటకాలను వెతకండి', vegOnly: 'శాకాహారం మాత్రమే', all: 'అన్నీ', add: 'జోడించు',
      popular: 'ప్రసిద్ధం', spicy: 'కారం', viewOrder: 'ఆర్డర్ చూడండి', items: 'వంటకాలు', item: 'వంటకం',
      yourOrder: 'మీ ఆర్డర్', close: 'మూసివేయి', name: 'మీ పేరు', table: 'టేబుల్ నంబర్',
      orderType: 'ఆర్డర్ రకం', dinein: 'ఇక్కడే తింటాను', takeaway: 'పార్శిల్',
      note: 'వంటగదికి గమనిక (ఐచ్ఛికం)', total: 'మొత్తం', send: 'వాట్సాప్‌లో ఆర్డర్ పంపండి',
      empty: 'మీ ఆర్డర్ ఖాళీగా ఉంది. మెనూ నుండి వంటకాలను జోడించండి.',
      needName: 'కొనసాగడానికి మీ పేరు నమోదు చేయండి.', needTable: 'కొనసాగడానికి మీ టేబుల్ నంబర్ నమోదు చేయండి.',
      clear: 'ఆర్డర్ క్లియర్ చేయి', noResults: 'మీ శోధనకు సరిపోయే వంటకాలు లేవు.',
      inc: 'ఒకటి పెంచండి', dec: 'ఒకటి తగ్గించండి', vegLabel: 'శాకాహారం', nonLabel: 'మాంసాహారం',
      hint: 'మీ ఆర్డర్‌తో వాట్సాప్ తెరుచుకుంటుంది. రెస్టారెంట్ అక్కడే నిర్ధారిస్తుంది.',
      demo: 'ఇది నమూనా రెస్టారెంట్ డెమో మెనూ. వంటకాలు, ధరలు, నంబర్లు ఉదాహరణలు మాత్రమే.',
      address: 'చిరునామా', hours: 'సమయాలు', phone: 'ఫోన్',
      by: 'డిజిటల్ మెనూ అందించినవారు', getOwn: 'మీ రెస్టారెంట్‌కు ఇలాంటి మెనూ కావాలా?'
    }
  };

  /* ---------- state ---------- */
  var KEY = 'qrmenu:' + (R.slug || R.name.en);
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify({ lang: S.lang, cart: S.cart, cust: S.cust })); } catch (e) {}
  }

  var byId = {};
  M.forEach(function (c) { c.items.forEach(function (it) { byId[it.id] = it; }); });

  var saved = load();
  var S = {
    lang: saved.lang || ((navigator.language || '').toLowerCase().indexOf('te') === 0 ? 'te' : 'en'),
    veg: false,
    q: '',
    cart: {},
    cust: { name: '', mode: 'dinein', table: '', note: '' }
  };
  if (saved.cart) {
    Object.keys(saved.cart).forEach(function (id) {
      if (byId[id] && saved.cart[id] > 0) S.cart[id] = Math.min(99, saved.cart[id]);
    });
  }
  if (saved.cust) {
    S.cust.name = String(saved.cust.name || '');
    S.cust.mode = saved.cust.mode === 'takeaway' ? 'takeaway' : 'dinein';
    S.cust.table = String(saved.cust.table || '');
    S.cust.note = String(saved.cust.note || '');
  }

  /* ---------- helpers ---------- */
  function $(id) { return document.getElementById(id); }
  function t(o) { return (o && (o[S.lang] || o.en)) || ''; }
  function u(k) { return UI[S.lang][k] || UI.en[k] || ''; }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function money(n) { return R.currency + Number(n).toLocaleString('en-IN'); }
  function digits(s) { return String(s || '').replace(/\D/g, ''); }
  function reduceMotion() { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
  function markHtml(it) {
    return '<span class="mark ' + (it.veg ? 'veg' : 'non') + '" role="img" aria-label="' +
      esc(it.veg ? u('vegLabel') : u('nonLabel')) + '"></span>';
  }
  function cartLines() {
    return Object.keys(S.cart).filter(function (id) { return S.cart[id] > 0 && byId[id]; })
      .map(function (id) { return { it: byId[id], q: S.cart[id] }; });
  }
  function cartCount() { return cartLines().reduce(function (n, l) { return n + l.q; }, 0); }
  function cartTotal() { return cartLines().reduce(function (n, l) { return n + l.q * l.it.price; }, 0); }

  /* ---------- static text ---------- */
  function renderStatic() {
    document.documentElement.lang = S.lang;
    document.title = t(R.name) + ' | ' + u('menu');
    $('rName').textContent = t(R.name);
    $('rTag').textContent = t(R.tagline);

    var facts = [];
    if (R.address) facts.push(esc(t(R.address)));
    if (R.hours) facts.push(esc(u('hours')) + ': ' + esc(t(R.hours)));
    $('facts').innerHTML = facts.map(function (f) { return '<li>' + f + '</li>'; }).join('');

    var banner = $('demoBanner');
    banner.hidden = !R.demo;
    banner.textContent = u('demo');

    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'), function (el) {
      el.textContent = u(el.getAttribute('data-i18n'));
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-ph]'), function (el) {
      el.setAttribute('placeholder', u(el.getAttribute('data-i18n-ph')));
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-aria]'), function (el) {
      el.setAttribute('aria-label', u(el.getAttribute('data-i18n-aria')));
    });
    $('langGroup').setAttribute('aria-label', S.lang === 'te' ? 'భాష' : 'Language');
    Array.prototype.forEach.call(document.querySelectorAll('[data-lang]'), function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === S.lang));
    });

    var f = [];
    if (R.address) f.push('<p>' + esc(u('address')) + ': ' + esc(t(R.address)) + '</p>');
    if (R.hours) f.push('<p>' + esc(u('hours')) + ': ' + esc(t(R.hours)) + '</p>');
    if (R.phone) f.push('<p>' + esc(u('phone')) + ': <a href="tel:' + esc(R.phone.replace(/[^\d+]/g, '')) + '">' + esc(R.phone) + '</a></p>');
    var v = R.vendor;
    if (v && v.whatsapp) {
      var link = 'https://wa.me/' + digits(v.whatsapp) + '?text=' + encodeURIComponent('Hi, I saw the menu of ' + R.name.en + '. I want a digital menu for my restaurant.');
      f.push('<p>' + esc(u('by')) + ' ' + esc(v.name) + '. <a href="' + link + '" target="_blank" rel="noopener">' + esc(u('getOwn')) + '</a></p>');
    }
    $('foot').innerHTML = f.join('');
  }

  /* ---------- menu ---------- */
  function visible(it) {
    if (S.veg && !it.veg) return false;
    var q = S.q.trim().toLowerCase();
    if (!q) return true;
    var hay = [it.name.en, it.name.te, (it.desc || {}).en, (it.desc || {}).te].join(' ').toLowerCase();
    return hay.indexOf(q) !== -1;
  }

  function ctlHtml(id) {
    var q = S.cart[id] || 0;
    var it = byId[id];
    if (!q) return '<button type="button" class="btn-add" data-act="add" data-id="' + id + '" aria-label="' + esc(u('add') + ': ' + t(it.name)) + '">' + esc(u('add')) + '</button>';
    return '<div class="stepper" role="group" aria-label="' + esc(t(it.name)) + '">' +
      '<button type="button" data-act="dec" data-id="' + id + '" aria-label="' + esc(u('dec') + ': ' + t(it.name)) + '">&minus;</button>' +
      '<span aria-live="polite">' + q + '</span>' +
      '<button type="button" data-act="inc" data-id="' + id + '" aria-label="' + esc(u('inc') + ': ' + t(it.name)) + '">+</button></div>';
  }

  var observer = null;
  function renderMenu() {
    var html = '';
    var shown = [];
    M.forEach(function (c) {
      var items = c.items.filter(visible);
      if (!items.length) return;
      shown.push(c);
      html += '<section class="cat" id="cat-' + esc(c.id) + '" data-cat="' + esc(c.id) + '"><h2>' + esc(t(c.name)) +
        '<span class="cat-count">' + items.length + '</span></h2>';
      items.forEach(function (it) {
        var badges = '';
        if (it.popular) badges += '<span class="badge">' + esc(u('popular')) + '</span>';
        if (it.spicy) badges += '<span class="badge">' + esc(u('spicy')) + '</span>';
        html += '<article class="item"><div class="item-body"><h3 class="item-name">' + markHtml(it) + '<span>' + esc(t(it.name)) + '</span></h3>' +
          (it.desc ? '<p class="item-desc">' + esc(t(it.desc)) + '</p>' : '') +
          '<div class="item-meta"><span class="price">' + money(it.price) + '</span>' + badges + '</div></div>' +
          '<div class="ctl" data-ctl="' + it.id + '">' + ctlHtml(it.id) + '</div></article>';
      });
      html += '</section>';
    });
    if (!shown.length) html = '<p class="none">' + esc(u('noResults')) + '</p>';
    $('menu').innerHTML = html;
    renderChips(shown);
    spy();
  }

  function renderChips(shown) {
    var h = '<button type="button" class="chip" data-act="chip" data-target="top">' + esc(u('all')) + '</button>';
    shown.forEach(function (c) {
      h += '<button type="button" class="chip" data-act="chip" data-target="' + esc(c.id) + '">' + esc(t(c.name)) + '</button>';
    });
    $('chips').innerHTML = h;
    setActive('top');
  }

  function setActive(id) {
    Array.prototype.forEach.call($('chips').children, function (b) {
      var on = b.getAttribute('data-target') === id;
      if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
      if (on && b.scrollIntoView && $('chips').scrollWidth > $('chips').clientWidth) {
        var box = $('chips');
        box.scrollLeft = Math.max(0, b.offsetLeft - 16);
      }
    });
  }

  function spy() {
    if (observer) observer.disconnect();
    if (!('IntersectionObserver' in window)) return;
    var h = $('controls').offsetHeight + 8;
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) setActive(e.target.getAttribute('data-cat'));
      });
    }, { rootMargin: '-' + h + 'px 0px -65% 0px', threshold: 0 });
    Array.prototype.forEach.call(document.querySelectorAll('.cat'), function (s) { observer.observe(s); });
  }

  function measure() {
    document.documentElement.style.setProperty('--ctl-h', $('controls').offsetHeight + 'px');
  }

  /* ---------- cart ---------- */
  function changeQty(id, d) {
    var q = (S.cart[id] || 0) + d;
    if (q <= 0) delete S.cart[id]; else S.cart[id] = Math.min(99, q);
    save();
    var slot = document.querySelector('[data-ctl="' + id + '"]');
    if (slot) {
      slot.innerHTML = ctlHtml(id);
      var again = slot.querySelector('button');
      var pick = slot.querySelector(d > 0 ? '[data-act="inc"]' : '[data-act="dec"]') || again;
      if (pick && document.activeElement === document.body) pick.focus();
    }
    renderCartBar();
    if (!$('sheetWrap').hidden) renderSheet();
  }

  function renderCartBar() {
    var n = cartCount();
    $('cartbar').hidden = n === 0;
    document.body.classList.toggle('has-cart', n > 0);
    $('cbCount').textContent = n + ' ' + (n === 1 ? u('item') : u('items'));
    $('cbTotal').textContent = money(cartTotal());
  }

  function renderSheet() {
    var ls = cartLines();
    $('lines').innerHTML = ls.map(function (l) {
      return '<li><span class="line-name">' + markHtml(l.it) + '<span>' + esc(t(l.it.name)) + '</span></span>' +
        '<span class="stepper" role="group" aria-label="' + esc(t(l.it.name)) + '">' +
        '<button type="button" data-act="dec" data-id="' + l.it.id + '" aria-label="' + esc(u('dec') + ': ' + t(l.it.name)) + '">&minus;</button>' +
        '<span>' + l.q + '</span>' +
        '<button type="button" data-act="inc" data-id="' + l.it.id + '" aria-label="' + esc(u('inc') + ': ' + t(l.it.name)) + '">+</button></span>' +
        '<span class="line-sum">' + money(l.q * l.it.price) + '</span></li>';
    }).join('');
    $('emptyMsg').hidden = ls.length > 0;
    $('sheetTotal').textContent = money(cartTotal());
    $('tableField').hidden = S.cust.mode !== 'dinein';
    updateLink();
    if (!ls.length) closeSheet();
  }

  function orderText() {
    var ls = cartLines();
    var c = S.cust;
    var out = [];
    out.push('New order: ' + R.name.en);
    out.push('Name: ' + c.name.trim());
    out.push(c.mode === 'dinein' ? 'Dine-in, table ' + c.table.trim() : 'Takeaway');
    out.push('');
    ls.forEach(function (l) { out.push(l.q + ' x ' + l.it.name.en + ' = ' + money(l.q * l.it.price)); });
    out.push('');
    out.push('Total: ' + money(cartTotal()));
    if (c.note.trim()) { out.push(''); out.push('Note: ' + c.note.trim()); }
    return out.join('\n');
  }

  function problem() {
    if (!cartLines().length) return 'empty';
    if (!S.cust.name.trim()) return 'needName';
    if (S.cust.mode === 'dinein' && !S.cust.table.trim()) return 'needTable';
    return '';
  }

  function updateLink() {
    var a = $('sendBtn');
    var p = problem();
    if (p) {
      a.removeAttribute('href');
      a.setAttribute('aria-disabled', 'true');
      $('sendHint').textContent = u(p);
    } else {
      a.setAttribute('href', 'https://wa.me/' + digits(R.whatsapp) + '?text=' + encodeURIComponent(orderText()));
      a.setAttribute('aria-disabled', 'false');
      $('sendHint').textContent = u('hint');
    }
  }

  var lastFocus = null;
  function openSheet() {
    if (!cartCount()) return;
    lastFocus = document.activeElement;
    $('cName').value = S.cust.name;
    $('cTable').value = S.cust.table;
    $('cNote').value = S.cust.note;
    $('mDine').checked = S.cust.mode === 'dinein';
    $('mTake').checked = S.cust.mode === 'takeaway';
    $('sheetWrap').hidden = false;
    document.body.classList.add('noscroll');
    renderSheet();
    $('closeBtn').focus();
  }
  function closeSheet() {
    if ($('sheetWrap').hidden) return;
    $('sheetWrap').hidden = true;
    document.body.classList.remove('noscroll');
    if (lastFocus && lastFocus.focus && document.contains(lastFocus)) lastFocus.focus();
  }

  /* ---------- events ---------- */
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]');
    if (!el) {
      return;
    }
    var act = el.getAttribute('data-act');
    var id = el.getAttribute('data-id');
    if (act === 'add' || act === 'inc') changeQty(id, 1);
    else if (act === 'dec') changeQty(id, -1);
    else if (act === 'open') openSheet();
    else if (act === 'close') closeSheet();
    else if (act === 'clear') { S.cart = {}; save(); renderCartBar(); renderMenu(); closeSheet(); }
    else if (act === 'veg') {
      S.veg = !S.veg;
      el.setAttribute('aria-pressed', String(S.veg));
      renderMenu();
    } else if (act === 'lang') {
      S.lang = el.getAttribute('data-lang');
      save();
      renderStatic(); renderMenu(); renderCartBar(); measure();
      if (!$('sheetWrap').hidden) renderSheet();
    } else if (act === 'chip') {
      var target = el.getAttribute('data-target');
      var node = target === 'top' ? $('menu') : $('cat-' + target);
      if (node) {
        var y = node.getBoundingClientRect().top + window.pageYOffset - (target === 'top' ? $('controls').offsetHeight : $('controls').offsetHeight + 4);
        window.scrollTo({ top: Math.max(0, y), behavior: reduceMotion() ? 'auto' : 'smooth' });
        setActive(target);
      }
    }
  });

  $('sendBtn').addEventListener('click', function (e) {
    if (this.getAttribute('aria-disabled') === 'true') {
      e.preventDefault();
      var p = problem();
      if (p === 'needName') $('cName').focus();
      else if (p === 'needTable') $('cTable').focus();
    }
  });

  $('q').addEventListener('input', function () { S.q = this.value; renderMenu(); });
  $('cName').addEventListener('input', function () { S.cust.name = this.value; save(); updateLink(); });
  $('cTable').addEventListener('input', function () { S.cust.table = this.value; save(); updateLink(); });
  $('cNote').addEventListener('input', function () { S.cust.note = this.value; save(); updateLink(); });
  [$('mDine'), $('mTake')].forEach(function (r) {
    r.addEventListener('change', function () {
      S.cust.mode = $('mTake').checked ? 'takeaway' : 'dinein';
      save();
      $('tableField').hidden = S.cust.mode !== 'dinein';
      updateLink();
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeSheet();
    if (e.key === 'Tab' && !$('sheetWrap').hidden) {
      var f = Array.prototype.filter.call($('sheet').querySelectorAll('button, a[href], a[role="button"], input, textarea'), function (n) {
        return !n.disabled && n.offsetParent !== null;
      });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  window.addEventListener('resize', measure);

  /* ---------- start ---------- */
  renderStatic();
  renderMenu();
  renderCartBar();
  measure();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
})();
