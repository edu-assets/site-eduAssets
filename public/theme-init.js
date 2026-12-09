// Runs synchronously in <head> (before first paint) to avoid a flash of the wrong theme.
// External file because the CSP is `script-src 'self'` (no inline scripts).
(function () {
  var theme = 'light';
  try {
    var saved = localStorage.getItem('eduassets-theme');
    theme = saved === 'light' || saved === 'dark'
      ? saved
      : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  } catch (e) {}
  document.documentElement.setAttribute('data-theme', theme);
  // Scroll reveal hides content until it is seen. Opt in only when JS runs; if the app never hydrates (and so never
  // marks itself ready), drop the flag so nothing stays hidden.
  var root = document.documentElement;
  root.setAttribute('data-motion', '');
  setTimeout(function () {
    if (!root.hasAttribute('data-reveal-ready')) root.removeAttribute('data-motion');
  }, 4000);
})();
