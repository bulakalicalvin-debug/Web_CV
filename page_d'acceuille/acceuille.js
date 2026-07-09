// Événement déclenché lorsque le DOM est totalement chargé
document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Initialisation des icônes vectorielles Lucide
    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }

    // 2. Éléments du DOM pour le Menu Mobile
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    // Fonction d'interruption (Toggle) du menu mobile
    function toggleMenu() {
        const isHidden = mobileMenu.classList.contains('hidden');
        
        if (isHidden) {
            mobileMenu.classList.remove('hidden');
            menuIcon.setAttribute('data-lucide', 'x');
        } else {
            mobileMenu.classList.add('hidden');
            menuIcon.setAttribute('data-lucide', 'menu');
        }
        
        // Rafraîchir l'affichage de l'icône modifiée dynamiquement
        if (typeof lucide !== "undefined") {
            lucide.createIcons();
        }
    }

    // Écouteur d'événement sur le bouton burger
    if (menuToggle) {
        menuToggle.addEventListener('click', toggleMenu);
    }
    
    // Fermeture automatique du menu lors du clic sur un lien de navigation
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (!mobileMenu.classList.contains('hidden')) {
                toggleMenu();
            }
        });
    });
});