/* Energia: strona „Moja Energia” (/library) — pierwsza strona po zalogowaniu (Daria 27.10.2026).
   Kolejność: Najbliższe spotkania · Nowości w Energii · Energia w telefonie · Ostatnio otwierane · Twoje programy.
   Pasek spotkań i Nowości to te same skrypty co wcześniej na stronie Energii (kopie z motywów Kajabi),
   tu pobierają dane ze Spotkań i ze strony Energii. Wczytuje go energia-app.js tylko na /library. */
(function () {
  if (!/^\/library\/?$/.test(location.pathname) || document.querySelector('.en-start')) return;
  var u = (window.Kajabi || {}).currentSiteUser || {};
  if (!u.type || u.type === 'Guest') return;

  // ——— Najbliższe spotkania (kopia z kajabi-najblizsze-spotkania.html) ———
  var SPOT = (function () {
  var LIVE = 'https://energia.energydaria.pl/products/spotkania/courses/live_rooms/1009364';
  var ROZRUCH = 'https://energia.energydaria.pl/products/poranne-rozruchy/courses/live_rooms/992905';
  var ICS = 'https://energydaria.pl/home/podpowiedz/kalendarz.php';
  var KLUCZ_S = 'energia-spotkania-v1', WAZNOSC = 10 * 60 * 1000;
  var MIES = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];
  var SKROT = ['STY', 'LUT', 'MAR', 'KWI', 'MAJ', 'CZE', 'LIP', 'SIE', 'WRZ', 'PAŹ', 'LIS', 'GRU'];
  var DNI = ['niedziela', 'poniedziałek', 'wtorek', 'środa', 'czwartek', 'piątek', 'sobota'];
  var WZOR = new RegExp('^\\s*(\\d{1,2})\\s+(' + MIES.join('|') + ')\\s*,?\\s*(\\d{1,2})[:.](\\d{2})(?:\\s*[–-]\\s*(\\d{1,2})[:.](\\d{2}))?\\s*[—–-]\\s*(.+)$', 'i');

  var css = '.en-spot{margin:0 0 28px;padding:22px 24px;border-radius:20px;background:#fff;box-shadow:0 10px 30px rgba(139,72,153,.12);border-top:5px solid #2ec4cc;color:#3b2519}' +
    '.en-spot h3{margin:0 0 4px;color:#3b2519;font-size:24px}.en-spot p.en-podpis{margin:0 0 12px;color:#8b4899;font-size:15px}' +
    '.en-spot__w{display:flex;align-items:center;gap:14px;padding:12px 0;border-top:1px solid #f1e6da}.en-spot__w:first-of-type{border-top:0}' +
    '.en-spot__d{flex:0 0 58px;text-align:center;border-radius:12px;background:#f4e8ff;color:#8b4899;padding:6px 0;font-size:12px;font-weight:700;line-height:1.15}' +
    '.en-spot__d b{display:block;font-size:22px}' +
    '.en-spot__t{flex:1;min-width:0}.en-spot__t a,.en-spot__t span.en-spot__n{color:#3b2519!important;font-weight:700;font-size:16px;text-decoration:none!important}' +
    '.en-spot__t small{display:block;color:#8a7468;font-size:13px;margin-top:2px}' +
    '.en-spot__tag{display:inline-block;margin-top:4px;font-size:12px;font-weight:700;background:#fff1cf;color:#7a4d00;border-radius:99px;padding:2px 9px}' +
    '.en-spot__b{flex:0 0 auto;display:inline-block;border-radius:99px;padding:8px 14px;font-size:14px;font-weight:800;text-decoration:none!important;white-space:nowrap;cursor:pointer}' +
    '.en-spot__b--zl{background:#ffb81f;color:#3b2519!important}.en-spot__b--ob{border:2px solid #8b4899;color:#8b4899!important;background:#fff}' +
    '.en-spot__wiecej{display:inline-block;margin-top:10px;color:#007f8c!important;font-weight:700;text-decoration:none!important}' +
    '.en-spot__bb{flex:0 0 auto;display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end}.en-spot__bb .en-spot__b{margin-left:0!important}' +
    '@media(max-width:560px){.en-spot__bb{margin-left:72px;justify-content:flex-start}.en-spot{padding:18px 16px}.en-spot__w{flex-wrap:wrap;row-gap:8px}.en-spot__t{flex:1 1 calc(100% - 72px)}.en-spot__b{margin-left:72px}}';

  function parsuj(html) { return new DOMParser().parseFromString(html, 'text/html'); }
  function pobierz(url) { return fetch(url, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(parsuj); }
  function utc(d) { return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''); }

  // lekcje widać od razu na stronie Spotkań; gdyby dział był kafelkiem, zaglądamy też do niego
  function terminy() {
    return pobierz('/products/spotkania').then(function (d) {
      var a = [].slice.call(d.querySelectorAll('a[href*="/categories/"]')).filter(function (x) { return /najbli/i.test(x.textContent) && !/\/posts\//.test(x.href); })[0];
      return a ? pobierz(a.getAttribute('href').split('?')[0]).then(function (d2) { return [d, d2]; }) : [d];
    }).then(function (docs) {
      var teraz = new Date(), lista = [], byly = {};
      docs.forEach(function (d) { [].slice.call(d.querySelectorAll('.syllabus__item')).forEach(function (it) {
        var a = it.querySelector('a[href*="/posts/"]'); if (!a || byly[a.getAttribute('href')]) return;
        byly[a.getAttribute('href')] = 1;
        var tyt = (it.querySelector('.syllabus__title') || a).textContent.replace(/\s+/g, ' ').trim();
        var m = tyt.match(WZOR); if (!m) return;
        var mies = MIES.indexOf(m[2].toLowerCase()), rok = teraz.getFullYear();
        var start = new Date(rok, mies, +m[1], +m[3], +m[4]);
        if (start - teraz < -60 * 864e5) start.setFullYear(rok + 1); // termin na styczeń wpisany w grudniu
        var koniec = m[5] ? new Date(start.getFullYear(), mies, +m[1], +m[5], +m[6]) : new Date(+start + 60 * 6e4);
        if (koniec < teraz) return;
        var nazwa = m[7].trim(), platne = /płatn/i.test(nazwa);
        nazwa = nazwa.replace(/\s*[·•|-]?\s*płatn\w*\s*$/i, '').trim();
        lista.push({ s: +start, e: +koniec, n: nazwa, p: platne, u: a.getAttribute('href').split('?')[0], g: m[3] + ':' + m[4] + (m[5] ? '–' + m[5] + ':' + m[6] : '') });
      }); });
      return lista.sort(function (x, y) { return x.s - y.s; });
    }).catch(function () { return []; });
  }

  function kalendarz(x) {
    var s = utc(new Date(x.s)), e = utc(new Date(x.e)), u = location.origin + x.u;
    if (/iPhone|iPad|Macintosh/.test(navigator.userAgent) && !/Chrome|Android/.test(navigator.userAgent))
      return ICS + '?t=' + encodeURIComponent(x.n) + '&s=' + s + '&e=' + e + '&u=' + encodeURIComponent(u);
    return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(x.n) +
      '&dates=' + s + '/' + e + '&details=' + encodeURIComponent('Wejście: ' + u) + '&ctz=Europe/Warsaw';
  }

  function wiersz(d, nazwa, link, pod, tag, btn) {
    return '<div class="en-spot__w"><div class="en-spot__d">' + d + '</div><div class="en-spot__t">' +
      (link ? '<a href="' + link + '">' + nazwa + '</a>' : '<span class="en-spot__n">' + nazwa + '</span>') +
      '<small>' + pod + '</small>' + (tag ? '<span class="en-spot__tag">' + tag + '</span>' : '') + '</div>' + btn + '</div>';
  }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function rysuj(box, lista) {
    var teraz = Date.now(), ile = 3;
    lista = lista.filter(function (x) { return x.e > teraz; }).slice(0, ile);
    var h = '<h3>☀️ Najbliższe spotkania</h3>' + '';
    // do 11.12.2026 Rozruchy tylko z nagrań (camp Darii na Sri Lance) — 12.12 wraca „Dołącz” na żywo
    // 17.12.2026 Rozruch na żywo odwołany (gardło Darii) — tylko ten dzień
    if (Date.now() >= Date.UTC(2026, 11, 16, 23, 0) && Date.now() < Date.UTC(2026, 11, 17, 23, 0))
      h += wiersz('dziś<b>17.12</b>', 'Poranne Rozruchy', '/products/poranne-rozruchy', 'dziś bez transmisji — poćwicz z nagrania · na żywo jutro', '', '<a class="en-spot__b en-spot__b--zl" href="/products/poranne-rozruchy/categories/2160747590">Ćwicz</a>');
    else if (Date.now() < Date.UTC(2026, 11, 11, 23, 0))
      h += wiersz('do<b>11.12</b>', 'Poranne Rozruchy', '/products/poranne-rozruchy', 'z nagrań · na żywo wracają 12 grudnia', '', '<a class="en-spot__b en-spot__b--zl" href="/products/poranne-rozruchy">Ćwicz</a>');
    else
      h += wiersz('pn–pt<b>6:16</b>', 'Poranne Rozruchy', '', 'codziennie na żywo, 30 minut', '', '<a class="en-spot__b en-spot__b--zl" href="' + ROZRUCH + '">Dołącz</a>');
    lista.forEach(function (x) {
      var d = new Date(x.s), btn;
      if (x.p) btn = '<a class="en-spot__b en-spot__b--ob" href="' + x.u + '">Zobacz</a>';
      // „Dołącz” widać od początku, „+ Kalendarz” obok aż do pół godziny przed startem (Daria 27.10)
      else btn = '<span class="en-spot__bb"><a class="en-spot__b en-spot__b--zl" href="' + LIVE + '">Dołącz</a>' +
        (x.s - teraz < 30 * 6e4 ? '' : '<a class="en-spot__b en-spot__b--ob" href="' + kalendarz(x) + '" target="_blank" rel="noopener">+ Kalendarz</a>') + '</span>';
      h += wiersz(SKROT[d.getMonth()] + '<b>' + d.getDate() + '</b>', esc(x.n), x.u,
        DNI[d.getDay()] + ', ' + x.g + (x.p ? '' : ' · w cenie Energii'), x.p ? 'płatne · −50% dla Ciebie' : '', btn);
    });
    h += '<a class="en-spot__wiecej" href="/products/spotkania">Rozmowy i nagrania →</a>';
    box.innerHTML = h;
  }


    return { css: css, terminy: terminy, rysuj: rysuj, KLUCZ: KLUCZ_S, WAZNOSC: WAZNOSC };
  })();

  // ——— Nowości w Energii (kopia z kajabi-nowosci-w-energii.html; działy z pobranej strony Energii) ———
  var NOW = (function () {
    var ILE = 4, KLUCZ = 'energia-nowosci-start-v2', WAZNOSC = 30 * 60 * 1000;
  var POMIN = /zacznij tutaj|jak korzystać|ćwicz z telefonu|witaj w energii/i;
  var css = '.en-nowosci{margin:0 0 28px;padding:22px 24px;border-radius:20px;background:#fff;box-shadow:0 10px 30px rgba(139,72,153,.12);border-top:5px solid #2ec4cc}' +
    '.en-nowosci h3{margin:0 0 4px;color:#3b2519;font-size:24px}' +
    '.en-nowosci p.en-podpis{margin:0 0 16px;color:#8b4899;font-size:15px}' +
    '.en-nowosci__rzad{display:flex;gap:16px;overflow-x:auto;padding-bottom:6px;scroll-snap-type:x mandatory}' +
    '.en-nowosci__kafel{position:relative;flex:0 0 220px;scroll-snap-align:start;border-radius:14px;overflow:hidden;background:#fdfaf5;text-decoration:none!important;color:#3b2519!important;box-shadow:0 4px 14px rgba(59,37,25,.08);transition:transform .2s}' +
    '.en-nowosci__kafel:hover{transform:translateY(-3px)}' +
    '.en-nowosci__kafel img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;background:#f4e8ff}' +
    '.en-nowosci__tekst{padding:10px 12px 12px}.en-nowosci__tekst small{display:block;color:#007f8c;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.06em}' +
    '.en-nowosci__tekst b{display:block;font-size:15px;line-height:1.3;margin-top:3px}' +
    '.en-nowe{position:absolute;top:8px;left:8px;background:#ffb81f;color:#3b2519;font-size:11px;font-weight:800;letter-spacing:.08em;padding:4px 9px;border-radius:99px}';

  function parsuj(html) { return new DOMParser().parseFromString(html, 'text/html'); }
  function pobierz(url) { return fetch(url, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(parsuj); }
  function id(h) { var r = (h || '').match(/posts\/(\d+)/); return r ? +r[1] : 0; }
  // lekcje z działu (także z kolejnych stron i z poddziałów)
  function dzial(url, nazwa, glebia) {
    return pobierz(url).then(function (d) {
      var wynik = [], dalej = [];
      [].slice.call(d.querySelectorAll('.section__body .syllabus .syllabus__item, .syllabus .syllabus__item')).forEach(function (it) {
        var a = it.querySelector('a[href]'); if (!a) return;
        var h = a.getAttribute('href'), t = (it.querySelector('.syllabus__title') || it).textContent.trim();
        if (/\/posts\/\d+/.test(h)) {
          var img = it.querySelector('img');
          wynik.push({ id: id(h), u: h.split('?')[0], t: t, img: img ? img.getAttribute('src') : '', p: nazwa });
        } else if (/\/categories\/\d+/.test(h) && glebia < 2) dalej.push(dzial(h.split('?')[0], nazwa, glebia + 1));
      });
      var nast = d.querySelectorAll('.syllabus a[href*="page="]');
      var n = nast.length ? nast[nast.length - 1].getAttribute('href') : null;
      if (n && n !== url && glebia < 5) dalej.push(dzial(n, nazwa, glebia + 1));
      return Promise.all(dalej).then(function (r) { return r.reduce(function (a, b) { return a.concat(b); }, wynik); });
    }).catch(function () { return []; });
  }
  // „Rozmowy o wzroście” (filmy z YouTube) są w innym produkcie niż Energia — też mają trafiać do Nowości (Daria 28.12)
  function rozmowy() {
    var DZ = '/products/spotkania/categories/2161366572', N = 'Rozmowy o wzroście';
    return Promise.all([dzial(DZ, N, 2), dzial('/products/spotkania', N, 5)]).then(function (r) {
      return r[0].concat(r[1]).filter(function (x) { return x.u.indexOf('/categories/2161366572/') > -1; });
    });
  }
  function zbierz() {
    return pobierz('/products/energia-pelny-dostep').then(function (doc) {
    if (!doc.querySelector('.section__body .syllabus')) return []; // brak dostępu do Energii — bez Nowości
    var dzialy = [].slice.call(doc.querySelectorAll('.section__body .syllabus .syllabus__item'))
      .map(function (it) {
        var a = it.querySelector('a[href*="/categories/"]');
        return a ? { u: a.getAttribute('href').split('?')[0], n: (it.querySelector('.syllabus__title') || it).textContent.trim() } : null;
      }).filter(function (x) { return x && !/^zacznij tutaj/i.test(x.n); });
    return Promise.all(dzialy.map(function (x) { return dzial(x.u, x.n, 0); }).concat(rozmowy())).then(function (r) {
      var widziane = {}, ileZ = {};
      return r.reduce(function (a, b) { return a.concat(b); }, [])
        .filter(function (x) { if (!x.id || widziane[x.id] || POMIN.test(x.t)) return false; widziane[x.id] = 1; return true; })
        .sort(function (a, b) { return b.id - a.id; })
        .filter(function (x) { ileZ[x.p] = (ileZ[x.p] || 0) + 1; return ileZ[x.p] <= 2; }) // najwyżej 2 z jednego działu
        .slice(0, ILE);
    });
    });
  }
  function rysuj(box, lista) {
    if (!lista.length) { box.remove(); return; }
    box.innerHTML = '<h3>✨ Nowości w Energii</h3><p class="en-podpis">Najnowsze nagrania — zacznij od tego, co właśnie doszło.</p><div class="en-nowosci__rzad"></div>';
    var rzad = box.querySelector('.en-nowosci__rzad');
    lista.forEach(function (x) {
      var a = document.createElement('a');
      a.className = 'en-nowosci__kafel'; a.href = x.u;
      a.innerHTML = '<span class="en-nowe">NOWE</span><img alt="" loading="lazy"><div class="en-nowosci__tekst"><small></small><b></b></div>';
      if (x.img) a.querySelector('img').src = x.img;
      a.querySelector('small').textContent = x.p || '';
      a.querySelector('b').textContent = x.t;
      rzad.appendChild(a);
    });
  }
    return { css: css, zbierz: zbierz, rysuj: rysuj, KLUCZ: KLUCZ, WAZNOSC: WAZNOSC };
  })();

  function esc(t) { return String(t || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function zPamieci(klucz, wazn) {
    try { var z = JSON.parse(sessionStorage.getItem(klucz)); if (z && Date.now() - z.czas < wazn && z.lista && z.lista.length) return z.lista; } catch (e) {}
    return null;
  }
  function doPamieci(klucz, lista) { if (lista.length) try { sessionStorage.setItem(klucz, JSON.stringify({ czas: Date.now(), lista: lista })); } catch (e) {} }

  var telefon = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  var zIkonki = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;

  var st = document.createElement('style');
  st.textContent = SPOT.css + NOW.css +
    '.products__header{display:block!important}.products__header .products__title{margin-bottom:6px!important}' + // tytuł, sekcje i „Ostatnio otwierane” jedno pod drugim
    '.products__header .resume-course{max-width:560px;margin:0!important}' +
    // nagłówek, podpis i „Wróć do” wyśrodkowane (Daria 27.10)
    '.products__header .products__title{text-align:center!important;position:relative}' +
    '.products__header .products__title::after{left:50%!important;right:auto!important;margin-left:-32px!important}' +
    '.en-start-pod{text-align:center}.en-wroc{margin-left:auto!important;margin-right:auto!important}' +
    // komputer: spokojniejsza góra — mniej pustego miejsca, łagodne przejście tła, dwie równe karty w jednym rzędzie
    '.section.products{background:linear-gradient(#f4e8ff 0,#f8efff 280px,#fdfaf5 560px)!important}' +
    '@media(min-width:768px){.section.products .sizer{padding-top:44px!important}}' +
    '.en-gora-rzad{display:grid;grid-template-columns:1fr 1fr;gap:16px;max-width:1100px;margin:0 auto 22px}' +
    '.en-gora-rzad:empty{display:none}.en-gora-rzad>*:only-child{grid-column:1/-1;max-width:560px;justify-self:center;width:100%}' +
    '.en-gora-rzad .en-wroc,.en-gora-rzad .en-app-karta{margin:0!important;max-width:none!important;height:100%;box-sizing:border-box}' +
    '@media(max-width:767px){.en-gora-rzad{grid-template-columns:1fr}}' +
    'section[kjb-settings-id="sections_1598905973601_settings_background_color"]{display:none!important}' + // „Poszerz swoją praktykę” (oferty Kajabi) schowane — Daria 27.10
    '.en-start{margin:6px 0 18px}.en-start-pod{margin:-4px 0 18px;color:#8b4899;font-size:16px}' +
    '.en-app-karta{display:flex;align-items:center;gap:14px;margin:0 auto 18px;max-width:760px;text-align:left;padding:12px 16px;border-radius:16px;background:#fff;box-shadow:0 8px 24px rgba(139,72,153,.08);border-top:4px solid #ffb81f;font-size:14px;color:#3b2519}' +
    '.en-app-karta img{width:36px;height:36px;border-radius:9px;flex:0 0 36px}.en-app-karta span{flex:1}' +
    '.en-app-karta button{border:0;background:none;color:#8b4899;font-size:20px;cursor:pointer;padding:0 4px}' +
    '.en-programy-h{margin:18px 0 4px;font-size:22px;color:#3b2519}' +
    '.en-zgoda{margin:0 0 22px;padding:16px 20px;border-radius:16px;background:#fff;border:2px dashed #e8c4ff;color:#3b2519}' +
    '.en-zgoda b{display:block;font-size:17px;margin-bottom:4px}.en-zgoda p{margin:0 0 12px;font-size:14px;line-height:1.5;color:#5b4639}' +
    '.en-zgoda__rz{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.en-zgoda input{flex:1 1 220px;border:1px solid #e8c4ff;border-radius:99px;padding:9px 14px;font:inherit}' +
    '.en-zgoda__tak{border:0;border-radius:99px;background:#ffb81f;color:#3b2519;font-weight:800;padding:10px 20px;cursor:pointer;font:inherit;font-weight:800}' +
    '.en-zgoda__nie{border:0;background:none;color:#8b4899;font-weight:700;cursor:pointer;font:inherit}.en-zgoda small{display:block;margin-top:8px;color:#b3261e}' +
    '.en-kp__grupy{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:24px;align-items:start;margin-top:8px}' +
    '.en-kp__rzad{display:grid;grid-template-columns:1fr;gap:16px;margin:10px 0 8px}' +
    '.en-kp__k{display:block;border-radius:16px;overflow:hidden;background:#fff;box-shadow:0 6px 20px rgba(59,37,25,.08);text-decoration:none!important;color:#3b2519!important;transition:transform .2s}' +
    '.en-kp__k:hover{transform:translateY(-3px)}' +
    '.en-kp__dalej{display:block;margin:-6px 0 0;padding:0 4px;font-size:14px;font-weight:800;color:#8b4899!important;text-decoration:none!important}' +
    '.en-kp__pusto{margin:0;padding:40px 18px;border-radius:16px;background:#fff;border:2px dashed #e8c4ff;color:#8b4899;font-weight:700;text-align:center}' +
    '.en-kp__img{position:relative;display:block}.en-kp__img img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;background:#f4e8ff}' +
    '.en-kp__k b{display:block;padding:12px 14px 2px;font-size:16px}.en-kp__k small{display:block;padding:0 14px 14px;font-size:13px;color:#8a7468;line-height:1.4}' +
    '.en-kp__k--brak img{filter:grayscale(.6) brightness(.75)}.en-kp__k--brak b,.en-kp__k--brak small{opacity:.7}' +
    '.en-kp__img em{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-style:normal;font-weight:800;font-size:14px;background:#ffb81f;color:#3b2519;padding:8px 16px;border-radius:99px;white-space:nowrap}' +
    // „Ostatnio otwierane” jako cienki pasek pod tytułem (Daria 27.10: mniejsze i gdzie indziej); duża karta Kajabi schowana
    '.products__header .resume-course,.products__header .en-ostatnio{display:none!important}' +
    '.en-wroc{display:flex;align-items:center;gap:12px;margin:0 auto 16px;padding:8px 14px 8px 8px;border-radius:14px;background:#fff;box-shadow:0 4px 14px rgba(139,72,153,.08);text-decoration:none!important;color:#3b2519!important;max-width:560px}' +
    '.en-wroc img{width:88px;height:50px;object-fit:cover;border-radius:9px;flex:0 0 88px}' +
    '.en-wroc span{flex:1;min-width:0;font-size:14px;line-height:1.3}.en-wroc small{display:block;font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#8b4899}' +
    '.en-wroc b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.en-wroc i{font-style:normal;color:#8b4899;font-weight:800}' +
    // Nowości na stronie startowej większe (Daria 27.10): komputer — 4 duże kafelki na całą szerokość, telefon — duże kafelki do przesuwania
    'html.en-str-energia body .en-start .en-nowosci{padding:20px 22px!important}' +
    'html.en-str-energia body .en-start .en-nowosci h3{font-size:22px!important;color:#3b2519!important;margin:0 0 4px!important}' +
    'html.en-str-energia body .en-start .en-nowosci p.en-podpis{display:block!important;margin:0 0 14px!important;font-size:14px!important;color:#8b4899!important}' +
    'html.en-str-energia body .en-start .en-nowosci__rzad{gap:16px!important;flex-direction:row!important}' +
    'html.en-str-energia body .en-start .en-nowosci__kafel{flex:1 1 0!important;max-width:none!important;display:block!important;padding:0!important;border-radius:14px!important;background:#fdfaf5!important;box-shadow:0 4px 14px rgba(59,37,25,.08)!important}' +
    'html.en-str-energia body .en-start .en-nowosci__kafel img{width:100%!important;height:auto!important;aspect-ratio:16/9!important;border-radius:0!important}' +
    'html.en-str-energia body .en-start .en-nowe{display:inline-block!important;font-size:11px!important;padding:3px 9px!important}' +
    'html.en-str-energia body .en-start .en-nowosci__tekst{padding:10px 12px 12px!important}' +
    'html.en-str-energia body .en-start .en-nowosci__tekst small{display:block!important;font-size:11px!important}' +
    'html.en-str-energia body .en-start .en-nowosci__tekst b{font-size:15px!important;margin-top:3px!important}' +
    '@media(max-width:600px){html.en-str-energia body .en-start .en-nowosci__kafel{flex:0 0 72%!important}}';
  // Daria 21.12: „Wróć do” i „Poranne Rozruchy” były za małe i mało widoczne; daty i etykieta „płatne” znikały w nocnym wyglądzie
  var P = ':is(html.en-str-energia,#_) .en-start ', N = ':is(html.noc-k,#_) .en-start ';
  st.textContent +=
    P + '.en-wroc{padding:11px 16px 11px 11px;gap:14px}' + P + '.en-wroc img{width:100px;height:58px;flex-basis:100px}' +
    P + '.en-wroc small{font-size:13px;margin-bottom:2px}' + P + '.en-wroc b{font-size:17px;white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}' + P + '.en-wroc i{font-size:22px}' +
    P + '.en-spot{padding:14px 16px!important}' + P + '.en-spot__w{padding:8px 0!important}' +
    P + '.en-spot__t :is(a,span.en-spot__n){font-size:16px!important;line-height:1.3}' + P + '.en-spot__t small{font-size:14px!important;line-height:1.35}' +
    P + '.en-spot__d{flex-basis:52px!important;font-size:12px!important;padding:5px 0!important}' + P + '.en-spot__d b{font-size:19px!important}' +
    P + '.en-spot__b{font-size:14px!important;padding:8px 15px!important}' + P + '.en-spot__tag{font-size:13px}' +
    P + '.en-spot__w:first-of-type{padding:12px 0 6px!important;margin-top:6px!important}' + P + '.en-spot__w:first-of-type:only-of-type{padding-top:4px!important;margin-top:0!important}' +
    P + '.en-spot__w:first-of-type .en-spot__t span.en-spot__n{font-size:18px!important}' +
    P + '.en-spot__w:first-of-type .en-spot__t small{display:block!important;margin:2px 0 0!important}' +
    P + '.en-spot__w:first-of-type .en-spot__b{font-size:15px!important;padding:10px 20px!important}' +
    P + '.en-spot__wiecej{font-size:15px!important;margin-top:8px!important}' +
    P + '.en-app-karta{font-size:15px}' + P + '.en-zgoda p{font-size:15px}' +
    P + '.en-nowosci p.en-podpis{font-size:15px!important}' + P + '.en-nowosci__tekst small{font-size:12px!important}' + P + '.en-nowosci__tekst b{font-size:16px!important}' +
    '@media(max-width:560px){' + P + '.en-spot__bb{margin-left:66px!important}}' +
    N + '.en-wroc{border:1px solid #8b5aa0!important}' + N + '.en-wroc :is(small,i,#_):not(img){color:#ffd982!important}' +
    N + ':is(.en-spot__d,#_),' + N + ':is(.en-spot__d,#_) :is(b,#_){color:#5a2c69!important}' +
    N + ':is(.en-spot__tag,#_):not(img){color:#5a3a00!important}' +
    N + '.en-spot__w:first-of-type{border-top-color:#8b5aa0!important}' +
    // dół strony: „Nowe warsztaty już wkrótce” i złote etykiety na okładkach
    ':is(html.noc-k,#_) :is(.en-kp__pusto,#_):not(img){background:#452058!important;border-color:#8b5aa0!important;color:#fdfaf5!important}' +
    ':is(html.noc-k,#_) .en-kp__img :is(em,#_):not(img){color:#3b2519!important}' +
    ':is(html.en-str-energia,#_) .en-kp__k small{font-size:14px}';
  document.head.appendChild(st);

  function zbuduj() {
    var head = document.querySelector('.products__header');
    if (!head) return false;
    if (document.querySelector('.en-start')) return true;
    var tytul = head.querySelector('.products__title');
    if (tytul) tytul.textContent = 'Moja Energia';
    var wrap = document.createElement('div'); wrap.className = 'en-start';
    wrap.innerHTML = '<p class="en-start-pod">Co nowego i co dziś się dzieje w Energii ☀️</p>';
    head.insertBefore(wrap, tytul ? tytul.nextSibling : head.firstChild);

    // pod podpisem jeden równy rząd: „Energia w telefonie” | „Wróć do” (Daria 27.10: góra była ciężka i nieułożona)
    var rzad = document.createElement('div'); rzad.className = 'en-gora-rzad'; wrap.appendChild(rzad);
    // „Wróć do” — ostatnio otwierana lekcja (z karty Kajabi)
    var rc = head.querySelector('.resume-course a.resume-course__content');
    if (rc) {
      var wr = document.createElement('a'); wr.className = 'en-wroc'; wr.href = rc.getAttribute('href');
      var im = rc.querySelector('img'), ty = rc.querySelector('.resume-course__title');
      wr.innerHTML = (im ? '<img alt="" src="' + im.getAttribute('src') + '">' : '') + '<span><small>▶ Wróć do</small><b></b></span><i>→</i>';
      wr.querySelector('b').textContent = ty ? ty.textContent.trim().replace(/^.*? - /, '') : '';
      rzad.appendChild(wr);
    }

    // spotkania
    var spot = document.createElement('div'); spot.className = 'en-spot'; wrap.appendChild(spot);
    var zs = zPamieci(SPOT.KLUCZ, SPOT.WAZNOSC);
    SPOT.rysuj(spot, zs || []);
    if (!zs) SPOT.terminy().then(function (l) { doPamieci(SPOT.KLUCZ, l); SPOT.rysuj(spot, l); });

    // nowości (tylko gdy ktoś ma Energię)
    var now = document.createElement('div'); now.className = 'en-nowosci'; wrap.appendChild(now);
    var zn = zPamieci(NOW.KLUCZ, NOW.WAZNOSC);
    if (zn) NOW.rysuj(now, zn);
    else {
      now.innerHTML = '<h3>✨ Nowości w Energii</h3><p class="en-podpis">Szukam najnowszych nagrań…</p>';
      NOW.zbierz().then(function (l) { doPamieci(NOW.KLUCZ, l); NOW.rysuj(now, l); }).catch(function () { now.remove(); });
    }

    // Energia w telefonie — na komputerze krótka informacja (na telefonie jest karta „Dodaj”)
    var schowana = false; try { schowana = localStorage.getItem('energia-karta-telefon') === 'schowana'; } catch (e) {}
    if (!telefon && !zIkonki && !schowana) {
      var k = document.createElement('div'); k.className = 'en-app-karta';
      k.innerHTML = '<img src="' + (window.EN_BAZA || 'https://energydaria.pl/home/app/') + 'ikona-180.png" alt=""><span><b>📱 Energia w Twoim telefonie</b> — zaloguj się w telefonie na energia.energydaria.pl i kliknij „Dodaj”. Ikonka otworzy Energię jak aplikację.</span><button aria-label="Schowaj">×</button>';
      k.querySelector('button').onclick = function () { k.remove(); try { localStorage.setItem('energia-karta-telefon', 'schowana'); } catch (e) {} };
      rzad.insertBefore(k, rzad.firstChild); // pierwsza w rzędzie na górze (Daria 27.10)
    }

    // 📬 Zgoda na maile jednym kliknięciem (Daria 28.10, tekst A) — przeglądarka zapisuje do formularza Kajabi (enZapiszZgode w energia-app.js)
    var zgodaStan = ''; try { zgodaStan = localStorage.getItem('energia-zgoda') || ''; } catch (e) {}
    if (zgodaStan !== 'tak' && !(+zgodaStan > Date.now())) {
      var zg = document.createElement('div'); zg.className = 'en-zgoda';
      zg.innerHTML = '<b>📬 Bądźmy w kontakcie</b><p>Chcę dostawać od Energy Daria maile o nowych treningach, spotkaniach i ofertach. Mogę zrezygnować w każdej chwili.</p>' +
        '<div class="en-zgoda__rz"><input type="email" placeholder="Twój e-mail" hidden><button class="en-zgoda__tak">Tak, zapisz mnie</button><button class="en-zgoda__nie">Nie teraz</button></div><small hidden></small>';
      wrap.appendChild(zg);
      var pole = zg.querySelector('input'), info = zg.querySelector('small');
      var mail = '', imieK = '';
      (window.enDaneKonta ? window.enDaneKonta() : Promise.reject()).then(function (k) {
        mail = k.email; imieK = k.imie; if (!mail) pole.hidden = false;
      }).catch(function () { pole.hidden = false; });
      zg.querySelector('.en-zgoda__nie').onclick = function () {
        zg.remove(); try { localStorage.setItem('energia-zgoda', String(Date.now() + 30 * 864e5)); } catch (e) {}
      };
      zg.querySelector('.en-zgoda__tak').onclick = function () {
        var b = this, adres = mail || pole.value.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(adres)) { pole.hidden = false; pole.focus(); info.hidden = false; info.textContent = 'Wpisz swój e-mail.'; return; }
        b.disabled = true; b.textContent = 'Zapisuję…';
        window.enZapiszZgode(adres, imieK)
          .then(function () {
            try { localStorage.setItem('energia-zgoda', 'tak'); } catch (e) {}
            zg.innerHTML = '<b>Dziękuję ☀️</b><p>Jesteś zapisana/y. Będę dawać znać o nowościach w Energii.</p>';
          })
          .catch(function () { b.disabled = false; b.textContent = 'Tak, zapisz mnie'; info.hidden = false; info.textContent = 'Nie udało się — spróbuj za chwilę.'; });
      };
    }

    // Kursy i programy · Warsztaty · Podcast (Daria 27.10): wszystko z katalogu; czego ktoś nie ma — przyciemnione z „Zobacz ofertę”.
    // Rzeczy z menu (Rozruchy, Spotkania, Ruch i relaks, Społeczność) się tu nie pokazują.
    var CDN = 'https://kajabi-storefronts-production.kajabi-cdn.com/kajabi-storefronts-production/file-uploads/sites/2148922260/images/';
    // Ciało w Harmonii od 05.12: Program 777 (wszystko), Kurs 555 (+Stress Off), Automasaż 222 — osobne kursy w Kajabi.
    // „ukryj”: kto ma tę rzecz, nie widzi tych ofert (Program zawiera Kurs i Automasaż; Kurs + Automasaż = Program).
    var OFERTA_CWH = 'https://energydaria.pl/home/oferta/#cialo-w-harmonii';
    var KATALOG = [
      { id: 'program', g: 'Kursy i programy', n: 'Program Ciało w Harmonii', m: /\/products\/cialo-w-harmonii(\/|$|\?|#)/, oferta: 'https://energydaria.pl/cialo-w-harmonii/',
        img: CDN + '2d2b307-e7e1-2d8d-58e1-e3feb870645_grafika-program.png', o: 'Cały program: kurs, Automasaż, Stress Off i plan „Dzień po dniu”.',
        ukryj: ['kurs', 'automasaz'] },
      { id: 'kurs', g: 'Kursy i programy', n: 'Kurs Ciało w Harmonii', m: /\/products\/kurs-cialo-w-harmonii|kurs ciało w harmonii/i, oferta: OFERTA_CWH,
        img: 'https://energydaria.pl/home/images/energia/kurs-cwh-karta.jpg', o: 'Program główny i Stress Off w prezencie.',
        ukryj: ['program'] },
      { id: 'automasaz', g: 'Kursy i programy', n: 'Automasaż', m: /\/products\/automasaz|automasaż/i, oferta: OFERTA_CWH,
        img: 'https://energydaria.pl/home/images/energia/automasaz-karta.jpg', o: 'Ulga dla napiętego ciała: kark, łopatki, kręgosłup, biodra i stopy.',
        ukryj: ['program'] },
      // podcast: od 28.10 w cenie Energii (dodany do wszystkich ofert Energii w Kajabi) — kto nie ma Energii, widzi zaproszenie do Energii
      { id: 'podcast', g: 'Podcast', n: 'Odbudowa Zdrowia', m: /\/podcasts\/odbudowa-zdrowia/, oferta: 'https://energydaria.pl/home/oferta/',
        img: CDN + '1873330-6a41-3ea-5dc4-1a47d42aa7_okladka-podcast.jpg', o: 'Podcast Mateusza Stuki — pełne odcinki.',
        przycisk: '🔒 W cenie Energii' }
    ];
    var GRUPY = ['Kursy i programy', 'Warsztaty', 'Podcast'];
    var W_MENU = /\/products\/(poranne-rozruchy|spotkania|energia-pelny-dostep)(\/|$|\?)|\/communities\//;
    var karty = { 'Kursy i programy': [], 'Warsztaty': [], 'Podcast': [] };
    var kafle = [].slice.call(document.querySelectorAll('.products__list .products__col:not(.col-12)'));
    var posiadane = [], maId = {};
    kafle.forEach(function (c) {
      c.style.display = 'none';
      var a = c.querySelector('a[href]'); if (!a) return;
      var href = a.getAttribute('href'); if (W_MENU.test(href)) return;
      posiadane.push(href);
      var t = c.querySelector('.product__title, h3, h4, h5'), im = c.querySelector('img'), op = c.querySelector('p');
      var tytul = t ? t.textContent.trim() : '';
      var kat = KATALOG.filter(function (k) { return k.m.test(href) || k.m.test(tytul); })[0];
      if (kat) { maId[kat.id] = 1; (kat.ukryj || []).forEach(function (u) { maId[u] = 1; }); }
      var nazwa = kat ? kat.n : (t ? t.textContent.trim() : '');
      var grupa = kat ? kat.g : (/warsztat|wydarzen/i.test(href + nazwa) ? 'Warsztaty' : /podcast/i.test(href) ? 'Podcast' : 'Kursy i programy');
      karty[grupa].push({ n: nazwa, u: href, img: im ? im.getAttribute('src') : (kat && kat.img), o: kat ? kat.o : (op ? op.textContent.trim() : ''), ma: true });
    });
    KATALOG.forEach(function (k) {
      if (maId[k.id]) return;
      karty[k.g].push({ n: k.n, u: k.oferta, img: k.img, o: k.o, ma: false, przycisk: k.przycisk, dalej: k.dalej });
    });
    var sekcja = document.createElement('div'); sekcja.className = 'col-12 products__col en-kp';
    // grupy obok siebie w jednym rzędzie (Daria 27.10: jedno pod drugim było pusto)
    var grupy = document.createElement('div'); grupy.className = 'en-kp__grupy'; sekcja.appendChild(grupy);
    GRUPY.forEach(function (g) {
      if (!karty[g].length && g !== 'Warsztaty') return;
      var h = '<div class="en-kp__g"><h3 class="en-programy-h">' + g + '</h3><div class="en-kp__rzad">';
      if (!karty[g].length) h += '<p class="en-kp__pusto">Nowe warsztaty już wkrótce ☀️</p>'; // Daria 27.10: pusta grupa z napisem
      karty[g].forEach(function (x) {
        h += '<a class="en-kp__k' + (x.ma ? '' : ' en-kp__k--brak') + '" href="' + x.u + '"' + (x.ma ? '' : ' target="_blank" rel="noopener"') + '>' +
          '<span class="en-kp__img"><img alt="" loading="lazy" src="' + (x.img || '') + '">' + (x.ma ? '' : '<em>' + (x.przycisk || '🔒 Zobacz ofertę') + '</em>') + '</span>' +
          '<b>' + esc(x.n) + '</b><small>' + esc(x.o) + '</small></a>' + (!x.ma && x.dalej ? x.dalej : '');
      });
      grupy.insertAdjacentHTML('beforeend', h + '</div></div>');
    });
    if (grupy.children.length && kafle[0]) kafle[0].parentNode.insertBefore(sekcja, kafle[0]);
    return true;
  }
  // karta „Dodaj” (telefon w przeglądarce) dochodzi później — przenosimy ją na samą górę, nad tytuł
  var proby = 0, t = setInterval(function () {
    var ok = zbuduj();
    var dodaj = document.querySelector('.en-dodaj'), hd = document.querySelector('.products__header');
    if (dodaj && hd && hd.firstChild !== dodaj) hd.insertBefore(dodaj, hd.firstChild);
    if (++proby > 20 && ok) clearInterval(t);
  }, 300);
})();
