/* Runs in <head>, before first paint.
   Same storage keys as acscicomp.com, so choices carry over under the same domain. */

/* Language switch (EN/ES), same as acscicomp.com.
   Set to false to disable it (Spanish texts are in assets/js/main.js). */
window.LANG_SWITCH_ENABLED = true;

(function () {
  try {
    var t = localStorage.getItem('acscicomp-theme');
    if (t) document.documentElement.setAttribute('data-theme', t);
    if (window.LANG_SWITCH_ENABLED) {
      var l = localStorage.getItem('acscicomp-lang');
      if (l) document.documentElement.setAttribute('lang', l);
      /* The HTML ships in English: if another language is saved, keep the page
         hidden until main.js swaps the texts, so it never paints English first
         and then jumps. Safety net: show it anyway after 3 s. */
      if (l && l !== 'en') {
        document.documentElement.classList.add('i18n-pending');
        setTimeout(function () { document.documentElement.classList.remove('i18n-pending'); }, 3000);
      }
    }
  } catch (e) {}
})();
