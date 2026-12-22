/* bluenyang — behaviours for the bn- components. One classic script, no dependencies.
   Everything is wired by event delegation on data-bn-* attributes and bn- classes,
   so markup added later works without a second init. Exposes window.BlueNyang. */
(function () {
  'use strict';
  var doc = document;
  var root = doc.documentElement;
  var THEME_KEY = 'bn-theme';

  function reduced() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  function closest(target, selector) {
    var el = target && target.nodeType === 1 ? target : target && target.parentElement;
    return el && el.closest ? el.closest(selector) : null;
  }
  function all(selector, scope) {
    return Array.prototype.slice.call((scope || doc).querySelectorAll(selector));
  }

  /* ---- Theme: one button cycles through its themes; CSS turns the icons ---- */
  function themeList(button) {
    var list = ((button && button.getAttribute('data-themes')) || 'light dark').split(/\s+/);
    return list.filter(Boolean);
  }
  function currentTheme() {
    return root.getAttribute('data-theme') || (root.classList.contains('dark') ? 'dark' : 'light');
  }
  function syncThemeButtons() {
    var now = currentTheme();
    all('[data-bn-theme-toggle]').forEach(function (button) {
      var list = themeList(button);
      var next = list[(list.indexOf(now) + 1) % list.length];
      button.setAttribute('aria-label', 'Switch to ' + next + ' theme');
      button.setAttribute('data-theme-current', now);
    });
  }
  function setTheme(name, persist) {
    root.setAttribute('data-theme', name);
    root.classList.toggle('dark', name === 'dark');
    if (persist !== false) {
      try {
        localStorage.setItem(THEME_KEY, name);
      } catch {
        /* storage can be unavailable; the theme still applies for this visit */
      }
    }
    syncThemeButtons();
  }
  function restoreTheme() {
    var stored = null;
    try {
      stored = localStorage.getItem(THEME_KEY);
    } catch {
      stored = null;
    }
    var name = stored || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    setTheme(name, false);
  }
  function cycleTheme(button) {
    var list = themeList(button);
    setTheme(list[(list.indexOf(currentTheme()) + 1) % list.length]);
  }

  /* ---- Hover menu: hover and focus open it in CSS; a tap toggles it here ---- */
  function closeMenus(except) {
    all('.bn-menu.is-open').forEach(function (menu) {
      if (menu === except) return;
      menu.classList.remove('is-open');
      var trigger = menu.querySelector('[aria-expanded]');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
    });
  }
  function toggleMenu(trigger) {
    var menu = closest(trigger, '.bn-menu');
    if (!menu) return;
    var open = !menu.classList.contains('is-open');
    closeMenus(menu);
    menu.classList.toggle('is-open', open);
    trigger.setAttribute('aria-expanded', String(open));
  }

  /* ---- Drawer ---- */
  function setDrawer(id, open) {
    var drawer = doc.getElementById(id);
    if (!drawer) return;
    drawer.classList.toggle('is-open', open);
    all('[data-bn-scrim-for="' + id + '"]').forEach(function (scrim) {
      scrim.classList.toggle('is-open', open);
    });
    all('[data-bn-drawer-open="' + id + '"]').forEach(function (button) {
      button.setAttribute('aria-expanded', String(open));
    });
    if (!drawer.hasAttribute('data-bn-no-lock')) doc.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      var first = drawer.querySelector('a, button');
      if (first) first.focus({ preventScroll: true });
    }
  }

  /* ---- Tabs and segmented controls ---- */
  function selectTab(tab) {
    var list = closest(tab, '.bn-tabs');
    if (!list) return;
    all('.bn-tab', list).forEach(function (other) {
      var on = other === tab;
      other.setAttribute('aria-selected', String(on));
      other.tabIndex = on ? 0 : -1;
      var panel = doc.getElementById(other.getAttribute('aria-controls') || '');
      if (panel) panel.hidden = !on;
    });
  }
  function selectSegment(item) {
    var group = closest(item, '.bn-seg');
    if (!group) return;
    var attr = item.hasAttribute('aria-checked') ? 'aria-checked' : 'aria-pressed';
    all('.bn-seg__item', group).forEach(function (other) {
      other.setAttribute(attr, String(other === item));
    });
  }

  /* ---- Carousel: scroll-snap does the moving; this keeps the controls in step ---- */
  function carouselParts(carousel) {
    return {
      viewport: carousel.querySelector('.bn-carousel__viewport'),
      slides: all('.bn-carousel__slide', carousel),
      dots: carousel.querySelector('.bn-carousel__dots'),
      count: carousel.querySelector('.bn-carousel__count'),
      prev: carousel.querySelector('.bn-carousel__prev'),
      next: carousel.querySelector('.bn-carousel__next'),
    };
  }
  function carouselIndex(parts) {
    var left = parts.viewport.scrollLeft;
    var best = 0;
    var bestDistance = Infinity;
    parts.slides.forEach(function (slide, i) {
      var distance = Math.abs(slide.offsetLeft - parts.slides[0].offsetLeft - left);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = i;
      }
    });
    return best;
  }
  function syncCarousel(carousel) {
    var parts = carouselParts(carousel);
    if (!parts.viewport || !parts.slides.length) return;
    var index = carouselIndex(parts);
    var max = parts.viewport.scrollWidth - parts.viewport.clientWidth - 1;
    if (parts.dots) {
      all('.bn-carousel__dot', parts.dots).forEach(function (dot, i) {
        if (i === index) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
      });
    }
    if (parts.count) parts.count.textContent = index + 1 + ' / ' + parts.slides.length;
    if (parts.prev) parts.prev.disabled = parts.viewport.scrollLeft <= 0;
    if (parts.next) parts.next.disabled = parts.viewport.scrollLeft >= max;
  }
  function goToSlide(carousel, index) {
    var parts = carouselParts(carousel);
    if (!parts.viewport || !parts.slides.length) return;
    var clamped = Math.max(0, Math.min(parts.slides.length - 1, index));
    var left = parts.slides[clamped].offsetLeft - parts.slides[0].offsetLeft;
    parts.viewport.scrollTo({ left: left, behavior: reduced() ? 'auto' : 'smooth' });
  }
  function initCarousel(carousel) {
    if (carousel.hasAttribute('data-bn-ready')) return;
    carousel.setAttribute('data-bn-ready', '');
    var parts = carouselParts(carousel);
    if (!parts.viewport) return;
    if (parts.dots && !parts.dots.children.length) {
      parts.slides.forEach(function (slide, i) {
        var item = doc.createElement('li');
        var dot = doc.createElement('button');
        dot.type = 'button';
        dot.className = 'bn-carousel__dot';
        dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
        item.appendChild(dot);
        parts.dots.appendChild(item);
      });
    }
    var frame = 0;
    parts.viewport.addEventListener(
      'scroll',
      function () {
        if (frame) return;
        frame = requestAnimationFrame(function () {
          frame = 0;
          syncCarousel(carousel);
        });
      },
      { passive: true },
    );
    syncCarousel(carousel);

    var delay = parseInt(carousel.getAttribute('data-bn-autoplay') || '0', 10);
    if (!delay || reduced()) return;
    var paused = false;
    var held = false;
    var pause = carousel.querySelector('[data-bn-carousel-pause]');
    setInterval(function () {
      if (paused || held || doc.hidden) return;
      var now = carouselParts(carousel);
      var index = carouselIndex(now);
      goToSlide(carousel, index + 1 >= now.slides.length ? 0 : index + 1);
    }, Math.max(delay, 4000));
    ['pointerenter', 'focusin'].forEach(function (type) {
      carousel.addEventListener(type, function () {
        held = true;
      });
    });
    ['pointerleave', 'focusout'].forEach(function (type) {
      carousel.addEventListener(type, function () {
        held = false;
      });
    });
    if (pause) {
      pause.addEventListener('click', function () {
        paused = !paused;
        pause.setAttribute('aria-pressed', String(paused));
        pause.setAttribute('aria-label', paused ? 'Play slides' : 'Pause slides');
      });
    }
  }

  /* ---- Slider: paint the filled part of the track and mirror the value ---- */
  function syncRange(input) {
    var min = parseFloat(input.min || '0');
    var max = parseFloat(input.max || '100');
    var value = parseFloat(input.value || '0');
    var percent = max > min ? ((value - min) / (max - min)) * 100 : 0;
    input.style.setProperty('--_v', percent + '%');
    var field = closest(input, '.bn-range-field');
    var output = field && field.querySelector('[data-bn-range-value]');
    if (output) output.textContent = input.value + (output.getAttribute('data-unit') || '');
  }

  /* ---- Header and section pills ---- */
  function syncHeaders() {
    var scrolled = window.scrollY > 8;
    all('.bn-header[data-bn-header]').forEach(function (header) {
      header.classList.toggle('is-scrolled', scrolled);
    });
  }
  function syncSpy() {
    all('.bn-pills[data-bn-spy]').forEach(function (pills) {
      var offset = parseInt(pills.getAttribute('data-bn-spy') || '100', 10) || 100;
      var current = null;
      all('[data-bn-target]', pills).forEach(function (pill) {
        var section = doc.getElementById(pill.getAttribute('data-bn-target'));
        if (!current) current = pill;
        if (section && section.getBoundingClientRect().top - offset <= 0) current = pill;
      });
      all('[data-bn-target]', pills).forEach(function (pill) {
        if (pill === current) pill.setAttribute('aria-current', 'true');
        else pill.removeAttribute('aria-current');
      });
    });
  }

  /* ---- Mascot: the eyes follow the pointer (geometry of the 1200 x 650 art) ---- */
  var ART = { w: 1200, h: 650, left: { x: 449, y: 295 }, right: { x: 555, y: 292 } };
  var mascots = [];
  function place(eye, x, y) {
    eye.style.setProperty('--_x', x + 'px');
    eye.style.setProperty('--_y', y + 'px');
  }
  function initMascot(el) {
    if (el.hasAttribute('data-bn-ready')) return;
    var art = el.querySelector('.bn-mascot__art');
    var eyes = all('.bn-mascot__eye', el);
    if (!art || eyes.length < 2) return;
    el.setAttribute('data-bn-ready', '');
    var state = { el: el, art: art, eyes: eyes, ratio: 1 };
    // Rest positions are CSS percentages. The script adds an offset from rest, in pixels.
    // The source tracks around the bare socket, while rest sits a few art pixels off it.
    var REST = [
      { x: 11, y: -2 },
      { x: -12, y: -1 },
    ];
    state.rest = function () {
      var width = art.clientWidth;
      if (!width) return;
      state.ratio = width / ART.w;
      eyes.forEach(function (eye) {
        place(eye, 0, 0);
      });
    };
    state.look = function (clientX, clientY) {
      var rect = art.getBoundingClientRect();
      var radius = Math.min(rect.width, rect.height) * 0.02;
      [ART.left, ART.right].forEach(function (socket, i) {
        var originX = socket.x * state.ratio;
        var originY = socket.y * state.ratio;
        var angle = Math.atan2(clientY - rect.top - originY, clientX - rect.left - originX);
        place(
          eyes[i],
          Math.cos(angle) * radius - REST[i].x * state.ratio,
          Math.sin(angle) * radius - REST[i].y * state.ratio,
        );
      });
    };
    if (window.ResizeObserver) new ResizeObserver(state.rest).observe(art);
    art.addEventListener('load', state.rest);
    state.rest();
    mascots.push(state);
  }
  var pointerFrame = 0;
  var pointer = null;
  function onPointerMove(event) {
    if (!mascots.length || reduced()) return;
    pointer = { x: event.clientX, y: event.clientY };
    if (pointerFrame) return;
    pointerFrame = requestAnimationFrame(function () {
      pointerFrame = 0;
      mascots.forEach(function (state) {
        if (pointer && doc.contains(state.el)) state.look(pointer.x, pointer.y);
      });
    });
  }

  /* ---- Copy: the label is the feedback ---- */
  function copyFrom(button) {
    var selector = button.getAttribute('data-bn-copy');
    var source = selector ? doc.querySelector(selector) : null;
    var text = source ? source.textContent : button.getAttribute('data-bn-copy-text') || '';
    var label = button.querySelector('[data-bn-copy-label]') || button;
    var before = label.textContent;
    function done() {
      label.textContent = button.getAttribute('data-bn-copied') || 'Copied';
      setTimeout(function () {
        label.textContent = before;
      }, 2500);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () {});
  }

  /* ---- Custom dropdowns: only where there is a mouse or trackpad ----
     Phones and tablets keep the native <select> and <input type="date">, which they do better.
     The native control stays in the form and holds the value; change events fire on it as usual. */
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  var dropdownSeq = 0;
  var openDropdowns = [];
  function closeDropdowns(except) {
    openDropdowns.slice().forEach(function (entry) {
      if (entry.wrap !== except) entry.close(false);
    });
  }
  function trackDropdown(wrap, close) {
    openDropdowns.push({ wrap: wrap, close: close });
  }
  function untrackDropdown(wrap) {
    openDropdowns = openDropdowns.filter(function (entry) {
      return entry.wrap !== wrap;
    });
  }
  // Open upward when the panel would run off the bottom of the window.
  function placeDropdown(wrap, panel, upClass) {
    wrap.classList.remove(upClass);
    var rect = panel.getBoundingClientRect();
    var above = wrap.getBoundingClientRect().top;
    if (rect.bottom > window.innerHeight - 8 && above > rect.height + 8) wrap.classList.add(upClass);
  }
  function labelFor(control, fallbackId) {
    var label = control.id ? doc.querySelector('label[for="' + control.id + '"]') : closest(control, 'label');
    if (label && !label.id) label.id = fallbackId;
    return label;
  }
  function fire(control) {
    control.dispatchEvent(new Event('input', { bubbles: true }));
    control.dispatchEvent(new Event('change', { bubbles: true }));
  }

  function enhanceSelect(wrap) {
    var select = wrap.querySelector('select');
    if (!select || select.multiple || wrap.hasAttribute('data-bn-ready')) return;
    if (!finePointer.matches || wrap.hasAttribute('data-bn-native')) return;
    wrap.setAttribute('data-bn-ready', '');
    var uid = 'bn-select-' + ++dropdownSeq;
    var active = -1;
    var typed = '';
    var typedAt = 0;

    var button = doc.createElement('button');
    button.type = 'button';
    button.className = select.className + ' bn-select__button';
    button.setAttribute('role', 'combobox');
    button.setAttribute('aria-haspopup', 'listbox');
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-controls', uid + '-list');
    var value = doc.createElement('span');
    value.className = 'bn-select__value';
    value.id = uid + '-value';
    button.appendChild(value);
    var label = labelFor(select, uid + '-label');
    if (label) button.setAttribute('aria-labelledby', label.id + ' ' + value.id);
    else if (select.getAttribute('aria-label')) button.setAttribute('aria-label', select.getAttribute('aria-label'));

    var list = doc.createElement('ul');
    list.className = 'bn-select__list';
    list.id = uid + '-list';
    list.setAttribute('role', 'listbox');
    list.hidden = true;
    var items = [];
    function build() {
      list.textContent = '';
      items = Array.prototype.map.call(select.options, function (option, i) {
        var item = doc.createElement('li');
        item.className = 'bn-select__option';
        item.id = uid + '-option-' + i;
        item.setAttribute('role', 'option');
        item.setAttribute('data-index', String(i));
        if (option.disabled) item.setAttribute('aria-disabled', 'true');
        item.textContent = option.textContent;
        list.appendChild(item);
        return item;
      });
    }
    function sync() {
      var chosen = select.options[select.selectedIndex];
      value.textContent = chosen ? chosen.textContent : '';
      value.classList.toggle('is-placeholder', !chosen || chosen.value === '');
      items.forEach(function (item, i) {
        item.setAttribute('aria-selected', String(i === select.selectedIndex));
      });
      button.disabled = select.disabled;
      if (select.getAttribute('aria-invalid')) button.setAttribute('aria-invalid', select.getAttribute('aria-invalid'));
      else button.removeAttribute('aria-invalid');
    }
    function setActive(index) {
      if (index < 0 || index >= items.length) return;
      if (active >= 0 && items[active]) items[active].classList.remove('is-active');
      active = index;
      items[active].classList.add('is-active');
      button.setAttribute('aria-activedescendant', items[active].id);
      if (!list.hidden) items[active].scrollIntoView({ block: 'nearest' });
    }
    function step(from, direction) {
      var i = from;
      do {
        i += direction;
      } while (i >= 0 && i < items.length && select.options[i].disabled);
      return i >= 0 && i < items.length ? i : from;
    }
    function isOpen() {
      return !list.hidden;
    }
    function close(refocus) {
      if (!isOpen()) return;
      list.hidden = true;
      wrap.classList.remove('is-open', 'bn-select--up');
      button.setAttribute('aria-expanded', 'false');
      button.removeAttribute('aria-activedescendant');
      untrackDropdown(wrap);
      if (refocus) button.focus();
    }
    function open() {
      if (isOpen() || select.disabled) return;
      closeDropdowns(wrap);
      list.hidden = false;
      wrap.classList.add('is-open');
      button.setAttribute('aria-expanded', 'true');
      placeDropdown(wrap, list, 'bn-select--up');
      setActive(Math.max(0, select.selectedIndex));
      trackDropdown(wrap, close);
    }
    function choose(index) {
      if (index < 0 || !select.options[index] || select.options[index].disabled) return;
      var changed = select.selectedIndex !== index;
      select.selectedIndex = index;
      sync();
      close(true);
      if (changed) fire(select);
    }

    button.addEventListener('click', function () {
      if (isOpen()) close(false);
      else open();
    });
    button.addEventListener('keydown', function (event) {
      var key = event.key;
      if (key === 'ArrowDown' || key === 'ArrowUp') {
        event.preventDefault();
        if (!isOpen()) return open();
        return setActive(step(active, key === 'ArrowDown' ? 1 : -1));
      }
      if (key === 'Home' || key === 'End') {
        if (!isOpen()) return;
        event.preventDefault();
        return setActive(key === 'Home' ? step(-1, 1) : step(items.length, -1));
      }
      if (key === 'Enter' || key === ' ') {
        event.preventDefault();
        return isOpen() ? choose(active) : open();
      }
      if (key === 'Escape' && isOpen()) {
        event.preventDefault();
        event.stopPropagation();
        return close(true);
      }
      if (key === 'Tab') return close(false);
      if (key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
        var now = Date.now();
        typed = now - typedAt > 600 ? key : typed + key;
        typedAt = now;
        var needle = typed.toLowerCase();
        for (var i = 0; i < items.length; i++) {
          if (!select.options[i].disabled && items[i].textContent.trim().toLowerCase().indexOf(needle) === 0) {
            if (isOpen()) setActive(i);
            else choose(i);
            break;
          }
        }
      }
    });
    list.addEventListener('click', function (event) {
      var item = closest(event.target, '.bn-select__option');
      if (item) choose(parseInt(item.getAttribute('data-index'), 10));
    });
    list.addEventListener('pointermove', function (event) {
      var item = closest(event.target, '.bn-select__option');
      if (item && item.getAttribute('aria-disabled') !== 'true') setActive(parseInt(item.getAttribute('data-index'), 10));
    });
    list.addEventListener('mousedown', function (event) {
      event.preventDefault(); // keep focus on the button
    });
    select.addEventListener('change', sync);
    select.addEventListener('focus', function () {
      button.focus();
    });

    build();
    select.tabIndex = -1;
    select.setAttribute('aria-hidden', 'true');
    wrap.insertBefore(button, select);
    wrap.appendChild(list);
    wrap.classList.add('is-enhanced');
    sync();
  }

  /* Date picker: one month at a time, arrow keys move by day and week */
  function pad(n) {
    return (n < 10 ? '0' : '') + n;
  }
  function toIso(date) {
    return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate());
  }
  function fromIso(text) {
    var match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text || '');
    return match ? new Date(+match[1], +match[2] - 1, +match[3]) : null;
  }
  function iconButton(labelText, path) {
    var button = doc.createElement('button');
    button.type = 'button';
    button.className = 'bn-btn bn-btn--ghost bn-btn--icon bn-btn--sm';
    button.setAttribute('aria-label', labelText);
    button.innerHTML =
      '<svg class="bn-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="' +
      path +
      '"/></svg>';
    return button;
  }
  function enhanceDate(wrap) {
    var input = wrap.querySelector('input[type="date"]');
    if (!input || wrap.hasAttribute('data-bn-ready')) return;
    if (!finePointer.matches || wrap.hasAttribute('data-bn-native')) return;
    wrap.setAttribute('data-bn-ready', '');
    var uid = 'bn-date-' + ++dropdownSeq;
    var lang = wrap.getAttribute('lang') || (closest(wrap, '[lang]') || root).getAttribute('lang') || navigator.language || 'en';
    var korean = /^ko/i.test(lang);
    var weekStart = parseInt(wrap.getAttribute('data-week-start') || '0', 10) || 0;
    var words = {
      placeholder: wrap.getAttribute('data-placeholder') || (korean ? '날짜 선택' : 'Select a date'),
      prev: korean ? '이전 달' : 'Previous month',
      next: korean ? '다음 달' : 'Next month',
      today: korean ? '오늘' : 'Today',
      clear: korean ? '지우기' : 'Clear',
      pick: korean ? '날짜 고르기' : 'Choose a date',
    };
    var longDate = new Intl.DateTimeFormat(lang, { year: 'numeric', month: 'long', day: 'numeric' });
    var fullDate = new Intl.DateTimeFormat(lang, { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' });
    var monthTitle = new Intl.DateTimeFormat(lang, { year: 'numeric', month: 'long' });
    var weekdayShort = new Intl.DateTimeFormat(lang, { weekday: 'short' });
    var view = new Date();
    var focusDay = null;

    var button = doc.createElement('button');
    button.type = 'button';
    button.className = input.className + ' bn-date__button';
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-controls', uid + '-panel');
    var value = doc.createElement('span');
    value.className = 'bn-date__value';
    value.id = uid + '-value';
    button.appendChild(value);
    var label = labelFor(input, uid + '-label');
    if (label) button.setAttribute('aria-labelledby', label.id + ' ' + value.id);

    var panel = doc.createElement('div');
    panel.className = 'bn-date__panel';
    panel.id = uid + '-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', words.pick);
    panel.hidden = true;
    var head = doc.createElement('div');
    head.className = 'bn-date__head';
    var prev = iconButton(words.prev, 'm15 18l-6-6l6-6');
    var next = iconButton(words.next, 'm9 18l6-6l-6-6');
    var title = doc.createElement('div');
    title.className = 'bn-date__title';
    title.setAttribute('aria-live', 'polite');
    head.appendChild(prev);
    head.appendChild(title);
    head.appendChild(next);
    var grid = doc.createElement('div');
    grid.className = 'bn-date__grid';
    var foot = doc.createElement('div');
    foot.className = 'bn-date__foot';
    var todayButton = doc.createElement('button');
    todayButton.type = 'button';
    todayButton.className = 'bn-btn bn-btn--ghost bn-btn--xs';
    todayButton.textContent = words.today;
    var clearButton = doc.createElement('button');
    clearButton.type = 'button';
    clearButton.className = 'bn-btn bn-btn--ghost bn-btn--xs';
    clearButton.textContent = words.clear;
    foot.appendChild(todayButton);
    if (!input.required) foot.appendChild(clearButton);
    panel.appendChild(head);
    panel.appendChild(grid);
    panel.appendChild(foot);

    function allowed(date) {
      var iso = toIso(date);
      return (!input.min || iso >= input.min) && (!input.max || iso <= input.max);
    }
    function sync() {
      var chosen = fromIso(input.value);
      value.textContent = chosen ? longDate.format(chosen) : words.placeholder;
      value.classList.toggle('is-placeholder', !chosen);
      button.disabled = input.disabled;
      if (input.getAttribute('aria-invalid')) button.setAttribute('aria-invalid', input.getAttribute('aria-invalid'));
      else button.removeAttribute('aria-invalid');
    }
    function render() {
      var year = view.getFullYear();
      var month = view.getMonth();
      var todayIso = toIso(new Date());
      title.textContent = monthTitle.format(new Date(year, month, 1));
      grid.textContent = '';
      for (var w = 0; w < 7; w++) {
        var weekday = doc.createElement('span');
        weekday.className = 'bn-date__weekday';
        weekday.setAttribute('aria-hidden', 'true');
        weekday.textContent = weekdayShort.format(new Date(2023, 0, 1 + ((w + weekStart) % 7))); // 2023-01-01 is a Sunday
        grid.appendChild(weekday);
      }
      var lead = (new Date(year, month, 1).getDay() - weekStart + 7) % 7;
      for (var blank = 0; blank < lead; blank++) grid.appendChild(doc.createElement('span'));
      var days = new Date(year, month + 1, 0).getDate();
      for (var d = 1; d <= days; d++) {
        var date = new Date(year, month, d);
        var iso = toIso(date);
        var day = doc.createElement('button');
        day.type = 'button';
        day.className = 'bn-date__day';
        day.textContent = String(d);
        day.setAttribute('data-date', iso);
        day.setAttribute('aria-label', fullDate.format(date));
        day.setAttribute('aria-pressed', String(iso === input.value));
        if (iso === todayIso) day.setAttribute('aria-current', 'date');
        day.disabled = !allowed(date);
        day.tabIndex = focusDay && iso === toIso(focusDay) ? 0 : -1;
        grid.appendChild(day);
      }
    }
    function focusOn(date, moveFocus) {
      focusDay = date;
      view = new Date(date.getFullYear(), date.getMonth(), 1);
      render();
      var target = grid.querySelector('[data-date="' + toIso(date) + '"]');
      if (target && moveFocus) target.focus();
    }
    function isOpen() {
      return !panel.hidden;
    }
    function close(refocus) {
      if (!isOpen()) return;
      panel.hidden = true;
      wrap.classList.remove('is-open', 'bn-date--up');
      button.setAttribute('aria-expanded', 'false');
      untrackDropdown(wrap);
      if (refocus) button.focus();
    }
    function open() {
      if (isOpen() || input.disabled) return;
      closeDropdowns(wrap);
      panel.hidden = false;
      wrap.classList.add('is-open');
      button.setAttribute('aria-expanded', 'true');
      focusOn(fromIso(input.value) || new Date(), true);
      placeDropdown(wrap, panel, 'bn-date--up');
      trackDropdown(wrap, close);
    }
    function choose(iso) {
      var changed = input.value !== iso;
      input.value = iso;
      sync();
      close(true);
      if (changed) fire(input);
    }

    button.addEventListener('click', function () {
      if (isOpen()) close(false);
      else open();
    });
    button.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowDown' && !isOpen()) {
        event.preventDefault();
        open();
      }
    });
    prev.addEventListener('click', function () {
      view = new Date(view.getFullYear(), view.getMonth() - 1, 1);
      render();
    });
    next.addEventListener('click', function () {
      view = new Date(view.getFullYear(), view.getMonth() + 1, 1);
      render();
    });
    todayButton.addEventListener('click', function () {
      var today = new Date();
      if (allowed(today)) choose(toIso(today));
      else focusOn(today, true);
    });
    clearButton.addEventListener('click', function () {
      choose('');
    });
    grid.addEventListener('click', function (event) {
      var day = closest(event.target, '.bn-date__day');
      if (day && !day.disabled) choose(day.getAttribute('data-date'));
    });
    panel.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        return close(true);
      }
      var day = closest(event.target, '.bn-date__day');
      if (!day) return;
      var date = fromIso(day.getAttribute('data-date'));
      var moves = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
      var target = null;
      if (moves[event.key]) target = new Date(date.getFullYear(), date.getMonth(), date.getDate() + moves[event.key]);
      else if (event.key === 'PageUp') target = new Date(date.getFullYear(), date.getMonth() - 1, date.getDate());
      else if (event.key === 'PageDown') target = new Date(date.getFullYear(), date.getMonth() + 1, date.getDate());
      else if (event.key === 'Home') target = new Date(date.getFullYear(), date.getMonth(), date.getDate() - ((date.getDay() - weekStart + 7) % 7));
      else if (event.key === 'End') target = new Date(date.getFullYear(), date.getMonth(), date.getDate() + (6 - ((date.getDay() - weekStart + 7) % 7)));
      if (!target) return;
      event.preventDefault();
      focusOn(target, true);
    });
    panel.addEventListener('focusout', function (event) {
      if (isOpen() && event.relatedTarget && !wrap.contains(event.relatedTarget)) close(false);
    });
    input.addEventListener('change', sync);
    input.addEventListener('focus', function () {
      button.focus();
    });

    input.tabIndex = -1;
    input.setAttribute('aria-hidden', 'true');
    wrap.insertBefore(button, input);
    wrap.appendChild(panel);
    wrap.classList.add('is-enhanced');
    sync();
  }

  /* ---- Delegated events ---- */
  doc.addEventListener('click', function (event) {
    var target = event.target;
    var el;
    if ((el = closest(target, '[data-bn-theme-toggle]'))) return cycleTheme(el);
    if ((el = closest(target, '.bn-menu__trigger'))) return toggleMenu(el);
    if (!closest(target, '.bn-menu')) closeMenus(null);
    if (openDropdowns.length) closeDropdowns(closest(target, '.bn-select, .bn-date'));
    if ((el = closest(target, '[data-bn-drawer-open]'))) return setDrawer(el.getAttribute('data-bn-drawer-open'), true);
    if ((el = closest(target, '[data-bn-drawer-close]'))) {
      var drawer = closest(el, '.bn-drawer');
      return setDrawer(el.getAttribute('data-bn-drawer-close') || (drawer && drawer.id), false);
    }
    if ((el = closest(target, '.bn-scrim[data-bn-scrim-for]'))) return setDrawer(el.getAttribute('data-bn-scrim-for'), false);
    if ((el = closest(target, '[data-bn-collapse]'))) {
      var panel = doc.getElementById(el.getAttribute('data-bn-collapse'));
      if (!panel) return;
      var open = !panel.classList.contains('is-open');
      panel.classList.toggle('is-open', open);
      return el.setAttribute('aria-expanded', String(open));
    }
    if ((el = closest(target, '.bn-tab'))) return selectTab(el);
    if ((el = closest(target, '.bn-seg__item'))) return selectSegment(el);
    if ((el = closest(target, '.bn-chip[aria-pressed]'))) {
      return el.setAttribute('aria-pressed', String(el.getAttribute('aria-pressed') !== 'true'));
    }
    if ((el = closest(target, '[data-bn-modal-open]'))) {
      var dialog = doc.getElementById(el.getAttribute('data-bn-modal-open'));
      if (dialog && dialog.showModal) dialog.showModal();
      return;
    }
    if ((el = closest(target, '[data-bn-modal-close]'))) {
      var owner = closest(el, 'dialog');
      if (owner && owner.open && !owner.classList.contains('bn-modal--inline')) owner.close();
      return;
    }
    if (target && target.nodeName === 'DIALOG' && target.classList.contains('bn-modal') && !target.classList.contains('bn-modal--inline')) {
      return target.close();
    }
    if ((el = closest(target, '.bn-carousel__prev, .bn-carousel__next'))) {
      var carousel = closest(el, '.bn-carousel');
      var step = el.classList.contains('bn-carousel__next') ? 1 : -1;
      return goToSlide(carousel, carouselIndex(carouselParts(carousel)) + step);
    }
    if ((el = closest(target, '.bn-carousel__dot'))) {
      var dots = all('.bn-carousel__dot', closest(el, '.bn-carousel__dots'));
      return goToSlide(closest(el, '.bn-carousel'), dots.indexOf(el));
    }
    if ((el = closest(target, '[data-bn-target]'))) {
      var section = doc.getElementById(el.getAttribute('data-bn-target'));
      if (section) section.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
      return;
    }
    if ((el = closest(target, '[data-bn-copy], [data-bn-copy-text]'))) return copyFrom(el);
    if ((el = closest(target, '[data-bn-toast-close]'))) {
      var toast = closest(el, '.bn-toast');
      if (toast) toast.remove();
    }
  });

  doc.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closeDropdowns(null);
      closeMenus(null);
      all('.bn-drawer.is-open').forEach(function (drawer) {
        setDrawer(drawer.id, false);
      });
      return;
    }
    var tab = closest(event.target, '.bn-tab');
    if (tab && (event.key === 'ArrowRight' || event.key === 'ArrowLeft')) {
      var tabs = all('.bn-tab', closest(tab, '.bn-tabs'));
      var next = tabs[(tabs.indexOf(tab) + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      next.focus();
      selectTab(next);
      event.preventDefault();
    }
  });

  doc.addEventListener('input', function (event) {
    if (event.target && event.target.classList && event.target.classList.contains('bn-range')) syncRange(event.target);
  });

  var scrollFrame = 0;
  window.addEventListener(
    'scroll',
    function () {
      if (scrollFrame) return;
      scrollFrame = requestAnimationFrame(function () {
        scrollFrame = 0;
        syncHeaders();
        syncSpy();
      });
    },
    { passive: true },
  );
  if (!window.matchMedia('(pointer: coarse)').matches) {
    doc.addEventListener('pointermove', onPointerMove, { passive: true });
  }

  function init() {
    syncThemeButtons();
    all('.bn-carousel').forEach(initCarousel);
    all('.bn-range').forEach(syncRange);
    all('.bn-select').forEach(enhanceSelect);
    all('.bn-date').forEach(enhanceDate);
    all('.bn-mascot[data-bn-mascot]').forEach(initMascot);
    syncHeaders();
    syncSpy();
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init);
  else init();

  window.BlueNyang = {
    init: init,
    theme: { get: currentTheme, set: setTheme, restore: restoreTheme, cycle: cycleTheme },
    drawer: { open: function (id) { setDrawer(id, true); }, close: function (id) { setDrawer(id, false); } },
    carousel: { go: goToSlide },
  };
})();
