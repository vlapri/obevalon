(function () {
  'use strict';

  var root = document.documentElement;
  var themeToggle = document.getElementById('theme-toggle');
  var iconMoon = document.getElementById('theme-icon-moon');
  var iconSun = document.getElementById('theme-icon-sun');
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  function syncThemeUI() {
    var isDark = root.getAttribute('data-theme') === 'dark';
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(isDark));
      themeToggle.setAttribute(
        'aria-label',
        isDark ? 'Přepnout na světlý motiv' : 'Přepnout na tmavý motiv'
      );
    }
    if (iconMoon && iconSun) {
      if (isDark) {
        iconMoon.setAttribute('hidden', '');
        iconSun.removeAttribute('hidden');
      } else {
        iconMoon.removeAttribute('hidden');
        iconSun.setAttribute('hidden', '');
      }
    }
    if (themeMeta) {
      themeMeta.setAttribute('content', isDark ? '#14171a' : '#f3efe6');
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var nextDark = root.getAttribute('data-theme') !== 'dark';
      if (nextDark) {
        root.setAttribute('data-theme', 'dark');
      } else {
        root.removeAttribute('data-theme');
      }
      try {
        localStorage.setItem('obevalon-theme', nextDark ? 'dark' : 'light');
      } catch (e) {}
      syncThemeUI();
    });
  }

  syncThemeUI();

  // Category filter
  var filterButtons = Array.prototype.slice.call(
    document.querySelectorAll('.filter-btn[data-filter]')
  );
  var tiles = Array.prototype.slice.call(
    document.querySelectorAll('.project-tile[data-category]')
  );

  var grid = document.getElementById('projects-grid');

  function applyFilter(category) {
    if (grid) {
      grid.setAttribute('data-filtered', 'true');
    }
    filterButtons.forEach(function (btn) {
      var active = btn.getAttribute('data-filter') === category;
      btn.setAttribute('aria-pressed', String(active));
    });

    tiles.forEach(function (tile) {
      var matches =
        category === 'all' || tile.getAttribute('data-category') === category;
      tile.hidden = !matches;
    });
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyFilter(btn.getAttribute('data-filter') || 'all');
    });
  });
})();
