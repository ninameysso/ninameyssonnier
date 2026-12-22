/* « L'encre qui sèche » : le texte arrive très pâle en bas de l'écran
   et prend sa couleur au fil du défilement (dans les deux sens).
   Le parcours de l'accueil se dessine comme un itinéraire. */
(function () {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.documentElement.classList.add("js");

  var blocs = Array.prototype.slice.call(document.querySelectorAll(
    ".accroche, .apropos-visuel > div, .poste, .parcours h3, .competences > div, " +
    ".encart .etroit, .titre-page, .fiche .texte > *, .fiche .conteneur > h2, " +
    ".article .conteneur > :not(figure):not(.carrousel):not(.interactive), .contact"
  ));
  blocs.forEach(function (b) { b.classList.add("encre"); });

  var attente = false;
  function mettreAJour() {
    attente = false;
    var h = window.innerHeight;
    blocs.forEach(function (b) {
      var haut = b.getBoundingClientRect().top;
      // 0 quand le bloc entre par le bas, 1 quand il atteint 62 % de la hauteur de l'écran
      var p = (h - haut) / (h * 0.38);
      p = p < 0 ? 0 : p > 1 ? 1 : p;
      b.style.setProperty("--p", p.toFixed(3));
    });
  }
  function demander() {
    if (!attente) { attente = true; requestAnimationFrame(mettreAJour); }
  }
  window.addEventListener("scroll", demander, { passive: true });
  window.addEventListener("resize", demander);
  mettreAJour();
})();
