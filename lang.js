// One language at a time: the one in the address (#uk, #ru, #en, as the
// app opens the pages), else the one chosen before, else the phone's.
// Without JavaScript every language stays on the page, one after another.
(function () {
  var langs = ['uk', 'ru', 'en'];
  var root = document.documentElement;
  root.className += ' js';

  function saved() {
    try { return localStorage.getItem('lang'); } catch (e) { return null; }
  }

  function save(lang) {
    try { localStorage.setItem('lang', lang); } catch (e) { /* private mode */ }
  }

  function pick() {
    var hash = location.hash.replace('#', '');
    if (langs.indexOf(hash) >= 0) return hash;
    var before = saved();
    if (langs.indexOf(before) >= 0) return before;
    var wanted = navigator.languages || [navigator.language || ''];
    for (var i = 0; i < wanted.length; i++) {
      var code = String(wanted[i]).slice(0, 2).toLowerCase();
      if (langs.indexOf(code) >= 0) return code;
    }
    return 'en';
  }

  function show(lang) {
    root.lang = lang;
    var sections = document.querySelectorAll('main > section[lang]');
    for (var i = 0; i < sections.length; i++) {
      var on = sections[i].getAttribute('lang') === lang;
      sections[i].classList.toggle('on', on);
      if (on) {
        var h1 = sections[i].querySelector('h1');
        var title = h1 ? h1.textContent.trim() : '';
        document.title = !title || title.indexOf('ДалекоБій') === 0
          ? 'ДалекоБій' : 'ДалекоБій — ' + title;
      }
    }
    var switches = document.querySelectorAll('nav.langs a');
    for (var j = 0; j < switches.length; j++) {
      var current = switches[j].getAttribute('href') === '#' + lang;
      if (current) switches[j].setAttribute('aria-current', 'true');
      else switches[j].removeAttribute('aria-current');
    }
    // Bits outside the sections (the footer) come in every language.
    var bits = document.querySelectorAll('[data-lang]');
    for (var b = 0; b < bits.length; b++) {
      bits[b].hidden = bits[b].getAttribute('data-lang') !== lang;
    }
    // Links to the other pages open them in the same language.
    var links = document.querySelectorAll('a[href]');
    for (var k = 0; k < links.length; k++) {
      var href = links[k].getAttribute('href');
      var page = href.match(/^([\w-]+\.html)(#(uk|ru|en))?$/);
      if (page) links[k].setAttribute('href', page[1] + '#' + lang);
    }
    save(lang);
  }

  document.addEventListener('DOMContentLoaded', function () { show(pick()); });
  window.addEventListener('hashchange', function () {
    var hash = location.hash.replace('#', '');
    if (langs.indexOf(hash) >= 0) {
      show(hash);
      window.scrollTo(0, 0);
    }
  });
})();
