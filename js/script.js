document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('#year').forEach(function (year) {
    year.textContent = new Date().getFullYear();
  });

  document.querySelectorAll('.menu-toggle').forEach(function (toggle) {
    toggle.addEventListener('click', function () {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));

      document.querySelectorAll('.nav-links').forEach(function (links) {
        links.classList.toggle('open');
      });
    });
  });

  document.querySelectorAll('#printBtn').forEach(function (button) {
    button.addEventListener('click', function () {
      window.print();
    });
  });
});
