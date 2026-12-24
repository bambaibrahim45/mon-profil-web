// 1. Sélectionne le formulaire, la zone de statut et les champs du formulaire
const formulaire = document.querySelector("#contact form");
const messageStatut = document.querySelector("#message-statut");
const champNom = document.querySelector("#nom");
const champEmail = document.querySelector("#email");
const champMessage = document.querySelector("#message");

// 2. Vérifie que tous les éléments nécessaires existent dans le DOM
if (formulaire && messageStatut && champNom && champEmail && champMessage) {
    // Écoute l'envoi du formulaire
    formulaire.addEventListener("submit", function (event) {
        // Bloque le rechargement automatique de la page
        event.preventDefault();

        // Récupère les valeurs saisies et supprime les espaces superflus
        const nom = champNom.value.trim();
        const email = champEmail.value.trim();
        const message = champMessage.value.trim();
        // Tableau d'objets représentant tes compétences et projets clés (parcours Génie Logiciel)
const competences = [
    {
        titre: "HTML5 & CSS3 (Flexbox)",       // Nom de la compétence
        niveau: "Intermédiaire",               // Niveau actuel
        domaine: "Intégration & Responsive"   // Catégorie
    },
    {
        titre: "JavaScript & DOM",             // Nom de la compétence
        niveau: "En progression",              // Niveau actuel
        domaine: "Interactivité & Validation"  // Catégorie
    },
    {
        titre: "Git, GitHub & GitHub Pages",   // Nom de la compétence
        niveau: "Opérationnel",                // Niveau actuel
        domaine: "Versioning & Déploiement"    // Catégorie
    },
    {
        titre: "Algoritmique & SQL",
        niveau: "Débutant",
        domaine: "Logique & Bases de données",
        priorite: "Haute"
    }
];
// Fonction qui génère et affiche les cartes de compétences dans le conteneur cible
function afficherCompetences(liste, conteneur) {
    // Vide le conteneur avant d'insérer (évite les doublons si on rappelle la fonction)
    conteneur.innerHTML = "";

    // Parcourt chaque objet "item" du tableau
    liste.forEach(function (item) {
        // Crée un élément <article> pour représenter une carte
        const carte = document.createElement("article");

        // Ajoute une classe CSS pour le style
        carte.classList.add("carte-competence");

        // Crée le titre de la carte
        const titreEl = document.createElement("h3");
        titreEl.textContent = item.titre;

        // Crée le texte décrivant le domaine et le niveau
        const metaEl = document.createElement("p");
        metaEl.textContent = `${item.domaine} — Niveau : ${item.niveau}`;

        const prioriteEl = document.createElement("p");
        prioriteEl.textContent = 'Priorité : ${item.priorite}';
        // Assemble les éléments à l'intérieur de la carte
        carte.appendChild(titreEl);
        carte.appendChild(metaEl);
        carte.appendChild(prioriteEl);

        // Ajoute la carte terminée dans le conteneur HTML
        conteneur.appendChild(carte);
    });
}
// Clé unique utilisée dans localStorage pour stocker les messages reçus
const CLE_MESSAGES = "profil_messages_contact";

// Charge la liste des messages enregistrés (ou un tableau vide si rien n'est stocké)
function chargerMessages() {
    // Lit la chaîne JSON associée à la clé
    const donneesBrutes = localStorage.getItem(CLE_MESSAGES);

    // Si aucune donnée n'existe encore, retourne un tableau vide
    if (!donneesBrutes) {
        return [];
    }

    // Protège la lecture JSON contre une donnée corrompue avec try / catch
    try {
        // Convertit la chaîne JSON en tableau JavaScript
        const parsed = JSON.parse(donneesBrutes);
        // Vérifie que le résultat est bien un tableau
        return Array.isArray(parsed) ? parsed : [];
    } catch (erreur) {
        // En cas d'erreur de parsing, affiche l'erreur et réinitialise proprement
        console.error("Erreur lecture localStorage :", erreur);
        return [];
    }
}

// Sauvegarde un tableau de messages dans localStorage
function sauvegarderMessages(messages) {
    // Convertit le tableau en chaîne JSON puis l'enregistre sous CLE_MESSAGES
    localStorage.setItem(CLE_MESSAGES, JSON.stringify(messages));
}
// Sélectionne le conteneur dans le DOM
const conteneurCompetences = document.querySelector("#liste-competences");

// Vérifie que le conteneur existe puis lance l'affichage
if (conteneurCompetences) {
    afficherCompetences(competences, conteneurCompetences);
}
        // Réinitialise les bordures rouges d'un éventuel essai précédent
        [champNom, champEmail, champMessage].forEach(function (champ) {
            champ.classList.remove("champ-invalide");
        });

        // Règle 1 : le nom doit contenir au moins 2 caractères
        if (nom.length < 2) {
            champNom.classList.add("champ-invalide");
            afficherEtat(messageStatut, "Erreur : le nom doit contenir au moins 2 caractères.", "erreur");
            champNom.focus();
            return;
        }

        // Règle 2 : l'e-mail doit être valide
        if (!estEmailValide(email)) {
            champEmail.classList.add("champ-invalide");
            afficherEtat(messageStatut, "Erreur : veuillez saisir une adresse e-mail valide.", "erreur");
            champEmail.focus();
            return;
        }

        // Règle 3 : le message doit contenir au moins 10 caractères
        if (message.length < 10) {
            champMessage.classList.add("champ-invalide");
            afficherEtat(messageStatut, "Erreur : le message doit faire au moins 10 caractères.", "erreur");
            champMessage.focus();
            return;
        }

        // Si toutes les vérifications passent : affiche l'état de succès en vert
        afficherEtat(
            messageStatut,
            `Merci ${nom} ! Ton message de ${message.length} caractères (${email}) a bien été enregistré.`,
            "succes"
        );
    [champNom, champEmail, champMessage].forEach(function (champ) {
        if (champ) {
            champ.addEventListener("input", function (){
                champ.classList.remove("champ-invalide")
            });
        }
    });
        // Vide les champs uniquement après un envoi valide
        formulaire.reset();
    });
}
// Vérifie qu'une chaîne ressemble à un e-mail simple (ex. nom@domaine.com)
function estEmailValide(email) {
    // Regex simple : texte avant @, @, texte après @, point, extension (au moins 2 lettres)
    const motifEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    // Retourne true si l'e-mail respecte le format, sinon false
    return motifEmail.test(email);
}
// Affiche l'historique des messages dans la liste <ul>
function afficherHistorique(messages, listeEl) {
    // Vide la liste avant de la reconstruire (évite les doublons)
    listeEl.innerHTML = "";

    // Parcourt chaque message enregistré
    messages.forEach(function (item) {
        // Crée un élément <li>
        const li = document.createElement("li");
        // Écrit nom, e-mail et message de manière sécurisée (anti-XSS)
        li.textContent = `${item.nom} (${item.email}) : ${item.message}`;
        // Ajoute l'élément dans la liste
        listeEl.appendChild(li);
    });
}

// Au chargement de la page : récupère et affiche l'historique existant
const listeHistorique = document.querySelector("#historique-messages");
let historiqueMessages = chargerMessages();
if (listeHistorique) {
    afficherHistorique(historiqueMessages, listeHistorique);
}

// À ajouter dans ton écouteur "submit", après validation OK et juste avant formulaire.reset() :
const nouveauMessage = {
    nom: nom,
    email: email,
    message: message,
    date: new Date().toISOString()
};
historiqueMessages.push(nouveauMessage);                     // Ajoute le message au tableau
sauvegarderMessages(historiqueMessages);                     // Persiste dans localStorage
if (listeHistorique) {
    afficherHistorique(historiqueMessages, listeHistorique); // Met à jour l'écran immédiatement
}

// Helper réutilisable pour afficher un message avec le bon état visuel ("succes" ou "erreur")
function afficherEtat(element, texte, type) {
    // Remplace le texte visible par le nouveau message
    element.textContent = texte;

    // Retire les deux classes d'état pour éviter d'accumuler vert + rouge
    element.classList.remove("succes", "erreur");

    // Ajoute uniquement la classe demandée ("succes" ou "erreur")
    element.classList.add(type);
}