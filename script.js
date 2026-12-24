// La vue agrandie sert aux films et aux dessins.
// « Fermer », la touche Échap ou un clic à côté la referment.
var fenetre = document.querySelector('dialog');
var contenu = fenetre.querySelector('div');

function ouvrir(element) {
    contenu.replaceChildren(element);
    fenetre.showModal();
}

fenetre.querySelector('button').addEventListener('click', function () { fenetre.close(); });
contenu.addEventListener('click', function (evenement) {
    if (evenement.target.tagName !== 'VIDEO') fenetre.close();
});
fenetre.addEventListener('close', function () {
    var film = contenu.querySelector('video');
    if (film) film.pause();
    contenu.replaceChildren();
});

// Un film s'ouvre en grand quand on clique sur son image
document.querySelectorAll('figure video').forEach(function (video) {
    var titre = video.parentElement.querySelector('figcaption').firstChild.textContent.trim();
    var bouton = document.createElement('button');

    bouton.type = 'button';
    bouton.className = 'lecture';
    bouton.setAttribute('aria-label', 'Lire la vidéo : ' + titre);
    video.controls = false;
    video.after(bouton);

    bouton.addEventListener('click', function () {
        var film = document.createElement('video');
        film.src = video.querySelector('source').src;
        film.poster = video.poster;
        film.controls = true;
        film.playsInline = true;
        ouvrir(film);
        film.play().catch(function () {});
    });
});

// Un dessin s'agrandit quand on clique dessus
document.querySelectorAll('.dessins a').forEach(function (lien) {
    lien.addEventListener('click', function (evenement) {
        evenement.preventDefault();
        var image = document.createElement('img');
        image.src = lien.href;
        image.alt = lien.querySelector('img').alt;
        ouvrir(image);
    });
});

// Un extrait se lance au survol (ou au toucher) et s'arrête quand on le quitte
document.querySelectorAll('.extraits video').forEach(function (video) {
    video.addEventListener('pointerenter', function () { video.play().catch(function () {}); });
    video.addEventListener('pointerleave', function () { video.pause(); video.load(); });
});

// Un clic sur l'adresse mail la copie
document.querySelectorAll('.adresse').forEach(function (bouton) {
    var message = bouton.querySelector('span');
    var consigne = message.textContent;
    var adresse = bouton.textContent.replace(consigne, '').trim();
    var minuterie;

    function afficher(texte) {
        message.textContent = texte;
        clearTimeout(minuterie);
        minuterie = setTimeout(function () {
            message.textContent = consigne;
        }, 2500);
    }

    // Autre façon de copier, pour les navigateurs qui refusent la première
    function copierAutrement() {
        var champ = document.createElement('textarea');
        champ.value = adresse;
        champ.style.position = 'fixed';
        champ.style.opacity = '0';
        document.body.appendChild(champ);
        champ.select();
        var reussi = document.execCommand('copy');
        champ.remove();
        bouton.focus({ preventScroll: true });
        afficher(reussi ? 'Adresse copiée' : 'La copie n’a pas marché');
    }

    bouton.addEventListener('click', function () {
        if (!navigator.clipboard) {
            copierAutrement();
            return;
        }
        navigator.clipboard.writeText(adresse).then(function () {
            afficher('Adresse copiée');
        }, copierAutrement);
    });
});
