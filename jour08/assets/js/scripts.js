// ========================================
// Scripts personnalisés jQuery + Bootstrap 5
// ========================================
// Ce fichier contient toutes les interactions JavaScript/jQuery
// pour la page Bootstrap responsive

// IIFE (Immediately Invoked Function Expression) - Fonction auto-exécutée
// Le pattern (function($){ ... })(jQuery) crée une portée privée pour éviter
// les conflits de variables globales et permet d'utiliser $ comme alias de jQuery
(function($){
  // ========================================
  // MODE STRICT
  // ========================================
  // 'use strict' active le mode strict JavaScript qui:
  // - Empêche l'utilisation de variables non déclarées
  // - Interdit certaines syntaxes dangereuses
  // - Améliore la sécurité et les performances du code
  'use strict';

  // ========================================
  // DÉCLARATION DES VARIABLES GLOBALES (dans la portée de l'IIFE)
  // ========================================
  
  // $win : Objet jQuery représentant la fenêtre du navigateur (window)
  // Utilisé pour détecter le scroll et les événements de la fenêtre
  const $win = $(window);
  
  // $body : Objet jQuery représentant l'élément <body> du document
  // Peut être utilisé pour manipuler le corps de la page
  const $body = $('body');
  
  // $navbar : Objet jQuery sélectionnant la navbar avec l'ID "mainNav"
  // Permet de manipuler la barre de navigation (ajout/suppression de classes)
  const $navbar = $('#mainNav');
  
  // $backToTop : Objet jQuery sélectionnant le bouton "retour en haut" avec l'ID "backToTop"
  // Utilisé pour afficher/masquer le bouton de retour en haut de page
  const $backToTop = $('#backToTop');
  
  // themeButtons : Tableau contenant les sélecteurs CSS des 3 boutons de changement de thème
  // Ces boutons sont présents dans différentes zones (navbar, offcanvas, footer)
  const themeButtons = ['#themeToggle','#themeToggleCanvas','#themeToggleFooter'];

  // ========================================
  // FONCTION: handleNavbarShrink
  // ========================================
  // Cette fonction réduit la navbar (rétrécit le padding) quand l'utilisateur défile vers le bas
  // et restaure sa taille normale quand il remonte en haut de la page
  function handleNavbarShrink(){
    // Condition IF: Vérifie si la position du scroll vertical est supérieure à 40 pixels
    // $win.scrollTop() retourne le nombre de pixels défilés depuis le haut
    if($win.scrollTop() > 40){ 
      // Si l'utilisateur a défilé plus de 40px:
      // - Ajoute la classe 'scrolled' pour appliquer le style CSS de navbar réduite
      // - Ajoute la classe 'shadow-sm' pour ajouter une petite ombre portée
      $navbar.addClass('scrolled shadow-sm'); 
    } else { 
      // Sinon (scroll < 40px), on retire ces classes pour restaurer la navbar normale
      $navbar.removeClass('scrolled shadow-sm'); 
    }
  }

  // ========================================
  // FONCTION: handleBackToTop
  // ========================================
  // Cette fonction affiche le bouton "retour en haut" quand l'utilisateur
  // a suffisamment défilé vers le bas (> 300px), et le cache sinon
  function handleBackToTop(){
    // Condition IF: Vérifie si la position du scroll vertical dépasse 300 pixels
    if($win.scrollTop() > 300){ 
      // Si oui, ajoute la classe 'show' qui rend le bouton visible (via CSS)
      // Les styles CSS définissent opacity:1 et visibility:visible pour .show
      $backToTop.addClass('show'); 
    } else { 
      // Sinon, retire la classe 'show' pour cacher le bouton
      $backToTop.removeClass('show'); 
    }
  }

  // ========================================
  // FONCTION: enableSmoothLinks
  // ========================================
  // Cette fonction active le défilement fluide (smooth scroll) pour tous les liens
  // internes de la page (liens commençant par #, pointant vers des ancres)
  function enableSmoothLinks(){
    // Sélectionne tous les liens <a> dont l'attribut href commence par "#"
    // .not('[href="#"]') exclut les liens avec href="#" exactement (liens vides)
    $('a[href^="#"]').not('[href="#"]').on('click', function(e){
      // e : Objet Event représentant l'événement de clic
      
      // this : Référence à l'élément DOM cliqué (le lien <a>)
      // getAttribute('href') récupère la valeur de l'attribut href (ex: "#features")
      const target = this.getAttribute('href');
      
      // Condition IF: Vérifie que target existe ET que sa longueur est > 1
      // (pour éviter les href vides ou juste "#")
      if(target && target.length > 1){
        // Convertit le sélecteur CSS (ex: "#features") en objet jQuery
        const $el = $(target);
        
        // Condition IF imbriquée: Vérifie que l'élément cible existe dans le DOM
        // $el.length retourne le nombre d'éléments trouvés (0 si aucun)
        if($el.length){
          // e.preventDefault() empêche le comportement par défaut du lien
          // (qui serait de sauter brutalement à l'ancre)
          e.preventDefault();
          
          // Anime le défilement de la page vers l'élément cible
          // $('html,body') : Cible à la fois html et body pour compatibilité navigateurs
          // .animate() : Méthode jQuery pour créer une animation
          // {scrollTop: ...} : Propriété à animer (position du scroll vertical)
          // $el.offset().top : Position verticale de l'élément cible par rapport au document
          // - 70 : Soustrait 70px pour compenser la hauteur de la navbar fixe
          // 600 : Durée de l'animation en millisecondes (0.6 seconde)
          $('html,body').animate({scrollTop: $el.offset().top - 70}, 600);
        }
      }
    });
  }

  // ========================================
  // FONCTION: toggleTheme
  // ========================================
  // Cette fonction bascule entre le thème clair (light) et sombre (dark)
  // en modifiant l'attribut data-bs-theme de l'élément <html>
  function toggleTheme(){
    // document.documentElement : Référence à l'élément <html>
    // .getAttribute('data-bs-theme') : Récupère la valeur de l'attribut data-bs-theme
    // || 'light' : Si l'attribut n'existe pas, utilise 'light' par défaut
    const current = document.documentElement.getAttribute('data-bs-theme') || 'light';
    
    // Opérateur ternaire (condition ? valeurSiVrai : valeurSiFaux)
    // Si current === 'light', alors next = 'dark', sinon next = 'light'
    // Cela inverse le thème actuel
    const next = current === 'light' ? 'dark' : 'light';
    
    // Applique le nouveau thème en définissant l'attribut data-bs-theme
    // Bootstrap 5.3+ utilise cet attribut pour basculer entre les thèmes
    document.documentElement.setAttribute('data-bs-theme', next);
    
    // localStorage : API du navigateur pour stocker des données localement
    // .setItem('clé', 'valeur') : Enregistre la préférence de thème
    // Cela permet de conserver le choix de l'utilisateur entre les sessions
    localStorage.setItem('preferredTheme', next);
    
    // Met à jour le texte des boutons de thème
    // $('.label') : Sélectionne tous les éléments avec la classe 'label'
    // .text() : Modifie le contenu textuel
    // Opérateur ternaire pour afficher le texte approprié selon le thème
    $('.label').text(next === 'light' ? 'Mode sombre' : 'Mode clair');
  }
  
  // ========================================
  // FONCTION: initTheme
  // ========================================
  // Cette fonction initialise le thème au chargement de la page
  // en récupérant la préférence enregistrée dans localStorage
  function initTheme(){
    // localStorage.getItem('preferredTheme') : Récupère la valeur enregistrée
    // Retourne null si la clé n'existe pas
    const stored = localStorage.getItem('preferredTheme');
    
    // Condition IF: Si une préférence est enregistrée (stored n'est pas null/undefined/vide)
    if(stored){ 
      // Applique le thème enregistré à l'élément <html>
      document.documentElement.setAttribute('data-bs-theme', stored); 
    }
    // Si aucune préférence n'est enregistrée, le thème par défaut (light) reste actif
  }

  // ========================================
  // FONCTION: initContactForm
  // ========================================
  // Cette fonction gère la validation côté client du formulaire de contact
  // et simule l'envoi du message (sans vrai backend)
  function initContactForm(){
    // Sélectionne le formulaire avec l'ID "contactForm"
    const $form = $('#contactForm');
    
    // .on('submit', function) : Attache un gestionnaire d'événement sur la soumission du formulaire
    // Cet événement se déclenche quand l'utilisateur clique sur le bouton "Envoyer"
    $form.on('submit', function(e){
      // e : Objet Event représentant l'événement de soumission
      
      // e.preventDefault() : Empêche le comportement par défaut du formulaire
      // (qui serait de recharger la page en soumettant les données)
      e.preventDefault();
      
      // Variable booléenne pour suivre si le formulaire est valide
      // Initialisée à true, elle passera à false si un champ est invalide
      let valid = true;
      
      // .find('[required]') : Sélectionne tous les champs avec l'attribut required dans le formulaire
      // .each() : Itère sur chaque champ trouvé (boucle)
      $form.find('[required]').each(function(){
        // this : Référence au champ DOM actuel dans la boucle
        // $(this) : Convertit le champ DOM en objet jQuery pour utiliser les méthodes jQuery
        const $field = $(this);
        
        // Condition IF: Vérifie si le champ est vide
        // !$field.val() : Le point d'exclamation inverse la valeur (true si vide)
        if(!$field.val()){ 
          // Si le champ est vide:
          valid = false; // Marque le formulaire comme invalide
          $field.addClass('is-invalid'); // Ajoute la classe Bootstrap pour afficher l'erreur (bordure rouge)
        } else { 
          // Si le champ n'est pas vide:
          // Retire la classe d'erreur et ajoute la classe de succès (bordure verte)
          $field.removeClass('is-invalid').addClass('is-valid'); 
        }
        
        // Condition IF spécifique pour les champs email:
        // Vérifie si l'attribut type du champ est 'email'
        if($field.attr('type') === 'email'){
          // Expression régulière (regex) pour valider le format email
          // \S+ : Un ou plusieurs caractères non-blancs
          // @ : Le symbole arobase obligatoire
          // \S+ : Un ou plusieurs caractères non-blancs (nom de domaine)
          // \. : Un point littéral (échappé avec \)
          // \S+ : Un ou plusieurs caractères non-blancs (extension)
          const re = /\S+@\S+\.\S+/; 
          
          // .test() : Méthode de regex qui retourne true si la chaîne correspond au pattern
          // ! inverse le résultat: true si l'email est invalide
          if(!re.test($field.val())){ 
            valid = false; // Marque le formulaire comme invalide
            $field.addClass('is-invalid'); // Affiche l'erreur
          }
        }
      }); // Fin de la boucle .each()
      
      // Condition IF: Si tous les champs sont valides
      if(valid){ 
        // Affiche le message de confirmation
        // $('#formAlert') : Sélectionne la div d'alerte
        // .removeClass('d-none') : Retire la classe Bootstrap qui cache l'élément
        // .fadeIn() : Animation jQuery pour faire apparaître l'élément en fondu
        $('#formAlert').removeClass('d-none').fadeIn(); 
        
        // setTimeout() : Fonction JavaScript native pour exécuter du code après un délai
        // ()=> : Fonction fléchée ES6 (syntaxe moderne JavaScript)
        // 4000 : Délai en millisecondes (4 secondes)
        // Après 4 secondes, l'alerte disparaît en fondu
        setTimeout(()=>$('#formAlert').fadeOut(), 4000); 
        
        // $form[0] : Accède à l'élément DOM natif (pas jQuery)
        // .reset() : Méthode native pour réinitialiser tous les champs du formulaire
        $form[0].reset(); 
        
        // Retire les classes de validation verte sur tous les champs valides
        $form.find('.is-valid').removeClass('is-valid'); 
      }
    }); // Fin du gestionnaire submit
    
    // Gestionnaire d'événement pour retirer les erreurs en temps réel
    // .on('input change', ...) : Écoute les événements input (frappe clavier) et change (modification)
    // '[required]' : Cible uniquement les champs requis
    // function() : Fonction exécutée à chaque modification d'un champ
    $form.on('input change','[required]', function(){ 
      // $(this) : Le champ actuellement modifié
      // Retire la classe d'erreur pour permettre une nouvelle validation
      $(this).removeClass('is-invalid'); 
    });
  }

  // ========================================
  // FONCTION: initNewsletter
  // ========================================
  // Cette fonction gère la validation et la soumission du formulaire newsletter
  // dans le footer (simulation sans vrai backend)
  function initNewsletter(){
    // Sélectionne le formulaire newsletter avec l'ID "newsletterForm"
    const $f = $('#newsletterForm');
    
    // Gestionnaire d'événement sur la soumission du formulaire
    $f.on('submit', function(e){
      // Empêche la soumission par défaut (rechargement de page)
      e.preventDefault();
      
      // Sélectionne le champ email du formulaire newsletter
      const $email = $('#newsletterEmail');
      
      // Condition IF: Vérifie si le champ email est vide
      if(!$email.val()) { 
        // Si vide:
        $email.addClass('is-invalid'); // Affiche l'erreur
        return; // Arrête l'exécution de la fonction (sort de la fonction)
      }
      
      // Expression régulière pour valider le format email (même que pour le formulaire contact)
      const re = /\S+@\S+\.\S+/;
      
      // Condition IF: Teste si l'email ne correspond pas au format attendu
      if(!re.test($email.val())){ 
        $email.addClass('is-invalid'); // Affiche l'erreur
        return; // Arrête l'exécution
      }
      
      // Si validation réussie:
      // Retire l'erreur et ajoute la classe de succès
      $email.removeClass('is-invalid').addClass('is-valid');
      
      // Affiche le message de confirmation
      // .removeClass('d-none') : Rend visible
      // .hide() : Cache immédiatement (pour préparer l'animation)
      // .fadeIn() : Fait apparaître en fondu
      $('#newsletterAlert').removeClass('d-none').hide().fadeIn();
      
      // Après 3.5 secondes, cache le message de confirmation en fondu
      setTimeout(()=>$('#newsletterAlert').fadeOut(), 3500);
      
      // Réinitialise le formulaire (vide le champ email)
      $f[0].reset(); 
      
      // Retire la classe de succès verte
      $email.removeClass('is-valid');
    });
  }

  // ========================================
  // FONCTION: initBackToTop
  // ========================================
  // Cette fonction attache un gestionnaire de clic au bouton "retour en haut"
  // pour faire défiler la page vers le haut avec une animation fluide
  function initBackToTop(){
    // Gestionnaire de clic sur le bouton $backToTop
    $backToTop.on('click', function(){ 
      // Anime le scroll vers le haut de la page
      // {scrollTop:0} : Position cible = 0px (tout en haut)
      // 600 : Durée de l'animation en millisecondes
      $('html,body').animate({scrollTop:0}, 600); 
    });
  }

  // ========================================
  // FONCTION: updateYear
  // ========================================
  // Cette fonction met à jour automatiquement l'année dans le copyright du footer
  // pour afficher l'année en cours (évite de devoir modifier manuellement chaque année)
  function updateYear(){ 
    // new Date() : Crée un objet Date représentant la date/heure actuelle
    // .getFullYear() : Méthode qui retourne l'année sur 4 chiffres (ex: 2025)
    // $('#year') : Sélectionne l'élément avec l'ID "year" dans le footer
    // .text() : Définit le contenu textuel avec l'année actuelle
    $('#year').text(new Date().getFullYear()); 
  }

  // ========================================
  // FONCTION: initThemeButtons
  // ========================================
  // Cette fonction attache le gestionnaire de clic toggleTheme() à tous les boutons
  // de changement de thème (navbar, offcanvas, footer)
  function initThemeButtons(){ 
    // themeButtons : Tableau des sélecteurs CSS des 3 boutons
    // .forEach() : Méthode de tableau qui itère sur chaque élément
    // sel : Variable représentant le sélecteur CSS actuel dans la boucle
    // => : Fonction fléchée ES6
    themeButtons.forEach(sel => { 
      // $(sel) : Sélectionne le bouton avec le sélecteur actuel
      // .on('click', toggleTheme) : Attache la fonction toggleTheme au clic
      // Quand l'utilisateur clique sur n'importe lequel des 3 boutons, toggleTheme() s'exécute
      $(sel).on('click', toggleTheme); 
    }); 
  }

  // ========================================
  // FONCTION: customizeCarousel
  // ========================================
  // Cette fonction initialise le carousel Bootstrap avec des options personnalisées
  // (intervalle de défilement automatique, pause au survol)
  function customizeCarousel(){
    // document.querySelector() : Méthode native JavaScript pour sélectionner un élément
    // (équivalent à $('#mainCarousel')[0] en jQuery, mais en natif)
    const mainCarousel = document.querySelector('#mainCarousel');
    
    // Condition IF: Vérifie que l'élément carousel existe dans le DOM
    if(mainCarousel){
      // new bootstrap.Carousel() : Crée une instance du composant Carousel de Bootstrap
      // mainCarousel : L'élément DOM du carousel
      // Options (objet JavaScript):
      // - interval: 5000 : Délai en ms entre chaque slide automatique (5 secondes)
      // - pause: 'hover' : Met en pause le défilement automatique quand la souris survole le carousel
      const carousel = new bootstrap.Carousel(mainCarousel, {interval: 5000, pause: 'hover'});
      
      // Expose l'instance du carousel dans l'objet global window
      // Utile pour le débogage dans la console du navigateur
      // On peut ensuite faire window._carousel.next() pour passer à la slide suivante manuellement
      window._carousel = carousel;
    }
  }

  // ========================================
  // FONCTION: animateFeatures
  // ========================================
  // Cette fonction utilise l'API Intersection Observer pour détecter quand les cartes
  // de fonctionnalités entrent dans la zone visible (viewport) et leur ajoute une classe
  // pour déclencher une animation CSS (non définie dans ce fichier, mais préparée)
  function animateFeatures(){
    // document.querySelectorAll() : Méthode native pour sélectionner tous les éléments
    // correspondant au sélecteur CSS '.feature-card'
    // Retourne une NodeList (liste de nœuds DOM)
    const cards = document.querySelectorAll('.feature-card');
    
    // new IntersectionObserver() : Crée un observateur d'intersection
    // API native du navigateur pour détecter quand un élément entre/sort du viewport
    // Paramètre 1: Fonction callback exécutée quand l'intersection change
    const obs = new IntersectionObserver(entries => {
      // entries : Tableau d'objets IntersectionObserverEntry (un par élément observé)
      
      // .forEach() : Itère sur chaque entrée
      entries.forEach(entry => {
        // entry : Objet contenant des infos sur l'intersection de l'élément
        
        // Condition IF: Vérifie si l'élément est en train d'entrer dans le viewport
        // entry.isIntersecting : Propriété booléenne (true si visible, false si hors viewport)
        if(entry.isIntersecting){ 
          // entry.target : Référence à l'élément DOM observé (la carte)
          // .classList.add() : Méthode native pour ajouter une classe CSS
          // Ajoute la classe 'revealed' qui peut déclencher une animation CSS
          entry.target.classList.add('revealed'); 
        }
      });
    }, 
    // Paramètre 2: Options de l'observateur (objet)
    {threshold:.2}); // threshold: 0.2 signifie "déclencher quand 20% de l'élément est visible"
    
    // .forEach() : Itère sur chaque carte
    // c : Variable représentant la carte actuelle
    // obs.observe(c) : Commence à observer cette carte
    cards.forEach(c => obs.observe(c));
  }

  // ========================================
  // BLOC: Document Ready (jQuery)
  // ========================================
  // $(function(){ ... }) : Syntaxe courte de $(document).ready(function(){ ... })
  // Ce code s'exécute quand le DOM est complètement chargé et prêt
  // (équivalent à DOMContentLoaded en JavaScript natif)
  $(function(){
    // Initialise le thème au chargement (récupère la préférence enregistrée)
    initTheme();
    
    // Met à jour l'année dans le footer
    updateYear();
    
    // Vérifie immédiatement l'état de la navbar (au cas où la page est déjà scrollée)
    handleNavbarShrink();
    
    // Vérifie immédiatement l'état du bouton back-to-top
    handleBackToTop();
    
    // Active le smooth scroll sur tous les liens internes
    enableSmoothLinks();
    
    // Attache les gestionnaires de clic aux boutons de thème
    initThemeButtons();
    
    // Initialise la validation du formulaire de contact
    initContactForm();
    
    // Initialise la validation du formulaire newsletter
    initNewsletter();
    
    // Attache le gestionnaire de clic au bouton back-to-top
    initBackToTop();
    
    // Configure le carousel avec les options personnalisées
    customizeCarousel();
    
    // Active les animations d'intersection pour les cartes
    animateFeatures();
  });

  // ========================================
  // GESTIONNAIRE D'ÉVÉNEMENT: Scroll
  // ========================================
  // .on('scroll', function) : Attache un gestionnaire à l'événement scroll de la fenêtre
  // Cette fonction s'exécute chaque fois que l'utilisateur fait défiler la page
  // (peut être appelée des centaines de fois par seconde lors d'un scroll rapide)
  $win.on('scroll', function(){
    // À chaque scroll, recalcule l'état de la navbar (rétrécir/agrandir)
    handleNavbarShrink();
    
    // À chaque scroll, recalcule la visibilité du bouton back-to-top (afficher/cacher)
    handleBackToTop();
  });

// Fin de l'IIFE - Fermeture de la fonction auto-exécutée
// })(jQuery) : Passe l'objet jQuery comme paramètre $ à la fonction
// Cela garantit que $ fait référence à jQuery même si d'autres bibliothèques utilisent $
})(jQuery);
