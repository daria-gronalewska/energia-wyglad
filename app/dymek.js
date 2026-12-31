/* Energia: dymek „Nie wiesz, od czego zacząć? Podpowiem Ci” (od 26.10.2026, od wieczora tutaj zamiast w Kajabi).
   Dwie zakładki: „Dobierz mi program” (tematy + z czym się mierzysz + co chcesz osiągnąć) i „Pomoc / inna sprawa”.
   Wiadomość idzie mailem na kontakt@ przez podpowiedz/wyslij.php; „Odpowiedz” trafia prosto do osoby.
   Wczytuje go energia-app.js na każdej stronie Platformy (tylko dla zalogowanych). */
(function () {
  var u = (window.Kajabi || {}).currentSiteUser || {};
  if (!u.type || u.type === 'Guest' || document.getElementById('en-dymek')) return;
  if (/\/login|\/live_rooms\//.test(location.pathname)) return;
  var ADRES = 'https://energydaria.pl/home/podpowiedz/wyslij.php';
  var TEMATY = ['Ból i sztywne ciało', 'Brak energii', 'Stres, przebodźcowanie', 'Utknęłam/em w rozwoju', 'Mało czasu', 'Coś innego'];
  function pam(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  var css = '#en-dymek{position:fixed;right:18px;bottom:18px;z-index:9990;font-family:inherit;color:#3b2519}' +
    '#en-dymek *{box-sizing:border-box}' +
    '.end-rzad{display:flex;align-items:center;gap:10px;justify-content:flex-end}' +
    '.end-napis{position:relative;background:#fff;border-radius:18px;padding:10px 30px 10px 14px;font-size:14px;line-height:1.35;max-width:210px;box-shadow:0 8px 24px rgba(59,37,25,.15);cursor:pointer}' +
    '.end-napis button{position:absolute;top:4px;right:6px;border:0;background:none;color:#8b4899;font-size:16px;line-height:1;cursor:pointer;padding:2px}' +
    '.end-kolko{width:58px;height:58px;border-radius:50%;border:0;background:#ffb81f;color:#3b2519;font-size:26px;cursor:pointer;box-shadow:0 8px 22px rgba(255,184,31,.45);transition:transform .2s}' +
    '.end-kolko:hover{transform:scale(1.06)}' +
    '.end-okno{position:absolute;right:0;bottom:72px;width:min(360px,calc(100vw - 36px));max-height:calc(100vh - 110px);overflow-y:auto;background:#fff;border-radius:20px;padding:20px;box-shadow:0 14px 40px rgba(59,37,25,.22);border-top:5px solid #2ec4cc}' +
    '.end-okno h4{margin:0 0 6px;font-size:20px;color:#3b2519}.end-okno p{margin:0 0 12px;font-size:14px;line-height:1.5}' +
    '.end-okno label{display:block;font-size:13px;font-weight:700;margin:12px 0 6px;color:#8b4899}' +
    '.end-tematy{display:flex;flex-wrap:wrap;gap:6px}' +
    '.end-tematy span{font-size:13px;padding:6px 11px;border-radius:99px;border:1px solid #e8c4ff;cursor:pointer;user-select:none}' +
    '.end-tematy span.on{background:#ffb81f;border-color:#ffb81f}' +
    '.end-okno textarea,.end-okno input{width:100%;border:1px solid #e8c4ff;border-radius:12px;padding:9px 11px;font:inherit;font-size:14px;color:#3b2519;background:#fdfaf5}' +
    '.end-okno textarea{min-height:70px;resize:vertical}' +
    '.end-dwa{display:flex;gap:8px}.end-dwa input{flex:1;min-width:0}' +
    '.end-wyslij{width:100%;margin-top:14px;border:0;border-radius:99px;background:#ffb81f;color:#3b2519;font-weight:800;font-size:15px;padding:12px;cursor:pointer}' +
    '.end-maly{font-size:12px;color:#8a7468;margin-top:8px;text-align:center}.end-blad{color:#b3261e;font-size:13px;margin-top:8px}' +
    '.end-zamknij{position:absolute;top:10px;right:12px;border:0;background:none;font-size:20px;color:#8b4899;cursor:pointer}' +
    '.end-www{position:absolute;left:-9999px}' +
    '.end-zakl{display:flex;gap:6px;margin:0 28px 14px 0}.end-zakl button{flex:1;border:1px solid #e8c4ff;background:#fff;color:#8b4899;border-radius:99px;padding:7px 8px;font:inherit;font-size:13px;font-weight:700;cursor:pointer}' +
    '.end-zakl button.on{background:#8b4899;border-color:#8b4899;color:#fff}' +
    '#en-dymek.pomoc .tylko-program{display:none}#en-dymek:not(.pomoc) .tylko-pomoc{display:none}' +
    // telefon: okno na cały ekran (między górnym paskiem a dołem), formularz przewija się w środku, ciaśniej
    '@media(max-width:600px){#en-dymek .end-okno{position:fixed;left:10px;right:10px;width:auto;top:calc(env(safe-area-inset-top) + 10px);bottom:calc(10px + env(safe-area-inset-bottom));max-height:none;padding:16px}' +
    '#en-dymek .end-okno h4{font-size:18px}#en-dymek .end-okno label{margin:10px 0 5px}#en-dymek .end-okno textarea{min-height:56px}' +
    '#en-dymek .end-tematy span{font-size:12px;padding:5px 9px}#en-dymek .end-zakl button{font-size:12px;padding:6px}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var d = document.createElement('div'); d.id = 'en-dymek';
  var schowany = +(pam('en-dymek-schowany') || 0) > Date.now();
  d.innerHTML =
    '<div class="end-okno" hidden>' +
      '<button class="end-zamknij" aria-label="Zamknij">×</button>' +
      '<div class="end-forma">' +
        '<div class="end-zakl"><button class="on" data-r="program">Dobierz mi program</button><button data-r="pomoc">Pomoc / inna sprawa</button></div>' +
        '<h4 class="tylko-program">Dobierzmy coś dla Ciebie</h4>' +
        '<p class="tylko-program">Napisz, z czym się mierzysz i dokąd chcesz dojść. Polecę Ci konkretne programy w Energii.</p>' +
        '<h4 class="tylko-pomoc">Jak mogę pomóc?</h4>' +
        '<p class="tylko-pomoc">Logowanie, płatność, coś nie działa albo inna sprawa — napisz, odpiszę na maila.</p>' +
        '<label class="tylko-program">Co jest Ci teraz najbliższe?</label><div class="end-tematy tylko-program"></div>' +
        '<label for="end-teraz" class="tylko-program">Z czym się teraz mierzysz?</label>' +
        '<label for="end-teraz" class="tylko-pomoc">W czym mogę Ci pomóc?</label>' +
        '<textarea id="end-teraz" placeholder="Np. od miesięcy boli mnie kark, po pracy nie mam energii…"></textarea>' +
        '<label for="end-cel" class="tylko-program">Co chcesz osiągnąć?</label>' +
        '<textarea id="end-cel" class="tylko-program" placeholder="Np. chcę ruszać się bez bólu i mieć siłę na cały dzień…"></textarea>' +
        '<label>Na ten adres Ci odpiszę</label>' +
        '<div class="end-dwa"><input id="end-imie" placeholder="Imię" autocomplete="given-name"><input id="end-email" type="email" placeholder="E-mail" autocomplete="email"></div>' +
        '<input class="end-www" name="www" tabindex="-1" autocomplete="off">' +
        '<button class="end-wyslij">Wyślij do mnie</button>' +
        '<div class="end-blad" hidden></div>' +
        '<div class="end-maly">Odpowiem w ciągu 1–2 dni ☀️</div>' +
      '</div>' +
    '</div>' +
    '<div class="end-rzad">' +
      (schowany ? '' : '<div class="end-napis">Nie wiesz, od czego zacząć? Podpowiem Ci<button aria-label="Schowaj napis">×</button></div>') +
      '<button class="end-kolko" aria-label="Napisz do mnie">💬</button>' +
    '</div>';
  document.body.appendChild(d);

  var okno = d.querySelector('.end-okno'), napis = d.querySelector('.end-napis'), blad = d.querySelector('.end-blad');
  var tem = d.querySelector('.end-tematy');
  TEMATY.forEach(function (t) {
    var s = document.createElement('span'); s.textContent = t;
    s.onclick = function () { s.classList.toggle('on'); }; tem.appendChild(s);
  });
  var rodzaj = 'program', teraz = d.querySelector('#end-teraz');
  [].forEach.call(d.querySelectorAll('.end-zakl button'), function (b) {
    b.onclick = function () {
      rodzaj = b.getAttribute('data-r');
      [].forEach.call(d.querySelectorAll('.end-zakl button'), function (x) { x.classList.toggle('on', x === b); });
      d.classList.toggle('pomoc', rodzaj === 'pomoc');
      teraz.placeholder = rodzaj === 'pomoc' ? 'Np. nie mogę się zalogować w telefonie, mam pytanie o płatność…' : 'Np. od miesięcy boli mnie kark, po pracy nie mam energii…';
    };
  });
  d.querySelector('#end-imie').value = pam('en-dymek-imie') || '';
  d.querySelector('#end-email').value = pam('en-dymek-email') || '';

  function przelacz() { okno.hidden = !okno.hidden; if (!okno.hidden && napis) napis.style.display = 'none'; }
  d.querySelector('.end-kolko').onclick = przelacz;
  d.querySelector('.end-zamknij').onclick = function () { okno.hidden = true; };
  if (napis) {
    napis.onclick = przelacz;
    napis.querySelector('button').onclick = function (e) {
      e.stopPropagation(); napis.remove(); napis = null;
      pam('en-dymek-schowany', String(Date.now() + 7 * 864e5));
    };
  }

  d.querySelector('.end-wyslij').onclick = function () {
    var b = this, v = function (id) { return d.querySelector(id).value.trim(); };
    var dane = {
      rodzaj: rodzaj, imie: v('#end-imie'), email: v('#end-email'), teraz: v('#end-teraz'),
      cel: rodzaj === 'pomoc' ? '' : v('#end-cel'),
      tematy: rodzaj === 'pomoc' ? '' : [].map.call(tem.querySelectorAll('.on'), function (s) { return s.textContent; }).join(', '),
      strona: location.href, www: d.querySelector('.end-www').value
    };
    blad.hidden = true;
    if (!dane.teraz && !dane.cel) { blad.textContent = rodzaj === 'pomoc' ? 'Napisz choć kilka słów, w czym mogę pomóc.' : 'Napisz choć kilka słów o tym, z czym się mierzysz albo co chcesz osiągnąć.'; blad.hidden = false; return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dane.email)) { blad.textContent = 'Wpisz swój e-mail, żebym mogła Ci odpisać.'; blad.hidden = false; return; }
    b.disabled = true; b.textContent = 'Wysyłam…';
    fetch(ADRES, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(dane) })
      .then(function (r) { return r.json(); })
      .then(function (r) {
        if (!r.ok) throw 0;
        pam('en-dymek-imie', dane.imie); pam('en-dymek-email', dane.email);
        d.querySelector('.end-forma').innerHTML = '<h4>Dziękuję ✨</h4><p>Dostałam Twoją wiadomość. Odpiszę na ' +
          dane.email.replace(/[<>&"]/g, '') + ' w ciągu 1–2 dni' + (rodzaj === 'pomoc' ? '.</p>' : ' i podpowiem, od czego zacząć.</p>');
      })
      .catch(function () {
        b.disabled = false; b.textContent = 'Wyślij do mnie';
        blad.textContent = 'Nie udało się wysłać. Spróbuj za chwilę albo napisz na kontakt@energydaria.pl.'; blad.hidden = false;
      });
  };
})();
