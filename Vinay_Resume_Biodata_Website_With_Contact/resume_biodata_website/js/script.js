$(function () {
  $('#year').text(new Date().getFullYear());
  $('.menu-toggle').on('click', function () {
    const expanded = $(this).attr('aria-expanded') === 'true';
    $(this).attr('aria-expanded', String(!expanded));
    $('.nav-links').toggleClass('open');
  });
  $('#printBtn').on('click', function () { window.print(); });
});
