// Appliqué dans le <head>, avant l'affichage : langue, thème, pause des animations et écran de démarrage (aucun flash).
// Fichier séparé plutôt que script dans la page : la politique de sécurité (CSP) n'autorise que les scripts du site.
(function () {
    var d = document.documentElement, l = null, t = null;
    d.className = d.className.replace('no-js', 'js');
    try {
        var p = new URLSearchParams(location.search).get('lang');
        l = (p === 'fr' || p === 'en') ? p : localStorage.getItem('lang');
        t = localStorage.getItem('theme');
        if (localStorage.getItem('motion') === 'off') d.className += ' motion-off'; // animations mises en pause par le visiteur
    } catch (e) {}
    try { if (!sessionStorage.getItem('booted') && d.className.indexOf('motion-off') < 0 && !location.hash) d.className += ' is-booting'; } catch (e) {}
    if (l !== 'fr' && l !== 'en') l = 'fr';
    if (t !== 'light' && t !== 'dark') t = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    d.lang = l; d.dataset.lang = l; d.dataset.theme = t;
})();
