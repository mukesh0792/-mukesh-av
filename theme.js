'use strict';
(function () {
  const root = document.documentElement;
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
  let choice = 'auto';
  // Storage can be blocked in private windows; the page then stays on Auto.
  try { choice = localStorage.getItem('theme') || 'auto'; } catch (_) {}

  function apply() {
    if (choice === 'auto') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', choice);
    const dark = choice === 'dark' || (choice === 'auto' && prefersDark.matches);
    document.querySelector('meta[name="theme-color"]').content = dark ? '#191314' : '#ffffff';
    document.querySelectorAll('.theme button').forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.value === choice));
    });
  }

  apply();
  prefersDark.addEventListener('change', apply);
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.theme').forEach(function (group) {
      group.hidden = false;
      group.addEventListener('click', function (event) {
        const button = event.target.closest('button');
        if (!button) return;
        choice = button.value;
        try { localStorage.setItem('theme', choice); } catch (_) {}
        apply();
      });
    });
    apply();
  });
})();
