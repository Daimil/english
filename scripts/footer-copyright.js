// Dynamically injects the copyright footer text
document.addEventListener('DOMContentLoaded', function () {
  var footer = document.querySelector('.page-footer');
  if (footer) {
    var copyright = document.createElement('p');
    copyright.innerHTML = '&copy; English Step by Step, 2025<br />All rights reserved | Developed by <strong><em>Daimil Arif</em></strong>';
    // Remove any existing copyright <p> in the footer
    var existing = footer.querySelector('p');
    if (existing) {
      existing.remove();
    }
    footer.appendChild(copyright);
  }
});
