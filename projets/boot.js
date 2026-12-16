// Appliqué dans le <head>, avant l'affichage : langue du portfolio (même site) ou de l'adresse.
// Langue choisie sur le portfolio (même site) ou dans l'adresse
(function () {
    var l = null;
    try { l = new URLSearchParams(location.search).get('lang') || localStorage.getItem('lang'); } catch (e) {}
    if (l !== 'en') l = 'fr';
    document.documentElement.lang = l;
    document.documentElement.dataset.lang = l;
})();
