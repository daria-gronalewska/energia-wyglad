/* Energia jako „aplikacja” na telefonie (26.10.2026).
   1. Na każdej stronie Platformy dodaje ikonkę i opis, dzięki którym „Dodaj do ekranu początkowego” tworzy ikonkę Energii.
   2. Gdy ktoś otworzy Energię z tej ikonki: dolny pasek Programy · Energia · Rozruchy · Rozmowy · Napisz,
      a dymek „Podpowiem Ci” chowa się w przycisku „Napisz”. W zwykłej przeglądarce wszystko zostaje bez zmian.
   Podgląd w zwykłej przeglądarce: dopisz do adresu ?tryb-aplikacji=1 (wyłączenie: ?tryb-aplikacji=0).
   Wczytywany w Kajabi z energydaria.pl/home/app/energia-app.js (motyw Encore i motywy programów). */
(function () {
  // Skąd wczytano ten plik, stamtąd bierzemy resztę (31.12.2026: gdy Hostido blokuje, działa kopia na GitHub Pages).
  var HOSTIDO = 'https://energydaria.pl/home/app/', TU = (document.currentScript || {}).src || '';
  var BAZA = /\/energia-app\.js/.test(TU) ? TU.replace(/energia-app\.js.*$/, '') : HOSTIDO;
  window.EN_BAZA = BAZA;
  var head = document.head;
  function dodaj(tag, atr) {
    if (head.querySelector(tag + '[' + Object.keys(atr)[0] + '="' + atr[Object.keys(atr)[0]] + '"]')) return;
    var el = document.createElement(tag);
    Object.keys(atr).forEach(function (k) { el.setAttribute(k, atr[k]); });
    head.appendChild(el);
  }
  dodaj('link', { rel: 'manifest', href: HOSTIDO + 'manifest.php' });
  // Kajabi wstawia własną ikonkę 32×32 px, na iPhonie rozmytą — usuwamy ją i dajemy ostrą 180×180
  Array.prototype.forEach.call(document.querySelectorAll('link[rel^="apple-touch-icon"]'), function (l) { l.parentNode.removeChild(l); });
  dodaj('link', { rel: 'apple-touch-icon', sizes: '180x180', href: BAZA + 'ikona-180.png' });
  dodaj('meta', { name: 'apple-mobile-web-app-capable', content: 'yes' });
  dodaj('meta', { name: 'mobile-web-app-capable', content: 'yes' });
  dodaj('meta', { name: 'apple-mobile-web-app-title', content: 'Energia' });
  dodaj('meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'default' });
  dodaj('meta', { name: 'theme-color', content: '#FDFAF5' });

  // okładki lekcji: Safari na iPhonie pokazywał je w pełnym rozmiarze (mocno przybliżone) — sztywna ramka 16:9
  var stOkl = document.createElement('style');
  stOkl.textContent = '.syllabus__img{position:relative!important;aspect-ratio:16/9;overflow:hidden}' +
    '.syllabus__img img{position:absolute!important;top:0;left:0;width:100%!important;height:100%!important;max-width:100%!important;object-fit:cover}' +
    // w menu na telefonie „Moja Energia” była 2x (główne menu + menu konta) — zostaje ta z głównego menu
    '@media(max-width:767px){.dropdown__item[kjb-settings-id="language_library"],[kjb-settings-id="sections_header_settings_language_library"]{display:none!important}}';
  head.appendChild(stOkl);

  // kafelki lekcji (Rozmowy itd.): Bootstrap daje .media-body 10000px szerokości i tytuły były ucięte (Daria 28.12)
  var stKaf = document.createElement('style'), KAF = 'html:has(#energia-lesson-card-grid-premier) .panel.syllabus .syllabus__item ';
  stKaf.textContent = KAF + '>a{margin:0!important}' + KAF + '.media-left{padding:0!important}' +
    KAF + '.media-body{width:100%!important;min-width:0;overflow:visible!important}' +
    KAF + ':is(.syllabus__title,.syllabus__text){white-space:normal!important;overflow-wrap:break-word}';
  head.appendChild(stKaf);

  // „Najbliższe spotkania” i „Nowości w Energii” w wersji zwartej (Daria 27.10: były za duże)
  var stZwarte = document.createElement('style');
  stZwarte.textContent =
    '.en-spot,.en-nowosci{padding:14px 18px!important;margin-bottom:16px!important;border-radius:16px!important;border-top-width:4px!important}' +
    '.en-spot h3,.en-nowosci h3{font-size:18px!important;margin:0 0 2px!important}' +
    '.en-spot p.en-podpis,.en-nowosci p.en-podpis{font-size:13px!important;margin:0 0 6px!important}' +
    '.en-spot__w{padding:7px 0!important;gap:10px!important}' +
    '.en-spot__d{flex-basis:46px!important;padding:3px 0!important;font-size:10px!important;border-radius:10px!important}.en-spot__d b{font-size:16px!important}' +
    '.en-spot__t a,.en-spot__t span.en-spot__n{font-size:15px!important}.en-spot__t small{font-size:12px!important}' +
    '.en-spot__b{padding:6px 12px!important;font-size:13px!important}.en-spot__wiecej{margin-top:4px!important;font-size:14px!important}' +
    '.en-nowosci__rzad{gap:12px!important}.en-nowosci__kafel{flex-basis:165px!important;border-radius:12px!important}' +
    '.en-nowosci__tekst{padding:7px 10px 9px!important}.en-nowosci__tekst small{font-size:10px!important}.en-nowosci__tekst b{font-size:13px!important}' +
    '.en-nowe{font-size:9px!important;padding:3px 7px!important}' +
    '@media(max-width:560px){.en-spot__w{flex-wrap:nowrap!important}.en-spot__b{margin-left:0!important}.en-spot__t{flex:1 1 auto!important}.en-nowosci__kafel{flex-basis:140px!important}' +
    // spotkanie z dwoma przyciskami („Dołącz” + „+ Kalendarz”): przyciski pod tytułem, tytuł na całą szerokość
    '.en-spot__w:has(.en-spot__bb){flex-wrap:wrap!important;row-gap:8px}.en-spot__w:has(.en-spot__bb) .en-spot__t{flex:1 1 calc(100% - 70px)!important}' +
    '.en-spot__bb{flex:1 1 100%!important;margin-left:60px!important;justify-content:flex-start!important}}';
  head.appendChild(stZwarte);

  // Strona Energii (Daria 27.10, wariant A): spotkania i nowości jako cienkie paski.
  // Rozmowa z gościem (jeśli jest) na górze paska, Rozruchy pod nią jako mała linijka; nowości jako małe „chipsy”.
  if (/^\/products\/energia-pelny-dostep\/?$/.test(location.pathname) || /^\/library\/?$/.test(location.pathname)) {
    document.documentElement.classList.add('en-str-energia');
    var E = 'html.en-str-energia ';
    var stPaski = document.createElement('style');
    stPaski.textContent =
      E + '.en-spot{display:flex!important;flex-direction:column;padding:10px 14px!important;gap:0}' +
      E + '.en-spot h3,' + E + '.en-spot p.en-podpis{display:none!important}' +
      E + '.en-spot__w{order:1;border-top:0!important;padding:5px 0!important}' +
      E + '.en-spot__w:first-of-type{order:9;padding:6px 0 0!important;border-top:1px solid #f1e6da!important;margin-top:4px}' +
      E + '.en-spot__w:first-of-type:only-of-type{border-top:0!important;margin-top:0;padding-top:0!important}' +
      E + '.en-spot__w:first-of-type .en-spot__d{display:none!important}' +
      E + '.en-spot__w:first-of-type .en-spot__t span.en-spot__n{font-size:14px!important}' +
      E + '.en-spot__w:first-of-type .en-spot__t span.en-spot__n::before{content:"☀️ "}' +
      E + '.en-spot__w:first-of-type .en-spot__t small{display:inline!important;margin-left:6px}' +
      E + '.en-spot__w:first-of-type .en-spot__b{padding:4px 11px!important;font-size:12px!important}' +
      E + '.en-spot__wiecej{order:10;font-size:13px!important;margin-top:4px!important}' +
      // nowości jako małe chipsy tylko na telefonie — na komputerze zostają większe kafelki (Daria 27.10)
      '@media(max-width:560px){' + E + '.en-nowosci{padding:10px 14px!important}' +
      E + '.en-nowosci h3{font-size:14px!important;margin:0 0 6px!important;color:#8b4899!important}' +
      E + '.en-nowosci p.en-podpis,' + E + '.en-nowe,' + E + '.en-nowosci__tekst small{display:none!important}' +
      E + '.en-nowosci__rzad{gap:8px!important;padding-bottom:2px!important}' +
      E + '.en-nowosci__kafel{flex:0 0 auto!important;display:flex!important;align-items:center;gap:8px;max-width:240px;padding:4px 10px 4px 4px;border-radius:10px!important;box-shadow:none!important;background:#fdfaf5!important;transform:none!important}' +
      E + '.en-nowosci__kafel img{width:64px!important;height:36px!important;aspect-ratio:auto!important;border-radius:6px;flex:0 0 64px}' +
      E + '.en-nowosci__tekst{padding:0!important}' +
      E + '.en-nowosci__tekst b{font-size:13px!important;margin:0!important;display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}' + '}' +
      // „Moje ulubione” w tym samym stylu: pusta = jedna linijka z podpowiedzią, pełna = chipsy
      E + '.en-ulubione{padding:10px 14px!important;margin-bottom:16px!important;border-radius:16px!important;border-top-width:4px!important}' +
      E + '.en-ulubione h3{font-size:14px!important;margin:0 0 6px!important;color:#8b4899!important;font-family:inherit}' +
      E + '.en-ulubione h3::before{content:"♡ "}' +
      E + '.en-ulubione p.en-podpis{font-size:13px!important;margin:0!important;color:#8a7468!important}' +
      E + '.en-ulubione:has(.en-ulubione__rzad) p.en-podpis{display:none!important}' +
      E + '.en-ulubione:not(:has(.en-ulubione__rzad)) h3{display:inline!important;margin-right:8px!important}' +
      E + '.en-ulubione:not(:has(.en-ulubione__rzad)) p.en-podpis{display:inline!important}' +
      E + '.en-ulubione__rzad{gap:8px!important;padding-bottom:2px!important}' +
      E + '.en-ulubione__kafel{flex:0 0 auto!important;display:flex!important;align-items:center;gap:8px;max-width:240px;padding:4px 30px 4px 4px;border-radius:10px!important;box-shadow:none!important;transform:none!important}' +
      E + '.en-ulubione__kafel img{width:64px!important;height:36px!important;aspect-ratio:auto!important;border-radius:6px;flex:0 0 64px}' +
      E + '.en-ulubione__tekst{padding:0!important}' + E + '.en-ulubione__tekst small{display:none!important}' +
      E + '.en-ulubione__tekst b{font-size:13px!important;margin:0!important;display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}' +
      E + '.en-ulubione__usun{top:50%!important;right:4px!important;margin-top:-11px;width:22px!important;height:22px!important;font-size:14px!important}' +
      E + '.en-spot h3{display:none!important}';
    head.appendChild(stPaski);
  }

  // Zakładka „Rozmowy” (Daria 28.12): w Kajabi produkt dalej nazywa się „Spotkania” — zmiana tytułu zmieniłaby adres i linki.
  if (/^\/products\/spotkania(\/|$)/.test(location.pathname)) {
    var probyR = 0, naRozmowy = function () {
      [].forEach.call(document.querySelectorAll('h1,h2,h3,h4,h5,p,a,span,div'), function (e) {
        if (!e.children.length && /^\s*Spotkania\s*$/.test(e.textContent)) e.textContent = 'Rozmowy';
      });
      document.title = document.title.replace(/^Spotkania/, 'Rozmowy');
    };
    naRozmowy();
    var tR = setInterval(function () { naRozmowy(); if (++probyR > 15) clearInterval(tR); }, 300);
  }

  // Spotkania: bez działu „Spotkanie na żywo” — do transmisji prowadzi „Dołącz” przy konkretnym spotkaniu (Daria 27.10)
  if (/^\/products\/spotkania\/?$/.test(location.pathname)) {
    var stSpot = document.createElement('style');
    stSpot.textContent = '.section__body .syllabus:has(.syllabus__item a[href*="/courses/live_rooms/"]){display:none!important}';
    head.appendChild(stSpot);
    // dział z okładkami miał ten sam tytuł co pasek z terminami — inna nazwa, żeby się nie dublowało
    var probyS = 0, tS = setInterval(function () {
      [].forEach.call(document.querySelectorAll('.section__body .syllabus__heading'), function (h) { if (/^\s*Najbliższe spotkania\s*$/.test(h.textContent)) h.textContent = 'Zapowiedzi spotkań'; });
      if (++probyS > 15) clearInterval(tS);
    }, 300);
  }

  // Strona Energii: mały nagłówek zamiast dużego (Daria 27.10) — sam tytuł „Energia” (opis powtarzał skróty), bez „Przejdź do następnej lekcji”
  if (/^\/products\/energia-pelny-dostep\/?$/.test(location.pathname)) {
    var stHero = document.createElement('style');
    stHero.textContent =
      '.section--product_hero{padding:16px 0!important;min-height:0!important}.section--product_hero .panel__block{margin:0!important;padding:0!important}' +
      '.section--product_hero h1{font-size:26px!important;margin:0!important}' +
      '.section--product_hero p{display:none!important}' +
      '.section--product_hero .btn-cta{display:none!important}' +
      'html.en-str-energia body .en-spot,html.en-str-energia body .en-nowosci{display:none!important}' + // spotkania i Nowości są teraz na „Mojej Energii” (strona startowa)
      '@media(max-width:560px){.section--product_hero,.hero-background:has(.section--product_hero){display:none!important}}' + // na telefonie bez tytułu — „Energia” widać w menu i w dolnym pasku
      '';
    head.appendChild(stHero);
    // skróty Ruch / Oddech i relaks mają wyglądać jak przyciski (kolorowe tło + strzałka)
    var stSkr = document.createElement('style');
    stSkr.textContent =
      '.en-skroty a{position:relative;padding-right:56px!important;background:#fff4d6!important;transition:transform .15s,box-shadow .15s}' +
      '.en-skroty a:last-child{background:#e3f7f8!important}' +
      '.en-skroty a::after{content:"→";position:absolute;right:14px;top:50%;margin-top:-16px;width:32px;height:32px;border-radius:50%;background:#ffb81f;color:#3b2519;display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:800}' +
      '.en-skroty a:last-child::after{background:#2ec4cc;color:#fff}' +
      '.en-skroty a:hover{transform:translateY(-2px);box-shadow:0 12px 28px rgba(139,72,153,.18)!important}' +
      '@media(max-width:560px){.en-skroty a{padding:14px 44px 14px 12px!important;font-size:16px!important;line-height:1.2}.en-skroty small{display:none!important}.en-skroty a::after{right:8px;width:28px;height:28px;margin-top:-14px;font-size:16px}}';
    head.appendChild(stSkr);
    var heroTekst = function () {
      var h = document.querySelector('.section--product_hero h1');
      if (h && /pełny dostęp/.test(h.textContent)) h.textContent = 'Ruch i relaks'; // zakładka „Ruch i relaks” (Daria 27.10), nazwa produktu w Kajabi bez zmian
    };
    if (document.body) heroTekst(); else document.addEventListener('DOMContentLoaded', heroTekst);
    // zamiast „Zacznij tutaj” (schowane 27.10): pasek z prezentem na dole strony
    var stDod = document.createElement('style');
    stDod.textContent =
      '.en-prezent{display:flex;align-items:center;flex-wrap:wrap;gap:6px 10px;margin:16px 0 0;padding:12px 16px;background:#fff;border-radius:16px;border-top:4px solid #ffb81f;box-shadow:0 8px 24px rgba(139,72,153,.08);font-size:14px;color:#3b2519}' +
      '.en-prezent a{font-weight:800;color:#8b4899!important;text-decoration:none!important;white-space:nowrap}';
    head.appendChild(stDod);
    var probyD = 0, tD = setInterval(function () {
      var panel = document.querySelector('.syllabus.en-home');
      if (panel && !document.querySelector('.en-prezent')) {
        var g = document.createElement('div'); g.className = 'en-prezent';
        g.innerHTML = '<span>🎁 Zapisz się na moje maile i odbierz przewodnik „Odblokuj swój przepływ”</span><a href="https://energydaria.pl/home/prezent/">Odbieram prezent →</a>';
        panel.parentNode.insertBefore(g, panel.nextSibling);
      }
      if (document.querySelector('.en-prezent') || ++probyD > 25) clearInterval(tD);
    }, 300);
  }

  // strona startowa nazywa się „Moja Energia” (menu, dolny pasek, tytuł)
  function tytulProgramow() {
    [].forEach.call(document.querySelectorAll('.products__title'), function (h) { if (/^\s*Moje programy\s*$/.test(h.textContent)) h.textContent = 'Moja Energia'; }); // od 27.10 wieczór znów „Moja Energia” (strona startowa)
    // karta Kajabi z ostatnią lekcją: zamiast „Rozpocznij”/„Kontynuuj” jasny nagłówek (Daria 27.10 — nie było wiadomo, co to jest)
    [].forEach.call(document.querySelectorAll('.resume-course'), function (k) {
      var st = k.querySelector('.resume-course__status'); if (st) st.style.display = 'none';
      if (k.previousElementSibling && k.previousElementSibling.className === 'en-ostatnio') return;
      var h = document.createElement('p'); h.className = 'en-ostatnio'; h.textContent = '▶ Ostatnio otwierane';
      h.style.cssText = 'margin:0 0 8px;font-size:14px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:#8b4899';
      k.parentNode.insertBefore(h, k);
    });
  }
  if (document.body) tytulProgramow(); else document.addEventListener('DOMContentLoaded', tytulProgramow);

  // zalogowani (Daria 27.10): logo „Energia” prowadzi do „Moich programów”, a nie na stronę sprzedażową; bez „Dołącz do Energii”
  var ktoU = (window.Kajabi || {}).currentSiteUser || {};
  if (ktoU.type && ktoU.type !== 'Guest') {
    var stZal = document.createElement('style');
    stZal.textContent = '.header__block--cta a[href*="/oferta"]{display:none!important}';
    head.appendChild(stZal);
    var logoDoProgramow = function () {
      [].forEach.call(document.querySelectorAll('a.logo'), function (a) { if (/^(\/|https?:\/\/[^\/]+\/?)$/.test(a.getAttribute('href') || '')) a.setAttribute('href', '/library'); });
    };
    if (document.body) logoDoProgramow(); else document.addEventListener('DOMContentLoaded', logoDoProgramow);
  }

  // „Dołącz na żywo” (Rozruchy, spotkania) prosto do transmisji — bez strony pośredniej z „Join Live” (Daria 27.10).
  // Link …/join ma w sobie przepustkę osoby, więc logowanie nie jest potrzebne.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="/courses/live_rooms/"]');
    if (!a || e.defaultPrevented) return;
    var h = a.getAttribute('href').replace(/[?#].*$/, '').replace(/\/$/, '');
    if (!/\/courses\/live_rooms\/\d+$/.test(h)) return;
    e.preventDefault();
    window.open(h + '/join', '_blank');
  });
  if (/\/courses\/live_rooms\/\d+\/?$/.test(location.pathname)) {
    var poPolsku = function () {
      [].forEach.call(document.querySelectorAll('#courses-live-room-website-player a'), function (a) { if (/Join Live/i.test(a.textContent)) a.textContent = 'Wejdź na żywo ☀️'; });
    };
    if (document.body) poPolsku(); else document.addEventListener('DOMContentLoaded', poPolsku);
  }

  // Przerwa w Rozruchach na żywo + wyzwanie „10 Rozruchów do 11 grudnia” (Daria 18.11.2026 — camp na Sri Lance).
  // Do końca 11.12 (czas polski): zamiast „Dołącz na żywo” komunikat i karta wyzwania, a w każdym nagraniu sesji
  // przycisk „Zrobione — zaliczam do wyzwania”. Postęp pamięta energydaria.pl/home/wyzwanie/api.php (skrót e-maila),
  // więc telefon i komputer pokazują to samo. 12.12 wszystko znika samo i „Dołącz na żywo” wraca.
  window.enPrzerwaRozruchow = Date.now() < Date.UTC(2026, 11, 11, 23, 0);
  if (window.enPrzerwaRozruchow) (function () {
    var API = 'https://energydaria.pl/home/wyzwanie/api.php', CEL = 10;
    var KAT = '/products/poranne-rozruchy/categories/2160747590';
    var kto = (window.Kajabi || {}).currentSiteUser || {};
    var zalogowany = !!(kto.type && kto.type !== 'Guest');
    var KL_H = 'en-wyz-h-' + (kto.id || ''), KL_S = 'en-wyz-s-' + (kto.id || '');
    var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var stan = null, rysunki = [];
    try { stan = JSON.parse(localStorage.getItem(KL_S) || 'null'); } catch (e) {}
    var odswiez = function () { rysunki.forEach(function (f) { f(); }); };
    // kto to: numer konta w Kajabi (ten sam na telefonie, w ikonce i na komputerze) — bez dodatkowych zapytań
    var skrot = function () { return kto.id && /^\d+$/.test(String(kto.id)) ? Promise.resolve('m' + kto.id) : Promise.reject(new Error('brak konta')); };
    var zglos = function (e) { try { fetch(API + '?blad=' + encodeURIComponent(String(e && e.message || e).slice(0, 120) + ' | ' + location.pathname)); } catch (x) {} };
    var pytaj = function (akcja, id, t) {
      return skrot().then(function (h) {
        var u = API + '?h=' + h + (akcja ? '&akcja=' + akcja : '') + (id ? '&id=' + id : '') + (t ? '&t=' + encodeURIComponent(t) : '');
        return fetch(u, akcja ? { method: 'POST', cache: 'no-store' } : { cache: 'no-store' });
      }).then(function (r) { if (!r.ok) throw new Error('serwer ' + r.status); return r.json(); }).then(function (s) {
        stan = s; try { localStorage.setItem(KL_S, JSON.stringify(s)); } catch (e) {}
        odswiez(); return s;
      });
    };
    if (zalogowany) {
      pytaj().catch(zglos);
      // ikonka na telefonie wraca do strony z pamięci (bez przeładowania) — wtedy pobierz świeży stan
      window.addEventListener('pageshow', function (e) { if (e.persisted) pytaj().catch(zglos); });
      document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') pytaj().catch(zglos); });
    }
    var ile = function () { return stan && stan.zrobione ? stan.zrobione.length : 0; };
    var czyZrobione = function (id) { return !!(stan && stan.zrobione && stan.zrobione.some(function (z) { return z.id === id; })); };
    var dzien = function (d) { var m = String(d).match(/^\d{4}-(\d{2})-(\d{2})/); return m ? +m[2] + '.' + m[1] : ''; };

    var st = document.createElement('style');
    st.textContent =
      '.en-rozr--jeden{grid-template-columns:1fr!important}' +
      '.en-wyz-info{background:#fff8e8;border-left:5px solid #ffb81f;border-radius:18px;padding:16px 18px;margin:0 0 16px;color:#3b2519;font-size:16px;line-height:1.5}' +
      '.en-wyz-info b{display:block;font-size:19px;margin:0 0 4px}.en-wyz-info p{margin:0!important}' +
      '.en-wyz{background:#fff;border:2px solid #e8c4ff;border-radius:18px;padding:18px;margin:0 0 16px;color:#3b2519;box-shadow:0 8px 24px rgba(139,72,153,.1)}' +
      '.en-wyz h3{margin:0 0 6px!important;font-size:20px!important;color:#3b2519!important;line-height:1.25}' +
      '.en-wyz p{margin:0 0 12px!important;font-size:15px;line-height:1.5;color:#5a4335}' +
      '.en-wyz__b{display:inline-block;border:0;border-radius:99px;background:#ffb81f;color:#3b2519;font-weight:800;font-size:17px;padding:12px 24px;cursor:pointer;font-family:inherit}' +
      '.en-wyz__b:disabled{opacity:.6}' +
      '.en-wyz__slonca{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 8px}' +
      '.en-wyz__s{width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:18px;background:#f6f0fa;border:2px dashed #e8c4ff;color:transparent}' +
      '.en-wyz__s--tak{background:#ffb81f;border:2px solid #ffb81f;color:#3b2519}' +
      '.en-wyz__ile{font-weight:800;font-size:17px;color:#8b4899;margin:0 0 6px}' +
      '.en-wyz__lista{margin:10px 0 0;padding:0;list-style:none;font-size:14px;color:#5a4335}' +
      '.en-wyz__lista li{padding:5px 0;border-top:1px solid #f1e8f7}.en-wyz__lista b{color:#8b4899;margin-right:6px}' +
      '.en-wyz__brawo{background:#fff3d6;border-radius:14px;padding:12px 14px;margin:8px 0 0;font-weight:700}' +
      // w nagraniu
      '.en-wyz-n{margin:14px 0;padding:14px 16px;border-radius:16px;background:#fff;border:2px solid #e8c4ff;color:#3b2519;display:flex;align-items:center;gap:14px;flex-wrap:wrap}' +
      '.en-wyz-n .en-wyz__b{font-size:16px;padding:11px 20px}' +
      '.en-wyz-n--tak .en-wyz__b{background:#3b2519;color:#ffb81f}' +
      '.en-wyz-n small{font-size:14px;color:#6b5548;line-height:1.4}.en-wyz-n small a{color:#8b4899!important;cursor:pointer;text-decoration:underline}' +
      '@media(max-width:560px){.en-wyz,.en-wyz-info{padding:14px}.en-wyz__s{width:28px;height:28px;font-size:15px}.en-wyz-n{gap:8px}}';
    document.head.appendChild(st);

    // strona Rozruchów: komunikat + karta wyzwania (wywołuje ją kod Rozruchów niżej, gdy wstawia przyciski)
    window.enWyzwanieKarta = function (gdzie) {
      var info = document.createElement('div'); info.className = 'en-wyz-info';
      info.innerHTML = '<b>☀️ Rozruchy na żywo wracają 12 grudnia</b><p>Do 11 grudnia jestem na campie na Sri Lance i przez różnicę czasu nie poprowadzę Rozruchów na żywo. ' +
        'W miarę możliwości nagrywam dla Ciebie nowe Rozruchy — pojawiają się tutaj, gotowe do przećwiczenia w dowolnej chwili. Wszystkie wcześniejsze nagrania są do Twojej dyspozycji 🧡</p>';
      gdzie.parentNode.insertBefore(info, gdzie);
      if (!zalogowany) return;
      var k = document.createElement('div'); k.className = 'en-wyz';
      gdzie.parentNode.insertBefore(k, gdzie);
      var rysuj = function () {
        var n = ile(), h = '<h3>✨ Wyzwanie: 10 Rozruchów do 11 grudnia</h3>';
        if (!stan || !stan.dolaczyl) {
          h += '<p>Twoje ciało lubi regularność. Zrób 10 Rozruchów do mojego powrotu — dowolne nagrania. Po każdym odhacz go i patrz, jak rośnie Twoja energia.</p>' +
            '<button type="button" class="en-wyz__b" data-wyz="dolacz">Biorę udział ✨</button>';
        } else {
          h += '<div class="en-wyz__slonca">';
          for (var i = 0; i < CEL; i++) h += '<span class="en-wyz__s' + (i < n ? ' en-wyz__s--tak' : '') + '">☀️</span>';
          h += '</div><div class="en-wyz__ile">' + Math.min(n, CEL) + ' z ' + CEL + (n > CEL ? ' · razem ' + n + ' ✨' : '') + '</div>';
          if (n >= CEL) h += '<div class="en-wyz__brawo">🧡 Brawo! 10 Rozruchów zrobione. Każdy kolejny też się liczy — ćwicz dalej.</div>';
          else h += '<p>Po Rozruchu kliknij pod filmem <b>„✓ Zrobione”</b> — słoneczko zapali się samo.</p>';
          if (n) h += '<ul class="en-wyz__lista">' + stan.zrobione.slice().reverse().map(function (z) {
            return '<li><b>' + dzien(z.d) + '</b>' + esc(String(z.t || '').replace(/^\s*\d{1,2}\.\d{1,2}\.\d{2,4}\s*/, '') || 'Poranny Rozruch') + '</li>';
          }).join('') + '</ul>';
        }
        k.innerHTML = h;
      };
      k.addEventListener('click', function (e) {
        var b = e.target.closest('[data-wyz="dolacz"]'); if (!b) return;
        b.disabled = true; b.textContent = 'Zapisuję…';
        pytaj('dolacz').catch(function (er) { zglos(er); b.disabled = false; b.textContent = 'Spróbuj jeszcze raz'; });
      });
      rysunki.push(rysuj); rysuj();
    };

    // każda lekcja Rozruchów (nagrania sesji i dodatkowe lekcje — Daria 22.11): przycisk „Zrobione — zaliczam do wyzwania”
    if (zalogowany && /^\/products\/poranne-rozruchy\/categories\/\d+\/posts\/\d+/.test(location.pathname)) {
      var id = +(location.pathname.match(/posts\/(\d+)/) || [0, 0])[1];
      var proby = 0, t = setInterval(function () {
        var rzad = document.querySelector('.en-tv-rzad'), mac = document.querySelector('.mark-as-complete'), gracz = document.querySelector('.player');
        if (!rzad && ++proby < 20) return; // najpierw poczekaj na rząd z serduszkiem i telewizorem (~4 s)
        if (!rzad && !mac && !gracz) { if (proby < 40) return; clearInterval(t); return; }
        clearInterval(t);
        if (document.querySelector('.en-wyz-n')) return;
        var w = document.createElement('div'); w.className = 'en-wyz-n';
        if (rzad) rzad.parentNode.insertBefore(w, rzad.nextSibling);
        else if (mac) mac.parentNode.insertBefore(w, mac);
        else gracz.parentNode.insertBefore(w, gracz.nextSibling);
        var tytul = function () { var e = document.querySelector('.section--post h1, .panel__title, h1'); return e ? e.textContent.trim().replace(/\s+/g, ' ') : ''; };
        var rysuj = function () {
          var tak = czyZrobione(id), n = ile();
          w.classList.toggle('en-wyz-n--tak', tak);
          w.innerHTML = tak
            ? '<button type="button" class="en-wyz__b" disabled style="opacity:1">✓ Zaliczone do wyzwania ☀️</button><small>Wyzwanie: ' + Math.min(n, CEL) + ' z ' + CEL + ' · <a data-wyz="cofnij">cofnij</a></small>'
            : '<button type="button" class="en-wyz__b" data-wyz="zrobione">✓ Zrobione — zaliczam do wyzwania</button><small>Wyzwanie: 10 Rozruchów do 11 grudnia' + (stan && stan.dolaczyl ? ' · masz ' + n + ' z ' + CEL : '') + '</small>';
        };
        w.addEventListener('click', function (e) {
          var b = e.target.closest('[data-wyz]'); if (!b) return;
          var akcja = b.getAttribute('data-wyz');
          if (b.tagName === 'BUTTON') { b.disabled = true; b.textContent = 'Zapisuję…'; }
          pytaj(akcja, id, akcja === 'zrobione' ? tytul() : '').catch(function (er) { zglos(er); rysuj(); alert('Nie udało się zapisać — sprawdź internet i spróbuj jeszcze raz.'); });
        });
        rysunki.push(rysuj); rysuj();
      }, 200);
    }
  })();

  // Poranne Rozruchy (Daria 27.10, zmiana 10.11): na górze „Dołącz na żywo” i „Nagrania sesji”, pod nimi 4 najnowsze nagrania.
  // „Wszystkie nagrania sesji” = jedna lista od najnowszego (z miniaturkami, miesiącami i szukajką) zamiast 8 stron od najstarszego.
  // Kajabi podaje nagrania od najstarszego po 10 na stronę, więc pobieramy wszystkie strony, układamy wg daty z tytułu
  // i pamiętamy w telefonie (localStorage „en-rozruchy”), żeby przy następnym wejściu lista była od razu.
  var KAT_R = '/products/poranne-rozruchy/categories/2160747590';
  var naRozruchach = /^\/products\/poranne-rozruchy\/?$/.test(location.pathname);
  var naLiscie = new RegExp('^' + KAT_R + '/?$').test(location.pathname);
  var naNagraniu = location.pathname.indexOf(KAT_R + '/posts/') === 0;
  if (naRozruchach || naLiscie || naNagraniu) {
    var LIVE_R = '/products/poranne-rozruchy/courses/live_rooms/992905';
    var MIES = ['Styczeń', 'Luty', 'Marzec', 'Kwiecień', 'Maj', 'Czerwiec', 'Lipiec', 'Sierpień', 'Wrzesień', 'Październik', 'Listopad', 'Grudzień'];
    var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    // „10.11.26 Rehabilitacja bioder” → data 2026-11-10 i tytuł „Rehabilitacja bioder”
    var rozbierz = function (tytul) {
      var m = tytul.match(/^\s*(\d{1,2})\.(\d{1,2})\.(\d{2,4})\s*(.*)$/);
      if (!m) return { d: '', r: 0, mc: -1, dz: '', t: tytul.trim() };
      var r = +m[3] < 100 ? 2000 + +m[3] : +m[3];
      var t = m[4].replace(/^[\s\-–—:]+/, '').trim();
      return { d: r + '-' + ('0' + m[2]).slice(-2) + '-' + ('0' + m[1]).slice(-2), r: r, mc: +m[2] - 1, dz: +m[1] + '.' + ('0' + m[2]).slice(-2), t: t ? t.charAt(0).toUpperCase() + t.slice(1) : 'Poranny Rozruch' };
    };
    var zeStrony = function (html) {
      var d = new DOMParser().parseFromString(html, 'text/html');
      var l = [].map.call(d.querySelectorAll('.syllabus__item'), function (it) {
        var a = it.querySelector('a[href*="/posts/"]'), ti = it.querySelector('.syllabus__title'), im = it.querySelector('img');
        if (!a || !ti) return null;
        var o = rozbierz(ti.textContent);
        o.u = a.getAttribute('href'); o.id = +(o.u.match(/posts\/(\d+)/) || [0, 0])[1]; o.img = im ? im.getAttribute('src') : '';
        return o;
      }).filter(Boolean);
      var str = 1;
      [].forEach.call(d.querySelectorAll('.pag a'), function (a) { var n = parseInt(a.textContent, 10); if (n > str) str = n; });
      return { l: l, str: str };
    };
    var ulozone = function (l) {
      return l.sort(function (a, b) { return a.d === b.d ? b.id - a.id : (a.d < b.d ? 1 : -1); });
    };
    var pamiec = function () { try { return JSON.parse(localStorage.getItem('en-rozruchy') || 'null'); } catch (e) { return null; } };
    var pobierz = function () {
      var str = function (n) { return fetch(KAT_R + (n > 1 ? '?page=' + n : ''), { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(zeStrony); };
      return str(1).then(function (p1) {
        var reszta = [];
        for (var n = 2; n <= p1.str; n++) reszta.push(str(n));
        return Promise.all(reszta).then(function (ps) {
          var l = p1.l; ps.forEach(function (p) { l = l.concat(p.l); });
          l = ulozone(l);
          try { localStorage.setItem('en-rozruchy', JSON.stringify({ t: Date.now(), l: l })); } catch (e) {}
          return l;
        });
      });
    };
    // najpierw to, co telefon pamięta (od razu), potem świeża lista, jeśli coś się zmieniło
    var nagrania = function (pokaz) {
      var p = pamiec(), stare = p && p.l && p.l.length ? p.l : null;
      if (stare) pokaz(stare);
      if (!stare || Date.now() - (p.t || 0) > 5 * 60 * 1000) {
        pobierz().then(function (l) { if (!stare || JSON.stringify(l) !== JSON.stringify(stare)) pokaz(l); }).catch(function () {});
      }
    };
    var gdyGotowe = function (fn) { if (document.body) fn(); else document.addEventListener('DOMContentLoaded', fn); };

    var stR = document.createElement('style');
    stR.textContent =
      '.en-ukryty{display:none!important}' +
      '.en-rozr{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:0 0 20px}' +
      '.en-rozr a{display:flex;align-items:center;gap:12px;padding:18px;border-radius:18px;text-decoration:none!important;color:#3b2519!important;font-weight:800;font-size:19px;box-shadow:0 8px 24px rgba(139,72,153,.12);line-height:1.2}' +
      '.en-rozr a small{display:block;font-size:13px;font-weight:600;color:#6b5548;margin-top:3px}' +
      '.en-rozr .na-zywo{background:#ffb81f}.en-rozr .nagrania{background:#fff;border:2px solid #e8c4ff}' +
      '.en-rozr .kropka{width:14px;height:14px;border-radius:50%;background:#e0245e;flex:0 0 14px;box-shadow:0 0 0 4px rgba(224,36,94,.2)}' +
      '.en-rozr .play{width:32px;height:32px;border-radius:50%;background:#8b4899;color:#fff;display:flex;align-items:center;justify-content:center;font-size:14px;flex:0 0 32px}' +
      '@media(max-width:560px){.en-rozr{gap:10px}.en-rozr a{padding:14px 12px;font-size:16px;gap:8px}.en-rozr a small{font-size:12px}}' +
      // 4 najnowsze nagrania jako kafelki
      '.en-r4{background:#fff;border-radius:18px;padding:18px 18px 14px;margin:0 0 20px;box-shadow:0 8px 24px rgba(139,72,153,.08)}' +
      '.en-r4 h3,.en-rl h2{margin:0 0 14px;font-size:20px;color:#3b2519;border-left:4px solid #ffb81f;padding-left:10px;line-height:1.2}' +
      '.en-r4__siatka{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;min-height:120px}' +
      '.en-r4__k{display:block;border-radius:14px;overflow:hidden;background:#fff;border:1px solid #ede3f7;text-decoration:none!important;color:#3b2519!important}' +
      '.en-r4__k:hover{box-shadow:0 8px 20px rgba(59,37,25,.12)}' +
      '.en-r-img{display:block;aspect-ratio:16/9;background:linear-gradient(135deg,#FFE3AE,#E8C4FF) center/cover no-repeat}' +
      '.en-r4__t{display:block;padding:9px 11px 11px;font-size:14px;font-weight:700;line-height:1.3}' +
      '.en-r-data{display:block;font-size:12px;font-weight:800;color:#8b4899;margin-bottom:2px}' +
      '.en-r4__wiecej{display:block;text-align:center;font-weight:800;color:#8b4899!important;padding:14px 0 4px;text-decoration:none!important;font-size:16px}' +
      '@media(max-width:767px){.en-r4{padding:14px 12px 10px}.en-r4__siatka{grid-template-columns:1fr 1fr;gap:10px}.en-r4__t{font-size:13px;padding:7px 9px 9px}}' +
      // pełna lista nagrań
      '.en-rl{background:#fff;border-radius:18px;padding:18px;box-shadow:0 8px 24px rgba(139,72,153,.08);margin:0 0 20px}' +
      '.en-rl__gora{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:0 0 14px}.en-rl__gora h2{margin:0!important;flex:1 1 auto}' +
      '.en-wroc{display:inline-flex;align-items:center;gap:6px;padding:9px 16px;border-radius:99px;background:#ffb81f;color:#3b2519!important;font-weight:800;font-size:15px;text-decoration:none!important;line-height:1}' +
      '.en-rl__szukaj{width:100%;box-sizing:border-box;padding:12px 16px;border:2px solid #ede3f7;border-radius:14px;font-size:16px;font-family:inherit;color:#3b2519;margin:0 0 6px;outline:none}' +
      '.en-rl__szukaj:focus{border-color:#e8c4ff}' +
      '.en-rl__mies{margin:18px 0 8px;font-size:13px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#8a7468}' +
      '.en-rl__w{display:flex;align-items:center;gap:12px;padding:8px;margin:0 -8px;border-radius:14px;text-decoration:none!important;color:#3b2519!important}' +
      '.en-rl__w:hover,.en-rl__w:active{background:#fbf6fd}' +
      '.en-rl__w .en-r-img{flex:0 0 132px;width:132px;border-radius:10px}' +
      '.en-rl__t{flex:1 1 auto;font-size:16px;font-weight:700;line-height:1.3}' +
      '.en-rl__pusto{padding:20px 0;color:#8a7468;text-align:center}' +
      '@media(max-width:560px){.en-rl{padding:14px 12px}.en-rl__w .en-r-img{flex-basis:108px;width:108px}.en-rl__t{font-size:15px}}' +
      // nagranie: przycisk powrotu do listy
      '.en-wroc--nagr{margin:0 0 12px}' +
      // Kajabi: jego lista nagrań (od najstarszego) chowana — w jej miejscu nasze kafelki / lista
      'html body .panel.syllabus:has(a[href*="/categories/2160747590/posts/"]){display:none!important}' +
      (naLiscie ? 'html body .section--category .panel.syllabus{display:none!important}' : '') +
      (naRozruchach ? '.section--product_hero{padding:16px 0!important;min-height:0!important}.section--product_hero .panel__block{margin:0!important;padding:0!important}' +
        '.section--product_hero h1{font-size:26px!important;margin:0!important}.section--product_hero p,.section--product_hero .btn-cta{display:none!important}' +
        '@media(max-width:560px){.section--product_hero,.hero-background:has(.section--product_hero){display:none!important}.section__sidebar{display:none!important}}' : '') +
      (naLiscie ? '@media(max-width:560px){.section__sidebar{display:none!important}}' : '') +
      '';
    head.appendChild(stR);

    var kafel = function (o) {
      return '<a class="en-r4__k" href="' + esc(o.u) + '"><span class="en-r-img" style="background-image:url(\'' + esc(o.img) + '\')"></span>' +
        '<span class="en-r4__t">' + (o.dz ? '<span class="en-r-data">' + o.dz + '</span>' : '') + esc(o.t) + '</span></a>';
    };

    if (naRozruchach) {
      var proby4 = 0, t4 = setInterval(function () {
        var panele = [].slice.call(document.querySelectorAll('.panel.syllabus'));
        if (!panele.length && ++proby4 < 25) return;
        clearInterval(t4);
        if (!panele.length || document.querySelector('.en-rozr')) return;
        var box = document.createElement('div'); box.className = 'en-rozr';
        // 17.12.2026 (czwartek) Rozruch na żywo odwołany — ból gardła Darii; komunikat znika sam o północy
        var odwolany = Date.now() >= Date.UTC(2026, 11, 16, 23, 0) && Date.now() < Date.UTC(2026, 11, 17, 23, 0);
        box.innerHTML = (window.enPrzerwaRozruchow || odwolany ? '' : '<a class="na-zywo" href="' + LIVE_R + '"><span class="kropka"></span><span>Dołącz na żywo<small>pn–pt 6:16–6:46</small></span></a>') +
          '<a class="nagrania" href="' + KAT_R + '"><span class="play">▶</span><span>Nagrania sesji<small>ćwicz, kiedy chcesz</small></span></a>';
        if (window.enPrzerwaRozruchow) box.classList.add('en-rozr--jeden');
        if (odwolany) box.style.gridTemplateColumns = '1fr';
        var r4 = document.createElement('div'); r4.className = 'en-r4';
        r4.innerHTML = '<h3>Ostatnie nagrania</h3><div class="en-r4__siatka"></div><a class="en-r4__wiecej" href="' + KAT_R + '">Wszystkie nagrania sesji →</a>';
        panele[0].parentNode.insertBefore(box, panele[0]);
        if (odwolany) {
          var odw = document.createElement('div');
          odw.style.cssText = 'background:#fff8e8;border-left:5px solid #ffb81f;border-radius:18px;padding:16px 18px;margin:0 0 16px;color:#3b2519;font-size:16px;line-height:1.5';
          odw.innerHTML = '<b style="display:block;font-size:19px;margin:0 0 4px">☀️ Dziś Rozruchu na żywo nie będzie</b>' +
            '<p style="margin:0 0 8px">Boli mnie gardło. Choruję bardzo rzadko, dlatego tym razem odpoczywam, żeby nabrać odporności i nie pozwolić chorobie się rozwinąć.</p>' +
            '<p style="margin:0 0 8px">Wybierz dziś swój ulubiony Rozruch z nagrań i poćwicz ze mną z nagrania 🧡</p>' +
            '<p style="margin:0;font-weight:700">Do zobaczenia jutro o 6:16! ✨<br>Daria</p>';
          box.parentNode.insertBefore(odw, box);
        }
        box.parentNode.insertBefore(r4, box.nextSibling);
        if (window.enPrzerwaRozruchow && window.enWyzwanieKarta) { try { window.enWyzwanieKarta(box); } catch (e) {} }
        panele.forEach(function (p) { var h = p.querySelector('.syllabus__heading'); if (h && /na żywo/i.test(h.textContent)) p.classList.add('en-ukryty'); });
        nagrania(function (l) { r4.querySelector('.en-r4__siatka').innerHTML = l.slice(0, 4).map(kafel).join(''); });
      }, 200);
    }

    if (naLiscie) {
      gdyGotowe(function () {
        var miejsce = document.querySelector('.section--category .section__body') || document.querySelector('.section__body');
        if (!miejsce || document.querySelector('.en-rl')) return;
        var box = document.createElement('div'); box.className = 'en-rl';
        box.innerHTML = '<div class="en-rl__gora"><a class="en-wroc" href="/products/poranne-rozruchy">← Rozruchy</a><h2>Wszystkie nagrania sesji</h2></div>' +
          '<input class="en-rl__szukaj" type="search" placeholder="Szukaj, np. kark, biodra, kręgosłup" aria-label="Szukaj nagrania">' +
          '<div class="en-rl__lista"><p class="en-rl__pusto">Ładuję nagrania…</p></div>';
        miejsce.insertBefore(box, miejsce.firstChild);
        var lista = box.querySelector('.en-rl__lista'), szukaj = box.querySelector('.en-rl__szukaj'), wszystkie = [];
        var rysuj = function () {
          var q = szukaj.value.trim().toLowerCase(), html = '', ostMies = '';
          wszystkie.forEach(function (o) {
            if (q && (o.t + ' ' + o.dz).toLowerCase().indexOf(q) < 0) return;
            var mies = o.mc >= 0 ? MIES[o.mc] + ' ' + o.r : 'Pozostałe';
            if (mies !== ostMies) { html += '<div class="en-rl__mies">' + mies + '</div>'; ostMies = mies; }
            html += '<a class="en-rl__w" href="' + esc(o.u) + '"><span class="en-r-img" style="background-image:url(\'' + esc(o.img) + '\')"></span>' +
              '<span class="en-rl__t">' + (o.dz ? '<span class="en-r-data">' + o.dz + '</span>' : '') + esc(o.t) + '</span></a>';
          });
          lista.innerHTML = html || '<p class="en-rl__pusto">Nic nie znalazłam — spróbuj innego słowa.</p>';
        };
        szukaj.addEventListener('input', rysuj);
        nagrania(function (l) { wszystkie = l; rysuj(); });
      });
    }

    if (naNagraniu) {
      gdyGotowe(function () {
        if (document.querySelector('.en-wroc--nagr')) return;
        var miejsce = document.querySelector('.section--product .container') || document.querySelector('.section--product');
        if (!miejsce) return;
        var a = document.createElement('a'); a.className = 'en-wroc en-wroc--nagr'; a.href = KAT_R; a.textContent = '← Wszystkie nagrania';
        miejsce.insertBefore(a, miejsce.firstChild);
      });
    }
  }

  // „📺 Na telewizor” pod każdym filmem z Platformy (Daria 10.11: z YouTube da się przesłać, z Kajabi nie).
  // Jeden przycisk. Za pierwszym razem okienko z wyborem sposobu, potem telefon pamięta sposób i jedno kliknięcie wysyła film:
  //  • „Kod z telewizora” (dowolny telefon, telewizor z przeglądarką): na TV strona energydaria.pl/tv pokazuje kod,
  //    telefon wysyła film przez tv/api.php, telewizor gra plik mp4 z Wistii; pod przyciskiem pauza/wznów;
  //  • Chromecast / Google TV (Chrome na Androidzie i komputerze, Google Cast SDK, Default Media Receiver);
  //  • AirPlay (iPhone / Safari).
  // Pamięć w telefonie: localStorage „en-tv-sposob” (kod|cast|airplay) i „en-tv-kod”.
  if (/\/posts\/\d+/.test(location.pathname)) {
    var API_TV = 'https://energydaria.pl/home/tv/api.php', ADRES_TV = 'energydaria.pl/tv';
    var uaTv = navigator.userAgent;
    var iosTv = /iPhone|iPad|iPod/.test(uaTv) || (/Macintosh/.test(uaTv) && /Safari\//.test(uaTv) && !/Chrome\/|Chromium|Edg\//.test(uaTv));
    var chromeTv = !iosTv && /Chrome\//.test(uaTv) && !/SamsungBrowser|OPR\/|EdgA|YaBrowser|FBAN|FBAV|Instagram|; wv\)/.test(uaTv);
    var stTv = document.createElement('style');
    stTv.textContent =
      // pasek „Wróć / Dalej” pod filmem myli (Daria 10.11) — schowany we wszystkich lekcjach poza Ciałem w Harmonii
      (/^\/products\/cialo-w-harmonii/.test(location.pathname) ? '' : 'html body .player__nav{display:none!important}') +
      '.en-tv{display:flex;align-items:center;flex-wrap:wrap;gap:6px 10px;margin:12px 0 4px}' +
      '.en-tv-rzad{display:flex;flex-wrap:wrap;align-items:stretch;gap:10px;margin:0 0 14px}' +
      '.en-tv-rzad>*{margin:0!important}' +
      '.en-tv--obok{flex:0 0 auto!important;width:auto!important;max-width:max-content}' +
      '.en-tv__s:empty{display:none}' +
      // duży, dobrze widoczny przycisk (Daria 10.11) + zawsze widoczny „Inny sposób” pod nim
      '.en-tv__b{display:inline-flex;align-items:center;justify-content:center;gap:5px;box-sizing:border-box;width:auto!important;height:48px;border:2px solid #e8c4ff;border-radius:99px;background:#f6eefa;color:#8b4899;font-weight:800;font-size:14px;padding:0 12px;white-space:nowrap;cursor:pointer;font-family:inherit;line-height:1}' +
      '.en-tv__b.gra{background:#2EC4CC;border-color:#2EC4CC;color:#3b2519}' +
      '@media(max-width:560px){.en-tv__b{height:44px;font-size:13px;padding:0 11px}}' +
      '.en-tv__s{flex-basis:100%;font-size:13px;line-height:1.45;color:#6b5548;font-weight:600}.en-tv-rzad .en-tv__s{margin-top:-2px!important}' +
      '.en-tv__s a{color:#8b4899!important;font-weight:800;text-decoration:underline!important;text-underline-offset:3px;margin-right:12px}' +
      '.en-tv-tlo{position:fixed;inset:0;z-index:9996;background:rgba(59,37,25,.45);display:flex;align-items:flex-end;justify-content:center}' +
      '.en-tv-okno{width:100%;max-width:480px;box-sizing:border-box;background:#fff;border-radius:22px 22px 0 0;padding:22px 22px calc(26px + env(safe-area-inset-bottom));color:#3b2519;font-family:inherit;max-height:90vh;overflow:auto}' +
      '.en-tv-okno h4{margin:0 0 6px;font-size:20px}.en-tv-okno p{margin:0 0 12px;font-size:15px;line-height:1.5}' +
      '.en-tv-okno ol{margin:0 0 14px;padding-left:22px;font-size:15px;line-height:1.55}' +
      '.en-tv-okno button{border:0;border-radius:99px;background:#ffb81f;color:#3b2519;font-weight:800;font-size:16px;padding:12px 20px;cursor:pointer;font-family:inherit}' +
      '.en-tv-kod{display:flex;gap:10px;margin:0 0 8px}.en-tv-kod input{flex:1;min-width:0;font-size:28px;font-weight:800;letter-spacing:.35em;text-align:center;padding:10px;border:2px solid #e8c4ff;border-radius:14px;font-family:inherit;color:#3b2519}' +
      '.en-tv-blad{color:#c0392b!important;font-weight:700}' +
      '.en-tv-albo{margin:18px 0 10px!important;font-size:13px!important;font-weight:800;color:#8a7468;text-transform:uppercase;letter-spacing:.06em}' +
      '.en-tv-okno .en-tv-inny{display:block;width:100%;margin:0 0 10px;background:#fff;border:2px solid #ede3f7;text-align:left}' +
      '.en-tv-okno .en-tv-inny small{display:block;font-size:12px;font-weight:600;color:#6b5548;margin-top:2px}' +
      '.en-tv-okno .en-tv-zamknij{background:none;color:#8b4899;padding:8px 0}' +
      '.en-tv-dymek{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(24px + env(safe-area-inset-bottom));z-index:9997;display:flex;align-items:center;gap:12px;max-width:calc(100% - 32px);box-sizing:border-box;padding:14px 20px;border-radius:18px;background:#3b2519;color:#fff;font-size:15px;font-weight:700;line-height:1.35;box-shadow:0 10px 30px rgba(59,37,25,.3);font-family:inherit}' +
      '.en-tv-dymek small{font-weight:600;opacity:.8;font-size:13px}.en-tv-dymek b{color:#FFB81F}' +
      'html.en-app .en-tv-dymek{bottom:calc(84px + env(safe-area-inset-bottom))}' +
      '.en-tv-kolo{flex:0 0 20px;width:20px;height:20px;border-radius:50%;border:3px solid rgba(255,255,255,.25);border-top-color:#FFB81F;animation:enTvKolo .8s linear infinite}' +
      '@keyframes enTvKolo{to{transform:rotate(360deg)}}';
    head.appendChild(stTv);

    var pamTv = function (k, v) {
      try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {}
      return null;
    };
    var wideo = null, castGotowy = false, airplayJest = null, przycisk = null, status = null, graKod = '', oknoTv = null;

    var plikMp4 = function (v) {
      var a = ((v.data || {}).media || {}).assets || [];
      var w = a.filter(function (x) { return /mp4/.test(x.ext || x.container || x.type || '') && x.url && x.height; })
        .sort(function (x, y) { return Math.abs(x.height - 720) - Math.abs(y.height - 720); })[0];
      if (!w) return null;
      return w.url.replace(/^http:/, 'https:').replace(/\.bin(\?|$)/, '/file.mp4$1');
    };
    var obrazek = function (v) {
      var a = (((v.data || {}).media || {}).assets || []).filter(function (x) { return x.type === 'still_image'; })[0];
      return a ? a.url.replace(/^http:/, 'https:').replace(/\.bin(\?|$)/, '.jpg$1') : '';
    };
    var tytulLekcji = function () {
      var b = document.querySelector('h1.panel__title, .breadcrumb li:last-child, .breadcrumbs li:last-child');
      return (b && b.textContent.trim()) || document.title;
    };
    var momentFilmu = function () { try { return Math.floor(wideo.time() || 0); } catch (e) { return 0; } };

    // dymek na dole ekranu: „Łączę z telewizorem…” → „Gra na telewizorze ✓” (Daria 10.11: ludzie mają widzieć, że coś się dzieje)
    var dymekTv = null, dymekT = null;
    var komunikatTv = function (tekst, kreci, ukryjPo) {
      clearTimeout(dymekT);
      if (!tekst) { if (dymekTv) { dymekTv.remove(); dymekTv = null; } return; }
      if (!dymekTv) { dymekTv = document.createElement('div'); dymekTv.className = 'en-tv-dymek'; dymekTv.setAttribute('role', 'status'); document.body.appendChild(dymekTv); }
      dymekTv.innerHTML = (kreci ? '<span class="en-tv-kolo"></span>' : '') + '<span>' + tekst + '</span>';
      if (ukryjPo) dymekT = setTimeout(function () { komunikatTv(''); }, ukryjPo);
    };
    var zamknijOkno = function () { if (oknoTv) { oknoTv.remove(); oknoTv = null; } };
    var otworzOkno = function (html) {
      zamknijOkno();
      oknoTv = document.createElement('div'); oknoTv.className = 'en-tv-tlo';
      oknoTv.innerHTML = '<div class="en-tv-okno">' + html + '<button type="button" class="en-tv-zamknij">Zamknij</button></div>';
      oknoTv.addEventListener('click', function (e) { if (e.target === oknoTv || e.target.classList.contains('en-tv-zamknij')) zamknijOkno(); });
      document.body.appendChild(oknoTv);
      return oknoTv;
    };
    var stanSpoczynek = function () {
      graKod = '';
      przycisk.classList.remove('gra'); przycisk.textContent = '📺 Na telewizor';
      var sp = pamTv('en-tv-sposob'), kod = pamTv('en-tv-kod');
      status.innerHTML = (sp === 'kod' && kod ? 'Twój telewizor: kod ' + kod + '<br>' : '') +
        'Telewizor się nie łączy' + (iosTv ? '' : ' albo masz iPhone’a') + '? <a href="#" data-tv="zmien">Inny sposób →</a>';
    };

    // ——— sposób 1: kod z telewizora ———
    var doTv = function (kod, polecenie) {
      var d = { akcja: 'wyslij', kod: kod, polecenie: polecenie };
      if (polecenie === 'graj') { d.url = plikMp4(wideo); d.tytul = tytulLekcji(); d.obraz = obrazek(wideo); d.start = momentFilmu(); }
      return fetch(API_TV, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) })
        .then(function (r) { return r.json(); });
    };
    var wyslijKod = function (kod, zOkna) {
      przycisk.textContent = '📺 Wysyłam na telewizor…';
      komunikatTv('📺 Wysyłam Rozruch na telewizor…', true);
      doTv(kod, 'graj').then(function (o) {
        if (o && o.ok) {
          komunikatTv('✓ Gra na telewizorze', false, 5000);
          pamTv('en-tv-kod', kod); pamTv('en-tv-sposob', 'kod');
          try { wideo.pause(); } catch (e) {}
          zamknijOkno();
          graKod = kod;
          przycisk.classList.add('gra'); przycisk.textContent = '📺 Zakończ na telewizorze';
          status.innerHTML = 'Gra na telewizorze · <a href="#" data-tv="pauza">⏸ Pauza</a><a href="#" data-tv="wznow">▶ Wznów</a>';
          return;
        }
        stanSpoczynek(); komunikatTv('');
        var blad = o && o.blad === 'wylaczony'
          ? 'Telewizor z kodem ' + kod + ' nie odpowiada. Włącz na nim stronę <b>' + ADRES_TV + '</b> i spróbuj jeszcze raz.'
          : o && o.blad === 'zly-kod' ? 'Nie ma telewizora z kodem ' + kod + '. Sprawdź kod na ekranie telewizora.'
          : 'Nie udało się wysłać filmu. Spróbuj jeszcze raz.';
        wyborKod(blad, kod);
      }).catch(function () { stanSpoczynek(); komunikatTv(''); wyborKod('Brak połączenia. Sprawdź internet i spróbuj jeszcze raz.', kod); });
    };

    // ——— sposób 2: Chromecast ———
    var castuj = function () {
      var ctx = cast.framework.CastContext.getInstance();
      var url = wideo && plikMp4(wideo);
      if (!url) return;
      // dymek od razu po kliknięciu — na Androidzie Chrome nie zawsze zgłasza „łączę”, a łączenie trwa kilkanaście sekund
      komunikatTv('📺 Łączę z telewizorem…<br><small>wybierz telewizor z listy — połączenie może potrwać do kilkunastu sekund</small>', true);
      przycisk.textContent = '📺 Łączę z telewizorem…';
      ctx.requestSession().then(function () {
        var s = ctx.getCurrentSession();
        pamTv('en-tv-sposob', 'cast');
        status.textContent = 'Wysyłam film na: ' + s.getCastDevice().friendlyName + '…';
        komunikatTv('📺 Połączono z: <b>' + s.getCastDevice().friendlyName + '</b><br>Wysyłam film…', true);
        var info = new chrome.cast.media.MediaInfo(url, 'video/mp4');
        info.metadata = new chrome.cast.media.GenericMediaMetadata();
        info.metadata.title = tytulLekcji();
        info.metadata.subtitle = 'Energia · Daria';
        var img = obrazek(wideo); if (img) info.metadata.images = [new chrome.cast.Image(img)];
        var req = new chrome.cast.media.LoadRequest(info);
        req.currentTime = momentFilmu();
        try { wideo.pause(); } catch (e) {}
        return s.loadMedia(req).then(function () { status.textContent = 'Gra na: ' + s.getCastDevice().friendlyName; komunikatTv('✓ Gra na telewizorze: <b>' + s.getCastDevice().friendlyName + '</b>', false, 5000); });
      }).catch(function (e) {
        stanSpoczynek(); komunikatTv('');
        if (e === 'cancel' || (e && e.code === 'cancel')) return;
        wyborKod('Nie udało się połączyć z Chromecastem. Spróbuj kodem z telewizora.');
      });
    };
    var podepnijCast = function () {
      var ctx = cast.framework.CastContext.getInstance(), SS = cast.framework.SessionState;
      ctx.addEventListener(cast.framework.CastContextEventType.SESSION_STATE_CHANGED, function (e) {
        if (!przycisk) return;
        // łączenie trwa kilka–kilkanaście sekund (telewizor uruchamia odtwarzacz), więc pokazujemy, co się dzieje
        if (e.sessionState === SS.SESSION_STARTING) { przycisk.textContent = '📺 Łączę z telewizorem…'; status.textContent = 'to może potrwać do kilkunastu sekund'; komunikatTv('📺 Łączę z telewizorem…<br><small>to może potrwać do kilkunastu sekund</small>', true); }
        else if (e.sessionState === SS.SESSION_STARTED || e.sessionState === SS.SESSION_RESUMED) { przycisk.classList.add('gra'); przycisk.textContent = '📺 Zakończ na telewizorze'; }
        else if (e.sessionState === SS.SESSION_ENDED) { stanSpoczynek(); komunikatTv('Zakończono na telewizorze', false, 3000); }
        else if (e.sessionState === SS.SESSION_START_FAILED) { stanSpoczynek(); komunikatTv('Nie udało się połączyć z telewizorem. Spróbuj jeszcze raz.', false, 5000); }
      });
    };

    // ——— sposób 3: AirPlay ———
    var airplay = function () {
      var el = wideo && wideo.container.querySelector('video');
      if (!el || !el.webkitShowPlaybackTargetPicker) { wyborKod(); return; }
      pamTv('en-tv-sposob', 'airplay'); stanSpoczynek();
      el.webkitShowPlaybackTargetPicker();
    };

    // iPhone (Daria 10.11): najpierw „Jaki masz telewizor?”, potem jasne kroki; odpowiedź telefon pamięta
    var KROKI_AIRSCREEN = '<ol>' +
      '<li>Na telewizorze otwórz <b>Sklep Google Play</b>, wyszukaj aplikację <b>AirScreen</b> i zainstaluj (za darmo).</li>' +
      '<li>Otwórz AirScreen na telewizorze i <b>połącz telewizor z telefonem</b> (urządzeniem), z którego się łączysz.</li>' +
      '<li>Gdy aplikacja zapyta, <b>zezwól na działanie w tle</b>. Dzięki temu następnym razem telewizor połączy się sam.</li>' +
      '<li>Telefon i telewizor muszą być w <b>tym samym Wi-Fi</b>.</li>' +
      '<li>Kliknij poniżej <b>Wybierz telewizor</b> i wybierz swój telewizor z listy.</li></ol>';
    var wyborIphone = function (widok, uwaga) {
      var html = '<h4>Rozruch na telewizorze 📺</h4>' + (uwaga ? '<p class="en-tv-blad">' + uwaga + '</p>' : '');
      if (widok === 'google') {
        html += '<p><b>Telewizor z Google TV / Android TV</b> — przygotuj go raz:</p>' + KROKI_AIRSCREEN +
          '<button type="button" data-tv="airplay" style="width:100%;margin:0 0 6px">Wybierz telewizor</button>';
      } else if (widok === 'inny') {
        html += '<ol><li>Najprościej <b>kablem</b>: przejściówka iPhone → HDMI i kabel do telewizora.</li>' +
          '<li>Albo otwórz Rozruch na <b>komputerze w Chrome</b> lub na <b>telefonie z Androidem</b> i kliknij tam „Na telewizor”.</li></ol>' +
          '<button type="button" class="en-tv-inny" data-tv="pokaz-kod">Telewizor z przeglądarką internetową<small>wpisz kod z ' + ADRES_TV + '</small></button>';
      } else {
        html += '<p>Jaki masz telewizor?</p>' +
          '<button type="button" class="en-tv-inny" data-tv="airplay">Samsung, LG, Apple TV<small>mają AirPlay — od razu wybierzesz telewizor z listy</small></button>' +
          '<button type="button" class="en-tv-inny" data-tv="google">Google TV / Android TV<small>np. Sony, Philips, TCL, Xiaomi, Hisense</small></button>' +
          '<button type="button" class="en-tv-inny" data-tv="inny">Inny / nie wiem</button>';
      }
      var o = otworzOkno(html);
      [].forEach.call(o.querySelectorAll('[data-tv]'), function (b) {
        b.addEventListener('click', function () {
          var co = b.getAttribute('data-tv');
          if (co === 'airplay') { zamknijOkno(); airplay(); }
          else if (co === 'google') wyborIphone('google');
          else if (co === 'inny') wyborIphone('inny');
          else if (co === 'pokaz-kod') wyborKod();
        });
      });
    };
    // Android i komputer (Daria 10.11): to samo pytanie „Jaki masz telewizor?”
    var wyborAndroid = function (widok, uwaga) {
      var html = '<h4>Rozruch na telewizorze 📺</h4>' + (uwaga ? '<p class="en-tv-blad">' + uwaga + '</p>' : '');
      if (widok === 'ekran') {
        html += '<p><b>Samsung, LG i inne</b> — pokaż ekran telefonu na telewizorze:</p><ol>' +
          '<li>Telefon i telewizor muszą być w <b>tym samym Wi-Fi</b>.</li>' +
          '<li>Rozwiń górny pasek telefonu (przesuń palcem od góry ekranu) i wybierz <b>Smart View</b> (Samsung) albo <b>Przesyłanie ekranu</b> / <b>Udostępnianie ekranu</b> (inne telefony).</li>' +
          '<li>Wybierz swój telewizor z listy. Gdy telewizor zapyta — zezwól.</li>' +
          '<li>Wróć do Rozruchu i włącz film na <b>pełny ekran</b>.</li></ol>' +
          '<button type="button" class="en-tv-inny" data-tv="pokaz-kod">Telewizor z przeglądarką internetową<small>wpisz kod z ' + ADRES_TV + '</small></button>';
      } else if (widok === 'chrome') {
        html += '<p>Wysyłanie na Chromecast działa w przeglądarce <b>Chrome</b>. Otwórz Energię w Chrome (energia.energydaria.pl), wejdź w Rozruch i kliknij tam „Na telewizor”.</p>' +
          '<button type="button" class="en-tv-inny" data-tv="ekran">Pokaż ekran telefonu na telewizorze<small>Smart View / Przesyłanie ekranu</small></button>';
      } else if (widok === 'inny') {
        html += '<ol><li>Najprościej <b>kablem</b>: przejściówka telefon → HDMI (USB-C → HDMI) i kabel do telewizora.</li>' +
          '<li>Albo pokaż ekran telefonu na telewizorze przez <b>Przesyłanie ekranu</b>.</li></ol>' +
          '<button type="button" class="en-tv-inny" data-tv="ekran">Jak pokazać ekran telefonu<small>Smart View / Przesyłanie ekranu</small></button>' +
          '<button type="button" class="en-tv-inny" data-tv="pokaz-kod">Telewizor z przeglądarką internetową<small>wpisz kod z ' + ADRES_TV + '</small></button>';
      } else {
        html += '<p>Jaki masz telewizor?</p>' +
          '<button type="button" class="en-tv-inny" data-tv="cast">Google TV / Android TV / Chromecast<small>np. Sony, Philips, TCL, Xiaomi, Hisense — od razu wybierzesz telewizor z listy</small></button>' +
          '<button type="button" class="en-tv-inny" data-tv="ekran">Samsung, LG i inne<small>pokażesz ekran telefonu na telewizorze</small></button>' +
          '<button type="button" class="en-tv-inny" data-tv="inny">Inny / nie wiem</button>';
      }
      var o = otworzOkno(html);
      [].forEach.call(o.querySelectorAll('[data-tv]'), function (b) {
        b.addEventListener('click', function () {
          var co = b.getAttribute('data-tv');
          if (co === 'cast') { if (castGotowy) { zamknijOkno(); castuj(); } else wyborAndroid('chrome'); }
          else if (co === 'ekran') { pamTv('en-tv-sposob', 'ekran'); wyborAndroid('ekran'); }
          else if (co === 'inny') wyborAndroid('inny');
          else if (co === 'pokaz-kod') wyborKod();
        });
      });
    };
    var wybor = function () { if (iosTv) wyborIphone(); else wyborAndroid(); };

    // okienko z kodem z telewizora + Chromecast / AirPlay, jeśli ten telefon je ma
    var wyborKod = function (blad, kodWpisany) {
      var html = '<h4>Rozruch na telewizorze 📺</h4>' +
        (blad ? '<p class="en-tv-blad">' + blad + '</p>' : '') +
        '<p>Na telewizorze otwórz w przeglądarce <b>' + ADRES_TV + '</b> — pokaże się kod. Wpisz go tutaj:</p>' +
        '<div class="en-tv-kod"><input type="text" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" placeholder="0000" aria-label="Kod z telewizora"><button type="button" data-tv="kod">Wyślij</button></div>' +
        '<p style="font-size:13px;color:#6b5548">Telefon zapamięta telewizor — następnym razem wystarczy jedno kliknięcie.</p>';
      var inne = '';
      if (castGotowy) inne += '<button type="button" class="en-tv-inny" data-tv="cast">Chromecast / Google TV<small>telewizor z Chromecastem w tym samym Wi-Fi</small></button>';
      if (iosTv && airplayJest !== false) inne += '<button type="button" class="en-tv-inny" data-tv="airplay">AirPlay<small>Apple TV i telewizory z AirPlay (np. Samsung, LG)</small></button>';
      if (inne) html += '<p class="en-tv-albo">albo</p>' + inne;
      var o = otworzOkno(html), pole = o.querySelector('input');
      if (kodWpisany) pole.value = kodWpisany;
      var wyslij = function () {
        var k = pole.value.replace(/\D/g, '');
        if (k.length !== 4) { pole.focus(); return; }
        wyslijKod(k, true);
      };
      pole.addEventListener('keydown', function (e) { if (e.key === 'Enter') wyslij(); });
      o.querySelector('[data-tv="kod"]').addEventListener('click', wyslij);
      var bc = o.querySelector('[data-tv="cast"]'); if (bc) bc.addEventListener('click', function () { zamknijOkno(); castuj(); });
      var ba = o.querySelector('[data-tv="airplay"]'); if (ba) ba.addEventListener('click', function () { zamknijOkno(); airplay(); });
    };

    var klik = function () {
      if (!wideo || !plikMp4(wideo)) { wyborKod('Ten film nie daje się wysłać na telewizor.'); return; }
      if (graKod) { doTv(graKod, 'stop').then(stanSpoczynek, stanSpoczynek); return; }
      var ctx = castGotowy && cast.framework.CastContext.getInstance();
      if (ctx && ctx.getCurrentSession()) { ctx.endCurrentSession(true); return; }
      var sp = pamTv('en-tv-sposob'), kod = pamTv('en-tv-kod');
      if (sp === 'kod' && kod) wyslijKod(kod);
      else if (sp === 'cast' && castGotowy) castuj();
      else if (sp === 'airplay' && iosTv) {
        if (airplayJest === false) wyborIphone('google', 'iPhone nie widzi teraz telewizora. Sprawdź, czy AirScreen jest włączony na telewizorze i czy oba są w tym samym Wi-Fi.');
        else airplay();
      }
      // Android / komputer: Chromecast łączy się sam — od razu lista telewizorów; pytanie tylko, gdy telefon żadnego nie widzi
      else if (!iosTv && castGotowy && cast.framework.CastContext.getInstance().getCastState() !== cast.framework.CastState.NO_DEVICES_AVAILABLE) castuj();
      else if (sp === 'ekran' && !iosTv) wyborAndroid('ekran');
      else if (!iosTv && castGotowy) wyborAndroid(null, 'Telefon nie widzi teraz telewizora z Chromecastem. Sprawdź, czy telefon i telewizor są w tym samym Wi-Fi, albo wybierz inny sposób:');
      else wybor();
    };

    var wstaw = function (v) {
      if (document.querySelector('.en-tv')) return;
      wideo = v;
      // serduszko „Dodaj do ulubionych” dochodzi chwilę później — poczekaj na nie do ~3 s
      if (!document.querySelector('.en-serce') && (wstaw.proby = (wstaw.proby || 0) + 1) < 10) { setTimeout(function () { wstaw(v); }, 300); return; }
      var b = document.createElement('div'); b.className = 'en-tv';
      b.innerHTML = '<button type="button" class="en-tv__b">📺 Na telewizor</button><span class="en-tv__s"></span>';
      // obok „Dodaj do ulubionych” (nad „Oznacz jako ukończone”); bez nich — pod odtwarzaczem
      var serce = document.querySelector('.en-serce'), mac = document.querySelector('.mark-as-complete');
      var gracz = v.container && v.container.closest('.player');
      if (serce) {
        var rzad = document.createElement('div'); rzad.className = 'en-tv-rzad';
        serce.parentNode.insertBefore(rzad, serce); rzad.appendChild(serce); rzad.appendChild(b);
        b.classList.add('en-tv--obok');
        rzad.appendChild(b.querySelector('.en-tv__s')); // napis pod oboma przyciskami, na całą szerokość
      }
      else if (mac) mac.insertBefore(b, mac.firstChild);
      else if (gracz && gracz.parentNode) gracz.parentNode.insertBefore(b, gracz.nextSibling);
      else return;
      przycisk = b.querySelector('.en-tv__b'); status = b.querySelector('.en-tv__s') || b.parentNode.querySelector('.en-tv__s');
      przycisk.addEventListener('click', klik);
      status.addEventListener('click', function (e) {
        var a = e.target.closest('[data-tv]'); if (!a) return;
        e.preventDefault();
        var co = a.getAttribute('data-tv');
        if (co === 'zmien') wybor();
        else if ((co === 'pauza' || co === 'wznow') && graKod) doTv(graKod, co);
      });
      if (iosTv) {
        var el0 = v.container.querySelector('video');
        if (el0 && window.WebKitPlaybackTargetAvailabilityEvent) {
          el0.addEventListener('webkitplaybacktargetavailabilitychanged', function (e) { airplayJest = e.availability === 'available'; });
        }
      }
      stanSpoczynek();
    };

    if (chromeTv) {
      window.__onGCastApiAvailable = function (ok) {
        if (!ok) return;
        cast.framework.CastContext.getInstance().setOptions({
          receiverApplicationId: chrome.cast.media.DEFAULT_MEDIA_RECEIVER_APP_ID,
          autoJoinPolicy: chrome.cast.AutoJoinPolicy.ORIGIN_SCOPED
        });
        castGotowy = true;
        podepnijCast();
      };
      var sc = document.createElement('script');
      sc.src = 'https://www.gstatic.com/cv/js/sender/v1/cast_sender.js?loadCastFramework=1';
      head.appendChild(sc);
    }
    window._wq = window._wq || [];
    window._wq.push({ id: '_all', onReady: wstaw });

    // Lekcje z filmem z YouTube (np. dodatkowe lekcje w Rozruchach, Daria 22.11): ten sam przycisk „📺 Na telewizor”,
    // ale film otwiera się w aplikacji YouTube, która sama wysyła go na telewizor (ikonka przesyłania).
    (function () {
      var proby = 0, t = setInterval(function () {
        if (document.querySelector('.en-tv')) { clearInterval(t); return; } // film z Kajabi — przycisk już jest
        var yt = document.querySelector('iframe[src*="youtube.com/embed/"], iframe[src*="youtube-nocookie.com/embed/"]');
        if (!yt) { if (++proby > 25) clearInterval(t); return; }
        if (!document.querySelector('.en-serce') && ++proby < 15) return; // poczekaj chwilę na serduszko
        clearInterval(t);
        var idYt = (yt.src.match(/embed\/([\w-]{6,})/) || [])[1];
        if (!idYt) return;
        var b = document.createElement('div'); b.className = 'en-tv';
        b.innerHTML = '<button type="button" class="en-tv__b">📺 Na telewizor</button>';
        var serce = document.querySelector('.en-serce'), mac = document.querySelector('.mark-as-complete');
        if (serce) {
          var rzad = document.createElement('div'); rzad.className = 'en-tv-rzad';
          serce.parentNode.insertBefore(rzad, serce); rzad.appendChild(serce); rzad.appendChild(b);
          b.classList.add('en-tv--obok');
        }
        else if (mac) mac.insertBefore(b, mac.firstChild);
        else yt.parentNode.insertBefore(b, yt.nextSibling);
        b.querySelector('button').addEventListener('click', function () {
          if (document.querySelector('.en-tv-tlo')) return;
          var tlo = document.createElement('div'); tlo.className = 'en-tv-tlo';
          tlo.innerHTML = '<div class="en-tv-okno" role="dialog" aria-label="Na telewizor"><h4>📺 Na telewizor</h4>' +
            '<p>Ten film jest na YouTube. Najprościej puścić go na telewizorze przez aplikację YouTube:</p>' +
            '<ol><li>Kliknij <b>„Otwórz w YouTube”</b>.</li>' +
            '<li>U góry filmu stuknij ikonkę <b>przesyłania</b> (ekranik z falkami).</li>' +
            '<li>Wybierz swój telewizor. Telefon i telewizor muszą być w tym samym Wi-Fi.</li></ol>' +
            '<p><a href="https://www.youtube.com/watch?v=' + idYt + '" target="_blank" rel="noopener" style="display:inline-block;border-radius:99px;background:#ffb81f;color:#3b2519;font-weight:800;font-size:16px;padding:12px 20px;text-decoration:none">Otwórz w YouTube</a></p>' +
            '<button type="button" class="en-tv-zamknij">Zamknij</button></div>';
          tlo.addEventListener('click', function (e) { if (e.target === tlo || e.target.closest('.en-tv-zamknij')) tlo.remove(); });
          document.body.appendChild(tlo);
        });
      }, 200);
    })();
  }

  // Lista lekcji obok filmu: najnowsze na górze, tak jak na stronach działów (Daria 22.11).
  // Kajabi układa ją od najstarszej — porządkujemy po numerze lekcji (nowsza = większy numer).
  // Bez zmian: programy/kursy krok po kroku (Ciało w Harmonii, Odbudowa Zdrowia, warsztat), Energy Dance i Wydarzenia.
  (function () {
    var m = location.pathname.match(/^\/products\/([^\/]+)\/categories\/(\d+)\/posts\/(\d+)/);
    if (!m) return;
    if (/^(cialo-w-harmonii|57f8c783-bb49-4706-b23d-b80f106d2c8e|uwolnij-swoj-oddech)/.test(m[1])) return;
    if (['2160781828', '2161080813', '2161080811', '2161080837', '2161080812', '2161080984', '2160718904'].indexOf(m[2]) > -1) return;
    var nr = function (a) { var r = (a.getAttribute('href') || '').match(/posts\/(\d+)/); return r ? +r[1] : 0; };
    var ustaw = function () {
      var lista = document.querySelector('.player__playlist .playlist__body');
      if (!lista || lista.getAttribute('data-en-od-najnowszej')) return !!lista;
      lista.setAttribute('data-en-od-najnowszej', '1');
      var lekcje = [].slice.call(lista.querySelectorAll(':scope > a.track[href*="/categories/' + m[2] + '/posts/"]'));
      if (lekcje.length < 2) return true;
      var dalej = [].slice.call(lista.children).filter(function (e) { return lekcje.indexOf(e) < 0; }); // np. „Następny moduł”
      lekcje.sort(function (a, b) { return nr(b) - nr(a); });
      lekcje.forEach(function (a, i) {
        lista.appendChild(a);
        var c = a.querySelector('.track__count'); if (c) c.textContent = ' ' + (i + 1) + ' ';
      });
      dalej.forEach(function (e) { lista.appendChild(e); });
      // „Następna lekcja” prowadzi do kolejnej na tej liście (czyli starszej)
      var ta = lekcje.map(nr).indexOf(+m[3]), nast = lekcje[ta + 1];
      [].forEach.call(document.querySelectorAll('a'), function (a) {
        if (!/Następna lekcja/.test(a.textContent) || !/\/posts\/\d+/.test(a.getAttribute('href') || '')) return;
        if (nast) a.setAttribute('href', nast.getAttribute('href')); else a.style.display = 'none';
      });
      return true;
    };
    if (!ustaw()) {
      var proby = 0, t = setInterval(function () { if (ustaw() || ++proby > 20) clearInterval(t); }, 250);
    }
  })();

  // dymek „Podpowiem Ci” / „Pomoc” — jeden plik dla całej Platformy
  if (!document.querySelector('script[src*="/app/dymek.js"]')) {
    var sd = document.createElement('script'); sd.src = BAZA + 'dymek.js'; sd.defer = true; head.appendChild(sd);
  }
  // Zgoda na maile (28.10): zapis do formularza Kajabi „Zgoda przy zakupie” robi przeglądarka członka (tu, na Platformie).
  // Używa go karta „📬 Bądźmy w kontakcie” na Mojej Energii oraz zgoda zaznaczona w koszyku EasyTools
  // (serwer zapamiętuje skrót e-maila, a przy pierwszym wejściu do Platformy zapisujemy tę osobę tutaj).
  var ZGODA_FORM = '/forms/2149767313', ZGODA_SERWER = 'https://energydaria.pl/home/podpowiedz/zgoda.php';
  window.enZapiszZgode = function (email, imie) {
    return fetch(ZGODA_FORM + '/embed.js', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (js) {
      var m = js.match(/authenticity_token\\?" value=\\?"([^"\\]+)/);
      if (!m) throw new Error('token');
      var f = new FormData();
      f.append('authenticity_token', m[1]); f.append('form_submission[name]', imie || 'Energia');
      f.append('form_submission[email]', email); f.append('kjb_visitor_time_zone', 'Europe/Warsaw');
      return fetch(ZGODA_FORM + '/form_submissions', { method: 'POST', body: f, credentials: 'same-origin' });
    }).then(function (r) { if (!r.ok) throw new Error('kajabi'); return true; });
  };
  window.enDaneKonta = function () {
    return fetch('/settings/account', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var d = new DOMParser().parseFromString(t, 'text/html');
      var e = d.querySelector('input[name="member[email]"]'), n = d.querySelector('input[name="member[name]"], input[name="member[first_name]"]');
      return { email: e && e.value ? e.value.trim() : '', imie: n && n.value ? n.value.trim().split(/\s+/)[0] : '' };
    });
  };
  (function () {
    var kto = (window.Kajabi || {}).currentSiteUser || {};
    var bylo = ''; try { bylo = localStorage.getItem('energia-zgoda') || ''; if (sessionStorage.getItem('energia-zgoda-spr')) return; sessionStorage.setItem('energia-zgoda-spr', '1'); } catch (e) {}
    if (!kto.type || kto.type === 'Guest' || bylo === 'tak' || !window.crypto || !crypto.subtle) return;
    window.enDaneKonta().then(function (k) {
      if (!k.email) return;
      return crypto.subtle.digest('SHA-256', new TextEncoder().encode(k.email.toLowerCase())).then(function (b) {
        var h = [].map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
        return fetch(ZGODA_SERWER + '?czy=' + h).then(function (r) { return r.json(); }).then(function (r) {
          if (!r.zgoda) return;
          return window.enZapiszZgode(k.email, k.imie).then(function () {
            try { localStorage.setItem('energia-zgoda', 'tak'); } catch (e) {}
            return fetch(ZGODA_SERWER + '?zrobione=' + h, { method: 'POST' });
          });
        });
      });
    }).catch(function () {});
  })();

  // strona startowa „Moja Energia” (/library): spotkania, Nowości, Energia w telefonie, kursy i programy
  if (/^\/library\/?$/.test(location.pathname) && !document.querySelector('script[src*="/app/start.js"]')) {
    var ss = document.createElement('script'); ss.src = BAZA + 'start.js?v=22'; ss.defer = true; head.appendChild(ss);
  }

  // „Moje ulubione” (Daria 27.10): zamiast paska w każdej sekcji — serduszko w menu i okienko z całą listą.
  // Lista to ta sama, co zapisuje serduszko przy lekcji (localStorage „energia-ulubione”, na tym urządzeniu).
  var stUl = document.createElement('style');
  stUl.textContent = '.en-ulubione{display:none!important}' +
    '.en-ul-tlo{position:fixed;inset:0;z-index:9996;background:rgba(59,37,25,.45);display:flex;align-items:center;justify-content:center;padding:20px;font-family:inherit}' +
    '.en-ul-okno{position:relative;width:100%;max-width:760px;max-height:82vh;overflow-y:auto;background:#fdfaf5;border-radius:24px;padding:24px;border-top:5px solid #ffb81f;color:#3b2519;box-shadow:0 20px 50px rgba(59,37,25,.3)}' +
    '.en-ul-okno h3{margin:0 0 4px;font-size:24px;color:#3b2519}.en-ul-okno p{margin:0 0 16px;color:#8b4899;font-size:15px}' +
    '.en-ul-zamknij{position:absolute;top:12px;right:14px;border:0;background:none;font-size:26px;line-height:1;color:#8b4899;cursor:pointer}' +
    '.en-ul-siatka{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px}' +
    '.en-ul-kafel{position:relative;display:block;border-radius:14px;overflow:hidden;background:#fff;text-decoration:none!important;color:#3b2519!important;box-shadow:0 4px 14px rgba(59,37,25,.08)}' +
    '.en-ul-kafel img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;background:#f4e8ff}' +
    '.en-ul-kafel div{padding:9px 11px 11px}.en-ul-kafel small{display:block;color:#8b4899;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.05em}' +
    '.en-ul-kafel b{display:block;font-size:14px;line-height:1.3;margin-top:3px}' +
    '.en-ul-usun{position:absolute;top:7px;right:7px;width:28px;height:28px;border:0;border-radius:50%;background:rgba(255,255,255,.92);color:#8b4899;font-size:16px;line-height:28px;padding:0;cursor:pointer}' +
    '@media(max-width:600px){.en-ul-tlo{align-items:flex-end;padding:0}.en-ul-okno{max-height:85vh;border-radius:24px 24px 0 0;padding:20px 16px calc(24px + env(safe-area-inset-bottom))}' +
    '.en-ul-siatka{grid-template-columns:1fr}.en-ul-kafel{display:flex;align-items:center}.en-ul-kafel img{width:112px;flex:0 0 112px}}';
  head.appendChild(stUl);
  function pokazUlubione() {
    if (document.querySelector('.en-ul-tlo')) return;
    var t = document.createElement('div'); t.className = 'en-ul-tlo';
    t.innerHTML = '<div class="en-ul-okno" role="dialog" aria-label="Moje ulubione"><button class="en-ul-zamknij" aria-label="Zamknij">×</button><h3>♡ Moje ulubione</h3><p></p><div class="en-ul-siatka"></div></div>';
    function rysuj() {
      var lista = []; try { lista = JSON.parse(localStorage.getItem('energia-ulubione')) || []; } catch (e) {}
      t.querySelector('p').textContent = lista.length ? 'Lekcje, do których lubisz wracać.' : 'Kliknij „Dodaj do ulubionych” przy lekcji, a trafi tutaj — Twoja własna playlista.';
      var siatka = t.querySelector('.en-ul-siatka'); siatka.innerHTML = '';
      lista.forEach(function (x) {
        var a = document.createElement('a'); a.className = 'en-ul-kafel'; a.href = x.u;
        a.innerHTML = '<img alt="" loading="lazy"><div><small></small><b></b></div><button type="button" class="en-ul-usun" aria-label="Usuń z ulubionych">×</button>';
        if (x.img) a.querySelector('img').src = x.img;
        a.querySelector('small').textContent = x.p || ''; a.querySelector('b').textContent = x.t || '';
        a.querySelector('.en-ul-usun').onclick = function (e) {
          e.preventDefault(); e.stopPropagation();
          try { localStorage.setItem('energia-ulubione', JSON.stringify(lista.filter(function (y) { return y.u !== x.u; }))); } catch (er) {}
          rysuj();
        };
        siatka.appendChild(a);
      });
    }
    rysuj();
    t.onclick = function (e) { if (e.target === t || e.target.className === 'en-ul-zamknij') t.remove(); };
    document.body.appendChild(t);
  }
  // pozycja „♡ Ulubione” w menu i w dolnym pasku to link z ?ulubione=1 — otwiera okienko zamiast przechodzić na stronę
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="ulubione=1"]');
    if (!a) return;
    e.preventDefault();
    // zamknij rozwinięte menu-hamburger, żeby okienko nie leżało na nim
    var ham = document.querySelector('.header-ham, .hamburger');
    if (ham && ham.offsetParent && a.closest('header, .header, [class*="header"]')) ham.click();
    pokazUlubione();
  }, true);
  if (/[?&]ulubione=1/.test(location.search)) setTimeout(pokazUlubione, 600);

  var param = new URLSearchParams(location.search).get('tryb-aplikacji');
  try { if (param === '1') sessionStorage.setItem('energia-app', '1'); if (param === '0') sessionStorage.removeItem('energia-app'); } catch (e) {}
  var podglad = false; try { podglad = sessionStorage.getItem('energia-app') === '1'; } catch (e) {}
  var zIkonki = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  if (!zIkonki && !podglad) { przyciskDodaj(); return; }
  var u = (window.Kajabi || {}).currentSiteUser || {};
  if (!u.type || u.type === 'Guest' || /\/login/.test(location.pathname)) return;

  var IKONY = {
    dom: '<path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/>',
    ruch: '<circle cx="12" cy="4.5" r="2"/><path d="M5 9l7 1 7-1M12 10v5l-4 6M12 15l4 6"/>',
    slonce: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    kalendarz: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    rozmowy: '<path d="M14.5 13.5H8L4 16.5V6a2 2 0 0 1 2-2h8.5a2 2 0 0 1 2 2v5.5a2 2 0 0 1-2 2z"/><path d="M19 9.5a2 2 0 0 1 1.5 2V21l-3.5-3h-5a2 2 0 0 1-1.8-1.2"/>', // dwa dymki rozmowy
    napisz: '<path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.2A8 8 0 1 1 20 12z"/>',
    joga: '<circle cx="12" cy="4.3" r="2.3"/><path d="M12 7.2v6.3M12 9.2c-2.6.8-4.4 2.6-5.3 5.3M12 9.2c2.6.8 4.4 2.6 5.3 5.3M3 18.6c2.6-2.8 6.8-3.2 9-1.2 2.2-2 6.4-1.6 9 1.2M4.5 20.2c4.8 1.4 10.2 1.4 15 0"/>', // ludzik w siadzie skrzyżnym
    serce: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/>'
  };
  var MENU = [
    { n: 'Moja Energia', u: '/library', i: 'dom', p: new RegExp('^/(library)?$') },
    // ikonki (Daria 27.10 wieczór): Rozruchy — słońce, Ruch i relaks — ludzik w siadzie skrzyżnym
    { n: 'Rozruchy', u: '/products/poranne-rozruchy', i: 'slonce', p: new RegExp('^/products/poranne-rozruchy') },
    { n: 'Ruch i relaks', u: '/products/energia-pelny-dostep', i: 'joga', p: new RegExp('^/products/(energia-pelny-dostep|cialo-w-harmonii)') },
    { n: 'Rozmowy', u: '/products/spotkania', i: 'rozmowy', p: new RegExp('^/products/spotkania') },
    { n: 'Ulubione', u: '/library?ulubione=1', i: 'serce' },
    { n: 'Napisz', u: '', i: 'napisz' }
  ];
  // na iPhonie strona wchodziła pod godzinę i baterię — jasny pasek pod nimi i odstęp od góry
  var vp = head.querySelector('meta[name="viewport"]');
  if (vp && !/viewport-fit/.test(vp.content)) vp.content += ',viewport-fit=cover';
  var css = 'html.en-app body{padding-bottom:calc(72px + env(safe-area-inset-bottom))!important;padding-top:calc(var(--en-gora) - 34px)!important}' +
    '.en-app-gora{position:fixed;top:0;left:0;right:0;height:calc(var(--en-gora) - 20px);background:#FDFAF5;z-index:9999}' +
    '.en-app-pasek{position:fixed;left:0;right:0;bottom:0;z-index:9994;display:flex;justify-content:space-around;align-items:stretch;' +
    'background:#fff;border-top:1px solid #f1e6da;box-shadow:0 -6px 20px rgba(59,37,25,.06);padding:0 4px env(safe-area-inset-bottom);font-family:inherit}' +
    '.en-app-pasek a{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;padding:8px 0;min-height:56px;color:#8a7468!important;text-decoration:none!important;font-size:11px;font-weight:700;line-height:1.1;-webkit-tap-highlight-color:transparent;touch-action:manipulation;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;border-radius:14px;transition:background .1s}' +
    '.en-app-pasek a:active,.en-app-pasek a.klik{background:#f6eefa;color:#8b4899!important}' +
    '.en-app-pasek svg,.en-app-pasek span{pointer-events:none}' +
    // po dotknięciu: cienki złoty pasek ładowania na górze, zanim otworzy się nowa strona
    '.en-app-laduje{position:fixed;top:var(--en-gora);left:0;height:3px;width:0;background:#ffb81f;z-index:10000;animation:enLad 2.5s ease-out forwards}' +
    '@keyframes enLad{to{width:85%}}' +
    '.en-app-pasek svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}' +
    '.en-app-pasek a.on{color:#8b4899!important}' +
    '.en-app-pasek a span:last-child{text-align:center;max-width:62px}' +
    '.en-app-pasek a.napisz span.k{display:flex;align-items:center;justify-content:center;width:34px;height:34px;margin-top:-6px;border-radius:50%;background:#ffb81f;color:#3b2519}' +
    '.en-app-pasek a.napisz svg{width:19px;height:19px}.en-app-pasek a.napisz{color:#3b2519!important}' +
    'html.en-app #en-dymek{bottom:calc(80px + env(safe-area-inset-bottom))!important}html.en-app #en-dymek .end-rzad{display:none!important}' +
    // okno dymka na telefonie: od paska u góry do dolnego paska (cały formularz mieści się i przewija w środku)
    '@media(max-width:600px){html.en-app #en-dymek .end-okno{top:calc(var(--en-gora) + 10px)!important;bottom:calc(82px + env(safe-area-inset-bottom))!important}}' +
    '@media(min-width:601px){html.en-app #en-dymek .end-okno{bottom:0!important}}' +
    'html.en-app a[href*="aplikacja=1"]{display:none!important}'; // w ikonce aplikacja już jest

  function start() {
    if (document.querySelector('.en-app-pasek')) return;
    // wysokość paska pod godziną i baterią: na iPhonie z ikonki env() bywa 0 i tekst wchodził pod zegar (Daria 27.10),
    // więc zapas wg wysokości ekranu (wyspa 59, notch 47, starsze 20)
    var gora = 'env(safe-area-inset-top)';
    if (zIkonki && /iPhone/.test(navigator.userAgent)) gora = 'max(env(safe-area-inset-top), ' + (screen.height >= 852 ? 54 : screen.height >= 812 ? 46 : 20) + 'px)';
    document.documentElement.style.setProperty('--en-gora', gora);
    document.documentElement.classList.add('en-app');
    var st = document.createElement('style'); st.textContent = css; head.appendChild(st);
    var pasek = document.createElement('nav'); pasek.className = 'en-app-pasek'; pasek.setAttribute('aria-label', 'Menu Energii');
    var sc = location.pathname.replace(/\/$/, '') || '/';
    MENU.forEach(function (m) {
      var a = document.createElement('a');
      a.href = m.u || '#';
      if (m.p && m.p.test(sc)) a.className = 'on';
      if (!m.u) a.className = 'napisz';
      var svg = '<svg viewBox="0 0 24 24" aria-hidden="true">' + IKONY[m.i] + '</svg>';
      a.innerHTML = (m.u ? svg : '<span class="k">' + svg + '</span>') + '<span>' + m.n + '</span>';
      if (m.u && !/ulubione=1/.test(m.u)) a.addEventListener('click', function () {
        a.classList.add('klik');
        if (!document.querySelector('.en-app-laduje')) { var l = document.createElement('div'); l.className = 'en-app-laduje'; document.body.appendChild(l); }
      });
      if (!m.u) a.onclick = function (e) {
        e.preventDefault();
        var k = document.querySelector('#en-dymek .end-kolko');
        if (k) k.click(); else location.href = 'mailto:kontakt@energydaria.pl';
      };
      pasek.appendChild(a);
    });
    document.body.appendChild(pasek);
    var pasekGora = document.createElement('div'); pasekGora.className = 'en-app-gora'; document.body.appendChild(pasekGora);
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
  window.addEventListener('pageshow', function () {
    var l = document.querySelector('.en-app-laduje'); if (l) l.remove();
    [].forEach.call(document.querySelectorAll('.en-app-pasek a.klik'), function (a) { a.classList.remove('klik'); });
  });

  // Przycisk „Dodaj na telefon” w Mojej Energii — tylko na telefonie, w zwykłej przeglądarce.
  // Android (Chrome): otwiera okienko instalacji. iPhone i reszta: krótka instrukcja, gdzie kliknąć.
  function przyciskDodaj() {
    var zdarzenie = null;
    window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); zdarzenie = e; });
    window.addEventListener('appinstalled', function () { try { localStorage.setItem('energia-dodaj', 'zainstalowana'); } catch (e) {} var k = document.querySelector('.en-dodaj'); if (k) k.remove(); });
    var telefon = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent));
    var ios = /iPhone|iPad|iPod/i.test(navigator.userAgent) || /Macintosh/.test(navigator.userAgent);
    // Android: instalację ma pewnie tylko Chrome; Samsung ma własną drogę, inne przeglądarki — przejście do Chrome
    var ua = navigator.userAgent;
    var samsung = /SamsungBrowser/i.test(ua);
    var chrome = /Chrome\//.test(ua) && !/SamsungBrowser|MiuiBrowser|XiaoMi|HuaweiBrowser|OPR\/|EdgA|YaBrowser|Firefox|FBAN|FBAV|Instagram|; wv\)/i.test(ua);
    var udostepnij = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#007aff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-4px"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/></svg>';
    var css = '.en-dodaj{display:flex;align-items:center;gap:10px;margin:0 0 14px;padding:8px 6px 8px 10px;border-radius:14px;background:#fff;box-shadow:0 4px 14px rgba(139,72,153,.10);color:#3b2519;font-family:inherit}' +
      '.en-dodaj img{width:30px;height:30px;border-radius:8px;flex:0 0 30px}.en-dodaj__t{flex:1;font-size:14px;font-weight:700;line-height:1.25}' +
      '.en-dodaj__b{flex:0 0 auto;border:0;border-radius:99px;background:#ffb81f;color:#3b2519;font-weight:800;font-size:14px;padding:8px 14px;cursor:pointer;font-family:inherit}' +
      '.en-dodaj__x{flex:0 0 auto;border:0;background:none;color:#8b4899;font-size:20px;cursor:pointer;padding:0 6px}' +
      '.en-dodaj-tlo{position:fixed;inset:0;z-index:9995;background:rgba(59,37,25,.45);display:flex;align-items:flex-end;justify-content:center}' +
      '.en-dodaj-okno{width:100%;max-width:480px;background:#fff;border-radius:22px 22px 0 0;padding:22px 22px calc(26px + env(safe-area-inset-bottom));color:#3b2519;font-family:inherit}' +
      ':is(html,#_#_) .en-dodaj-okno h4{color:#3b2519!important}.en-dodaj-okno h4{margin:0 0 12px;font-size:20px}.en-dodaj-okno ol{margin:0 0 16px;padding-left:22px;font-size:16px;line-height:1.6}.en-dodaj-okno p{font-size:13px;color:#8a7468;margin:0 0 14px}';
    var tresc = ios ?
      '<h4>Energia na Twoim iPhonie ☀️</h4><ol><li>Kliknij <b>Udostępnij</b> ' + udostepnij + ' na dole ekranu Safari.</li><li>Przewiń i wybierz <b>„Do ekranu początkowego”</b> (czasem: „Dodaj do ekranu głównego”).</li><li>Kliknij <b>„Dodaj”</b>.</li></ol><p>Nie widzisz przycisku Udostępnij? Otwórz energia.energydaria.pl w Safari. Za pierwszym razem zaloguj się w ikonce.</p>' :
      (chrome ?
      '<h4>Energia na Twoim telefonie ☀️</h4><ol><li>Kliknij <b>⋮</b> w prawym górnym rogu Chrome.</li><li>Wybierz <b>„Zainstaluj aplikację”</b> albo <b>„Dodaj do ekranu głównego”</b>.</li><li>Potwierdź <b>„Zainstaluj”</b> lub <b>„Dodaj”</b>.</li></ol>' :
      samsung ?
      '<h4>Energia na Twoim telefonie ☀️</h4><ol><li>Kliknij menu <b>≡</b> na dole ekranu.</li><li>Wybierz <b>„Dodaj stronę do”</b> → <b>„Ekran startowy”</b>.</li><li>Potwierdź <b>„Dodaj”</b>.</li></ol><p>Nie widzisz tej opcji? Otwórz Energię w Chrome — tam działa najlepiej.</p>' :
      '<h4>Energia na Twoim telefonie ☀️</h4><p style="font-size:15px;color:#3b2519">Ta przeglądarka nie dodaje ikonki. Otwórz Energię w <b>Chrome</b>:</p><ol><li>Kliknij <b>„Kopiuj adres”</b> poniżej.</li><li>Otwórz <b>Chrome</b>, wklej adres i zaloguj się.</li><li>Tam kliknij <b>„Dodaj na telefon”</b> albo menu <b>⋮</b> → <b>„Zainstaluj aplikację”</b>.</li></ol><button class="en-dodaj__b en-dodaj__kopiuj" style="margin:0 0 12px">Kopiuj adres</button>');
    function instrukcja() {
      var t = document.createElement('div'); t.className = 'en-dodaj-tlo';
      t.innerHTML = '<div class="en-dodaj-okno">' + tresc + '<button class="en-dodaj__b">Rozumiem</button></div>';
      t.onclick = function (e) { if (e.target === t || e.target.className === 'en-dodaj__b') t.remove(); };
      var kop = t.querySelector('.en-dodaj__kopiuj');
      if (kop) kop.onclick = function (e) {
        e.stopPropagation();
        var adres = 'https://energia.energydaria.pl/library';
        (navigator.clipboard ? navigator.clipboard.writeText(adres) : Promise.reject()).then(function () { kop.textContent = 'Skopiowane ✓'; })
          .catch(function () { kop.textContent = adres; });
      };
      document.body.appendChild(t);
    }
    function otworz() {
      if (zdarzenie) { var z = zdarzenie; zdarzenie = null; z.prompt(); return z.userChoice; }
      instrukcja(); return Promise.resolve({ outcome: 'instrukcja' });
    }
    var stCss = document.createElement('style'); stCss.textContent = css; head.appendChild(stCss);
    if (telefon) window.enNaTelefon = otworz;   // pozycja „Dodaj Energię na telefon” w wysuwanym Menu (31.12.2026)

    // Pozycja „📱 Aplikacja na telefon” w menu (link z ?aplikacja=1): otwiera instalację albo instrukcję.
    // Widoczna tylko na telefonie (na komputerze i w samej ikonce schowana).
    var stMenu = document.createElement('style');
    stMenu.textContent = telefon ? '' : 'a[href*="aplikacja=1"]{display:none!important}';
    head.appendChild(stMenu);
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href*="aplikacja=1"]');
      if (!a) return;
      e.preventDefault();
      // zamknij rozwinięte menu-hamburger, żeby instrukcja nie leżała na nim
      var ham = document.querySelector('.header-ham, .hamburger');
      if (ham && ham.offsetParent && a.closest('header, .header, [class*="header"]')) ham.click();
      otworz();
    }, true);
    if (/[?&]aplikacja=1/.test(location.search)) setTimeout(otworz, 600);

    if (!telefon && !/[?&]pokaz-dodaj=1/.test(location.search)) return;
    if (!/^\/library\/?$/.test(location.pathname)) return;
    var stan = null; try { stan = localStorage.getItem('energia-dodaj'); } catch (e) {}
    if (stan === 'zainstalowana' || (stan && +stan > Date.now())) return;
    function wstaw() {
      if (document.querySelector('.en-dodaj')) return true;
      // na samej górze, nad tytułem „Moja Energia” — na telefonie niżej łatwo ją przeoczyć
      var tytul = [].slice.call(document.querySelectorAll('h1, h2, h3')).filter(function (x) { return /Moja Energia|Moje programy/.test(x.textContent); })[0];
      var gdzie = (tytul && tytul.closest('.container')) || document.querySelector('.en-ulubione') || document.querySelector('header ~ * .container, .section .container, main .container');
      if (!gdzie) return false;
      var k = document.createElement('div'); k.className = 'en-dodaj';
      k.innerHTML = '<img src="' + BAZA + 'ikona-180.png" alt=""><span class="en-dodaj__t">Energia jak aplikacja w telefonie</span>' +
        '<button class="en-dodaj__b">Dodaj</button><button class="en-dodaj__x" aria-label="Schowaj">×</button>';
      // po kliknięciu „Dodaj” karta znika na stałe (dalej jest pozycja „Aplikacja na telefon” w menu)
      k.querySelector('.en-dodaj__b').onclick = function () {
        k.remove(); try { localStorage.setItem('energia-dodaj', 'zainstalowana'); } catch (e) {}
        otworz();
      };
      k.querySelector('.en-dodaj__x').onclick = function () { k.remove(); try { localStorage.setItem('energia-dodaj', 'zainstalowana'); } catch (e) {} }; // × chowa na stałe
      if (gdzie.classList.contains('en-ulubione')) gdzie.parentNode.insertBefore(k, gdzie); else gdzie.insertBefore(k, gdzie.firstChild);
      return true;
    }
    var proby = 0, t = setInterval(function () { if (wstaw() || ++proby > 25) clearInterval(t); }, 400);
  }
})();

/* Strona sprzedażowa Energii: nowe, nocne zrzuty aplikacji i ciemne tło pod nimi (21.12.2026) */
(function () {
  function zrzuty() {
    if (!document.querySelector('#edh .phone-s')) return;
    var st = document.createElement('style'); st.textContent = '#edh .phone-s,#edh .phone-s img,#edh .desk{background:#24102e!important}'; document.head.appendChild(st);
    [].forEach.call(document.querySelectorAll('#edh .phone-s img,#edh .desk-v img'), function (i) {
      i.src = i.src.replace('?v=2', '?v=3');
      if (/aplikacja-3/.test(i.src)) i.alt = 'Energia w telefonie: Moja Energia i intencja na dziś';
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', zrzuty); else zrzuty();
})();

/* >>> NOC — nocny wygląd Energii (21.12.2026). Wyłączenie: usuń ten blok; podgląd bez niego: ?noc=0. Intencje włącza NOC_INTENCJE. */
window.NOC_LOGO = (window.EN_BAZA || 'https://energydaria.pl/home/app/') + 'energia-noc.png';
window.NOC_INTENCJE = true;
/* Nocne niebo i gwiazdozbiory w aplikacji Energia. Noc.niebo(el), Noc.gwiazdozbior(el, 'droga'|'rozruch'|'siad') */
(function () {
  var spokojnie = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function mix(a, b, t) { return a + (b - a) * t; }
  function gladko(t) { return t * t * t * (t * (t * 6 - 15) + 10); }
  function gw(r) { return 'M0 ' + -r + 'Q0 0 ' + r + ' 0Q0 0 0 ' + r + 'Q0 0 ' + -r + ' 0Q0 0 0 ' + -r + 'Z'; }

  function niebo(el, swit, stoi) {                       // swit: gwiazdy cichną od dołu ku górze, bo wschodzi słońce
    var cv = document.createElement('canvas'), c = cv.getContext('2d'), g = [], w, h, t1 = performance.now();
    cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none'; cv.setAttribute('aria-hidden', 'true');
    el.insertBefore(cv, el.firstChild);
    function mierz() {
      var k = Math.min(2, devicePixelRatio || 1); w = el.clientWidth; h = el.clientHeight; cv.width = w * k; cv.height = h * k; c.setTransform(k, 0, 0, k, 0, 0);
      var n = Math.round(w * h / 4200); g = [];
      for (var i = 0; i < n; i++) g.push({ x: Math.random() * w, y: Math.pow(Math.random(), 1.4) * h, r: Math.random(), f: Math.random() * 6.3, v: .4 + Math.random() });
      rysuj(stoi || spokojnie ? 0 : performance.now());
    }
    function rysuj(t) {
      c.clearRect(0, 0, w, h);
      g.forEach(function (s, i) {
        var m = .55 + .45 * Math.sin(t / 1000 * s.v + s.f);
        if (swit) { var cisza = Math.min(1, Math.max(0, t - t1) / 14000), prog = mix(.5, .27, cisza); m *= Math.max(0, Math.min(1, (prog - s.y / h) / .16)) * mix(1, .7, cisza); }
        if (m < .02) return; c.globalAlpha = m; c.fillStyle = i % 5 ? '#fff8ea' : '#ffd982';
        if (s.r > .84) { c.save(); c.translate(s.x, s.y); c.fill(new Path2D(gw(3.5 + (s.r - .84) * 22))); c.restore(); }
        else { c.beginPath(); c.arc(s.x, s.y, .5 + s.r * .9, 0, 6.3); c.fill(); }
      });
      var k = (t % 13000) / 900;
      if (t && k < 1 && !swit) {
        var nr = Math.floor(t / 13000), q = gladko(k), x = w * (.05 + nr * .31 % .4) + w * .5 * q, y = h * (.05 + nr * .17 % .12) + w * .18 * q, o = 70 * Math.sin(Math.PI * k);
        var l = c.createLinearGradient(x, y, x - o, y - o * .36); l.addColorStop(0, '#fff8ea'); l.addColorStop(1, 'rgba(255,248,234,0)');
        c.globalAlpha = 1; c.strokeStyle = l; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x - o, y - o * .36); c.stroke();
      }
      c.globalAlpha = 1;
    }
    mierz(); if (window.ResizeObserver) new ResizeObserver(mierz).observe(el);
    var ost = 0;
    if (!spokojnie && !stoi) (function petla(t) { if (!document.hidden && (t || 0) - ost > 30) { ost = t; rysuj(t); } requestAnimationFrame(petla); })();
  }

  var K = ['H','N','C','P','LS','LE','LW','LF','RS','RE','RW','RF','LK','LA','LT','RK','RA','RT'];
  function poza(a) { var o = {}; K.forEach(function (k, i) { o[k] = [a[i * 2], a[i * 2 + 1]]; }); return o; }
  function lustro(p) { var o = {}; K.forEach(function (k) { var z = k.length > 1 ? (k[0] === 'L' ? 'R' : 'L') + k[1] : k; o[k] = [400 - p[z][0], p[z][1]]; }); return o; }
  var A = poza([222,226,194,240,164,288,150,360,180,254,214,318,262,322,280,314,174,260,202,330,252,336,272,334,262,258,258,364,292,374,246,268,240,368,274,380]);
  var B = poza([214,120,205,154,196,198,190,272,180,164,134,192,94,230,76,248,228,161,270,125,312,93,330,77,130,316,92,374,64,380,268,290,272,374,304,380]);
  var C = poza([200,82,200,120,200,166,200,238,172,130,124,98,88,52,76,30,228,130,276,98,312,52,324,30,170,308,146,374,120,381,230,308,254,374,280,381]);
  var S1 = poza([200,150,200,186,200,232,200,312,170,196,134,250,118,306,110,326,230,196,266,250,282,306,290,326,108,340,184,366,216,374,292,340,216,358,184,374]);
  var S2 = poza([200,146,200,184,200,230,200,312,170,190,138,136,172,84,192,62,230,190,262,136,228,84,208,62,108,340,184,366,216,374,292,340,216,358,184,374]);
  var UKLADY = { droga: [A, B, C, C, B], rozruch: [C, B, C, lustro(B)], siad: [S1, S2, S2, S1] };
  var LIN = ['H-N','N-C','C-P','N-LS','LS-LE','LE-LW','LW-LF','N-RS','RS-RE','RE-RW','RW-RF','LS-C','RS-C','P-LK','LK-LA','LA-LT','P-RK','RK-RA','RA-RT'];
  function gwiazdozbior(el, nazwa) {
    var U = UKLADY[nazwa] || UKLADY.droga, os = /^(H|N|C|P)$/;
    el.innerHTML = '<svg viewBox="40 ' + (nazwa === 'siad' ? 40 : 10) + ' 320 ' + (nazwa === 'siad' ? 350 : 385) + '" style="display:block;width:100%;height:100%;overflow:visible" aria-hidden="true">' +
      LIN.map(function (l) { var o = /^(H-N|N-C|C-P)$/.test(l); return '<line stroke-linecap="round" stroke="' + (o ? '#ffb81f' : '#e8c4ff') + '" stroke-width="' + (o ? 3.4 : 2.2) + '" opacity="' + (o ? 1 : .75) + '"/>'; }).join('') +
      '<circle r="21" fill="none" stroke="#e8c4ff" stroke-width="2.2"/>' +
      K.map(function (k, i) { return '<path d="' + gw(os.test(k) ? 16 : i % 3 ? 11 : 13) + '" fill="' + (os.test(k) ? '#ffd982' : '#fff8ea') + '"/>'; }).join('') + '</svg>';
    var li = el.querySelectorAll('line'), pt = el.querySelectorAll('path'), gl = el.querySelector('circle');
    function rysuj(p, q, l) {
      var o = {};
      K.forEach(function (k, i) { var luk = p === q ? 0 : Math.sin(Math.PI * l) * ((i * 7 % 5) - 2) * 3, x = mix(p[k][0], q[k][0], l) + luk, y = mix(p[k][1], q[k][1], l) - Math.abs(luk) * .5; o[k] = [x, y]; pt[i].setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')'); });
      LIN.forEach(function (n, i) { n = n.split('-'); var a = o[n[0]], b = o[n[1]]; li[i].setAttribute('x1', a[0]); li[i].setAttribute('y1', a[1]); li[i].setAttribute('x2', b[0]); li[i].setAttribute('y2', b[1]); });
      gl.setAttribute('cx', o.H[0]); gl.setAttribute('cy', o.H[1]);
    }
    if (spokojnie) { rysuj(nazwa === 'siad' ? S1 : C, nazwa === 'siad' ? S1 : C, 0); return; }
    var t0 = performance.now(), RUCH = 4200, POSTOJ = 1100;                       // tempo spokojnego oddechu
    (function petla(t) {
      if (el.offsetParent) { var c = Math.max(0, (t || t0) - t0) / (RUCH + POSTOJ), i = Math.floor(c), f = Math.min(1, (c - i) * (RUCH + POSTOJ) / RUCH); rysuj(U[i % U.length], U[(i + 1) % U.length], gladko(f)); }
      else t0 = performance.now();                                                 // po wejściu na zakładkę ruch zaczyna się od początku
      requestAnimationFrame(petla);
    })();
  }
  function slonce() {
    var d = '', p = '';
    for (var i = 0; i <= 90; i++) { var a = i / 90 * 2.6 * 2 * Math.PI - .4, q = 33 * (.06 + .94 * i / 90); d += (i ? 'L' : 'M') + (Math.cos(a) * q).toFixed(1) + ' ' + (Math.sin(a) * q).toFixed(1); }
    for (i = 0; i < 12; i++) { var l = [24, 14, 18][i % 3]; p += '<rect x="-4.6" y="' + (-62 - l) + '" width="9.2" height="' + l + '" rx="4" transform="rotate(' + i * 30 + ')"/>'; }
    return '<svg viewBox="-90 -90 180 180" style="display:block;width:100%;height:100%;overflow:visible" aria-hidden="true"><g class="noc-prom" fill="#ffb81f">' + p + '</g><circle r="49" fill="#ffb81f"/><path d="' + d + '" fill="none" stroke="#fff4dc" stroke-width="6.4" stroke-linecap="round"/></svg>';
  }
  var st = document.createElement('style');
  st.textContent = '.noc-scena{position:relative;height:246px;margin:6px auto 0}.noc-scena .noc-post{position:absolute;inset:0;z-index:1}' +
    '.noc-swit{background:linear-gradient(180deg,#24102e 0,#431f53 calc(var(--hor,390px)*.34),#7a3b88 calc(var(--hor,390px)*.62),#cf7f9f calc(var(--hor,390px)*.83),#ffb07c var(--hor,390px),#ffd08a calc(var(--hor,390px) + 115px),#ffe9c4 calc(var(--hor,390px) + 340px))}' +
    '.noc-scena.siad{height:206px}.noc-scena.rozruch{height:300px}.noc-scena.rozruch .noc-post{bottom:84px}.noc-hor{position:absolute;left:0;right:0;bottom:0;height:120px;overflow:hidden;opacity:.68}.noc-slonce{position:absolute;left:50%;bottom:-96px;width:200px;height:200px;margin-left:-100px;animation:noc-wschod 7s cubic-bezier(.2,.6,.3,1) both}' +
    '.noc-prom{animation:noc-obrot 140s linear infinite}@keyframes noc-obrot{to{transform:rotate(360deg)}}@keyframes noc-wschod{from{transform:translateY(110px);opacity:0}30%{opacity:1}}' +
    '@media(prefers-reduced-motion:reduce){.noc-slonce,.noc-prom{animation:none}}';
  document.head.appendChild(st);
  function scena(nazwa) {                                       // gotowy blok: postać (w Rozruchach ze słońcem za plecami)
    var d = document.createElement('div'); d.className = 'noc-scena ' + nazwa; d.setAttribute('aria-hidden', 'true');
    d.innerHTML = (nazwa === 'rozruch' ? '<div class="noc-hor"><div class="noc-slonce">' + slonce() + '</div></div>' : '') + '<div class="noc-post"></div>';
    gwiazdozbior(d.lastChild, nazwa); return d;
  }
  /* ---------- Intencja na dziś: dotykasz gwiazdy, zdanie zostaje do końca dnia ---------- */
  var INTENCJE = [                                              // 36 zdań zatwierdzonych przez Darię 21.12.2026
    "Dziś słucham swojego ciała.",
    "Moje ciało wie, czego potrzebuje. Daję mu dojść do głosu.",
    "Ruszam się tak, jak dziś czuję.",
    "Zauważam, gdzie trzymam napięcie, i kieruję tam oddech.",
    "Wracam do ciała, kiedy głowa pędzi.",
    "Traktuję swoje ciało z czułością.",
    "Puszczam to, co trzyma mnie w napięciu.",
    "Z każdym wydechem robi się we mnie więcej miejsca.",
    "Tam, gdzie stoję w miejscu, zaczynam od małego ruchu.",
    "Rozluźniam barki i szczękę. Reszta przychodzi za nimi.",
    "Pozwalam emocjom przepłynąć przez ciało.",
    "Oddaję ziemi to, co dziś za ciężkie.",
    "Ruszam się miękko i wraca do mnie energia życia.",
    "Energia jest wokół mnie. Biorę z niej tyle, ile potrzebuję.",
    "Budzę ciało, a za nim budzi się dzień.",
    "Mam w sobie więcej siły, niż myślę.",
    "Buduję siłę spokojnie, dzień po dniu.",
    "Idę dziś za tym, co dodaje mi energii.",
    "Wybieram balans: działam i odpoczywam.",
    "Oddycham spokojnie i daję sobie czas.",
    "Mój spokój zaczyna się od jednego oddechu.",
    "Odpoczynek też jest częścią drogi.",
    "Robię dziś jedną rzecz naraz.",
    "W ciszy słyszę swoje odpowiedzi.",
    "Jestem po swojej stronie.",
    "Przyjmuję siebie w miejscu, w którym dziś jestem.",
    "Robię dziś jedną rzecz tylko dla siebie.",
    "Mówię „tak” temu, co mi służy.",
    "Mam prawo do swojego tempa i swojego zdania.",
    "Mówię dziś do siebie jak do kogoś, kogo kocham.",
    "Ufam swojej drodze, krok po kroku.",
    "Mały ruch dziś otwiera dużą zmianę.",
    "Wzrastam z tego miejsca, w którym jestem.",
    "Zostawiam miejsce na to, co nowe.",
    "Pozwalam sobie na radość.",
    "Tańczę dziś choć przez jedną piosenkę.",
    // rozwojowe, zatwierdzone 28.12.2026
    "Wiem, dokąd idę, nawet gdy widzę tylko najbliższy krok.",
    "Pytam dziś siebie: po co mi to jest?",
    "Wybieram to, co naprawdę moje.",
    "Skupiam się na jednej rzeczy, która ma dziś znaczenie.",
    "Kiedy coś stoi, to czas na wzrost.",
    "Pozwalam sobie zmienić zdanie, gdy zmienia się moja droga.",
    "Pokazuję światu to, co we mnie najlepsze.",
    "Robię krok, nawet jeśli czuję niepewność.",
    "To, co mam w sobie, wystarczy, żeby zacząć.",
    "Moja wrażliwość jest moją siłą.",
    "Doceniam to, co już za mną.",
    "Mój głos jest ważny.",
    "Za moją myślą idzie dziś działanie.",
    "Zaczynam teraz, z tym, co mam.",
    "Staję się osobą, która robi to, co postanowiła.",
    "Kończę dziś jedną rzecz, która na mnie czeka.",
    "Daję sobie czas, żeby dojrzeć do zmiany.",
    "Uczę się z tego, co się nie udało, i idę dalej.",
    "Zauważam myśl, która mnie hamuje, i wybieram nową.",
    "Dotrzymuję słowa, które daję sobie.",
    "Moje granice chronią moją energię.",
    "Odkładam porównania i patrzę na swoją drogę.",
    "To, co czuję, jest dla mnie ważną wskazówką.",
    "Moja przeszłość jest częścią drogi, a kierunek wybieram dziś.",
    "Otwieram się na dobro, które do mnie przychodzi.",
    "Przyjmuję tak samo swobodnie, jak daję.",
    "Moja praca ma wartość i ja o tym wiem.",
    "Dostrzegam dziś trzy rzeczy, za które czuję wdzięczność.",
    "Jest dla mnie miejsce i jest dla mnie czas.",
    "Pozwalam, żeby życie mnie dziś dobrze zaskoczyło.",
    "Otaczam się ludźmi, przy których rosnę.",
    "Proszę o wsparcie, kiedy go potrzebuję.",
    "Słucham dziś drugiej osoby z pełną uwagą.",
    "Mówię dziś komuś dobre słowo.",
    "Mówię wprost o tym, czego potrzebuję.",
    "Cieszę się z cudzego sukcesu i robię miejsce na swój."
  ];
  var st2 = document.createElement('style');
  st2.textContent = '.noc-int{position:relative;min-height:112px;margin:2px 0 18px;text-align:center;color:#fff8ea}.noc-int p{margin:0!important}' +
    '.noc-int .los p{font-size:15px;font-weight:700;color:#e8c4ff!important}.noc-int .gwiazdy{display:flex;justify-content:center;gap:6px;margin-top:4px}' +
    '.noc-int button{font:inherit;border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent}.noc-int button:focus-visible{outline:3px solid #ffb81f;outline-offset:-3px;border-radius:14px}' +
    '.noc-int .gwiazdy button{width:54px;height:58px;padding:0;transition:transform .9s cubic-bezier(.2,.7,.3,1),opacity .6s}.noc-int .gwiazdy svg{display:block;width:100%;height:100%;animation:noc-mig 3.4s ease-in-out infinite}' +
    '.noc-int .gwiazdy button:nth-child(2n){transform:translateY(9px)}.noc-int .gwiazdy button:nth-child(2n) svg{animation-delay:-1.3s}.noc-int .gwiazdy button:nth-child(3n) svg{animation-delay:-2.2s}' +
    '.noc-int.wybrana .gwiazdy button{opacity:0}.noc-int.wybrana .gwiazdy button.ta{opacity:1;transform:translate(var(--dx),-14px) scale(1.7) rotate(90deg)}' +
    '.noc-int .zdanie{padding:0 6px}.noc-int .zdanie svg{display:block;width:26px;height:26px;margin:0 auto 4px}.noc-int .zdanie p{font:500 24px/1.32 Lora,Georgia,serif;color:#ffd982!important;text-wrap:balance}' +
    '.noc-int .zdanie button{margin-top:6px;padding:10px 14px;font-size:13px;font-weight:700;color:#d9c5e4}.noc-int .zdanie{animation:noc-wej 1.2s ease-out both}' +
    '@keyframes noc-mig{50%{transform:scale(.78);opacity:.7}}@keyframes noc-wej{from{opacity:0;transform:translateY(8px)}}' +
    '@media(prefers-reduced-motion:reduce){.noc-int *{animation:none!important;transition:none!important}}';
  document.head.appendChild(st2);
  function intencja(podglad) {
    var d = document.createElement('div'); d.className = 'noc-int';
    var dzis = new Date().toLocaleDateString('sv'), KL = 'energia-intencja', zap = {};
    try { zap = JSON.parse(localStorage.getItem(KL)) || {}; } catch (e) {}
    var gwiazda = function (r) { return '<svg viewBox="-28 -28 56 56" aria-hidden="true"><path d="' + gw(r) + '" fill="#ffd982"/></svg>'; };
    function pokaz(t) {
      d.classList.remove('wybrana'); d.innerHTML = '<div class="zdanie" role="status">' + gwiazda(26) + '<p></p>' + (podglad ? '<button type="button">Losuj ponownie</button>' : '') + '</div>';
      d.querySelector('p').textContent = t; if (podglad) d.querySelector('button').onclick = losuj;
    }
    function losuj() {
      d.innerHTML = '<div class="los"><p>Wylosuj intencję na dziś</p><div class="gwiazdy">' + [1, 2, 3, 4, 5].map(function (i) { return '<button type="button" aria-label="Gwiazda ' + i + '">' + gwiazda([19, 23, 26, 21, 24][i - 1]) + '</button>'; }).join('') + '</div></div>';
      [].forEach.call(d.querySelectorAll('button'), function (b, i) {
        b.onclick = function () {
          if (d.classList.contains('wybrana')) return;
          var inne = INTENCJE.filter(function (x) { return x !== zap.t; }), t = inne[Math.floor(Math.random() * inne.length)];
          zap = { d: dzis, t: t }; try { localStorage.setItem(KL, JSON.stringify(zap)); } catch (e) {}
          b.style.setProperty('--dx', (2 - i) * 60 + 'px'); b.className = 'ta'; d.classList.add('wybrana');
          setTimeout(function () { pokaz(t); }, spokojnie ? 0 : 1000);
        };
      });
    }
    if (zap.d === dzis && zap.t && !podglad) pokaz(zap.t); else losuj();
    return d;
  }
  window.Noc = { niebo: niebo, gwiazdozbior: gwiazdozbior, scena: scena, intencja: intencja };
})();
/* Nakładka na prawdziwą Energię w Kajabi: noc wszędzie, wschód słońca w Porannych Rozruchach. Wymaga noc.js. */
(function () {
  var s = location.pathname.replace(/\/$/, ''), swit = /poranne-rozruchy$/.test(s);
  if (!/^\/(library|products\/)/.test(s) || /live_rooms/.test(s) || /[?&]noc=0/.test(location.search) || document.querySelector('.noc-niebo')) return;     // tylko po zalogowaniu; logowanie, oferty i strona sprzedażowa bez zmian
  var d = document, H = d.documentElement; H.classList.add('noc', swit ? 'noc-r' : 'noc-n');
  if (/^\/library$|energia-pelny-dostep$/.test(s)) H.classList.add('noc-k');
  var K = ':is(.en-spot,.en-nowosci,.en-app-karta,.en-wroc,.en-kp__k,.syllabus__item,.en-prezent,.en-ulubione,.en-zgoda)';
  var st = d.createElement('style');
  st.textContent = 'html.noc{background:#24102e}html.noc body{background:none!important;position:relative}' +
    'html.noc-n{background:#34174a linear-gradient(180deg,#24102e,#34174a 50%,#5a2a6b) fixed}html.noc-r{background:#ffe9c4}' +
    ':is(html.noc,#_) :is(.container--main,.header,header.header,.section,.section-wrap,.section__overlay){background:none!important;box-shadow:none!important;border-color:transparent!important}' +
    ':is(html.noc,#_) .header{border:0!important;border-image:none!important}:is(html.noc,#_) .header::after,:is(html.noc,#_) .header::before{display:none!important}' +
    '.noc-niebo{position:fixed;inset:0;z-index:-1;pointer-events:none}html.noc-r .noc-niebo{position:absolute;bottom:auto;height:calc(var(--hor,390px) + 340px)}' +
    ':is(.en-ul-okno,.en-dodaj-okno,.en-tv-okno,#en-dymek) :is(h3,h4,p){color:#3b2519!important}' +
    ':is(html.noc,#_) :is(.hamburger__slice,.header-ham>span){background:#fdfaf5!important}:is(html.noc,#_) .header :is(svg,i){color:#fdfaf5!important}' +
    ':is(html.noc-k,#_) :is(h1,h2,h3,h4,.en-group,.products__title,.products__subtitle,.panel__title,.syllabus__heading,.syllabus__heading *,.section p,.section h3 *){color:#fff8ea!important;opacity:1!important}' +
    ':is(html.noc-k,#_) ' + K + '{background:#452058!important;border-color:#5a2c69!important;box-shadow:none!important}' +
    ':is(html.noc-k,#_) ' + K + ' *:not(img){color:#fdfaf5!important;opacity:1}:is(html.noc-k,#_) ' + K + ' :is(small,.syllabus__text){color:#dfcdea!important}' +
    ':is(html.noc-k,#_) .en-nowosci__kafel{background:#5a2c69!important}:is(html.noc-k,#_) .en-spot__b,:is(html.noc-k,#_) .en-nowe{background:#ffb81f!important;color:#3b2519!important}' +
    ':is(html.noc-k,#_) .en-spot__wiecej,:is(html.noc-k,#_) .en-spot__wiecej *{color:#ffd982!important}' +
    ':is(html.noc-k,#_) .en-skroty a{border-top:0!important;box-shadow:none!important;background:#e8c4ff!important}:is(html.noc-k,#_) .en-skroty a:first-child{background:#ffb81f!important}:is(html.noc-k,#_) .en-skroty a *{color:#3b2519!important}' +
    ':is(html.noc-r,#_) .en-rozr{position:relative;z-index:2}:is(html.noc-r,#_) .en-rozr .nagrania{background:#f4e8ff!important}:is(html.noc-r,#_) .en-r4{background:#fffaf1!important}' +
    ':is(html.noc,#_) .en-app-gora{background:#24102e!important}:is(html.noc,#_) .en-app-pasek{background:#24102e!important;border-color:#4d2560!important;box-shadow:none!important}' +
    ':is(html.noc,#_) .en-app-pasek a{color:#d9c5e4!important}:is(html.noc,#_) .en-app-pasek a.on{color:#ffb81f!important}:is(html.noc,#_) .en-app-pasek a.napisz{color:#fdfaf5!important}:is(html.noc,#_) .en-app-pasek :is(a:active,a.klik){background:#452058!important}';
  st.textContent += ':is(html.noc,#_) .header__content{border-image:none!important;border-color:transparent!important}';
  st.textContent += ':is(html.noc,#_) .en-gora-rzad{grid-template-columns:minmax(0,1fr)!important}:is(html.noc,#_) .en-gora-rzad>*{max-width:100%!important;min-width:0!important;box-sizing:border-box}:is(html.noc-k,#_) .section.products{padding-top:14px!important}:is(html.noc-k,#_) .en-spot__b *{color:#3b2519!important}:is(html.noc-k,#_) .en-kp__k .btn{color:#3b2519!important}';
  st.textContent += ':is(html.noc-k,#_) :is(.en-spot__b,.en-nowe,#_),:is(html.noc-k,#_) :is(.en-spot__b,#_) *{background-color:#ffb81f!important;color:#3b2519!important}:is(html.noc-k,#_) .footer{background:#24102e!important;border-color:#4d2560!important}:is(html.noc-k,#_) .footer *{color:#d9c5e4!important}';
  st.textContent += '@media(min-width:768px){:is(html.noc,#_) .track__count.active{color:#ffb81f!important}}';
  // karta „Bądźmy w kontakcie”: przyciski i pole e-mail czytelne na nocnym tle
  st.textContent += ':is(html.noc-k,#_) :is(.en-zgoda__tak,.en-zgoda input,#_):not(img){color:#3b2519!important}:is(html.noc-k,#_) .en-zgoda input{background:#fff!important}:is(html.noc-k,#_) :is(.en-zgoda__nie,#_):not(img){color:#e8c4ff!important}:is(html.noc-k,#_) .en-zgoda :is(small,#_):not(img){color:#ffd982!important}';
  d.head.appendChild(st);
  st.textContent += ':is(html.noc-k,html.noc-r) :is(.syllabus,.panel.syllabus){background:none!important;box-shadow:none!important;border-color:transparent!important}';
  st.textContent += ':is(html.noc,#_) .breadcrumbs,:is(html.noc,#_) .breadcrumbs *{color:#e8dcf0!important;opacity:1!important}' +
    ':is(html.noc,#_) .hero-background{background:none!important}:is(html.noc,#_) .section--hero :is(h1,h2,p,span){color:#fff8ea!important}' +
    ':is(html.noc,#_) :is(.header,header) a:not(.btn){color:#fdfaf5!important}:is(html.noc,#_) :is(.header,header) :is(.dropdown__menu,.header__content--mobile,.dropdown-menu,.user__menu){background-color:#38194a!important;border-color:#5a2c69!important}' +
    ':is(html.noc,#_) :is(.dropdown__trigger,.dropdown__item,.link-list__link){color:#fdfaf5!important}';
  var n = d.createElement('div'); n.className = 'noc-niebo' + (swit ? ' noc-swit' : ''); d.body.insertBefore(n, d.body.firstChild); Noc.niebo(n, swit, /\/posts\//.test(s));           // w lekcji gwiazdy stoją (spokój przy filmie, mniej baterii)
  // elementy Energii dochodzą chwilę po wczytaniu strony — czekamy na nie do 15 s
  function postac() {
    if (d.querySelector('.noc-scena')) return true;
    var naStart = /library$/.test(s), cel = d.querySelector(swit ? '.en-rozr' : naStart ? '.products__title' : '.panel.syllabus.en-home');
    if (!cel) return false;
    cel.parentNode.insertBefore(Noc.scena(swit ? 'rozruch' : naStart ? 'siad' : 'droga'), cel);
    if (swit) {                                                 // horyzont dokładnie tam, gdzie stoi słońce (telefon i komputer)
      var hor = function () { var b = d.querySelector('.noc-scena').getBoundingClientRect(); H.style.setProperty('--hor', Math.round(b.bottom + scrollY) + 'px'); };
      hor(); if (window.ResizeObserver) new ResizeObserver(hor).observe(d.body);
    }
    if (naStart && window.NOC_INTENCJE) {                       // intencja stoi pod podpisem „Co nowego…”, który dochodzi ze start.js; po 6 s bez niego — pod tytułem
      var razy = 0, wstawInt = function () {
        var pod = d.querySelector('.en-start-pod') || (razy++ > 100 ? cel : null);
        if (pod) pod.insertAdjacentElement('afterend', Noc.intencja(window.NOC_PODGLAD)); else setTimeout(wstawInt, 60);
      };
      wstawInt();
    }
    return true;
  }
  if (/library$|poranne-rozruchy$|energia-pelny-dostep$/.test(s) && !postac()) { var ile = 0, czeka = setInterval(function () { if (postac() || ++ile > 250) clearInterval(czeka); }, 60); }
  var kolor = d.querySelector('meta[name="theme-color"]'); if (kolor) kolor.content = '#24102e';
  if (window.NOC_LOGO) d.querySelectorAll('.header img').forEach(function (i) { if (i.closest('[class*=user],[class*=avatar],[class*=dropdown]')) return; i.removeAttribute('srcset'); i.src = window.NOC_LOGO; });

  // ——— Klik = natychmiastowa reakcja (21.12.2026) ———
  // Kajabi odpowiada po 0,3–0,8 s. Od razu po dotknięciu zapala się ikonka, treść przygasa i pulsuje gwiazda,
  // a nowa strona odsłania się dopiero ułożona (bez przesuwania). Niebo i dolny pasek zostają cały czas.
  var TR = ':is(main,#section-product_hero,.section--product)';
  st.textContent += 'html.noc ' + TR + '{transition:opacity .22s ease-out}html.noc-czeka ' + TR + '{opacity:0!important;transition:none}html.noc-idzie ' + TR + '{opacity:.22!important;transition:opacity .12s}' +
    '.noc-puls{position:fixed;left:50%;top:44%;width:54px;height:54px;margin:-27px;z-index:9993;opacity:0;pointer-events:none}html.noc-idzie .noc-puls,html.noc-czeka .noc-puls{animation:noc-puls 1.1s ease-in-out .12s infinite}' +
    '@keyframes noc-puls{0%,100%{opacity:.35;transform:scale(.7)}50%{opacity:1;transform:scale(1.1)}}' +
    'html.noc a{-webkit-tap-highlight-color:transparent;touch-action:manipulation}html.noc :is(.en-app-pasek a,.en-rozr a,.en-skroty a,.en-nowosci__kafel,.syllabus__item,.en-wroc,.en-r4__k,.en-rl__w,.en-kp__k,.btn):active{transform:scale(.97);transition:transform .08s}' +
    '@media(prefers-reduced-motion:reduce){html.noc-idzie .noc-puls,html.noc-czeka .noc-puls{animation:none;opacity:.9}}';
  var puls = d.createElement('div'); puls.className = 'noc-puls'; puls.setAttribute('aria-hidden', 'true');
  puls.innerHTML = '<svg viewBox="-28 -28 56 56" width="54" height="54"><path d="M0 -26Q0 0 26 0Q0 0 0 26Q0 0 -26 0Q0 0 0 -26Z" fill="#ffb81f"/></svg>'; d.body.appendChild(puls);
  d.addEventListener('touchstart', function () {}, { passive: true });                      // iPhone: bez tego nie działa :active
  if (/library$|poranne-rozruchy$|energia-pelny-dostep$/.test(s)) {
    H.classList.add('noc-czeka');
    var od = performance.now(), gotowe = function () {
      var ok = d.querySelector('.noc-scena') && (!/library$/.test(s) || !window.NOC_INTENCJE || d.querySelector('.noc-int'));
      if (ok || performance.now() - od > 1500) setTimeout(function () { H.classList.remove('noc-czeka'); }, 60); else setTimeout(gotowe, 30);
    };
    gotowe();
  }
  var cofnij;
  window.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (a.target && a.target !== '_self') || a.hasAttribute('download') || a.dataset.method || !/^https?:$/.test(a.protocol)) return;
    if (a.origin === location.origin && a.pathname === location.pathname && a.hash) return;   // skok w obrębie strony
    H.classList.add('noc-idzie'); clearTimeout(cofnij); cofnij = setTimeout(function () { H.classList.remove('noc-idzie'); }, 8000);
    if (a.closest('.en-app-pasek')) [].forEach.call(d.querySelectorAll('.en-app-pasek a'), function (x) { x.classList.toggle('on', x === a); });
  });
  var tuSciezka = d.querySelector('.en-app-pasek a.on');
  window.addEventListener('pageshow', function (e) {                                         // powrót „wstecz” — wszystko jak przed kliknięciem
    H.classList.remove('noc-idzie'); if (e.persisted) { H.classList.remove('noc-czeka'); [].forEach.call(d.querySelectorAll('.en-app-pasek a'), function (x) { x.classList.toggle('on', x === tuSciezka); }); }
  });
  // Chrome i Android: strony z menu pobierają się z wyprzedzeniem, gdy ktoś do nich sięga
  if (window.HTMLScriptElement && HTMLScriptElement.supports && HTMLScriptElement.supports('speculationrules')) {
    var sr = d.createElement('script'); sr.type = 'speculationrules';
    sr.textContent = JSON.stringify({ prefetch: [{ urls: ['/library', '/products/energia-pelny-dostep', '/products/poranne-rozruchy', '/products/spotkania'].filter(function (u) { return u !== s; }), eagerness: 'moderate' }] });
    d.head.appendChild(sr);
  }
})();
/* <<< NOC */
/* >>> MENU — czytelne menu, większe napisy i Oferta w Energii (30.12.2026). Wyłączenie: usuń ten blok; podgląd bez niego: ?menu=0. */
(function () {
  var d = document, H = d.documentElement, s = location.pathname.replace(/\/$/, '');
  var kto = (window.Kajabi || {}).currentSiteUser || {};
  // Społeczność znika z menu na wszystkich stronach (Daria 30.12)
  var st0 = d.createElement('style');
  st0.textContent = ':is(.header,header) a[href*="/communities/"]{display:none!important}#section-community_widget{display:none!important}';
  d.head.appendChild(st0);
  if (!kto.type || kto.type === 'Guest' || !/^\/(library|products\/)/.test(s) || /live_rooms|\/communities\//.test(s) || /[?&]menu=0/.test(location.search) || d.querySelector('.en-gm')) return;
  H.classList.add('en-menu');

  var IK = {
    dom: '<path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/>',
    slonce: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    joga: '<circle cx="12" cy="4.3" r="2.3"/><path d="M12 7.2v6.3M12 9.2c-2.6.8-4.4 2.6-5.3 5.3M12 9.2c2.6.8 4.4 2.6 5.3 5.3M3 18.6c2.6-2.8 6.8-3.2 9-1.2 2.2-2 6.4-1.6 9 1.2M4.5 20.2c4.8 1.4 10.2 1.4 15 0"/>',
    ruch: '<circle cx="13" cy="4" r="2.2"/><path d="M4.5 5.5l6 4 5-.5 4-4M12.5 9.3L11.5 14.5M11.5 14.5L6 16.5l-1.5 4.5M11.5 14.5l5 2 .5 5"/>',
    telefon: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.6"/><path d="M12 7.5v6M9 10.5h6M10.8 18.6h2.4"/>',
    mikrofon: '<rect x="8.8" y="2.5" width="6.4" height="11.5" rx="3.2"/><path d="M5.3 11.2a6.7 6.7 0 0 0 13.4 0M12 17.9v3.6M8.5 21.5h7"/>',
    serce: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/>',
    lupa: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20.5 20.5"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    torba: '<path d="M5 8h14l1 12.5H4zM8.5 10.5V7a3.5 3.5 0 0 1 7 0v3.5"/>',
    napisz: '<path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.2A8 8 0 1 1 20 12z"/>',
    konto: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c1-4 4-6 7.5-6s6.5 2 7.5 6"/>',
    wyjdz: '<path d="M14 4H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h8M10.5 12H20M16.5 8.5L20 12l-3.5 3.5"/>'
  };
  function ik(n) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + IK[n] + '</svg>'; }
  // Ruch i Relaks to jedna strona w Kajabi; Relaks prowadzi prosto do działu „Oddech i relaks”
  function relaks() { return /^\/products\/energia-pelny-dostep(\/categories\/(2160718901|2160894162)(\/|$)|$)/.test(s) && (/categories/.test(s) || location.hash === '#en-gr-oddech'); }
  var MIEJSCA = [
    { n: 'Moja Energia', k: 'Start', u: '/library', i: 'dom', p: /^\/library$/ },
    { n: 'Rozruchy', k: 'Rozruchy', u: '/products/poranne-rozruchy', i: 'slonce', p: /^\/products\/poranne-rozruchy/ },
    { n: 'Ruch', k: 'Ruch', u: '/products/energia-pelny-dostep', i: 'ruch', p: { test: function (x) { return /^\/products\/energia-pelny-dostep/.test(x) && !relaks(); } } },
    { n: 'Relaks', k: 'Relaks', u: '/products/energia-pelny-dostep#en-gr-oddech', i: 'joga', p: { test: function () { return relaks(); } } },
    { n: 'Rozmowy', k: 'Rozmowy', u: '/products/spotkania', i: 'mikrofon', p: /^\/products\/spotkania/ }
  ];

  var W = ':is(html.en-menu,#_) ', T = '@media(max-width:991px){', K = '@media(min-width:992px){';
  var CZC = 'font-family:"Nunito Sans",Nunito,system-ui,sans-serif!important;';
  var css =
    // stare menu Kajabi: zostaje samo logo, reszta z jednego menu wspólnego dla wszystkich stron
    W + ':is(.hamburger,.header-ham,.header-menu,.header__content--mobile,.header__block--menu,.header__block--user,.header__block--cta,.header__spacer){display:none!important}' +
    W + '.en-gm{display:none}' +
    K + W + ':is(.header .container,.header__container){display:flex!important;align-items:center;justify-content:space-between;max-width:1240px!important;width:100%!important;flex-wrap:nowrap!important}' +
      W + '.en-gm{display:flex;align-items:center;gap:4px;margin-left:auto}' +
      W + '.en-gm a,' + W + '.en-gm button{' + CZC + 'display:inline-flex;align-items:center;gap:8px;margin:0!important;padding:11px 15px!important;border:0;border-radius:99px;background:none;color:#fdfaf5!important;font-size:17px!important;font-weight:700!important;line-height:1.2!important;letter-spacing:0!important;white-space:nowrap;text-decoration:none!important;cursor:pointer;opacity:1!important}' +
      W + '.en-gm svg{width:21px;height:21px;flex:0 0 21px;color:inherit!important}' +
      W + '.en-gm :is(a,button):hover{background:rgba(232,196,255,.16)}' +
      W + ':is(.en-gm,#_) a.on{background:#452058;color:#ffd982!important}' +
      W + ':is(.en-gm,#_) .zl{background:#ffb81f;color:#3b2519!important;margin-left:8px!important}' + W + ':is(.en-gm,#_) .zl:hover{background:#ffc94f}' +
      W + '.en-app-pasek.en-dol,' + 'html.en-menu .en-app-pasek:not(.en-dol){display:none!important}' +
      'html.en-menu.en-app body{padding-bottom:0!important}html.en-menu.en-app #en-dymek .end-rzad{display:flex!important}html.en-menu.en-app #en-dymek{bottom:18px!important}}' +
    // telefon i tablet: dolny pasek, 5 miejsc, napisy w jednej linijce
    '.en-app-pasek:not(.en-dol){display:none!important}' +
    '.en-dol svg,.en-gm svg,.en-okno svg{fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}' +
    T + 'html.en-menu body{padding-bottom:calc(84px + env(safe-area-inset-bottom))!important}' +
      W + '.en-dol{position:fixed;left:0;right:0;bottom:0;z-index:9994;display:flex;justify-content:center;padding:4px 6px calc(4px + env(safe-area-inset-bottom));border-top:1px solid #5a2c69!important}' +
      W + '.en-dol a{' + CZC + 'margin:0!important;flex:1 1 0;max-width:120px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-width:0;min-height:62px;padding:6px 0!important;border-radius:16px;font-size:clamp(12px,3.2vw,14px)!important;font-weight:700!important;line-height:1.1!important;color:#eadcf2!important;text-decoration:none!important;-webkit-tap-highlight-color:transparent;touch-action:manipulation;user-select:none;-webkit-user-select:none}' +
      W + '.en-dol svg{width:28px;height:28px;pointer-events:none}' + W + '.en-dol a span{max-width:none!important}' +
      W + ':is(.en-dol,#_) a.on{color:#ffb81f!important;background:#452058!important}' +
      'html.en-menu #en-dymek .end-rzad{display:flex!important}html.en-menu #en-dymek{right:14px!important;bottom:calc(86px + env(safe-area-inset-bottom))!important}html.en-menu #en-dymek .end-napis{display:none!important}html.en-menu #en-dymek:has(.end-okno:not([hidden])) .end-rzad{display:none!important}' +
      'html.en-menu #en-dymek .end-okno{bottom:calc(96px + env(safe-area-inset-bottom))!important}}' +
    // okienka: Menu i Oferta
    '.en-okno-tlo{position:fixed;inset:0;z-index:9996;background:rgba(20,8,27,.66);display:flex;align-items:center;justify-content:center;padding:20px}' +
    W + '.en-okno{' + CZC + 'position:relative;box-sizing:border-box;width:100%;max-width:460px;max-height:86vh;overflow-y:auto;outline:none;background:#fdfaf5;border-radius:26px;padding:24px;color:#3b2519;-webkit-overflow-scrolling:touch}' +
    W + '.en-okno.szer{max-width:820px}' + W + '.en-okno *{box-sizing:border-box}' +
    W + '.en-okno h3{margin:0 48px 6px 0!important;font:600 27px/1.2 Lora,Georgia,serif!important;color:#3b2519!important}' +
    W + '.en-okno h4{margin:24px 0 10px!important;' + CZC + 'font-size:17px!important;font-weight:800!important;color:#8b4899!important}' +
    W + '.en-okno .pod{margin:0 0 6px!important;font-size:16px!important;line-height:1.45;color:#5b4639!important}' +
    W + '.en-okno__x{position:absolute;top:16px;right:16px;width:44px;height:44px;border:0;border-radius:50%;background:#f4e8ff;color:#5a2c69;font-size:26px;line-height:1;cursor:pointer}' +
    W + '.en-poz{display:flex;align-items:center;gap:16px;width:100%;margin:8px 0 0;padding:14px 16px;border:0;border-radius:18px;background:#fff;box-shadow:0 2px 10px rgba(59,37,25,.07);color:#3b2519!important;text-align:left;text-decoration:none!important;font:inherit;cursor:pointer}' +
    W + '.en-poz svg{width:28px;height:28px;flex:0 0 28px;color:#8b4899}' + W + '.en-poz b{display:block;font-size:18px;font-weight:800;line-height:1.25}' + W + '.en-poz small{display:block;margin-top:2px;font-size:15px;line-height:1.35;color:#6b5548}' +
    W + '.en-poz.zl{background:#ffb81f}' + W + '.en-poz.zl svg,' + W + '.en-poz.zl small{color:#3b2519}' +
    W + '.en-poz.maly{background:none;box-shadow:none;padding:11px 16px;margin:0}' + W + '.en-poz.maly b{font-size:16px;font-weight:700}' + W + '.en-poz.maly svg{width:24px;height:24px;flex-basis:28px}' +
    W + '.en-kreska{height:1px;margin:16px 0 8px;background:#eadff0}' +
    W + '.en-of{display:flex;align-items:center;gap:18px;margin:10px 0 0!important;padding:14px;border-radius:20px;background:#fff;box-shadow:0 2px 10px rgba(59,37,25,.07);color:#3b2519!important;text-decoration:none!important}' +
    W + '.en-of img{margin:0!important;width:176px;aspect-ratio:16/10;flex:0 0 176px;object-fit:cover;border-radius:13px;background:#f4e8ff}' +
    W + '.en-of__t{flex:1;min-width:0}' + W + '.en-of b{display:block;font-size:19px;font-weight:800;line-height:1.25}' + W + '.en-of small{display:block;margin-top:4px;font-size:16px;line-height:1.4;color:#5b4639}' +
    W + '.en-of__c{flex:0 0 auto;text-align:center}' + W + '.en-of__c strong{display:block;margin-bottom:7px;font-size:20px;font-weight:800;white-space:nowrap}' +
    W + '.en-of__c span{display:inline-block;padding:10px 20px;border-radius:99px;background:#ffb81f;font-size:16px;font-weight:800;white-space:nowrap}' + W + '.en-of__c em{display:inline-block;padding:9px 16px;border-radius:99px;background:#d8f3f4;font-size:15px;font-style:normal;font-weight:800;white-space:nowrap}' +
    '@media(max-width:640px){.en-okno-tlo{align-items:flex-end;padding:0}' + W + '.en-okno{max-width:none!important;max-height:88vh;border-radius:26px 26px 0 0;padding:22px 16px calc(24px + env(safe-area-inset-bottom))}' +
      W + '.en-of{flex-wrap:wrap;gap:12px 14px;align-items:flex-start}' + W + '.en-of img{width:104px;flex-basis:104px;aspect-ratio:1}' + W + '.en-of__t{flex:1 1 0}' + W + '.en-of__c{flex:1 0 100%;display:flex;align-items:center;justify-content:space-between}' + W + '.en-of__c strong{margin:0}}' +
    // okno „Napisz do mnie”: większe napisy, widoczny nagłówek
    W + '#en-dymek .end-okno h4{font-size:22px!important;color:#3b2519!important}' + W + '#en-dymek .end-okno :is(p,textarea,input){font-size:16px!important}' + W + '#en-dymek .end-okno label{font-size:16px!important}' +
    W + '#en-dymek .end-tematy span{font-size:15px!important;padding:8px 13px!important}' + W + '#en-dymek .end-zakl button{font-size:14px!important;padding:9px 8px!important}' + W + '#en-dymek ::placeholder{color:#7d6a5e!important;opacity:1}' + W + '#en-dymek .end-maly{font-size:14px!important}' +
    // wyraźny powrót w działach i lekcjach
    W + '.en-wroc--nagr{display:none!important}' + W + '.en-cofnij{' + CZC + 'display:inline-flex;align-items:center;min-height:48px;margin:0 0 14px!important;padding:0 24px;border:0;border-radius:99px;background:#ffb81f;color:#3b2519!important;font-size:18px;font-weight:800;cursor:pointer;text-decoration:none!important}' +
    W + '.breadcrumbs,' + W + '.breadcrumbs *{font-size:16px!important}' +
    // telefon: „← Wróć” w linijce z logo, bez ścieżki działów — film i lekcje są od razu na górze (Daria 30.12)
    W + '.en-cofnij--gora{display:none!important}' +
    T + W + '.en-cofnij:not(.en-cofnij--gora),' + W + ':is(.breadcrumbs,.breadcrumb){display:none!important}' + W + ':is(.header .container,.header__container){position:relative}' +
      W + '.en-cofnij.en-cofnij--gora{display:inline-flex!important;position:absolute;right:15px;top:50%;transform:translateY(-50%);min-height:44px;margin:0!important;padding:0 18px;background:#452058;color:#ffd982!important;font-size:16px}}' +
    // kłódka: coś z Energii, do czego ktoś nie ma dostępu
    W + '.en-zamek{position:relative}' + W + '.en-dol a.en-zamek::after{content:"🔒";position:absolute;top:5px;left:calc(50% + 9px);font-size:13px}' + W + '.en-gm a.en-zamek::after{content:"🔒";font-size:13px}' + W + '.en-spot__b.en-zamek::before{content:"🔒 "}' +
    W + '.en-dymek-z{position:fixed;z-index:9998;transform:translateX(-50%);white-space:nowrap;padding:10px 15px;border-radius:14px;background:#fdfaf5;color:#3b2519;' + CZC + 'font-size:16px;font-weight:700;line-height:1.35;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.35);pointer-events:none}' +
    W + '.en-wen{margin:26px 0 10px}' + W + '.en-wen h3{margin:0 0 4px!important;font:600 25px/1.2 Lora,Georgia,serif!important;color:#fff8ea!important}' + W + '.en-wen>p{margin:0 0 14px!important;font-size:16px!important;color:#eadcf2!important}' +
    W + '.en-brak{margin:0 0 30px;padding:24px 22px;border-radius:22px;background:#452058;border:1px solid #8b5aa0}' + W + '.en-brak p{margin:0!important;font-size:17px!important;line-height:1.5!important;color:#eadcf2!important}' +
    W + '.en-brak small{display:block;margin-top:14px;font-size:14px;line-height:1.5;color:#eadcf2!important}' + W + '.en-brak small a{color:#ffd277!important;text-decoration:underline!important}' +
    W + '.en-wen__s{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px}' +
    W + '.en-wen__s a{position:relative;display:block;margin:0!important;border-radius:16px;overflow:hidden;background:#452058;color:#fdfaf5!important;text-decoration:none!important}' +
    W + '.en-wen__s img{display:block;margin:0!important;width:100%;aspect-ratio:16/9;object-fit:cover}' + W + '.en-wen__s i{position:absolute;top:9px;right:9px;width:36px;height:36px;border-radius:50%;background:rgba(253,250,245,.95);font-size:17px;font-style:normal;line-height:36px;text-align:center}' +
    W + '.en-wen__s b{display:block;padding:11px 13px 14px;font-size:17px;line-height:1.3}' +
    '@media(max-width:560px){' + W + '.en-wen__s{grid-template-columns:1fr 1fr;gap:12px}}' +
    W + '.en-cta{display:block;margin:18px 0 0!important;padding:15px 20px;border-radius:99px;background:#ffb81f;color:#3b2519!important;font-size:18px;font-weight:800;text-align:center;text-decoration:none!important}' +
    // Moje ulubione: większe napisy
    W + '.en-ul-okno :is(p,b){font-size:16px!important}' + W + '.en-ul-okno small{font-size:13px!important}' + W + '.en-ul-usun{width:38px!important;height:38px!important;line-height:38px!important;font-size:20px!important}' +
    // Moja Energia: mniej ozdób na górze, większe napisy w kartach
    W + '.noc-scena.siad{height:150px;margin-top:0}' + W + '.noc-scena.droga{height:180px}' + W + '.en-spot__wiecej::before{content:"🎙️ "}' + W + '.products__title{font-size:40px!important;margin-top:4px!important}' +
    W + '.en-start-pod{display:none!important}' +
    W + '.noc-int{margin:4px 0 20px;min-height:98px}' + W + '.noc-int .los p{font-size:18px!important;color:#fff8ea!important}' +
    W + '.en-start :is(.en-nowosci h3){font-size:25px!important}' + W + '.en-start .en-nowosci p.en-podpis{font-size:16px!important}' +
    W + '.en-start .en-nowosci__tekst b{font-size:18px!important}' + W + '.en-start .en-nowosci__tekst small{font-size:14px!important;text-transform:none!important;letter-spacing:0!important}' +
    W + '.en-start .en-wroc small{font-size:15px!important;text-transform:none!important;letter-spacing:0!important}' + W + '.en-start .en-wroc b{font-size:18px!important}' +
    W + '.en-start .en-spot__w:first-of-type .en-spot__t span.en-spot__n{font-size:20px!important}' + W + '.en-start .en-spot__t small{font-size:16px!important}' +
    W + '.en-start .en-spot__w:first-of-type .en-spot__b{font-size:17px!important;padding:12px 24px!important}' + W + '.en-start .en-spot__wiecej{font-size:17px!important}' +
    W + '.en-programy-h{font-size:25px!important}' + W + '.en-kp__k b{font-size:18px!important}' + W + '.en-kp__k small{font-size:16px!important}' +
    // Ruch i relaks: czytelne nazwy grup, na telefonie dwa kafelki obok siebie, żeby wszystko było widać bez długiego przewijania
    W + '.en-home .en-group{font:600 25px/1.2 Lora,Georgia,serif!important;letter-spacing:0!important;text-transform:none!important}' +
    W + '.syllabus .syllabus__title{font-size:18px!important;line-height:1.3!important}' + W + '.syllabus .syllabus__text{font-size:16px!important}' +
    W + '.en-skroty small{font-size:15px!important}' + W + '.en-group{scroll-margin-top:24px!important}' +
    '@media(max-width:560px){' + W + '.noc-scena.droga{height:150px}' + W + '.noc-scena.rozruch{height:236px}' +
      W + '.products__title{font-size:34px!important}' + W + '.section.products .sizer{padding-top:8px!important}' + W + '.en-app-karta{display:none!important}' +
      // „Dołącz” pod tytułem po lewej, żeby dymek w rogu go nie zasłaniał
      W + '.en-start .en-spot__w:first-of-type{flex-wrap:wrap!important;row-gap:12px!important}' + W + '.en-start .en-spot__w:first-of-type .en-spot__t{flex:1 1 100%!important}' +
      W + '.en-home .panel__body{grid-template-columns:1fr 1fr!important;gap:14px 12px!important;padding-left:0!important;padding-right:0!important}' +
      W + '.en-home .syllabus__text,' + W + '.en-home .media-right{display:none!important}' + W + '.en-home .syllabus__item{padding:0!important}' + W + '.en-home .media-body{padding:11px 12px 14px!important}' +
      W + '.en-home .syllabus__title{font-size:17px!important;margin:0!important}' + W + '.en-home .syllabus__heading{font-size:21px!important;margin:0!important}' + W + '.en-home .syllabus__item>a{margin:0!important}' + W + '.en-home .en-group{margin:12px 0 0!important}' + W + '.en-r4__k{margin:0!important}' + W + '.en-skroty a{font-size:17px!important}' +
      W + '.en-r4__t{font-size:16px!important}' + W + '.en-r-data{font-size:14px!important}' + W + '.en-r4__siatka{row-gap:12px!important}' + W + '.en-rozr a small{font-size:14px!important}' + W + '.en-r4__wiecej{font-size:18px!important}}' +
    W + '.en-rl__t{font-size:17px!important}';
  var st = d.createElement('style'); st.textContent = css; d.head.appendChild(st);

  // ——— okienka ———
  function okno(html, szer) {
    zamknij();
    var t = d.createElement('div'); t.className = 'en-okno-tlo';
    t.innerHTML = '<div class="en-okno' + (szer ? ' szer' : '') + '" role="dialog" aria-modal="true"><button type="button" class="en-okno__x" aria-label="Zamknij">×</button>' + html + '</div>';
    t.addEventListener('click', function (e) { if (e.target === t || e.target.className === 'en-okno__x') zamknij(); });
    d.body.appendChild(t); d.body.style.overflow = 'hidden'; var o = t.firstChild; o.tabIndex = -1; o.focus({ preventScroll: true });
    return t;
  }
  function zamknij() { var t = d.querySelector('.en-okno-tlo'); if (t) t.remove(); d.body.style.overflow = ''; }
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape') zamknij(); });
  function poz(co, i, n, o, kl) { return '<button type="button" class="en-poz ' + (kl || '') + '" data-m="' + co + '">' + ik(i) + '<span><b>' + n + '</b>' + (o ? '<small>' + o + '</small>' : '') + '</span></button>'; }
  function menu() {
    okno('<h3>Menu</h3>' + poz('ulubione', 'serce', 'Moje ulubione', 'lekcje, do których lubisz wracać') +
      (brak['energia-pelny-dostep'] ? '' : '<button type="button" class="en-poz" data-p="znajdz">' + ik('lupa') + '<span><b>Znajdź praktykę</b><small>wybierz temat i czas</small></span></button>') +
      poz('oferta', 'torba', 'Oferta', 'programy i kursy, które możesz dokupić', 'zl') +
      poz('napisz', 'napisz', 'Napisz do mnie', 'podpowiem Ci, od czego zacząć') +
      (window.enNaTelefon ? poz('telefon', 'telefon', 'Dodaj Energię na telefon', 'ikonka na ekranie głównym, jak aplikacja') : '') +
      '<div class="en-kreska"></div><a class="en-poz maly" href="/settings/account">' + ik('konto') + '<span><b>Ustawienia konta</b></span></a>' +
      '<a class="en-poz maly" href="/logout">' + ik('wyjdz') + '<span><b>Wyloguj się</b></span></a>');
  }

  // ——— Dostęp: co ktoś ma (linki do jego produktów z Mojej Energii). Podgląd oczami osoby z samym Ciałem w Harmonii: ?dostep=cwh ———
  var obiecane = null;
  function mojeProdukty() {
    if (obiecane) return obiecane;
    if (/[?&]dostep=cwh/.test(location.search)) return (obiecane = Promise.resolve(['/products/cialo-w-harmonii']));
    if (/[?&]dostep=brak/.test(location.search)) return (obiecane = Promise.resolve([]));     // podgląd: konto bez niczego
    var z = function (x) { return [].map.call(x.querySelectorAll('.products__list a[href]'), function (a) { return a.getAttribute('href'); }); };
    obiecane = fetch('/library', { credentials: 'same-origin' }).then(function (r) { if (!r.ok || !/\/library/.test(r.url)) throw new Error('library'); return r.text(); })
      .then(function (h) {
        var x = new DOMParser().parseFromString(h, 'text/html');
        if (!x.querySelector('#section-header') || !x.querySelector('main')) throw new Error('library');   // to nie jest prawdziwa Moja Energia (np. ekran weryfikacji)
        return z(x);
      });
    return obiecane;
  }
  var CZESCI = /\/products\/(energia-pelny-dostep|poranne-rozruchy|spotkania)(?=[\/?#]|$)/, brak = {};
  function zamkniete(a) { var m = a && (a.getAttribute('href') || '').match(CZESCI); return !!(a && (a.hasAttribute('data-zamek') || (m && brak[m[1]]))); }
  var INFO = '🔒 W ramach Energii, od 55 zł/mies.';
  function oknoEnergii() {
    okno('<h3>To część Energii</h3><p class="pod">W Energii masz Poranne Rozruchy, całą bibliotekę ruchu, relaksacje i rozmowy. Od 55 zł/mies.</p>' +
      '<a class="en-cta" href="https://energydaria.pl/home/oferta/#platforma-energia" target="_blank" rel="noopener">Zobacz Energię</a>');
  }
  function klodki() {
    [].forEach.call(d.querySelectorAll('a[href*="/products/"]'), function (a) { if (zamkniete(a)) a.classList.add('en-zamek'); });
  }
  // „Co jest w Energii” na Mojej Energii — tylko dla osób bez pełnego dostępu
  var bezStartu = 0, puste = false;
  function wEnergii() {
    if (s !== '/library' || !brak['energia-pelny-dostep'] || d.querySelector('.en-wen')) return;
    var cel = d.querySelector('.en-start');
    if (!cel && ++bezStartu > 6) cel = d.querySelector('main .container') || d.querySelector('main');   // konto bez niczego: Kajabi może nie dać nagłówka
    if (!cel) return;
    var Z = 'https://energydaria.pl/home/images/energia/';
    var K = [['Poranne Rozruchy', 'poranne-rozruchy', 'poranne-rozruchy'], ['Poranki — 9 minut ruchu', 'poranki-9-minut'], ['Treningi prozdrowotne', 'treningi-prozdrowotne'], ['Trening wzmacniający', 'trening-wzmacniajacy'], ['BODYART', 'bodyart'],
      ['Energy Dance', 'energy-dance'], ['Ćwiczenia meridianów', 'cwiczenia-meridianow'], ['Relaksacje', 'relaksacje'], ['Wprowadzenie do ciszy', 'wprowadzenie-do-ciszy']];
    var w = d.createElement('div'); w.className = 'en-wen';
    w.innerHTML = (puste ? '<div class="en-brak"><h3>Twój dostęp do Energii jest teraz nieaktywny</h3><p>Darmowe 8 dni można wykorzystać raz. Możesz wrócić do praktyki w każdej chwili, od 55 zł/mies.</p>' +
      '<a class="en-cta" href="https://energydaria.pl/home/oferta/#platforma-energia">Zobacz Energię</a><small>Masz wykupiony dostęp? Zaloguj się na adres e-mail podany przy zakupie albo napisz: <a href="mailto:kontakt@energydaria.pl">kontakt@energydaria.pl</a></small></div>' : '') +
      '<h3>Co jest w Energii</h3><p>Zajrzyj, co na Ciebie czeka.</p><div class="en-wen__s">' + K.filter(function (k) { return !k[2] || brak[k[2]]; }).map(function (k) {
      return '<a href="https://energydaria.pl/home/oferta/#platforma-energia" data-zamek><img alt="" loading="lazy" src="' + Z + k[1] + '.jpg"><i>🔒</i><b>' + k[0] + '</b></a>'; }).join('') + '</div>';
    if (puste) cel.insertBefore(w, cel.firstChild); else cel.appendChild(w);
  }
  // gdy nie da się sprawdzić dostępu, nie zamykamy niczego
  mojeProdukty().then(function (l) {
    puste = !l.length;                                                                        // np. drugi raz „8 dni za darmo” albo dostęp wygasł
    ['energia-pelny-dostep', 'poranne-rozruchy', 'spotkania'].forEach(function (p) { if (!l.some(function (h) { return new RegExp('/products/' + p + '/?([?#]|$)').test(h); })) brak[p] = 1; });
    if (!Object.keys(brak).length) return;
    var ile = 0, t = setInterval(function () { klodki(); wEnergii(); if (++ile > 25) clearInterval(t); }, 300);
    window.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href]');
      if (!zamkniete(a)) return;
      e.preventDefault(); e.stopImmediatePropagation(); chmurka(null); oknoEnergii();
    }, true);
    if (matchMedia('(hover:hover)').matches) d.addEventListener('mouseover', function (e) { var a = e.target.closest && e.target.closest('a[href]'); chmurka(zamkniete(a) ? a : null); });
  }).catch(function () {});
  var ch = null;
  function chmurka(a) {
    if (ch) { ch.remove(); ch = null; } if (!a) return;
    var r = a.getBoundingClientRect(); ch = d.createElement('div'); ch.className = 'en-dymek-z'; ch.textContent = INFO; d.body.appendChild(ch);
    var y = r.top > 90 ? r.top - ch.offsetHeight - 8 : r.bottom + 8;
    ch.style.top = y + 'px'; ch.style.left = Math.max(175, Math.min(innerWidth - 175, r.left + r.width / 2)) + 'px';
  }

  // ——— Oferta: co można dokupić. Ceny jak na energydaria.pl/home/oferta/ — przy zmianie poprawić w obu miejscach. ———
  var CDN = 'https://kajabi-storefronts-production.kajabi-cdn.com/kajabi-storefronts-production/file-uploads/sites/2148922260/images/', EN = 'https://energydaria.pl/home/';
  var OFERTA = [
    { g: 'Platforma', id: 'energia', n: 'Platforma Energia', o: 'Rozruchy, cała biblioteka ruchu, relaksacje i rozmowy.', c: 'od 55 zł / mies.', u: EN + 'oferta/#platforma-energia', img: EN + 'images/energia/platforma-komputer.jpg', m: /\/products\/energia-pelny-dostep/, tylkoBrak: 1 },
    { g: 'Kursy i programy', id: 'program', n: 'Program Ciało w Harmonii', o: 'Cały program: kurs, Automasaż, Stress Off i plan „Dzień po dniu”.', c: '777 zł', u: EN + 'oferta/#cialo-w-harmonii', img: CDN + '2d2b307-e7e1-2d8d-58e1-e3feb870645_grafika-program.png', m: /\/products\/cialo-w-harmonii/, ma: ['kurs', 'automasaz'] },
    { g: 'Kursy i programy', id: 'kurs', n: 'Kurs Ciało w Harmonii', o: 'Program główny i Stress Off w prezencie.', c: '555 zł', u: EN + 'oferta/#cialo-w-harmonii', img: EN + 'images/energia/kurs-cwh-karta.jpg', m: /\/products\/kurs-cialo-w-harmonii/ },
    { g: 'Kursy i programy', id: 'automasaz', n: 'Automasaż', o: 'Ulga dla napiętego ciała: kark, łopatki, kręgosłup, biodra i stopy.', c: '222 zł', u: EN + 'oferta/#cialo-w-harmonii', img: EN + 'images/energia/automasaz-karta.jpg', m: /\/products\/automasaz/ },
    { g: 'Indywidualnie i na wyjeździe', id: 'droga', n: 'Droga Wzrostu', o: 'Prowadzenie 1:1 online przez 3 miesiące. Zaczynamy od bezpłatnej rozmowy.', c: '', u: EN + 'droga-wzrostu/', img: EN + 'images/daria-explaining.jpg' },
    { g: 'Indywidualnie i na wyjeździe', id: 'wyjazdy', n: 'Wyjazdy i campy', o: 'Kilka dni ruchu, oddechu i relaksacji w kameralnej grupie.', c: '', u: 'https://energydaria.pl/#wyjazdy', img: EN + 'images/hero-group-outdoor.jpg' }
  ];
  function oferta() {
    var t = okno('<h3>Oferta</h3><p class="pod">Programy, kursy i prowadzenie, które możesz dokupić.</p><div class="en-of-lista"><p class="pod">Chwileczkę…</p></div>', true);
    mojeProdukty().catch(function () { return []; }).then(function (linki) {
      var ma = {}, g = '', html = '';
      OFERTA.forEach(function (p) { if (p.m && linki.some(function (l) { return p.m.test(l); })) { ma[p.id] = 1; (p.ma || []).forEach(function (i) { ma[i] = 1; }); } });
      if (ma.kurs && ma.automasaz) ma.program = 1;
      OFERTA.forEach(function (p) {
        if (p.tylkoBrak && ma[p.id]) return;
        if (p.g !== g) { html += '<h4>' + p.g + '</h4>'; g = p.g; }
        var tu = p.m && linki.filter(function (l) { return p.m.test(l); })[0];
        html += '<a class="en-of" href="' + (tu || p.u) + '"' + (tu ? '' : ' target="_blank" rel="noopener"') + '><img alt="" loading="lazy" src="' + p.img + '"><span class="en-of__t"><b>' + p.n + '</b><small>' + p.o + '</small></span>' +
          '<span class="en-of__c">' + (ma[p.id] ? '<em>✓ Masz to</em>' : '<strong>' + p.c + '</strong><span>Zobacz</span>') + '</span></a>';
      });
      t.querySelector('.en-of-lista').innerHTML = html;
    });
  }
  window.enOferta = oferta; window.enOkno = okno; window.enIkona = ik; window.enBrak = function (p) { return !!brak[p]; };

  d.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-m]'); if (!b) return;
    e.preventDefault();
    var co = b.getAttribute('data-m');
    if (co === 'menu') return menu();
    if (co === 'oferta') return oferta();
    zamknij();
    if (co === 'telefon' && window.enNaTelefon) window.enNaTelefon();
    if (co === 'ulubione') { var a = d.querySelector('a[href*="ulubione=1"]'); if (a) a.click(); else location.href = '/library?ulubione=1'; }
    if (co === 'napisz') { var k = d.querySelector('#en-dymek .end-kolko'); if (k) k.click(); else location.href = 'mailto:kontakt@energydaria.pl'; }
  });

  // ——— cofanie: „Wstecz” w telefonie najpierw zamyka otwarte okienko, a „← Wróć” prowadzi tam, skąd ktoś przyszedł ———
  var OKNA = '.en-okno-tlo,.en-ul-tlo,.en-tv-tlo,#en-dymek .end-okno:not([hidden])', wpis = false;
  function pilnuj() {
    var jest = !!d.querySelector(OKNA);
    if (jest && !wpis) { wpis = true; history.pushState({ enOkno: 1 }, ''); }
    else if (!jest && wpis) { wpis = false; history.back(); }
  }
  window.addEventListener('popstate', function () {
    if (!wpis) return; wpis = false;
    var duza = d.querySelector('.en-duza'); if (duza) { duza.remove(); pilnuj(); return; }   // powiększona karta miesiąca: wraca do gwiazdozbioru
    zamknij();
    [].forEach.call(d.querySelectorAll('.en-ul-tlo,.en-tv-tlo'), function (x) { x.remove(); });
    var x = d.querySelector('#en-dymek .end-okno:not([hidden]) .end-zamknij'); if (x) x.click();
  });
  function cofnij() {
    if (!/\/(categories|posts)\/\d+/.test(s) || d.querySelector('.en-cofnij')) return;
    var cel = d.querySelector('.breadcrumbs, .breadcrumb') || d.querySelector('.section--product .container, .section--category .container, .section__body');
    if (!cel) return;
    var b = d.createElement('a'); b.className = 'en-cofnij'; b.textContent = '← Wróć';
    b.href = /\/posts\//.test(s) ? s.replace(/\/posts\/.*$/, '') : s.replace(/\/categories\/.*$/, '');
    var wroc = function (e) {
      var skad = ''; try { skad = new URL(d.referrer); } catch (x) {}
      if (skad && skad.origin === location.origin && skad.pathname !== location.pathname && history.length > 1) { e.preventDefault(); e.stopPropagation(); history.back(); }
    };
    b.addEventListener('click', wroc);
    var gl = d.querySelector('.header__content--desktop .header__container') || d.querySelector('.header .container');
    if (gl) { var b2 = b.cloneNode(true); b2.className += ' en-cofnij--gora'; b2.addEventListener('click', wroc); gl.appendChild(b2); }
    if (/breadcrumb/.test(cel.className)) cel.parentNode.insertBefore(b, cel); else cel.insertBefore(b, cel.firstChild);
  }
  function doRelaksu(plynnie) { var g = d.getElementById('en-gr-oddech'); if (g) g.scrollIntoView({ behavior: plynnie ? 'smooth' : 'auto', block: 'start' }); return !!g; }
  function zapal() { [].forEach.call(d.querySelectorAll('.en-gm a,.en-dol a'), function (a) { var m = MIEJSCA.filter(function (x) { return x.u === a.getAttribute('href'); })[0]; if (m) a.classList.toggle('on', m.p.test(s)); }); }
  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('.en-gm a,.en-dol a');
    if (!a || !/energia-pelny-dostep$/.test(s) || zamkniete(a) || !/energia-pelny-dostep(#|$)/.test(a.getAttribute('href'))) return;
    e.preventDefault(); history.replaceState(history.state, '', a.getAttribute('href'));
    if (a.hash) doRelaksu(true); else scrollTo({ top: 0, behavior: 'smooth' });
    zapal();
  });

  // ——— menu na górze (komputer) i dolny pasek (telefon, tablet, ikonka) ———
  function start() {
    var c = d.querySelector('.header__content--desktop .header__container') || d.querySelector('.header .container');
    if (c && !d.querySelector('.en-gm')) {
      var g = d.createElement('nav'); g.className = 'en-gm'; g.setAttribute('aria-label', 'Menu Energii');
      g.innerHTML = MIEJSCA.map(function (m) { return '<a href="' + m.u + '"' + (m.p.test(s) ? ' class="on" aria-current="page"' : '') + '>' + m.n + '</a>'; }).join('') +
        '<a href="/library?ulubione=1">' + ik('serce') + 'Ulubione</a><button type="button" class="zl" data-m="oferta">Oferta</button><button type="button" data-m="menu" aria-label="Konto i pomoc">' + ik('konto') + '</button>';
      c.appendChild(g);
    }
    var p = d.createElement('nav'); p.className = 'en-app-pasek en-dol'; p.setAttribute('aria-label', 'Menu Energii');
    p.innerHTML = MIEJSCA.map(function (m) { return '<a href="' + m.u + '"' + (m.p.test(s) ? ' class="on" aria-current="page"' : '') + '>' + ik(m.i) + '<span>' + m.k + '</span></a>'; }).join('') +
      '<a href="#" role="button" data-m="menu">' + ik('menu') + '<span>Menu</span></a>';
    d.body.appendChild(p); klodki(); cofnij();
    new MutationObserver(pilnuj).observe(d.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
    if (location.hash === '#en-gr-oddech') { var n = 0, tt = setInterval(function () { if ((doRelaksu(false) && ++n > 4) || ++n > 40) clearInterval(tt); }, 250); }
  }
  if (d.body) start(); else d.addEventListener('DOMContentLoaded', start);
})();
/* <<< MENU */
/* >>> PRAKTYKA — „Znajdź praktykę” (szukanie, tagi, losowanie) i „Mój gwiazdozbiór” (30.12.2026). Wymaga bloku MENU. Wyłączenie: usuń ten blok. */
(function () {
  var d = document, s = location.pathname.replace(/\/$/, '');
  if (!window.enOkno) return;
  var kto = (window.Kajabi || {}).currentSiteUser || {};
  function esc(t) { return String(t || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function bezOgonkow(t) { return String(t).toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function pam(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} return null; }

  // ——— nagrania i tagi ———
  // Tag nadaje się sam: z tytułu (bez polskich znaków) i z działu. Nowe nagranie z opisowym tytułem trafia do tagów bez żadnej pracy.
  // [nazwa na liście, wzór, grupa, dodatkowe słowa do szukania]
  var TAGI = [
    ['Kark i barki', /kark|szyj|bark|lopat|ramion|\brak\b|rece|gor[ay] ciala|rozciaganie gory|klat|biurow/, 'Ciało', 'szyja głowa ramiona praca biurowa'],
    ['Plecy i kręgosłup', /plec|kregos|ledzw|tulow/, 'Ciało', 'krzyż'],
    ['Lędźwie', /ledzw|dolnych plecow/, 'Ciało', 'krzyż dół pleców'],
    ['Biodra i pośladki', /bioder|biodr|poslad/, 'Ciało', 'miednica'],
    ['Nogi i stopy', /\bnog|stop|kolan|\bud\b|\buda?\b/, 'Ciało', 'kolana uda łydki'],
    ['Brzuch', /brzu|core|centrum|gleboki(e|ch) mies|miesnie gleb|skos/, 'Ciało', 'centrum mięśnie głębokie'],
    ['Trawienie i narządy', /trawien|watrob|pluc/, 'Ciało', 'wątroba płuca'],
    ['Całe ciało', /cal(e|ego|ym) ci/, 'Ciało', ''],
    ['Stres i napięcie', /stres|napiec|nerwow|ciezkim dniu|blokad|przepon/, 'Samopoczucie', 'nerwy układ nerwowy'],
    ['Więcej energii', /energi|obudz|zacznij dzien|podniesienie|metabol|krazen|oklepyw|qi/, 'Samopoczucie', 'zmęczenie siła'],
    ['Sen i wyciszenie', /relaks|cisz|zakonczenie dnia|ciezkim dniu|DZ:Wprowadzenie do ciszy|DZ:Relaksacje/, 'Samopoczucie', 'spokój medytacja wieczór odpoczynek'],
    ['Taniec i radość', /DZ:Energy Dance/, 'Samopoczucie', 'taniec'],
    ['Wzmacnianie', /wzm(o|a)cn|sil[an]|\bmoc\b|DZ:Trening wzmacniajacy/, 'Rodzaj praktyki', 'siła mięśnie'],
    ['Rozciąganie', /rozciag|stretch|elastycz/, 'Rodzaj praktyki', 'stretching'],
    ['Powięź', /powiez|\byin\b/, 'Rodzaj praktyki', ''],
    ['Równowaga', /balans|rownowag/, 'Rodzaj praktyki', 'balans'],
    ['Meridiany', /oklepyw|qi\b|DZ:Cwiczenia meridianow/, 'Rodzaj praktyki', ''],
    ['BODYART', /DZ:BODYART/, 'Rodzaj praktyki', '']
  ];
  // długości filmów w minutach (z odtwarzacza); nowe nagrania: z tytułu („20 minut”), Poranki 9, Rozruchy 30
  var CZAS = { 2200567919: 56, 2200567923: 49, 2200591749: 17, 2200798219: 61, 2201307593: 54, 2201772434: 38, 2201772726: 4, 2201774080: 6, 2201774140: 10, 2201774563: 3, 2202113385: 31, 2202113902: 43, 2202493936: 58, 2202522182: 68, 2202938414: 66, 2203019970: 42 };
  var CZASY = [['Dowolny czas', 0, 999], ['Do 15 minut', 1, 15], ['Około 30 minut', 16, 34], ['Dłużej', 35, 999]];
  var POMIN = /zacznij tutaj|witaj w|cwicz z telefonu|energia w twoim|jak korzystac/;
  function opisz(x) {
    var c = bezOgonkow(x.t), m = c.match(/(\d{1,2}) ?min/);
    x.m = CZAS[x.id] || (m ? +m[1] : x.p === 'Poranne Rozruchy' ? 30 : /^Poranki/.test(x.p) ? 9 : 0);
    x.g = TAGI.filter(function (t) { return t[1].test(c) || t[1].test('DZ:' + x.p.normalize('NFD').replace(/[\u0300-\u036f]/g, '')); }).map(function (t) { return t[0]; });
    x.s = c + ' ' + bezOgonkow(x.p + ' ' + x.g.join(' ') + ' ' + TAGI.map(function (t) { return x.g.indexOf(t[0]) > -1 && t[3] || ''; }).join(' ')); return x;
  }
  function strona(u) { return fetch(u, { credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }).then(function (h) { return new DOMParser().parseFromString(h, 'text/html'); }); }
  function dzial(u, nazwa, gl) {
    return strona(u).then(function (x) {
      var l = [], dalej = [], n = 1;
      [].forEach.call(x.querySelectorAll('.syllabus__item a[href]'), function (a) {
        var h = a.getAttribute('href').split('?')[0], it = a.closest('.syllabus__item'), im = it.querySelector('img'), p = h.match(/posts\/(\d+)/);
        if (p) l.push({ id: +p[1], u: h, t: (a.querySelector('.syllabus__title') || it.querySelector('.syllabus__title') || a).textContent.trim().replace(/\s+/g, ' '), img: im ? im.getAttribute('src') : '', p: nazwa });
        else if (/categories\/\d+/.test(h) && gl < 2 && h !== u && u.indexOf('/categories/') > -1) dalej.push(dzial(h, nazwa, gl + 1));
      });
      if (!/page=/.test(u)) { [].forEach.call(x.querySelectorAll('.pag a'), function (a) { n = Math.max(n, +a.textContent || 1); }); for (var i = 2; i <= n; i++) dalej.push(dzial(u + '?page=' + i, nazwa, gl)); }
      return Promise.all(dalej).then(function (r) { return r.reduce(function (a, b) { return a.concat(b); }, l); });
    });
  }
  var lista = null;
  function nagrania() {
    if (lista) return Promise.resolve(lista);
    var z = pam('en-praktyki-1');
    if (z && z.k === kto.id && Date.now() - z.c < 6 * 36e5) return Promise.resolve(lista = z.l.map(opisz));
    var R = '/products/poranne-rozruchy';
    return strona('/products/energia-pelny-dostep').then(function (x) {
      var dz = [].map.call(x.querySelectorAll('.section__body .syllabus__item a[href*="/categories/"]'), function (a) { return dzial(a.getAttribute('href').split('?')[0], (a.querySelector('.syllabus__title') || a).textContent.trim(), 0); });
      return Promise.all(dz.concat(dzial(R + '/categories/2160747590', 'Poranne Rozruchy', 0), dzial(R, 'Poranne Rozruchy', 0)));
    }).then(function (r) {
      var byly = {}, l = r.reduce(function (a, b) { return a.concat(b); }, []).filter(function (x) { if (byly[x.id] || POMIN.test(bezOgonkow(x.t))) return false; byly[x.id] = 1; return true; });
      l.sort(function (a, b) { return b.id - a.id; });
      if (l.length) pam('en-praktyki-1', { k: kto.id, c: Date.now(), l: l.map(function (x) { return { id: x.id, u: x.u, t: x.t, img: x.img, p: x.p }; }) });
      return (lista = l.map(opisz));
    });
  }

  var IKONA_G = '<svg viewBox="-28 -28 56 56" aria-hidden="true"><path style="fill:currentColor;stroke:none" d="M0 -26Q0 0 26 0Q0 0 0 26Q0 0 -26 0Q0 0 0 -26Z"/></svg>';
  function tytul(x) { var m = x.t.match(/^(\d{1,2}\.\d{2})\.\d{2,4}\s*(.*)$/); return m ? { d: m[1], t: m[2] ? m[2].charAt(0).toUpperCase() + m[2].slice(1) : 'Poranny Rozruch' } : { d: '', t: x.t }; }
  function wiersz(x, duzy) {
    var t = tytul(x);
    return '<a class="en-pr' + (duzy ? ' duzy' : '') + '" href="' + esc(x.u) + '"><img alt="" loading="lazy" src="' + esc(x.img) + '"><span><b>' + esc(t.t) + '</b><small>' + esc(x.p.replace(/ —.*$/, '')) + (x.m ? ' · ' + x.m + ' min' : '') + (t.d ? ' · ' + t.d : '') + '</small></span></a>';
  }
  function znajdz() {
    var wyb = { tag: '', czas: 0, q: '', ile: 12 }, ostatni = 0;
    // dwie wysuwane listy — na telefonie otwierają się jak zwykła lista wyboru w systemie
    var t = window.enOkno('<h3>Znajdź praktykę</h3><label class="en-pole"><span>Czego dziś potrzebujesz?</span><select data-r="tag"></select></label>' +
      '<label class="en-pole"><span>Ile masz czasu?</span><select data-r="czas"></select></label>' +
      '<div class="en-szuk"><input class="en-pr-q" type="search" placeholder="Wpisz słowo, np. kolana" aria-label="Szukaj praktyki">' + window.enIkona('lupa') + '</div>' +
      '<div class="en-wrozba"></div>' +
      '<p class="pod en-pr-ile">Szukam nagrań…</p><div class="en-pr-lista"></div>', true);
    var el = function (q) { return t.querySelector(q); };
    function pasuje() {
      var slowa = bezOgonkow(wyb.q).split(/\s+/).filter(Boolean).map(function (w) { return w.length > 4 ? w.slice(0, -1) : w; }), c = CZASY[wyb.czas]; // bez ostatniej litery: „plecy” znajdzie też „plecach”
      return (lista || []).filter(function (x) { return (!wyb.tag || x.g.indexOf(wyb.tag) > -1) && (!wyb.czas || (x.m >= c[1] && x.m <= c[2])) && slowa.every(function (w) { return x.s.indexOf(w) > -1; }); });
    }
    function listy() {                                           // przy każdym temacie liczba nagrań pasujących do wybranego czasu
      var ileG = {}, wt = wyb.tag, grupy = {}; wyb.tag = ''; pasuje().forEach(function (x) { x.g.forEach(function (g) { ileG[g] = (ileG[g] || 0) + 1; }); }); wyb.tag = wt;
      TAGI.forEach(function (g) { if (ileG[g[0]] || g[0] === wt) (grupy[g[2]] = grupy[g[2]] || []).push('<option value="' + g[0] + '">' + g[0] + ' (' + (ileG[g[0]] || 0) + ')</option>'); });
      el('[data-r=tag]').innerHTML = '<option value="">Wszystko</option>' + Object.keys(grupy).map(function (k) { return '<optgroup label="' + k + '">' + grupy[k].join('') + '</optgroup>'; }).join(''); el('[data-r=tag]').value = wt;
      el('[data-r=czas]').innerHTML = CZASY.map(function (c, i) { return '<option value="' + i + '">' + c[0] + '</option>'; }).join(''); el('[data-r=czas]').value = wyb.czas;
    }
    // losowanie: nocne niebo ze słońcem z logo; dotknięte obraca się, rozbłyska i odsłania kartę praktyki
    function gwiazdyLosu() {
      el('.en-wrozba').className = 'en-wrozba';
      el('.en-wrozba').innerHTML = '<b>Nie masz pomysłu?</b><button type="button" class="en-gw" aria-label="Wylosuj praktykę">' + [0, 1, 2, 3].map(function (i) { return '<i style="--o:' + -i * .9 + 's">' + IKONA_G + '</i>'; }).join('') + '<img alt="" src="https://energydaria.pl/home/app/ikona-512.png"></button><small>Dotknij słońca, wybierze praktykę dla Ciebie</small>';
    }
    function losuj(b) {
      var w = el('.en-wrozba'), l; if (!lista || w.classList.contains('leci')) return;
      l = pasuje().filter(function (x) { return x.g.length && x.id !== ostatni; }); if (!l.length) l = pasuje(); if (!l.length) return;
      var x = l[Math.floor(Math.random() * l.length)], y = tytul(x), im = new Image(); ostatni = x.id; im.src = x.img;
      w.classList.add('leci'); b.classList.add('ta');
      setTimeout(function () {
        if (!w.classList.contains('leci')) return;
        w.className = 'en-wrozba odkryta';
        w.innerHTML = '<b>Na dziś dla Ciebie</b><a class="en-karta" href="' + esc(x.u) + '"><img alt="" src="' + esc(x.img) + '"><span><strong>' + esc(y.t) + '</strong><small>' + esc(x.p.replace(/ —.*$/, '')) + (x.m ? ' · ' + x.m + ' min' : '') + '</small><em>Zaczynam</em></span></a><button type="button" class="en-gw-znow">Losuj jeszcze raz</button>';
        w.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : 950);
    }
    gwiazdyLosu();
    function rysuj() {
      if (!lista) return; var l = pasuje(), pusto = !wyb.tag && !wyb.czas && !wyb.q.trim();
      el('.en-pr-ile').textContent = !l.length ? 'Nie mam jeszcze takiego nagrania. Spróbuj innego słowa.' : pusto ? 'Najnowsze' : 'Znalezione: ' + l.length;
      el('.en-pr-lista').innerHTML = l.slice(0, pusto ? 6 : wyb.ile).map(function (x) { return wiersz(x); }).join('') + (!pusto && l.length > wyb.ile ? '<button type="button" class="en-wiecej">Pokaż więcej</button>' : '');
      el('.en-wrozba').hidden = !l.length;
      listy();
    }
    el('.en-pr-q').addEventListener('input', function () { wyb.q = this.value; wyb.ile = 12; gwiazdyLosu(); rysuj(); });
    t.addEventListener('change', function (e) { var r = e.target.dataset.r; if (!r) return; wyb[r] = r === 'czas' ? +e.target.value : e.target.value; wyb.ile = 12; gwiazdyLosu(); rysuj(); });
    t.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.className === 'en-wiecej') { wyb.ile += 20; rysuj(); }
      if (b.className === 'en-gw') losuj(b);
      if (b.className === 'en-gw-znow') gwiazdyLosu();
    });
    nagrania().then(rysuj).catch(function () { el('.en-pr-ile').textContent = 'Nie udało się pobrać nagrań. Sprawdź internet i otwórz jeszcze raz.'; });
  }

  // ——— Mój gwiazdozbiór: jedna praktyka = jedna gwiazda, co miesiąc inna konstelacja zodiaku; po jej ukończeniu gwiazdy zapalają się na niebie wokół ———
  var API = 'https://energydaria.pl/home/gwiazdozbior/api.php', KL = 'en-gwiazdy-' + (kto.id || '');
  var MIES = ['styczeń', 'luty', 'marzec', 'kwiecień', 'maj', 'czerwiec', 'lipiec', 'sierpień', 'wrzesień', 'październik', 'listopad', 'grudzień'];
  var gwiazdy = pam(KL) || [];                                   // [{ d: '2026-12-30', id, t }]
  function dzis() { return new Date().toLocaleDateString('sv'); }
  function wMies(m) { return gwiazdy.filter(function (g) { return g.d.slice(0, 7) === m; }); }
  function gwiazd(n) { return n + ' ' + (n === 1 ? 'gwiazda' : n % 10 > 1 && n % 10 < 5 && (n % 100 < 12 || n % 100 > 14) ? 'gwiazdy' : 'gwiazd'); }
  function serwer(dane) {                                        // konto = to samo niebo na telefonie i komputerze; wysyłamy tylko dzień i numer lekcji
    if (!/^\d+$/.test(String(kto.id))) return Promise.resolve();
    return fetch(API + '?h=m' + kto.id, dane ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(dane.map(function (g) { return { d: g.d, id: g.id }; })) } : { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (o) {
        if (!o || !o.gwiazdy) return;
        var jest = {}; o.gwiazdy.forEach(function (g) { jest[g.d + g.id] = 1; });
        var tylkoTu = gwiazdy.filter(function (g) { return !jest[g.d + g.id]; }), tyt = {}; gwiazdy.forEach(function (g) { tyt[g.d + g.id] = g.t; });
        gwiazdy = o.gwiazdy.map(function (g) { return { d: g.d, id: g.id, t: tyt[g.d + g.id] }; }).concat(tylkoTu).sort(function (a, b) { return a.d < b.d ? -1 : a.d > b.d ? 1 : 0; });
        pam(KL, gwiazdy); odswiez(); if (tylkoTu.length && !dane) serwer(tylkoTu);   // zapalone bez internetu dosyłamy
      }).catch(function () {});
  }
  function nazwa(g) {                                            // tytuł z tego urządzenia albo z listy nagrań
    var l = (pam('en-praktyki-1') || {}).l || [], x = l.filter(function (y) { return y.id === g.id; })[0];
    return tytul({ t: g.t || (x && x.t) || 'Praktyka' }).t;
  }
  // Konstelacje z prawdziwego nieba: gwiazdy [rektascensja w godzinach, deklinacja] w kolejności zapalania, linie = numery gwiazd.
  // Miesiąc ma znak, w którym Słońce jest przez większą jego część. Teksty: tradycja astrologiczna, nie wiedza naukowa.
  var ZN = [
    ['Koziorożec', '22 grudnia – 19 stycznia', 'Znak ziemi. W astrologii to czas cierpliwości i budowania krok po kroku. Małe, regularne praktyki znaczą teraz więcej niż wielkie plany.', [[20.3,-12.5],[20.35,-14.8],[20.77,-25.3],[20.86,-26.9],[21.12,-25],[21.44,-22.4],[21.62,-19.5],[21.78,-16.1],[21.67,-16.7],[21.37,-16.8],[21.1,-17.2]], '0-1 1-2 2-3 3-4 4-5 5-6 6-7 7-8 8-9 9-10 10-1'],
    ['Wodnik', '20 stycznia – 18 lutego', 'Znak powietrza. W astrologii to czas świeżych pomysłów i wolności. Dobry moment, żeby spróbować ruchu, którego jeszcze nie znasz.', [[20.79,-9.5],[21.53,-5.6],[22.1,-.3],[22.36,-1.4],[22.48,0],[22.59,-.1],[22.28,-7.8],[22.88,-7.6],[23.24,-6],[23.26,-9.1],[23.38,-20.1],[23.16,-21.2],[22.11,-13.9]], '0-1 1-2 2-3 3-4 4-5 2-6 6-7 7-8 8-9 9-10 9-11 1-12'],
    ['Ryby', '19 lutego – 20 marca', 'Znak wody. W astrologii to czas wrażliwości i intuicji. Ciało lubi teraz miękki ruch, oddech i chwile ciszy.', [[23.29,3.3],[23.45,1.3],[23.7,1.8],[23.67,5.6],[23.47,6.4],[23.99,6.9],[24.81,7.6],[25.05,7.9],[25.23,7.6],[25.69,5.5],[26.03,2.8],[25.76,9.2],[25.52,15.3],[25.23,24.6],[25.19,30.1],[25.32,27.3]], '0-1 1-2 2-3 3-4 4-0 3-5 5-6 6-7 7-8 8-9 9-10 10-11 11-12 12-13 13-14 14-15 15-13'],
    ['Baran', '21 marca – 19 kwietnia', 'Znak ognia, początek zodiaku. W astrologii to czas nowego startu i odwagi. Zrób pierwszy krok, a energia przyjdzie w ruchu.', [[1.89,19.3],[1.91,20.8],[2.12,23.5],[2.83,27.3],[2.99,21.3],[3.19,19.7]], '0-1 1-2 2-3 3-4 4-5'],
    ['Byk', '20 kwietnia – 20 maja', 'Znak ziemi. W astrologii to czas zmysłów i zakorzenienia. Zwolnij, poczuj stopy na podłodze i ciesz się ruchem.', [[3.41,9],[3.45,9.7],[4.01,12.5],[4.33,15.6],[4.48,15.9],[4.6,16.5],[5.63,21.1],[4.38,17.5],[4.48,19.2],[5.44,28.6]], '0-1 1-2 2-3 3-4 4-5 5-6 3-7 7-8 8-9'],
    ['Bliźnięta', '21 maja – 20 czerwca', 'Znak powietrza. W astrologii to czas ciekawości i rozmów. Dużo się dzieje w głowie, więc oddech pomaga wrócić do ciała.', [[6.25,22.5],[6.38,22.5],[6.73,25.1],[6.48,20.2],[7.19,30.2],[6.88,34],[7.58,31.9],[7.43,27.8],[7.6,26.9],[7.76,28],[7.74,24.4],[7.34,22],[7.07,20.6],[6.63,16.4],[7.3,16.5],[6.75,12.9]], '0-1 1-2 2-3 2-4 4-5 4-6 4-7 7-8 8-9 8-10 8-11 11-12 12-13 11-14 14-15'],
    ['Rak', '21 czerwca – 22 lipca', 'Znak wody. W astrologii to czas emocji i domu. Zaopiekuj się sobą tak czule, jak opiekujesz się innymi.', [[8.28,9.2],[8.97,11.9],[8.74,18.2],[8.72,21.5],[8.78,28.8]], '0-2 1-2 2-3 3-4'],
    ['Lew', '23 lipca – 22 sierpnia', 'Znak ognia. W astrologii to czas serca, radości i pokazywania siebie. Tańcz, otwórz klatkę piersiową i zajmij swoje miejsce.', [[11.82,14.6],[11.24,15.4],[11.24,20.5],[10.14,12],[10.12,16.8],[10.33,19.8],[10.28,23.4],[9.88,26],[9.76,23.8]], '0-1 0-2 1-2 1-3 3-4 4-5 5-2 5-6 6-7 7-8'],
    ['Panna', '23 sierpnia – 22 września', 'Znak ziemi. W astrologii to czas porządkowania i troski o ciało. Wróć do prostych nawyków, które Ci służą.', [[11.84,1.8],[12.33,-.7],[12.69,-1.4],[13.17,-5.5],[13.42,-11.2],[14.27,-6],[14.72,-5.7],[12.93,3.4],[13.04,11],[13.58,-.6],[14.03,1.5],[14.77,1.9]], '0-1 1-2 2-3 3-4 4-5 5-6 2-7 7-8 7-9 9-10 10-11'],
    ['Waga', '23 września – 22 października', 'Znak powietrza. W astrologii to czas równowagi i relacji. Poszukaj balansu między dawaniem a braniem, na macie i poza nią.', [[15.07,-25.3],[14.85,-16],[15.28,-9.4],[15.59,-14.8],[15.62,-28.1],[15.64,-29.8]], '0-1 1-2 2-3 3-1 3-4 4-5'],
    ['Skorpion', '23 października – 21 listopada', 'Znak wody. W astrologii to czas głębi i przemiany. Zostaw to, co już Ci nie służy, i zrób miejsce na nowe.', [[16.09,-19.8],[16.01,-22.6],[15.98,-26.1],[16.35,-25.6],[16.49,-26.4],[16.6,-28.2],[16.84,-34.3],[16.86,-38],[16.91,-42.4],[17.2,-43.2],[17.62,-43],[17.79,-40.1],[17.71,-39],[17.56,-37.1],[17.51,-37.3]], '0-1 1-2 1-3 3-4 4-5 5-6 6-7 7-8 8-9 9-10 10-11 11-12 12-13 13-14'],
    ['Strzelec', '22 listopada – 21 grudnia', 'Znak ognia. W astrologii to czas przygody i szukania sensu. Popatrz szerzej: dokąd prowadzi Cię Twoja droga?', [[18.29,-36.8],[18.4,-34.4],[18.1,-30.4],[18.35,-29.8],[18.47,-25.4],[18.23,-21.1],[18.76,-27],[18.92,-26.3],[19.12,-27.7],[19.04,-29.9],[18.96,-21.1],[19.08,-21.7],[19.16,-21]], '0-1 1-2 2-3 3-1 3-4 4-5 4-6 3-6 6-7 7-8 8-9 9-1 6-9 7-11 10-11 11-12']
  ];
  function iloscG(mi) { return ZN[mi][3].length; }
  function postac(mi, n, nowa, mala) {                            // n gwiazd zapalonych; nadwyżka świeci na niebie wokół
    var G = ZN[mi][3], sr = G.reduce(function (a, g) { return a + g[1]; }, 0) / G.length, kx = 15 * Math.cos(sr * Math.PI / 180);
    var X = G.map(function (g) { return -g[0] * kx; }), Y = G.map(function (g) { return -g[1]; }), mn = Math.min, mx = Math.max;   // wschód po lewej, jak na niebie
    var x0 = mn.apply(0, X), x1 = mx.apply(0, X), y0 = mn.apply(0, Y), y1 = mx.apply(0, Y), k = mn(270 / (x1 - x0), 210 / (y1 - y0));
    var T = G.map(function (g, i) { return [170 + (X[i] - (x0 + x1) / 2) * k, 135 + (Y[i] - (y0 + y1) / 2) * k]; });
    var g = function (r) { return 'M0 ' + -r + 'Q0 0 ' + r + ' 0Q0 0 0 ' + r + 'Q0 0 ' + -r + ' 0Q0 0 0 ' + -r + 'Z'; }, h = '';
    for (var i = 0; i < mn(40, n - G.length); i++) {               // stałe miejsca, z dala od gwiazd konstelacji
      var a = 0, px, py; do { px = 8 + (i * 137.5 + a * 61) % 324; py = 6 + (i * 83.3 + a * 47) % 258; a++; } while (a < 12 && T.some(function (t) { return Math.hypot(t[0] - px, t[1] - py) < 24; }));
      h += '<g transform="translate(' + px.toFixed(1) + ' ' + py.toFixed(1) + ')"><path class="' + (nowa && i === n - G.length - 1 ? 'nowa' : '') + '" d="' + g(8) + '" style="stroke:none;fill:#fff8ea"/></g>';
    }
    return '<svg class="en-postac' + (mala ? ' mala' : '') + '" viewBox="0 0 340 270" role="img" aria-label="' + ZN[mi][0] + ': ' + mn(n, G.length) + ' z ' + G.length + '">' + h +
      ZN[mi][4].split(' ').map(function (l) { l = l.split('-'); var a = T[l[0]], b = T[l[1]], on = l[0] < n && l[1] < n; return '<line x1="' + a[0].toFixed(1) + '" y1="' + a[1].toFixed(1) + '" x2="' + b[0].toFixed(1) + '" y2="' + b[1].toFixed(1) + '" style="stroke:' + (on ? '#ffb81f' : '#9a6bb0') + ';stroke-width:' + (mala ? 6 : on ? 2.6 : 1.4) + ';stroke-dasharray:' + (on ? 'none' : '3 6') + '"/>'; }).join('') +
      T.map(function (t, i) { var on = i < n; return '<g transform="translate(' + t[0].toFixed(1) + ' ' + t[1].toFixed(1) + ')"><path class="' + (nowa && i === n - 1 ? 'nowa' : '') + '" d="' + g(mala ? 26 : on ? 15 : 9) + '" style="stroke:none;fill:' + (on ? '#ffd982' : '#b994c9') + '"/></g>'; }).join('') + '</svg>';
  }
  // Nów (f=0) i pełnia (f=.5): wzór Meeusa, dokładność do kilkunastu minut; dzień wg czasu polskiego
  function faza(k) {
    var T = k / 1236.85, r = Math.PI / 180, pel = k % 1 !== 0, E = 1 - .002516 * T - .0000074 * T * T, S = Math.sin;
    var jd = 2451550.09766 + 29.530588861 * k + .00015437 * T * T, M = (2.5534 + 29.1053567 * k) * r, L = (201.5643 + 385.81693528 * k + .0107582 * T * T) * r, F = (160.7108 + 390.67050284 * k - .0016118 * T * T) * r, O = (124.7746 - 1.56375588 * k) * r;
    jd += (pel ? -.40614 : -.4072) * S(L) + (pel ? .17302 : .17241) * E * S(M) + (pel ? .01614 : .01608) * S(2 * L) + (pel ? .01043 : .01039) * S(2 * F) + (pel ? .00734 : .00739) * E * S(L - M) - (pel ? .00515 : .00514) * E * S(L + M) + .00209 * E * E * S(2 * M) - .00111 * S(L - 2 * F) - .00057 * S(L + 2 * F) + .00056 * E * S(2 * L + M) - .00042 * S(3 * L) + .00042 * E * S(M + 2 * F) + .00038 * E * S(M - 2 * F) - .00024 * E * S(2 * L - M) - .00017 * S(O);
    return new Date((jd - 2440587.5) * 864e5 - 69e3);
  }
  function znakKs(t, pel) {                                      // znak Księżyca: w nowiu ten sam co Słońca, w pełni przeciwny (numer jak w ZN)
    var n = (t - 9466848e5 - 432e5) / 864e5, r = Math.PI / 180, g = (357.528 + .9856003 * n) * r, L = 280.46 + .9856474 * n + 1.915 * Math.sin(g) + .02 * Math.sin(2 * g) + (pel ? 180 : 0);
    return (Math.floor(((L % 360) + 360) % 360 / 30) + 3) % 12;
  }
  function najblizsze() {                                        // dwie najbliższe fazy; dzisiejsza też się liczy
    var t = dzis(), r = +t.slice(0, 4), m = +t.slice(5, 7) - 1;
    return fazy(r, m).concat(fazy(m > 10 ? r + 1 : r, (m + 1) % 12)).filter(function (f) { return f.d >= t; }).slice(0, 2);
  }
  function fazy(rok, mi) {
    var w = [], k0 = Math.floor((rok + mi / 12 - 2000) * 12.3685) - 1, klucz = rok + '-' + ('0' + (mi + 1)).slice(-2);
    for (var i = 0; i < 8; i++) { var k = k0 + i / 2, dz = faza(k).toLocaleDateString('sv', { timeZone: 'Europe/Warsaw' }); if (dz.slice(0, 7) === klucz) w.push({ d: dz, n: k % 1 ? 'Pełnia' : 'Nów', z: znakKs(faza(k), k % 1) }); }
    return w;
  }
  window.enFazy = fazy;
  var KSIEZYC = { 'Nów': '🌑', 'Pełnia': '🌕' };
  // [w jakim znaku, temat praktyki, nów: opis, nów: pytanie, pełnia: opis, pełnia: pytanie] — kolejność jak w ZN; tradycja astrologiczna
  var KSW = [
    ['Koziorożcu', 'Plecy i kręgosłup', 'Koziorożec wchodzi na górę powoli i pewnie. To nów dla spokojnych, długich planów. Wybierz jedną małą rzecz, którą dasz radę powtarzać, i pozwól jej rosnąć.', 'Jaki jeden krok mogę robić regularnie, bez napinania się?', 'Ta pełnia pokazuje, ile już dźwigasz i ile udało Ci się zbudować. Zobacz swoją drogę, doceń ją i odłóż ciężar, który wcale nie jest Twój.', 'Co niosę z przyzwyczajenia, choć mogę to już odłożyć?'],
    ['Wodniku', 'Całe ciało', 'Wodnik lubi świeże powietrze i własne zasady. To nów na eksperyment: inny ruch, inna pora dnia, inna myśl o sobie. Nic nie musi wyglądać tak jak zawsze.', 'Czego chcę spróbować po swojemu?', 'Pełnia w Wodniku pyta o wolność. Może wyraźniej poczujesz, gdzie jest Ci za ciasno. Poruszaj całym ciałem i daj sobie więcej przestrzeni.', 'Gdzie potrzebuję więcej oddechu i swobody?'],
    ['Rybach', 'Sen i wyciszenie', 'Ryby zamykają krąg zodiaku. To najcichszy z nowiów, dobry na odpoczynek, sny i intuicję. Intencja może być dziś uczuciem, słowa przyjdą później.', 'Co podpowiada mi moja intuicja, kiedy robi się cicho?', 'Emocje mogą być teraz bliżej powierzchni. Pozwól im przepłynąć przez oddech i miękki ruch. Wrażliwość jest Twoją siłą.', 'Jakie uczucie prosi, żeby je zauważyć?'],
    ['Baranie', 'Więcej energii', 'Baran otwiera zodiak, więc to nów prawdziwego początku. Dużo tu ognia i odwagi. Zacznij, zanim poczujesz gotowość w stu procentach, a ciało samo złapie rytm.', 'Co chcę zacząć, choć jeszcze trochę się boję?', 'Pełnia w Baranie podkręca ogień: może pojawić się złość, niecierpliwość albo wielka chęć działania. Daj tej energii ruch, żeby pracowała dla Ciebie.', 'Na co mam teraz siłę i ochotę?'],
    ['Byku', 'Kark i barki', 'Byk zna wartość spokoju, smaku i dotyku. To nów na zadbanie o podstawy: sen, jedzenie, ciepło, ruch, który sprawia przyjemność. Mocne korzenie dają spokój.', 'Co daje mi prawdziwe poczucie bezpieczeństwa?', 'Ta pełnia zaprasza do ciała i zmysłów. Rozluźnij kark i barki, zwolnij i naciesz się tym, co już masz.', 'Za co chcę dziś podziękować swojemu ciału?'],
    ['Bliźniętach', 'Stres i napięcie', 'Bliźnięta to ciekawość, słowa i oddech. To nów na nową rozmowę, naukę albo pytanie, które od dawna chodzi Ci po głowie. Zapisz swoje myśli, zobaczysz je wyraźniej.', 'O czym chcę wreszcie porozmawiać, także ze sobą?', 'W głowie może być dziś głośno. Długi wydech pomaga oddzielić to, co ważne, od szumu. Po praktyce łatwiej usłyszeć siebie.', 'Która myśl wraca do mnie najczęściej i czego chce?'],
    ['Raku', 'Sen i wyciszenie', 'Rakiem w astrologii rządzi sam Księżyc, więc to nów bardzo osobisty. Dobry czas na dom, bliskość i czułość dla siebie. Zacznij od pytania, czego naprawdę Ci trzeba.', 'Jak mogę dziś zaopiekować się sobą?', 'Księżyc jest w Raku u siebie, dlatego ta pełnia bywa czuła i wzruszająca. Wróć do domu, do ciała, do oddechu. Możesz dziś przyjmować opiekę, a nie tylko ją dawać.', 'Przy kim i przy czym czuję się jak w domu?'],
    ['Lwie', 'Taniec i radość', 'Lew to serce i radość. To nów, żeby zrobić coś z czystej przyjemności i pokazać kawałek siebie. Włącz muzykę i zajmij całą przestrzeń.', 'Co sprawia, że świecę?', 'Ta pełnia lubi blask, śmiech i taniec. Otwórz klatkę piersiową, podnieś głowę i pozwól się zobaczyć. Twoja radość jest zaraźliwa.', 'Co mojego chcę pokazać światu?'],
    ['Pannie', 'Brzuch', 'Panna porządkuje i dba o codzienność. To nów na jeden prosty nawyk, który ułatwi Ci życie. Wystarczy mały i wykonalny.', 'Jaki drobny nawyk zrobi mi teraz dobrze?', 'Pełnia w Pannie pokazuje, gdzie za dużo od siebie wymagasz. Posprzątaj to, co przeszkadza, i zostaw resztę taką, jaka jest. Dobrze znaczy dobrze.', 'Z jakiego „muszę” mogę dziś zrezygnować?'],
    ['Wadze', 'Równowaga', 'Waga szuka harmonii i dobrych relacji. To nów, żeby na nowo ustawić proporcje między sobą a innymi. Stań na jednej nodze: równowaga to ciągły, drobny ruch.', 'Gdzie daję za dużo, a gdzie za mało?', 'Ta pełnia oświetla relacje. Widać wyraźniej, co jest wzajemne, a co wymaga rozmowy. Najpierw złap swój środek, potem mów.', 'Czego potrzebuję w relacjach, żeby czuć spokój?'],
    ['Skorpionie', 'Biodra i pośladki', 'Skorpion schodzi głęboko i nie boi się prawdy. To nów na szczerą intencję, taką tylko dla Ciebie. To, co stare, może zostać za progiem.', 'Jaka zmiana dojrzewa we mnie po cichu?', 'To jedna z mocniejszych pełni: dużo emocji i dużo prawdy. Rozluźnij biodra, oddychaj nisko i puść to, co trzymasz już tylko z nawyku.', 'Co chcę już puścić?'],
    ['Strzelcu', 'Nogi i stopy', 'Strzelec patrzy daleko i lubi drogę. To nów na marzenia, podróże i naukę. Wyznacz kierunek, a plan ułoży się po drodze.', 'Dokąd chcę iść dalej?', 'Pełnia w Strzelcu poszerza spojrzenie i dodaje wiary. Zobacz, ile drogi już za Tobą, i poczuj pod sobą mocne nogi.', 'Co nadaje mojej drodze sens?']
  ];
  var DOP = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];
  function kiedy(f) { var ile = Math.round((new Date(f.d) - new Date(dzis())) / 864e5); return (ile === 0 ? 'dzisiaj, ' : ile === 1 ? 'jutro, ' : '') + +f.d.slice(8) + ' ' + DOP[+f.d.slice(5, 7) - 1]; }
  function ksiezyc(okno, b, cicho) {                             // szerszy opis fazy + praktyka na ten dzień (ta sama dla wszystkich)
    var x = okno.querySelector('.en-ksiezyc'), f = najblizsze()[+b.dataset.f], k = KSW[f.z], p = f.n === 'Nów' ? 2 : 4, bylo = b.classList.contains('on');
    [].forEach.call(okno.querySelectorAll('[data-f]'), function (o) { o.classList.remove('on'); o.setAttribute('aria-expanded', 'false'); });
    if (bylo) { x.hidden = true; return; }
    b.classList.add('on'); b.setAttribute('aria-expanded', 'true'); x.hidden = false;
    x.innerHTML = '<b>' + f.n + ' w ' + k[0] + '</b><small>' + kiedy(f) + ' · ' + (f.n === 'Nów' ? 'czas na intencję i początek' : 'czas, żeby zobaczyć i odpuścić') + '</small><p>' + k[p] + '</p><blockquote><span>Pytanie do siebie</span>' + k[p + 1] + '</blockquote><div class="en-ks-pr"></div>';
    if (!cicho) x.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    if (window.enBrak && window.enBrak('energia-pelny-dostep')) return;
    nagrania().then(function (l) { l = l.filter(function (y) { return y.g.indexOf(k[1]) > -1; }); var m = x.querySelector('.en-ks-pr'); if (l.length && m) m.innerHTML = '<h4>Praktyka na ten czas</h4>' + wiersz(l[+f.d.replace(/-/g, '') % l.length]); }).catch(function () {});
  }
  // Karta miesiąca (energydaria.pl/home/app/karty/RRRR-MM.png). Od 28. dnia pokazuje się już następna, żeby zdążyć wysłać życzenia. Gdy pliku nie ma, blok się nie pokazuje.
  function kartaMies(x) {
    var t = new Date(), m = new Date(t.getFullYear(), t.getMonth() + (t.getDate() > 27 ? 1 : 0), 1), k = m.getFullYear() + '-' + ('0' + (m.getMonth() + 1)).slice(-2), nm = MIES[m.getMonth()];
    var u = (window.EN_BAZA || 'https://energydaria.pl/home/app/') + 'karty/' + k + '.png?v=3', plik = null, nazwaP = 'Energy Daria — ' + nm + ' ' + m.getFullYear() + '.png';
    fetch(u).then(function (r) { if (!r.ok) throw new Error(r.status); return r.blob(); }).then(function (b) {
      plik = new File([b], nazwaP, { type: 'image/png' });
      var adres = URL.createObjectURL(b), dziel = matchMedia('(pointer:coarse)').matches && navigator.canShare && navigator.canShare({ files: [plik] });
      var guzik = dziel ? '<button type="button" data-wyslij>Zapisz lub wyślij</button>' : '<a download="' + esc(nazwaP) + '" href="' + adres + '">Pobierz kartę</a>';
      var obraz = '<img alt="Karta miesiąca: ' + nm + '" src="' + adres + '">';
      x.innerHTML = '<h4>Karta na ' + nm + '</h4><div><button type="button" class="en-mini" aria-label="Zobacz kartę w dużym rozmiarze">' + obraz + '</button><span><b>Życzenia na cały miesiąc</b><p>Zachowaj dla siebie albo wyślij komuś bliskiemu.</p><button type="button" data-zobacz>Zobacz kartę</button></span></div>';
      x.hidden = false;
      x.onclick = function (e) {
        if (!e.target.closest('.en-mini,[data-zobacz]')) return;
        var w = d.createElement('div'), esk = function (k) { if (k.key === 'Escape') { k.stopImmediatePropagation(); zamk(); } }, zamk = function () { w.remove(); window.removeEventListener('keydown', esk, true); };
        w.className = 'en-duza en-kartam'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', 'Karta na ' + nm);
        w.innerHTML = '<button type="button" class="en-duza__x" aria-label="Zamknij">×</button>' + obraz + guzik;
        w.onclick = function (k) {
          if (k.target.closest('[data-wyslij]')) navigator.share({ files: [plik] }).catch(function () {});
          else if (!k.target.closest('a')) zamk();
        };
        window.addEventListener('keydown', esk, true); d.body.appendChild(w); w.querySelector('.en-duza__x').focus({ preventScroll: true });
      };
    }).catch(function () {});
  }
  function niebo(nowa) {
    var m = dzis().slice(0, 7), mi = +m.slice(5) - 1, n = wMies(m).length, ile = iloscG(mi), z = ZN[mi], r = {}, l = wMies(m);
    gwiazdy.forEach(function (g) { var k = g.d.slice(0, 7); if (k !== m) r[k] = (r[k] || 0) + 1; });
    var poprz = Object.keys(r).sort().reverse().slice(0, 12), duza = function (t) { return t.charAt(0).toUpperCase() + t.slice(1); };
    var okno = window.enOkno('<h3>Mój gwiazdozbiór</h3><p class="pod">Energia, Twoja towarzyszka zgodna z rytmem</p><div class="en-niebo">' + postac(mi, n, nowa) + '<b>' + duza(MIES[mi]) + ' · ' + z[0] + '</b><p>' +
      (n > ile ? 'Konstelacja świeci, a na niebie masz już ' + gwiazd(n) + ' ✨' : n === ile ? 'Cała konstelacja świeci ✨ Kolejne praktyki zapalą gwiazdy wokół niej.' : n ? gwiazd(n) + ' z ' + ile + '. Każda praktyka zapala kolejną.' : 'Po praktyce kliknij pod filmem „Zapal gwiazdę”, a konstelacja zacznie świecić.') + '</p></div>' +
      '<div class="en-znak"><b>' + z[0] + '</b><small>' + z[1] + '</small><p>' + z[2] + '</p></div>' +
      '<h4>Rytm Księżyca</h4><div class="en-fazy">' + najblizsze().map(function (f, i) { return '<button type="button" data-f="' + i + '" aria-expanded="false"><i>' + KSIEZYC[f.n] + '</i><span><b>' + f.n + ' w ' + KSW[f.z][0] + '</b><small>' + kiedy(f) + '</small><u>Czytaj</u></span></button>'; }).join('') + '</div><div class="en-ksiezyc" hidden></div>' +
      '<div class="en-kartam" hidden></div>' +
      (l.length ? '<h4>Twoje praktyki</h4><ul class="en-dziennik">' + l.slice().reverse().map(function (g) { return '<li><b>' + +g.d.slice(8) + '.' + g.d.slice(5, 7) + '</b><span data-id="' + g.id + '">' + esc(nazwa(g)) + '</span></li>'; }).join('') + '</ul>' : '') +
      (poprz.length ? '<h4>Twoje wcześniejsze niebo</h4><div class="en-dawne">' + poprz.map(function (k) { var i = +k.slice(5) - 1; return '<div>' + postac(i, r[k], false, true) + '<b>' + ZN[i][0] + '</b><small>' + MIES[i] + ' · ' + gwiazd(r[k]) + '</small></div>'; }).join('') + '</div>' : ''));
    okno.addEventListener('click', function (e) { var b = e.target.closest('[data-f]'); if (b) ksiezyc(okno, b); });
    // gwiazdy zapalone na innym urządzeniu przychodzą bez tytułów — dobieramy je z listy nagrań
    if (l.some(function (g) { return nazwa(g) === 'Praktyka'; }) && !(window.enBrak && window.enBrak('energia-pelny-dostep'))) nagrania().then(function () {
      l.forEach(function (g) { [].forEach.call(okno.querySelectorAll('.en-dziennik [data-id="' + g.id + '"]'), function (x) { x.textContent = nazwa(g); }); });
    }).catch(function () {});
    kartaMies(okno.querySelector('.en-kartam'));
    var dzisF = okno.querySelector('[data-f="0"]'); if (dzisF && najblizsze()[0].d === dzis()) ksiezyc(okno, dzisF, true);
  }

  // jedna linijka na Mojej Energii + przycisk pod filmem
  var rys = []; function odswiez() { rys.forEach(function (f) { f(); }); }
  function przyciskLekcji() {
    var id = +(s.match(/^\/products\/(?:energia-pelny-dostep|poranne-rozruchy|cialo-w-harmonii|kurs-cialo-w-harmonii|automasaz)[^?]*\/posts\/(\d+)/) || [0, 0])[1];
    if (!id || d.querySelector('.en-zapal')) return true;
    var rz = d.querySelector('.en-tv-rzad'), mac = d.querySelector('.mark-as-complete'), cel = rz || mac; if (!cel) return false;
    var b = d.createElement('button'); b.type = 'button'; b.className = 'en-zapal';
    var ma = function () { return gwiazdy.some(function (g) { return g.id === id && g.d === dzis(); }); };
    var f = function () { var on = ma(); b.classList.toggle('on', on); b.innerHTML = IKONA_G + (on ? 'Gwiazda zapalona. Zobacz niebo' : 'Po praktyce: zapal gwiazdę'); };
    b.onclick = function () {
      if (ma()) return niebo();
      var h = d.querySelector('h1.panel__title, .section--post h1, h1'), g = { d: dzis(), id: id, t: (h ? h.textContent : d.title).trim().replace(/\s+/g, ' ').slice(0, 120) };
      gwiazdy.push(g); pam(KL, gwiazdy); odswiez(); serwer([g]); niebo(true);
    };
    rys.push(f); f(); cel.parentNode.insertBefore(b, rz ? rz.nextSibling : mac); return true;
  }
  function naStarcie() {
    var w = d.querySelector('.en-start'); if (!w) return false; if (d.querySelector('.en-dwa')) return true;
    var x = d.createElement('div'); x.className = 'en-dwa';
    x.innerHTML = (window.enBrak && window.enBrak('energia-pelny-dostep') ? '' : '<button type="button" data-p="znajdz">' + window.enIkona('lupa') + '<span>Znajdź praktykę</span></button>') + '<button type="button" data-p="niebo">' + IKONA_G + '<span></span></button>';
    var f = function () { var n = wMies(dzis().slice(0, 7)).length, c = iloscG(+dzis().slice(5, 7) - 1); var fz = najblizsze()[0], za = fz ? Math.round((new Date(fz.d) - new Date(dzis())) / 864e5) : 9; x.querySelector('[data-p=niebo] span').textContent = za < 2 ? KSIEZYC[fz.n] + ' ' + (za ? 'Jutro ' : 'Dziś ') + fz.n.toLowerCase() + ' w ' + KSW[fz.z][0] : 'Mój gwiazdozbiór' + (n ? ' · ' + Math.min(n, c) + '/' + c : ''); }; rys.push(f); f();
    var po = w.querySelector('.en-gora-rzad'); w.insertBefore(x, po || w.firstChild); return true;
  }
  var st = d.createElement('style'), W = ':is(html.en-menu,#_) ';
  st.textContent =
    // lekcja: tytuł i nagłówki pod filmem spokojniejsze (Daria 30.12: „czasami za wielka”)
    (/\/posts\//.test(s) ? W + ':is(.section--product,main) :is(h1,.panel__title){font-size:26px!important;line-height:1.3!important}' + W + ':is(.section--product,main) .panel :is(h2,h3){font-size:21px!important;line-height:1.35!important}' + W + ':is(.section--product,main) .panel :is(h4,h5,h6,.panel__sub-title){font-size:17px!important;line-height:1.4!important}' + W + ':is(.section--product,main) .panel :is(p,li){font-size:17px!important;line-height:1.6!important}' +
      '@media(max-width:640px){' + W + ':is(.section--product,main) :is(h1,.panel__title){font-size:21px!important}' + W + ':is(.section--product,main) .panel :is(h2,h3){font-size:19px!important}' + W + ':is(.section--product,main) .panel :is(h4,h5,h6,.panel__sub-title,p,li){font-size:16px!important}}' : '') +
    // „Oznacz jako ukończone” robiło to samo co gwiazda — zostaje tylko w kursach krok po kroku
    (/^\/products\/(energia-pelny-dostep|poranne-rozruchy)/.test(s) ? W + '.mark-as-complete>.btn--completion{display:none!important}' : '') +
    W + '.en-pole{display:block;margin:12px 0 0!important}' + W + '.en-pole span{display:block;margin:0 0 5px;font-size:16px;font-weight:800;color:#5a2c69}' +
    W + '.en-pole select{appearance:none;-webkit-appearance:none;display:block;width:100%;height:54px;margin:0;padding:0 46px 0 18px;border:2px solid #d9bfe8;border-radius:16px;background:#fff url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%238b4899\' stroke-width=\'2.5\' stroke-linecap=\'round\'%3E%3Cpath d=\'M6 9l6 6 6-6\'/%3E%3C/svg%3E") no-repeat right 14px center/22px;color:#3b2519;font:700 18px "Nunito Sans",Nunito,sans-serif;cursor:pointer}' +
    '@media(min-width:641px){' + W + '.en-pole{display:inline-block;width:calc(50% - 6px);vertical-align:top}' + W + '.en-pole+.en-pole{margin-left:12px!important}}' +
    W + '.en-szuk{position:relative;margin:14px 0}' + W + '.en-szuk svg{position:absolute;right:16px;top:50%;width:22px;height:22px;margin-top:-11px;color:#8b4899;pointer-events:none}' + W + '.en-szuk .en-pr-q{display:block;margin:0;padding-right:50px;-webkit-appearance:none;appearance:none}' + W + '.en-pr-q::placeholder{color:#7d6a5e;opacity:1}' +
    W + '.en-dwa{display:flex;justify-content:center;gap:12px;margin:0 0 18px}' + W + '.en-dwa button{display:flex;align-items:center;justify-content:center;gap:10px;min-height:54px;padding:8px 22px;border:1.5px solid #8b5aa0;border-radius:99px;background:#452058;color:#fff8ea!important;font:800 17px/1.2 "Nunito Sans",Nunito,sans-serif;cursor:pointer}' +
    W + '.en-dwa svg{width:22px;height:22px;flex:0 0 22px;color:#ffd982!important;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}' + W + '.en-dwa span{color:#fff8ea!important}' +
    '@media(max-width:560px){' + W + '.en-dwa{gap:10px}' + W + '.en-dwa button{flex:1 1 0;padding:8px 10px;font-size:16px;text-align:left}}' +
    W + '.en-pr-q{width:100%;margin:10px 0 14px;padding:14px 18px;border:2px solid #d9bfe8;border-radius:16px;background:#fff;color:#3b2519;font:600 17px "Nunito Sans",Nunito,sans-serif}' +
    W + ':is(.en-zapal){display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:54px;margin:6px 0 14px;border:0;border-radius:99px;background:#ffb81f;color:#3b2519;font:800 18px "Nunito Sans",Nunito,sans-serif;cursor:pointer}' + W + ':is(.en-zapal) svg{width:22px;height:22px}' + W + '.en-los:disabled{opacity:.45}' +
    W + '.en-zapal{max-width:420px;margin:4px 0 16px}' + W + '.en-zapal.on{background:#452058;color:#ffd982}' +
    W + '.en-pr{display:flex;align-items:center;gap:14px;margin:0 0 8px!important;padding:8px;border-radius:16px;background:#fff;color:#3b2519!important;text-decoration:none!important}' + W + '.en-pr img{margin:0!important;width:116px;aspect-ratio:16/9;flex:0 0 116px;object-fit:cover;border-radius:10px;background:#f4e8ff}' +
    W + '.en-pr b{display:block;font-size:17px;line-height:1.3}' + W + '.en-pr small{display:block;margin-top:3px;font-size:15px;color:#6b5548}' +
    W + '.en-wiecej{display:block;margin:12px auto 0;padding:12px 22px;border:0;background:none;color:#8b4899;font:800 17px "Nunito Sans",Nunito,sans-serif;cursor:pointer}' +
    W + '.en-wrozba{position:relative;overflow:hidden;margin:0 0 18px;padding:18px 14px 16px;border-radius:22px;text-align:center;background:radial-gradient(circle at 12% 22%,#fff8ea 0 1px,transparent 1.6px),radial-gradient(circle at 88% 16%,#ffd982 0 1.4px,transparent 2px),radial-gradient(circle at 78% 74%,#fff8ea 0 1px,transparent 1.6px),linear-gradient(#24102e,#5a2a6b)}' + W + '.en-wrozba[hidden]{display:none}' +
    W + '.en-wrozba>b{display:block;font:600 20px/1.3 Lora,serif;color:#fff8ea}' + W + '.en-wrozba>small{font-size:15px;color:#e6d3ef}' +
    W + '.en-gw{position:relative;display:block;width:108px;height:108px;margin:14px auto 12px;padding:0;border:0;border-radius:50%;background:none;cursor:pointer}' + W + '.en-gw img{display:block;width:100%;height:100%;margin:0!important;border-radius:50%;box-shadow:0 0 30px rgba(255,184,31,.5);animation:en-puls 4s ease-in-out infinite}@keyframes en-puls{50%{box-shadow:0 0 52px rgba(255,184,31,.85);transform:scale(1.04)}}' +
    W + '.en-gw i{position:absolute;width:24px;height:24px;color:#ffd982;transition:opacity .4s}' + W + '.en-gw i:nth-child(1){left:-58px;top:12px}' + W + '.en-gw i:nth-child(2){right:-62px;top:4px}' + W + '.en-gw i:nth-child(3){left:-42px;bottom:4px;transform:scale(.65)}' + W + '.en-gw i:nth-child(4){right:-40px;bottom:12px;transform:scale(.7)}' + W + '.en-gw svg{display:block;width:100%;height:100%;animation:en-mig 3.5s ease-in-out var(--o) infinite}@keyframes en-mig{50%{opacity:.45;transform:scale(.8)}}' +
    W + '.leci .en-gw i{opacity:0}' + W + '.leci .en-gw img{animation:en-blysk .95s cubic-bezier(.5,0,.4,1) both}@keyframes en-blysk{60%{transform:rotate(300deg) scale(1.12);opacity:1;box-shadow:0 0 70px #ffb81f}100%{transform:rotate(420deg) scale(4.5);opacity:0}}' +
    W + '.en-karta{display:block;overflow:hidden;max-width:420px;margin:12px auto 0!important;border-radius:20px;background:#fffbf3;box-shadow:0 0 0 2px #ffb81f,0 0 34px rgba(255,184,31,.45);text-decoration:none!important;animation:en-odslon .7s cubic-bezier(.2,.7,.3,1) both}@keyframes en-odslon{from{opacity:0;transform:scale(.86)}}' + W + '.en-karta img{display:block;width:100%;margin:0!important;aspect-ratio:16/9;object-fit:cover}' +
    W + '.en-karta span{display:block;padding:14px 16px 16px;color:#3b2519}' + W + '.en-karta strong{display:block;font:600 21px/1.3 Lora,serif;color:#3b2519}' + W + '.en-karta small{display:block;margin:4px 0 12px;font-size:16px;color:#5b4639}' + W + '.en-karta em{display:block;padding:13px;border-radius:99px;background:#ffb81f;font:800 18px/1.2 "Nunito Sans",Nunito,sans-serif;color:#3b2519}' +
    W + '.en-gw-znow{min-height:44px;margin:10px 0 0;padding:6px 16px;border:0;background:none;color:#ffd982;font:700 16px "Nunito Sans",Nunito,sans-serif;text-decoration:underline;text-underline-offset:4px;cursor:pointer}@media(prefers-reduced-motion:reduce){.en-gw svg,.en-gw img,.en-karta{animation:none!important}}' +
    W + '.en-niebo{margin:12px 0 0;padding:18px 16px 20px;border-radius:22px;background:linear-gradient(#24102e,#5a2a6b);text-align:center}' + W + '.en-niebo b{display:block;margin-top:6px;color:#ffd982;font-size:21px;font-weight:800}' + W + '.en-niebo p{margin:4px 0 0!important;color:#fff8ea!important;font-size:16px!important;line-height:1.45}' +
    W + '.en-postac{display:block;width:100%;max-width:380px;height:auto;margin:0 auto;overflow:visible}' +
    W + '.en-znak{margin:14px 0 0;padding:14px 18px;border-radius:18px;background:#fff}' + W + '.en-znak b{font-size:18px}' + W + '.en-znak small{margin-left:8px;font-size:15px;color:#6b5548}' + W + '.en-znak p{margin:6px 0 0!important;font-size:16px!important;line-height:1.5;color:#3b2519!important}' +
    W + '.en-fazy{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0 0}' + W + '.en-fazy>button{text-align:left;border:2px solid transparent;color:#3b2519;font-family:inherit;cursor:pointer;display:flex;gap:10px;align-items:flex-start;padding:12px 14px;border-radius:18px;background:#fff}' + W + '.en-fazy .on{border-color:#ffb81f}' + W + '.en-fazy u{display:block;margin-top:4px;font-size:15px;font-weight:800;color:#8b4899;text-underline-offset:3px}' + W + '.en-ksiezyc{margin:10px 0 0;padding:18px;border-radius:20px;background:linear-gradient(#2b1437,#5a2a6b);color:#fff8ea}' + W + '.en-ksiezyc[hidden]{display:none}' + W + '.en-ksiezyc>b{display:block;font:600 22px/1.3 Lora,serif;color:#ffd982}' + W + '.en-ksiezyc>small{font-size:15px;color:#e6d3ef}' + W + '.en-ksiezyc>p{margin:10px 0 14px!important;font-size:17px!important;line-height:1.55;color:#fff8ea!important}' + W + '.en-ksiezyc blockquote{margin:0!important;padding:14px 16px!important;border:0!important;border-radius:16px;background:rgba(255,255,255,.1);font:italic 500 19px/1.4 Lora,serif;color:#fff8ea}' + W + '.en-ksiezyc blockquote span{display:block;margin-bottom:4px;font:800 14px "Nunito Sans",Nunito,sans-serif;color:#ffd982}' + W + '.en-ksiezyc h4{color:#ffd982!important}' + W + '.en-fazy i{font-size:24px;font-style:normal;line-height:1.1}' + W + '.en-fazy b{display:block;font-size:16px;line-height:1.25}' + W + '.en-fazy small{display:block;margin-top:2px;font-size:14px;line-height:1.35;color:#5b4639}' +
    W + '.en-kartam[hidden]{display:none}' + W + '.en-kartam>div{display:flex;gap:18px;align-items:center;padding:14px;border-radius:20px;background:#fff}' + W + '.en-kartam img{display:block;width:124px;flex:0 0 124px;margin:0!important;border-radius:12px}' + W + '.en-kartam b{display:block;font-size:18px;line-height:1.3;color:#3b2519}' + W + '.en-kartam p{margin:6px 0 14px!important;font-size:16px!important;line-height:1.45;color:#5b4639!important}' + W + '.en-kartam :is(button,a){display:inline-block;min-height:48px;padding:13px 20px;border:0;border-radius:99px;background:#ffb81f;color:#3b2519!important;font:800 16px/1.3 "Nunito Sans",Nunito,sans-serif;text-decoration:none!important;cursor:pointer}' +
    W + '.en-kartam .en-mini{min-height:0;padding:0;background:none;border-radius:12px;flex:0 0 132px;cursor:zoom-in}' + W + '.en-kartam .en-mini img{width:132px}' +
    W + '.en-duza{position:fixed;inset:0;z-index:9998;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:64px 10px calc(18px + env(safe-area-inset-bottom));background:rgba(20,8,27,.94);box-sizing:border-box}' + W + '.en-duza img{width:auto;max-width:100%;max-height:calc(100% - 70px);min-height:0;flex:0 1 auto;border-radius:16px;object-fit:contain}' +
    W + '.en-duza .en-duza__x{position:absolute;top:12px;right:12px;width:46px;height:46px;min-height:0;padding:0;border-radius:50%;background:#f4e8ff;color:#5a2c69!important;font-size:26px;line-height:1}' +
    W + '.en-dawne{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px}' + W + '.en-dawne>div{padding:12px 10px;border-radius:18px;background:#431f53;text-align:center}' + W + '.en-dawne b{display:block;margin-top:6px;font-size:16px;color:#ffd982}' + W + '.en-dawne small{font-size:14px;color:#fff8ea}' + W + '.en-postac .nowa{animation:en-zapal 1.6s cubic-bezier(.2,.7,.3,1) both}@keyframes en-zapal{0%{transform:scale(.2);opacity:0}55%{transform:scale(2);opacity:1}100%{transform:scale(1)}}@media(prefers-reduced-motion:reduce){.en-postac .nowa{animation:none!important}}' +
    W + '.en-dziennik{margin:0!important;padding:0!important;list-style:none!important}' + W + '.en-dziennik li{margin:0!important;padding:10px 0;border-bottom:1px solid #eadff0;font-size:16px;line-height:1.35;color:#3b2519}' + W + '.en-dziennik b{display:inline-block;min-width:58px;margin-right:8px;color:#8b4899}';
  d.head.appendChild(st);
  d.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-p]'); if (!b) return; e.preventDefault(); if (b.dataset.p === 'znajdz') znajdz(); else niebo(); });
  var ile = 0, t = setInterval(function () { var ok = s === '/library' ? naStarcie() : /\/posts\//.test(s) ? przyciskLekcji() : true; if (ok || ++ile > 40) clearInterval(t); }, 250);
  serwer();
})();
/* <<< PRAKTYKA */
/* >>> MENU STRONY WEJŚCIOWEJ (31.12.2026) — to samo menu, co w środku Energii, na stronach poza biblioteką (energia.energydaria.pl, konto, logowanie).
   Zalogowani: nazwy i kolejność jak na dolnym pasku. Goście: Zaloguj się, Dołącz, 8 dni, Oferta — jak na energydaria.pl. */
(function () {
  var d = document, H = d.documentElement, s = location.pathname.replace(/\/$/, '');
  if (/^\/(library|products\/|offers\/|admin)/.test(s) || H.classList.contains('en-menu') || H.classList.contains('en-wm')) return;
  var kto = (window.Kajabi || {}).currentSiteUser || {}, mam = !!(kto.type && kto.type !== 'Guest') && !/^\/(login|password)/.test(s);   // ekran logowania = menu dla gości
  var IK = {
    dom: '<path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/>',
    slonce: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    joga: '<circle cx="12" cy="4.3" r="2.3"/><path d="M12 7.2v6.3M12 9.2c-2.6.8-4.4 2.6-5.3 5.3M12 9.2c2.6.8 4.4 2.6 5.3 5.3M3 18.6c2.6-2.8 6.8-3.2 9-1.2 2.2-2 6.4-1.6 9 1.2M4.5 20.2c4.8 1.4 10.2 1.4 15 0"/>',
    ruch: '<circle cx="13" cy="4" r="2.2"/><path d="M4.5 5.5l6 4 5-.5 4-4M12.5 9.3L11.5 14.5M11.5 14.5L6 16.5l-1.5 4.5M11.5 14.5l5 2 .5 5"/>',
    telefon: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.6"/><path d="M12 7.5v6M9 10.5h6M10.8 18.6h2.4"/>',
    mikrofon: '<rect x="8.8" y="2.5" width="6.4" height="11.5" rx="3.2"/><path d="M5.3 11.2a6.7 6.7 0 0 0 13.4 0M12 17.9v3.6M8.5 21.5h7"/>',
    serce: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    torba: '<path d="M5 8h14l1 12.5H4zM8.5 10.5V7a3.5 3.5 0 0 1 7 0v3.5"/>',
    prezent: '<path d="M4 9h16v4H4zM5.5 13v8h13v-8M12 9v12M12 9C9 9 7 7.500 7.500 5.500S11 4 12 9c1-5 4-5.500 4.500-3.500S15 9 12 9z"/>',
    wejdz: '<circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4Z"/>',
    konto: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.500c1-4 4-6 7.500-6s6.500 2 7.500 6"/>',
    wyjdz: '<path d="M14 4H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h8M10.500 12H20M16.500 8.500L20 12l-3.500 3.500"/>'
  };
  var EN = 'https://energydaria.pl/home/';
  // [nazwa, opis, adres, ikonka, rodzaj]; rodzaj: zl = żółty, maly = pod kreską, g = widoczne też na górnym pasku komputera
  var P = mam ? [
    ['Moja Energia', 'Twoja strona startowa', '/library', 'dom', 'zl g'],
    ['Rozruchy', 'poranki na żywo i nagrania', '/products/poranne-rozruchy', 'slonce', 'g'],
    ['Ruch', 'cała biblioteka ćwiczeń', '/products/energia-pelny-dostep', 'ruch', 'g'],
    ['Relaks', 'oddech, relaksacje i cisza', '/products/energia-pelny-dostep#en-gr-oddech', 'joga', 'g'],
    ['Rozmowy', 'rozmowy o wzroście', '/products/spotkania', 'mikrofon', 'g'],
    ['Moje ulubione', 'lekcje, do których lubisz wracać', '/library?ulubione=1', 'serce', ''],
    ['Oferta', 'programy, kursy i ceny', EN + 'oferta/', 'torba', 'g'],
    ['Dodaj Energię na telefon', 'ikonka na ekranie głównym, jak aplikacja', '#telefon', 'telefon', ''],
    ['Ustawienia konta', '', '/settings/account', 'konto', 'maly'],
    ['Wyloguj się', '', '/logout', 'wyjdz', 'maly']
  ] : [
    ['Zaloguj się', 'mam już konto w Energii', '/login', 'wejdz', 'g'],
    ['Dołącz do Energii', 'wybierz wariant i kup dostęp', EN + 'dolacz/', 'slonce', 'zl g'],
    ['8 dni za darmo', 'wypróbuj, bez podawania karty', EN + '8-dni/', 'prezent', 'g'],
    ['Oferta', 'poczytaj o programach i kursach', EN + 'oferta/', 'torba', 'g'],
    ['Strona Energy Daria', 'o mnie, wyjazdy, studio', 'https://energydaria.pl/', 'dom', 'maly']
  ];
  function ik(n) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + IK[n] + '</svg>'; }
  var W = ':is(html.en-wm,#_) ', F = 'font-family:"Nunito Sans",Nunito,system-ui,sans-serif!important;', st = d.createElement('style');
  st.textContent = W + ':is(.header .hamburger,.header__block--menu,.header__block--user,.header__block--cta,.header__content--mobile){display:none!important}' +
    W + '.header__container{display:flex!important;align-items:center!important;justify-content:space-between!important;flex-wrap:nowrap!important}' +
    W + ':is(.en-wn,.en-wo) svg{fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}' +
    W + '.en-wn{display:flex;align-items:center;gap:2px;margin-left:auto}' +
    W + '.en-wn a,' + W + '.en-wn button{' + F + 'display:inline-flex;align-items:center;gap:8px;margin:0!important;padding:10px 14px!important;border:0;border-radius:99px;background:none;color:#3b2519!important;font-size:16px!important;font-weight:700!important;line-height:1.2!important;white-space:nowrap;text-decoration:none!important;cursor:pointer}' +
    W + '.en-wn :is(a,button):hover{background:#f4e8ff}' + W + ':is(.en-wn,#_) a.zl{background:#ffb81f;margin:0 6px!important}' +
    W + '.en-wn button{border:1px solid #e5d9cc;background:#fff}' + W + '.en-wn svg{width:22px;height:22px}' +
    '@media(max-width:1099px){' + W + '.en-wn a{display:none!important}}' +
    'html.en-wm:has(.en-wo-tlo) #en-dymek{display:none!important}' +
    '.en-wo-tlo{position:fixed;inset:0;z-index:2147483000;background:rgba(20,8,27,.66);display:flex;align-items:center;justify-content:center;padding:20px}' +
    W + '.en-wo{' + F + 'position:relative;box-sizing:border-box;width:100%;max-width:460px;max-height:88vh;overflow-y:auto;outline:none;background:#fdfaf5;border-radius:26px;padding:22px;color:#3b2519;text-align:left}' + W + '.en-wo *{box-sizing:border-box}' +
    W + '.en-wo h3{margin:4px 48px 14px 0!important;font:600 27px/1.2 Lora,Georgia,serif!important;color:#3b2519!important}' +
    W + '.en-wo__x{position:absolute;top:16px;right:16px;width:44px;height:44px;border:0;border-radius:50%;background:#f4e8ff;color:#5a2c69;font-size:26px;line-height:1;cursor:pointer}' +
    W + '.en-wo a{' + F + 'display:flex;align-items:center;gap:16px;margin:8px 0 0!important;padding:11px 16px;border-radius:18px;background:#fff;box-shadow:0 2px 10px rgba(59,37,25,.07);color:#3b2519!important;text-decoration:none!important}' +
    W + '.en-wo svg{width:28px;height:28px;flex:0 0 28px;color:#8b4899}' + W + '.en-wo b{display:block;font-size:18px;font-weight:800;line-height:1.25}' + W + '.en-wo small{display:block;margin-top:1px;font-size:15px;line-height:1.3;color:#6b5548}' +
    W + '.en-wo a.zl{background:#ffb81f}' + W + '.en-wo a.zl :is(svg,small){color:#3b2519}' +
    W + '.en-wo a.maly{background:none;box-shadow:none;margin:0!important;padding:10px 16px}' + W + '.en-wo a.maly b{font-size:16px;font-weight:700}' + W + '.en-wo a.maly svg{width:24px;height:24px}' + W + '.en-wo i{display:block;height:1px;margin:14px 0 6px;background:#eadff0}' +
    '@media(max-width:640px){.en-wo-tlo{align-items:flex-end;padding:0}' + W + '.en-wo{max-width:none;border-radius:26px 26px 0 0;padding:20px 16px calc(20px + env(safe-area-inset-bottom))}}';
  function zamknij() { var t = d.querySelector('.en-wo-tlo'); if (t) t.remove(); d.body.style.overflow = ''; }
  function otworz() {
    zamknij(); var kreska = 0, t = d.createElement('div'); t.className = 'en-wo-tlo';
    t.innerHTML = '<div class="en-wo" role="dialog" aria-modal="true" aria-label="Menu" tabindex="-1"><button type="button" class="en-wo__x" aria-label="Zamknij">×</button><h3>Menu</h3>' + P.map(function (p) {
      if (p[2] === '#telefon' && !window.enNaTelefon) return '';
      return (/maly/.test(p[4]) && !kreska++ ? '<i></i>' : '') + '<a class="' + p[4] + '" href="' + p[2] + '">' + ik(p[3]) + '<span><b>' + p[0] + '</b>' + (p[1] ? '<small>' + p[1] + '</small>' : '') + '</span></a>';
    }).join('') + '</div>';
    t.addEventListener('click', function (e) {
      if (e.target === t || e.target.className === 'en-wo__x') return zamknij();
      var a = e.target.closest('a'); if (!a) return;
      if (a.getAttribute('href') === '#telefon') { e.preventDefault(); zamknij(); window.enNaTelefon(); }
    });
    d.body.appendChild(t); d.body.style.overflow = 'hidden'; t.firstChild.focus({ preventScroll: true });
  }
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape') zamknij(); });
  window.addEventListener('pageshow', function (e) { if (e.persisted) zamknij(); });
  function start() {
    var c = d.querySelector('.header__content--desktop .header__container'); if (!c) return;
    d.head.appendChild(st); H.classList.add('en-wm');
    if (/^\/login/.test(s)) {
      // „Musisz się zalogować…” na czerwono wyglądało jak błąd po zwykłym kliknięciu „Zaloguj się”; inne komunikaty (np. złe hasło) zostają
      [].forEach.call(d.querySelectorAll('body *'), function (e) { if (!e.children.length && /^\s*(Musisz się zalogować|You need to sign in)/.test(e.textContent) && !/SCRIPT|STYLE/.test(e.tagName)) e.style.display = 'none'; });
      var h = d.querySelector('main a[href*="password/new"],a[href*="password/new"]');
      if (h) { var b = d.createElement('p'); b.style.cssText = 'margin:22px 0 0;text-align:center;font-size:16px;color:#3b2519'; b.innerHTML = 'Nie masz jeszcze konta? <a href="' + EN + 'dolacz/" style="color:#8b4899;font-weight:700;text-decoration:underline">Dołącz do Energii</a>'; h.parentNode.insertBefore(b, h.nextSibling); }
    }
    var n = d.createElement('nav'); n.className = 'en-wn'; n.setAttribute('aria-label', 'Menu Energii');
    n.innerHTML = P.filter(function (p) { return / ?g$/.test(p[4]); }).map(function (p) { return '<a class="' + p[4] + '" href="' + p[2] + '">' + p[0] + '</a>'; }).join('') + '<button type="button" aria-label="Otwórz menu">' + ik('menu') + 'Menu</button>';
    n.lastChild.addEventListener('click', otworz); c.appendChild(n);
    if (mam) fetch('/library', { credentials: 'same-origin' }).then(function (r) { if (!r.ok || !/\/library/.test(r.url)) throw 0; return r.text(); }).then(function (h) {
      // części Energii, do których ktoś nie ma dostępu: kłódka i zakup zamiast błędu Kajabi (gdy nie da się sprawdzić, nic nie zamykamy)
      var x = new DOMParser().parseFromString(h, 'text/html'); if (!x.querySelector('#section-header') || !x.querySelector('main')) return;
      var l = [].map.call(x.querySelectorAll('.products__list a[href]'), function (a) { return a.getAttribute('href'); }).join(' ') + ' ';
      P.forEach(function (p) {
        var m = p[2].match(/^\/products\/[^#]+/); if (!m || new RegExp(m[0] + '[/?# ]').test(l)) return;
        [].forEach.call(n.querySelectorAll('a[href="' + p[2] + '"]'), function (a) { a.href = EN + 'dolacz/'; a.textContent = p[0] + ' 🔒'; });
        p[2] = EN + 'dolacz/'; p[0] += ' 🔒'; p[1] = 'w ramach Energii, od 55 zł/mies.';
      });
    }).catch(function () {});
  }
  if (d.body) start(); else d.addEventListener('DOMContentLoaded', start);
})();
/* WYLOGUJ SIĘ (31.12.2026): Kajabi przyjmuje /logout tylko jako polecenie DELETE; zwykły link otwierał stronę 404. Dotyczy obu naszych menu.
   Wysyłamy polecenie w tle i sami przechodzimy na stronę wejściową, więc strona błędu nie ma kiedy się pokazać.
   Gdy ktoś i tak trafi na /logout (stare, nieodświeżone menu), wylogowanie kończy się samo. */
(function () {
  var trwa = false;
  function wyloguj() {
    if (trwa) return; trwa = true;
    var m = document.querySelector('meta[name="csrf-token"]'), b = new URLSearchParams();
    b.append('_method', 'delete'); b.append('authenticity_token', m ? m.content : '');
    var dalej = function () { location.replace('/'); };
    setTimeout(dalej, 6000);
    fetch('/logout', { method: 'POST', credentials: 'same-origin', redirect: 'manual', body: b }).then(dalej, dalej);
  }
  if (/^\/logout\/?$/.test(location.pathname)) { document.documentElement.style.visibility = 'hidden'; wyloguj(); return; }
  window.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('.en-wo a[href="/logout"],.en-okno a[href="/logout"]'); if (!a) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var n = a.querySelector('b'); if (n) n.textContent = 'Wylogowuję…';
    wyloguj();
  }, true);
})();
