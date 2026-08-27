// The only two behaviours on the page. Both can be removed without harming it:
// without this file the page renders in the system theme and the code blocks
// are still selectable text.

(function () {
  'use strict';

  var root = document.documentElement;

  function current() {
    var set = root.getAttribute('data-theme');
    if (set) return set;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  // The label is the theme the button switches *to*.
  var toggle = document.getElementById('theme-toggle');

  function paintLabel() {
    if (toggle) toggle.textContent = current() === 'dark' ? 'light' : 'dark';
  }

  if (toggle) {
    paintLabel();
    toggle.addEventListener('click', function () {
      var next = current() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('snubber-theme', next); } catch (e) {}
      paintLabel();
    });
  }

  // Follow the system while the visitor has not chosen for themselves.
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function () {
    if (!root.getAttribute('data-theme')) paintLabel();
  });

  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var pre = btn.parentElement.querySelector('pre');
      if (!pre || !navigator.clipboard) return;
      navigator.clipboard.writeText(pre.innerText).then(function () {
        btn.textContent = 'copied';
        setTimeout(function () { btn.textContent = 'copy'; }, 1400);
      });
    });
  });
})();
