// === CLASSE PERSONNAGE (POO) ===

class Personnage {
    constructor(nom, classe, sante, attaque) {
        this.nom = nom;
        this.classe = classe.toLowerCase();
        this.sante = sante;
        this.santeMax = sante; // Stocke la santé maximale
        this.attaque = attaque;
    }

    // Méthode pour subir des dégâts
    subirDegats(degats) {
        this.sante = Math.max(0, this.sante - degats);
        return this.sante;
    }

    // Méthode pour soigner le personnage
    soigner(pointsSoin) {
        this.sante = Math.min(this.santeMax, this.sante + pointsSoin);
        return this.sante;
    }

    // Méthode pour obtenir les informations du personnage
    getInfos() {
        return {
            nom: this.nom,
            classe: this.classe,
            sante: this.sante,
            santeMax: this.santeMax,
            attaque: this.attaque
        };
    }

    // Vérifie si le personnage est en vie
    estEnVie() {
        return this.sante > 0;
    }
}

// === GESTION DU DOM ET DES ÉVÉNEMENTS ===

// Tableau pour stocker tous les personnages
const personnages = [];

// Sélection des éléments DOM
const formPersonnage = document.getElementById('form-personnage');
const listePersonnages = document.getElementById('liste-personnages');
const inputNom = document.getElementById('nom');
const inputClasse = document.getElementById('classe');
const inputSante = document.getElementById('sante');
const inputAttaque = document.getElementById('attaque');

// Écouteur d'événement pour la soumission du formulaire
formPersonnage.addEventListener('submit', function(e) {
    e.preventDefault(); // Empêche le rechargement de la page
    
    // Récupération des valeurs du formulaire
    const nom = inputNom.value.trim();
    const classe = inputClasse.value;
    const sante = parseInt(inputSante.value);
    const attaque = parseInt(inputAttaque.value);

    // Validation des données
    if (!nom || !classe) {
        alert('Veuillez remplir tous les champs obligatoires');
        return;
    }

    // Création d'une nouvelle instance de Personnage (POO)
    const nouveauPersonnage = new Personnage(nom, classe, sante, attaque);
    personnages.push(nouveauPersonnage);

    // Génération de la carte du personnage
    genererCarte(nouveauPersonnage);

    // Réinitialisation du formulaire
    formPersonnage.reset();
    inputSante.value = 100;
    inputAttaque.value = 20;

    console.log(`Personnage créé: ${nom} (${classe})`);
});

// Fonction pour générer une carte de personnage
function genererCarte(personnage) {
    // Création des éléments DOM
    const carte = document.createElement('div');
    carte.className = `carte-personnage ${personnage.classe}`;
    carte.dataset.nom = personnage.nom;

    // Obtention des informations du personnage
    const infos = personnage.getInfos();

    // Détermination de la couleur de santé
    const pourcentageSante = (infos.sante / infos.santeMax) * 100;
    let couleurSante = 'sante-elevee';
    if (pourcentageSante <= 50) couleurSante = 'sante-moyenne';
    if (pourcentageSante <= 25) couleurSante = 'sante-faible';

    // Structure HTML de la carte
    carte.innerHTML = `
        <div class="en-tete-carte">
            <div class="nom-personnage">${infos.nom}</div>
            <div class="classe-personnage">${infos.classe}</div>
        </div>
        
        <div class="statistiques">
            <div class="stat">
                <span class="stat-label">Santé:</span>
                <span class="stat-value" id="sante-${infos.nom}">${infos.sante}/${infos.santeMax}</span>
            </div>
            <div class="stat">
                <span class="stat-label">Attaque:</span>
                <span class="stat-value">${infos.attaque}</span>
            </div>
        </div>

        <div class="barre-sante">
            <div class="remplissage-sante ${couleurSante}" 
                 style="width: ${pourcentageSante}%"
                 id="barre-${infos.nom}"></div>
        </div>

        <div class="boutons-action">
            <button class="btn btn-attaquer" onclick="attaquerPersonnage('${infos.nom}')">
                ⚔️ Attaquer (-10)
            </button>
            <button class="btn btn-soigner" onclick="soignerPersonnage('${infos.nom}')">
                ❤️ Soigner (+15)
            </button>
        </div>
    `;

    // Ajout de la carte au conteneur
    listePersonnages.appendChild(carte);
    mettreAJourAffichageVide();
}

// Fonction pour attaquer un personnage
function attaquerPersonnage(nom) {
    const personnage = personnages.find(p => p.nom === nom);
    if (!personnage) return;

    if (personnage.estEnVie()) {
        personnage.subirDegats(10);
        mettreAJourCarte(personnage);
        
        console.log(`${nom} a subi 10 dégâts. Santé restante: ${personnage.sante}`);
        
        if (!personnage.estEnVie()) {
            console.log(`💀 ${nom} est mort !`);
        }
    }
}

// Fonction pour soigner un personnage
function soignerPersonnage(nom) {
    const personnage = personnages.find(p => p.nom === nom);
    if (!personnage) return;

    if (personnage.estEnVie()) {
        personnage.soigner(15);
        mettreAJourCarte(personnage);
        console.log(`${nom} a été soigné de 15 points. Santé: ${personnage.sante}`);
    }
}

// Fonction pour mettre à jour l'affichage d'une carte
function mettreAJourCarte(personnage) {
    const infos = personnage.getInfos();
    const pourcentageSante = (infos.sante / infos.santeMax) * 100;
    
    // Mise à jour du texte de santé
    const elementSante = document.getElementById(`sante-${infos.nom}`);
    if (elementSante) {
        elementSante.textContent = `${infos.sante}/${infos.santeMax}`;
    }

    // Mise à jour de la barre de santé
    const barreSante = document.getElementById(`barre-${infos.nom}`);
    if (barreSante) {
        barreSante.style.width = `${pourcentageSante}%`;
        
        // Mise à jour de la couleur
        barreSante.className = 'remplissage-sante';
        if (pourcentageSante > 50) {
            barreSante.classList.add('sante-elevee');
        } else if (pourcentageSante > 25) {
            barreSante.classList.add('sante-moyenne');
        } else {
            barreSante.classList.add('sante-faible');
        }
    }

    // Désactiver les boutons si le personnage est mort
    const carte = document.querySelector(`[data-nom="${infos.nom}"]`);
    const boutons = carte.querySelectorAll('.btn');
    boutons.forEach(btn => {
        btn.disabled = !personnage.estEnVie();
    });
}

// Fonction pour gérer l'affichage quand il n'y a pas de personnages
function mettreAJourAffichageVide() {
    if (personnages.length === 0) {
        listePersonnages.innerHTML = `
            <div class="aucun-personnage">
                <p>🎭 Aucun personnage créé</p>
                <p>Utilisez le formulaire ci-dessus pour créer votre premier personnage !</p>
            </div>
        `;
    }
}

// Initialisation
mettreAJourAffichageVide();
console.log("🎮 Générateur de fiches de personnage chargé !");