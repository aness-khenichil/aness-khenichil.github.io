// Page 404 : redirige les anciennes adresses de documents, applique la langue du portfolio,
// puis affiche l'adresse demandée. Fichier séparé : la politique de sécurité (CSP) interdit les scripts dans la page.
(function () {
    // Anciennes adresses de documents : redirection vers les nouvelles
    var p = decodeURIComponent(location.pathname);
    var map = [
        [/CV ANESS KHENICHIL/i, '/documents/CV-Aness-Khenichil.pdf?v=be67330e'],
        [/TABLEAU DE SYNTHESE.*\.pdf$/i, '/documents/tableau-synthese-E5.pdf'],
        [/TABLEAU DE SYNTHESE.*\.xlsx$/i, '/documents/tableau-synthese-E5.xlsx']
    ];
    for (var i = 0; i < map.length; i++) {
        if (map[i][0].test(p)) { location.replace(map[i][1]); return; }
    }
    // Langue du portfolio
    var l = null;
    try { l = localStorage.getItem('lang'); } catch (e) {}
    if (l !== 'en' && l !== 'fr') l = (navigator.language || 'fr').slice(0, 2) === 'fr' ? 'fr' : 'en';
    document.documentElement.lang = l;
    document.documentElement.dataset.lang = l;
})();
document.addEventListener('DOMContentLoaded', function () {
    var el = document.getElementById('path');
    if (el) el.textContent = location.pathname.slice(0, 60);
});
