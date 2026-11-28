// Single place to set the support email for every page.
var FEVERREADY_SUPPORT_EMAIL = 'getfeverready@gmail.com';

document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('[data-email]').forEach(function (el) {
    el.textContent = FEVERREADY_SUPPORT_EMAIL;
    if (el.tagName === 'A') el.href = 'mailto:' + FEVERREADY_SUPPORT_EMAIL;
  });
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
});
