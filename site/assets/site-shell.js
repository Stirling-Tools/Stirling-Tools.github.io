(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  var header = doc.querySelector('.st-header');
  if (!header) return;

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  function currentTheme() {
    return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function syncThemeButtons() {
    var dark = currentTheme() === 'dark';
    doc.querySelectorAll('.st-theme').forEach(function (b) {
      b.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      b.setAttribute('aria-pressed', String(dark));
    });
  }

  function applyTheme(theme) {
    if (theme === 'dark') root.setAttribute('data-theme', 'dark');
    else root.removeAttribute('data-theme');
    syncThemeButtons();
    scheduleTone();
  }

  doc.querySelectorAll('.st-theme').forEach(function (b) {
    b.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('theme', next); } catch (e) {}
      applyTheme(next);
    });
  });

  var systemDark = window.matchMedia('(prefers-color-scheme: dark)');
  systemDark.addEventListener('change', function (e) {
    var stored = null;
    try { stored = localStorage.getItem('theme'); } catch (err) {}
    if (!stored) applyTheme(e.matches ? 'dark' : 'light');
  });

  function srcSlug() {
    var path = location.pathname;
    try { path = decodeURIComponent(path); } catch (e) {}
    var slug = path.toLowerCase().replace(/\/+$/, '').replace(/^\/+/, '').replace(/\/+/g, '-');
    return encodeURIComponent(slug ? 'docs-' + slug : 'docs');
  }

  function tagSrc(link) {
    var base = link.getAttribute('href').replace(/[?&]src=[^&#]*/, '').replace(/\?$/, '');
    var placement = link.closest('.st-footer') ? 'footer' : 'nav';
    link.setAttribute('href', base + (base.indexOf('?') === -1 ? '?' : '&') + 'src=' + srcSlug() + '-' + placement);
  }

  doc.querySelectorAll('[data-src-link]').forEach(function (link) {
    tagSrc(link);
    ['pointerdown', 'focus', 'click'].forEach(function (ev) {
      link.addEventListener(ev, function () { tagSrc(link); });
    });
  });

  var groups = Array.prototype.slice.call(header.querySelectorAll('.st-group'));
  var openLabel = null;

  function setOpen(label) {
    openLabel = label;
    groups.forEach(function (g) {
      var on = g.getAttribute('data-group') === label;
      g.classList.toggle('open', on);
      g.querySelector('.st-trigger').setAttribute('aria-expanded', String(on));
    });
  }

  groups.forEach(function (g) {
    var label = g.getAttribute('data-group');
    var trigger = g.querySelector('.st-trigger');
    g.addEventListener('mouseenter', function () { setOpen(label); });
    g.addEventListener('mouseleave', function () { if (openLabel === label) setOpen(null); });
    trigger.addEventListener('focus', function () { setOpen(label); });
    trigger.addEventListener('click', function () { setOpen(label); });
  });

  header.querySelectorAll('.st-nav > a').forEach(function (a) {
    a.addEventListener('focus', function () { setOpen(null); });
  });

  doc.addEventListener('pointerdown', function (e) {
    if (!header.contains(e.target)) setOpen(null);
  });

  var burger = header.querySelector('.st-burger');
  var mobile = header.querySelector('.st-mobile');
  var mobileHideTimer = 0;

  function setMobile(open) {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    clearTimeout(mobileHideTimer);
    if (open) {
      mobile.hidden = false;
      void mobile.offsetHeight;
      mobile.classList.add('open');
    } else {
      mobile.classList.remove('open');
      mobileHideTimer = setTimeout(function () { mobile.hidden = true; }, 400);
    }
  }

  burger.addEventListener('click', function () {
    setMobile(burger.getAttribute('aria-expanded') !== 'true');
  });
  mobile.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMobile(false);
  });

  function setAccordion(group, open) {
    var trigger = group.querySelector('.st-m-trigger');
    var body = group.querySelector('.st-m-body');
    trigger.setAttribute('aria-expanded', String(open));
    if (open) {
      body.style.height = body.scrollHeight + 'px';
      body.addEventListener('transitionend', function done(ev) {
        if (ev.propertyName !== 'height') return;
        body.removeEventListener('transitionend', done);
        if (trigger.getAttribute('aria-expanded') === 'true') body.style.height = 'auto';
      });
    } else {
      body.style.height = body.scrollHeight + 'px';
      void body.offsetHeight;
      body.style.height = '0px';
    }
  }

  var mobileGroups = Array.prototype.slice.call(mobile.querySelectorAll('.st-m-group'));
  mobileGroups.forEach(function (g) {
    g.querySelector('.st-m-trigger').addEventListener('click', function () {
      var wasOpen = this.getAttribute('aria-expanded') === 'true';
      mobileGroups.forEach(function (other) {
        if (other.querySelector('.st-m-trigger').getAttribute('aria-expanded') === 'true') setAccordion(other, false);
      });
      if (!wasOpen) setAccordion(g, true);
    });
  });

  doc.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    setOpen(null);
    if (burger.getAttribute('aria-expanded') === 'true') setMobile(false);
  });

  var docsBar = doc.querySelector('.docs-bar');
  var toneTargets = Array.prototype.slice.call(header.querySelectorAll('[data-tone-target]'));
  if (docsBar) toneTargets.push(docsBar);
  var cta = header.querySelector('.st-cta');
  var tone = null;
  var pendingTone = null;
  var toneFrame = 0;

  function sampleTone() {
    var r = header.getBoundingClientRect();
    var narrow = window.innerWidth < 810;
    var x = Math.round(r.left + r.width / 2);
    var minWidth = root.clientWidth * (narrow ? 1 : 0.6) - 1;
    var ys = [r.bottom - 17, r.bottom + 1];
    for (var i = 0; i < ys.length; i++) {
      var els = doc.elementsFromPoint(x, ys[i]);
      for (var j = 0; j < els.length; j++) {
        var el = els[j];
        if (el === doc.body || el === root || header.contains(el) || el.contains(header)) continue;
        if (docsBar && (docsBar.contains(el) || el.contains(docsBar))) continue;
        if (el.offsetWidth < minWidth) continue;
        return el.closest('.st-dark, [data-theme="dark"]') ? 'dark' : 'light';
      }
    }
    return null;
  }

  function applyTone(t) {
    header.setAttribute('data-tone', t);
    var dark = t === 'dark';
    toneTargets.forEach(function (el) { el.classList.toggle('st-dark', dark); });
    if (cta) cta.classList.toggle('st-dark', !dark);
  }

  function updateTone() {
    toneFrame = 0;
    if (doc.hidden) return;
    var t = sampleTone();
    if (t === null || t === tone) { pendingTone = null; return; }
    if (tone === null || pendingTone === t) {
      tone = t;
      pendingTone = null;
      applyTone(t);
      return;
    }
    pendingTone = t;
    scheduleTone();
  }

  function scheduleTone() {
    if (toneFrame === 0) toneFrame = requestAnimationFrame(updateTone);
  }

  updateTone();
  window.addEventListener('scroll', scheduleTone, { passive: true });
  window.addEventListener('resize', scheduleTone, { passive: true });
  window.addEventListener('load', scheduleTone);
  doc.addEventListener('visibilitychange', scheduleTone);

  var mark = doc.querySelector('[data-wordmark]');
  if (mark) {
    var glow = mark.querySelector('.st-wordmark-glow');
    var RADIUS = 120;
    var SWEEP_MS = 5000;
    var CYCLE_MS = 5400;
    var noHover = window.matchMedia('(hover: none), (pointer: coarse)');
    var size = { width: mark.offsetWidth, height: mark.offsetHeight };
    var frame = 0;
    var last = null;
    var elapsed = 0;
    var hovering = false;
    var restart = false;
    var inView = false;

    var setPos = function (x, y) {
      glow.style.setProperty('--active-x', x + 'px');
      glow.style.setProperty('--active-y', y + 'px');
    };
    var resetPos = function () { setPos(-RADIUS, Math.max(0, size.height * 0.5)); };
    var shouldRun = function () { return inView && !doc.hidden && !reduced.matches; };
    var tick = function (now) {
      frame = 0;
      if (restart) { restart = false; elapsed = 0; last = now; }
      if (last === null) last = now;
      var dt = now - last;
      last = now;
      if (!hovering) {
        elapsed += dt;
        var t = elapsed % CYCLE_MS;
        var span = size.width + RADIUS * 2;
        var x = t < SWEEP_MS ? -RADIUS + span * (t / SWEEP_MS) : size.width + RADIUS;
        setPos(x, Math.max(0, size.height * 0.5));
      }
      schedule();
    };
    var schedule = function () {
      if (frame === 0 && shouldRun()) frame = requestAnimationFrame(tick);
    };
    var refresh = function () {
      glow.classList.toggle('on', !reduced.matches);
      if (shouldRun()) { last = null; schedule(); }
      else if (frame !== 0) { cancelAnimationFrame(frame); frame = 0; }
    };
    var canHover = function () { return !reduced.matches && !noHover.matches; };
    var follow = function (e) {
      if (!canHover()) return;
      var r = mark.getBoundingClientRect();
      setPos(e.clientX - r.left, e.clientY - r.top);
    };

    mark.addEventListener('pointerenter', function (e) {
      if (!canHover()) return;
      hovering = true;
      follow(e);
      glow.classList.add('on');
    });
    mark.addEventListener('pointermove', follow);
    mark.addEventListener('pointerleave', function () {
      if (!canHover()) return;
      hovering = false;
      resetPos();
      restart = true;
      glow.classList.add('on');
    });

    new ResizeObserver(function () {
      size = { width: mark.offsetWidth, height: mark.offsetHeight };
    }).observe(mark);
    new IntersectionObserver(function (entries) {
      inView = entries[0].isIntersecting;
      refresh();
    }).observe(mark);
    doc.addEventListener('visibilitychange', refresh);
    reduced.addEventListener('change', refresh);
  }

  var COMET = 56;
  var RAIL_SPEED = 260;
  doc.querySelectorAll('.st-rail').forEach(function (rail) {
    var comet = rail.querySelector('.st-rail-comet');
    if (typeof comet.animate !== 'function') return;
    var reverse = rail.hasAttribute('data-reverse');
    var anim = null;
    var update = function () {
      var h = rail.offsetHeight;
      if (reduced.matches || h === 0) {
        if (anim) anim.cancel();
        anim = null;
        return;
      }
      var from = reverse ? h : -COMET;
      var to = reverse ? -COMET : h;
      var duration = (h + COMET) / RAIL_SPEED * 1000;
      var frames = [{ transform: 'translateY(' + from + 'px)' }, { transform: 'translateY(' + to + 'px)' }];
      if (!anim) {
        anim = comet.animate(frames, { duration: duration, iterations: Infinity, easing: 'linear' });
        return;
      }
      var progress = anim.effect.getComputedTiming().progress || 0;
      anim.effect.setKeyframes(frames);
      anim.effect.updateTiming({ duration: duration });
      anim.currentTime = progress * duration;
    };
    new ResizeObserver(update).observe(rail);
    reduced.addEventListener('change', update);
    update();
  });

  syncThemeButtons();
})();
