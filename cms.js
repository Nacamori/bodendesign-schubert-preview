/**
 * Bodendesign Schubert – CMS v2
 * Galerie: dynamisches Array (beliebig erweiterbar)
 * Formspree-ID: in DEFAULTS.formspree_id eintragen
 */
(function (window) {
  'use strict';

  const KEY = 'bds_content_v2';

  const DEFAULT_GALLERY = [
    { url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=900&q=80', label: 'Eichenparkett · Wohnraum', alt: 'Modernes Wohnzimmer mit hellem Eichenparkett', category: 'wohnraum' },
    { url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600&q=80', label: 'Vinyl · Büro',              alt: 'Offenes Büro mit Vinylboden',                  category: 'buero' },
    { url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80', label: 'Treppenrenovierung · Holz', alt: 'Moderne Treppe mit Holzbelag',                  category: 'treppe' },
    { url: 'https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=600&q=80', label: 'Laminat · Schlafzimmer',   alt: 'Schlafzimmer mit warmem Laminat',              category: 'wohnraum' },
    { url: 'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?w=600&q=80', label: 'Designboden · Küche',       alt: 'Küche mit Designboden',                        category: 'wohnraum' },
    { url: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=600&q=80', label: 'Parkett · Sanierung',      alt: 'Renoviertes Parkett nach Aufarbeitung',        category: 'renovierung' },
  ];

  const DEFAULTS = {
    /* ── Allgemein ───────── */
    company_name:  'Bodendesign Schubert',
    phone:         '+49 (0) 000 / 000 000',
    email:         'info@bodendesign-schubert.de',
    address:       'Musterstraße 1 · 12345 Musterstadt',
    hours:         'Mo–Fr 8:00 – 17:00 Uhr',
    formspree_id:  '',   /* ← Formspree-ID hier eintragen, z.B. "xabc1234" */

    /* ── Hero ────────────── */
    hero_eyebrow: 'Bodendesign Schubert · Fachbetrieb',
    hero_h1_main: 'Böden, die',
    hero_h1_em:   'Räume verwandeln',
    hero_sub:     'Professionelle Bodenverlegung, Parkett, Vinyl und Designböden – sauber geplant, präzise umgesetzt.',
    hero_cta1:    'Kostenlose Beratung anfragen',
    hero_cta2:    'Leistungen ansehen',
    hero_bg_url:  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1800&q=80',
    trust_1: 'Fachbetrieb', trust_2: 'Persönliche Beratung',
    trust_3: 'Saubere Ausführung', trust_4: 'Regionale Nähe',

    /* ── Leistungen (Array) ── */
    services: [
      { title: 'Parkett verlegen & renovieren', text: 'Massivholz, Mehrschichtparkett oder Fertigparkett – fachgerecht verlegt und präzise geschliffen. Alten Parkett lassen wir wie neu erstrahlen.' },
      { title: 'Vinyl- & Designböden',          text: 'Moderne Designböden vereinen Optik und Funktion. Wasserfest, pflegeleicht und in unzähligen Dekoren erhältlich – ideal für jeden Raum.' },
      { title: 'Laminat',                        text: 'Robuste Qualität mit natürlicher Holzoptik. Unsere Laminatböden bieten ein ausgezeichnetes Preis-Leistungs-Verhältnis und langanhaltende Schönheit.' },
      { title: 'Teppichboden',                   text: 'Wärme, Akustik und Komfort – Teppichböden schaffen behagliche Atmosphäre. Wir verlegen sämtliche Qualitäten fachgerecht und sauber.' },
      { title: 'Untergrundvorbereitung',         text: 'Ein gutes Ergebnis beginnt mit dem richtigen Untergrund. Egalisieren, Grundieren, Spachteln – wir bereiten jeden Untergrund professionell vor.' },
      { title: 'Treppen & Speziallösungen',      text: 'Treppenrenovierung mit Holz, Vinyl oder Teppich. Auch Sondersituationen wie Feuchträume, Gewerbeflächen und Balkone meistern wir mit Erfahrung.' },
      { title: 'Pflege, Sanierung & Aufarbeitung', text: 'Alten Böden neues Leben einhauchen – durch Schleifen, Ölen, Lackieren oder Versiegeln. Wir bewerten Ihren Bestand ehrlich und empfehlen die wirtschaftlichste Lösung.' },
    ],

    /* ── Über uns ────────── */
    trust_years:         '25+',
    trust_photo_url:     'https://images.unsplash.com/photo-1616048056617-93b94a339009?w=800&q=80',
    trust_section_intro: 'Ich bin Rico Schubert – ausgebildeter Parkettlegermeister mit über 25 Jahren Berufserfahrung. Seit 2001 bin ich selbstständig tätig. Ob Vorzimmer oder Festsaal, für mich stehen höchste Qualität und Ihre Zufriedenheit immer an erster Stelle.',
    adv1_title: '🏆 Bester Lehrling 1995',        adv1_text: 'Ausgezeichnet als bester Lehrling der fünf neuen Bundesländer – Sachsen, Sachsen-Anhalt, Thüringen, Brandenburg und Mecklenburg-Vorpommern.',
    adv2_title: '🥈 Bundesleistungswettbewerb',   adv2_text: 'Zweiter Platz beim Bundesleistungswettbewerb im Parkettlegerhandwerk. Spitzenleistung auf nationalem Niveau – bereits zu Beginn der Karriere.',
    adv3_title: '🎓 Geprüfter Meisterbetrieb',    adv3_text: 'Ausbildung zum Parkettlegermeister 1999/2000. Seit über 20 Jahren führen wir Meisterarbeiten durch – und bilden seit 2002 selbst Lehrlinge aus.',
    adv4_title: '🏛️ Innungsmitglied',             adv4_text: 'Seit 2012 Mitglied der Raumausstatterinnung Zwickau und Zwickauer Land. Geprüfte Qualität, Handwerkstradition und regionale Verlässlichkeit.',

    /* ── Prozess ─────────── */
    step1_title: 'Beratung & Aufmaß',      step1_text: 'Wir kommen zu Ihnen, besichtigen die Räume und nehmen ein genaues Aufmaß. So entstehen keine bösen Überraschungen.',
    step2_title: 'Materialauswahl',         step2_text: 'Gemeinsam wählen wir das passende Material. Wir zeigen Muster, erklären Unterschiede und helfen Ihnen, die beste Wahl zu treffen.',
    step3_title: 'Vorbereitung',            step3_text: 'Der Untergrund wird professionell vorbereitet – damit der neue Boden dauerhaft hält und perfekt liegt.',
    step4_title: 'Fachgerechte Verlegung',  step4_text: 'Unser Team legt los – präzise, sauber und termingerecht. Sie erleben den Unterschied sofort beim ersten Betreten.',

    /* ── CTA ─────────────── */
    cta_h_main: 'Bereit für einen',
    cta_h_em:   'neuen Boden?',
    cta_text:   'Lassen Sie uns gemeinsam die passende Lösung für Ihre Räume finden. Die Erstberatung ist kostenlos und unverbindlich.',
    cta_btn:    'Jetzt Angebot anfragen',

    /* ── Galerie (Array) ─── */
    gallery: DEFAULT_GALLERY,
  };

  /* ── Helpers ───────────────────────── */
  function $(s) { return document.querySelector(s); }
  function $$(s) { return document.querySelectorAll(s); }
  function setText(s, v) { const e = $(s); if (e && v !== undefined) e.textContent = v; }
  function esc(str) {
    return String(str)
      .replace(/&/g,'&amp;').replace(/</g,'&lt;')
      .replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }

  /* ── Public API ────────────────────── */
  window.CMS = {
    DEFAULTS: DEFAULTS,
    DEFAULT_GALLERY: DEFAULT_GALLERY,

    get: function () {
      try {
        const raw = localStorage.getItem(KEY);
        if (!raw) return JSON.parse(JSON.stringify(DEFAULTS));
        const saved = JSON.parse(raw);
        const merged = Object.assign({}, DEFAULTS, saved);
        // gallery must always be an array
        if (!Array.isArray(merged.gallery)) merged.gallery = DEFAULT_GALLERY.slice();
        // services must always be an array
        if (!Array.isArray(merged.services)) merged.services = JSON.parse(JSON.stringify(DEFAULTS.services));
        return merged;
      } catch (e) { return JSON.parse(JSON.stringify(DEFAULTS)); }
    },

    save: function (data) {
      try { localStorage.setItem(KEY, JSON.stringify(data)); return true; }
      catch (e) { return false; }
    },

    reset: function () { localStorage.removeItem(KEY); },

    /* Render services grid dynamically */
    renderServices: function (items) {
      const ICONS = [
        '<rect x="4" y="4" width="15" height="15" rx="1"/><rect x="21" y="4" width="15" height="15" rx="1"/><rect x="4" y="21" width="15" height="15" rx="1"/><rect x="21" y="21" width="15" height="15" rx="1"/>',
        '<path d="M4 10h32M4 20h32M4 30h32"/><path d="M10 4v32M20 4v32M30 4v32"/>',
        '<path d="M4 14h32v12H4z"/><path d="M4 14L14 4h12l10 10"/><path d="M4 26l10 10h12l10-10"/>',
        '<circle cx="20" cy="20" r="14"/><circle cx="20" cy="20" r="8"/><circle cx="20" cy="20" r="2"/><path d="M20 6v4M20 30v4M6 20h4M30 20h4"/>',
        '<path d="M4 30h32"/><path d="M8 30V20l4-6h12l4 6v10"/><path d="M14 30v-8h12v8"/>',
        '<path d="M6 34h6v-8h6v-8h6v-8h6"/><path d="M6 34V28"/>',
        '<path d="M20 6c0 0-12 8-12 18a12 12 0 0 0 24 0C32 14 20 6 20 6z"/><path d="M20 20v8"/>',
        '<path d="M8 32V16l12-8 12 8v16"/><path d="M14 32v-8h12v8"/><path d="M20 8v4"/>',
      ];
      const grid = document.querySelector('.leistungen-grid');
      if (!grid) return;
      grid.innerHTML = '';
      (items || []).forEach(function (svc, i) {
        const num = String(i + 1).padStart(2, '0');
        const icon = ICONS[i % ICONS.length];
        const art = document.createElement('article');
        art.className = 'leistung-card';
        art.setAttribute('role', 'listitem');
        art.innerHTML =
          '<div class="leistung-num" aria-hidden="true">' + esc(num) + '</div>' +
          '<svg class="leistung-icon" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">' + icon + '</svg>' +
          '<h3 class="leistung-title">' + esc(svc.title) + '</h3>' +
          '<p class="leistung-text">' + esc(svc.text) + '</p>' +
          '<a href="#kontakt" class="leistung-link">Mehr erfahren ' +
          '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2 7h10M8 3l4 4-4 4"/></svg></a>';
        grid.appendChild(art);
      });
    },

    /* Render gallery grid dynamically */
    renderGallery: function (items) {
      const grid = $('.galerie-grid');
      if (!grid) return;
      grid.innerHTML = '';
      (items || []).forEach(function (item, i) {
        const div = document.createElement('div');
        div.className = 'gal-item reveal' + (i === 0 ? ' gal-item--wide' : '');
        div.innerHTML =
          '<img src="' + esc(item.url) + '" alt="' + esc(item.alt) + '" class="gal-img" loading="lazy" width="600" height="400">' +
          '<div class="gal-overlay"><span class="gal-label">' + esc(item.label) + '</span></div>';
        grid.appendChild(div);
      });
      var galEls = grid.querySelectorAll('.reveal');
      if (window._cmsObserver) {
        galEls.forEach(function(el) { window._cmsObserver.observe(el); });
      }
      setTimeout(function() {
        galEls.forEach(function(el) {
          var r = el.getBoundingClientRect();
          if (r.top < window.innerHeight) el.classList.add('visible');
        });
      }, 50);
    },

    /* Apply all content to the live page */
    apply: function () {
      const c = this.get();

      /* Nav / Footer logos */
      $$('.nav-logo, .footer-logo').forEach(function(el) {
        const span = el.querySelector('span');
        if (span) el.childNodes[0].textContent = c.company_name;
        else el.textContent = c.company_name;
      });

      /* Hero */
      const h1 = $('.hero-headline');
      if (h1) h1.innerHTML = esc(c.hero_h1_main) + '<br><em>' + esc(c.hero_h1_em) + '</em>';
      setText('.hero-eyebrow', c.hero_eyebrow);
      setText('.hero-sub', c.hero_sub);

      const bg = $('#heroBg');
      if (bg && c.hero_bg_url) {
        bg.style.background =
          'linear-gradient(160deg,rgba(28,25,23,.15) 0%,rgba(28,25,23,.72) 100%),' +
          'url(\'' + c.hero_bg_url + '\') center/cover no-repeat';
      }

      const trustEls = $$('.hero-trust .trust-item');
      ['trust_1','trust_2','trust_3','trust_4'].forEach(function(k,i) {
        if (trustEls[i]) trustEls[i].textContent = c[k];
      });
      const ctaBtns = $$('.hero-ctas a');
      if (ctaBtns[0]) ctaBtns[0].childNodes[0].textContent = c.hero_cta1 + ' ';
      if (ctaBtns[1]) ctaBtns[1].childNodes[0].textContent = c.hero_cta2 + ' ';

      /* Leistungen – dynamisch rendern */
      if (Array.isArray(c.services)) this.renderServices(c.services);

      /* Vertrauen */
      setText('.vertrauen-badge-num', c.trust_years);
      var vi = $('.vertrauen-img'); if (vi && c.trust_photo_url) vi.src = c.trust_photo_url;
      setText('.vertrauen-intro', c.trust_section_intro);
      const advEls = $$('.vorteil');
      ['adv1','adv2','adv3','adv4'].forEach(function(k,i) {
        if (!advEls[i]) return;
        var t = advEls[i].querySelector('.vorteil-title');
        var tx = advEls[i].querySelector('.vorteil-text');
        if (t) t.textContent = c[k+'_title'];
        if (tx) tx.textContent = c[k+'_text'];
      });

      /* Prozess */
      const stepEls = $$('.prozess-step');
      ['step1','step2','step3','step4'].forEach(function(k,i) {
        if (!stepEls[i]) return;
        var t = stepEls[i].querySelector('.step-title');
        var tx = stepEls[i].querySelector('.step-text');
        if (t) t.textContent = c[k+'_title'];
        if (tx) tx.textContent = c[k+'_text'];
      });

      /* CTA */
      const ctaH = $('.cta-headline');
      if (ctaH) ctaH.innerHTML = esc(c.cta_h_main) + '<br><em>' + esc(c.cta_h_em) + '</em>';
      setText('.cta-text', c.cta_text);
      const ctaBtn = $('.cta-btn');
      if (ctaBtn) ctaBtn.childNodes[0].textContent = c.cta_btn + ' ';

      /* Kontakt */
      const kd = $$('.kontakt-detail-content');
      if (kd[0]) { var a0=kd[0].querySelector('a'); if(a0){a0.textContent=c.phone;a0.href='tel:'+c.phone.replace(/[^\d+]/g,'');} }
      if (kd[1]) { var a1=kd[1].querySelector('a'); if(a1){a1.textContent=c.email;a1.href='mailto:'+c.email;} }
      if (kd[2]) { var p2=kd[2].querySelector('p'); if(p2) p2.textContent=c.address; }
      if (kd[3]) { var p3=kd[3].querySelector('p'); if(p3) p3.textContent=c.hours; }

      /* Formspree */
      const form = $('form[data-formspree]');
      if (form && c.formspree_id) {
        form.action = 'https://formspree.io/f/' + c.formspree_id;
      }

      /* Galerie – dynamisch rendern */
      this.renderGallery(c.gallery);
    }
  };

})(window);
