// 1. Sélectionne le formulaire, la zone de statut et les champs du formulaire
const formulaire = document.querySelector("#contact form");
const messageStatut = document.querySelector("#message-statut");
const champNom = document.querySelector("#nom");
const champEmail = document.querySelector("#email");
const champMessage = document.querySelector("#message");
const boutonEffacer = document.querySelector("#btn-effacer-historique");

// Sélectionne les contrôles de filtrage et la zone de compteur
const champRecherche = document.querySelector("#recherche-competence");
const selectPriorite = document.querySelector("#filtre-priorite");

// Retourne un nouveau tableau filtré sans muter le tableau source "competences"
function filtrerCompetences(liste, texteRecherche, prioriteChoisie) {
    // Normalise la recherche (minuscules + suppression des espaces extrêmes)
    const terme = texteRecherche.trim().toLowerCase();

    // Conserve uniquement les éléments qui satisfont les deux critères
    return liste.filter(function (item) {
        // Vérifie la correspondance texte sur titre, domaine et niveau
        const matchTexte =
            terme === "" ||
            item.titre.toLowerCase().includes(terme) ||
            item.domaine.toLowerCase().includes(terme) ||
            item.niveau.toLowerCase().includes(terme);

        // Vérifie la correspondance de priorité
        const matchPriorite =
            prioriteChoisie === "toutes" || item.priorite === prioriteChoisie;

        // L'élément est retenu si les deux conditions sont vraies
        return matchTexte && matchPriorite;
    });
}

// Coordonne le calcul et le rendu de la liste filtrée
function mettreAJourAffichageCompetences() {
    // Vérifie que le conteneur existe avant de manipuler le DOM
    if (!conteneurCompetences) {
        return;
   }

    // Lit les valeurs courantes des filtres (avec valeurs par défaut sûres)
    const texte = champRecherche ? champRecherche.value : "";
    const priorite = selectPriorite ? selectPriorite.value : "toutes";

    // Calcule la sous-liste à afficher
    const resultats = filtrerCompetences(competences, texte, priorite);

    // Réutilise la fonction de rendu sécurisé de la Session 11
    afficherCompetences(resultats, conteneurCompetences);
}

// Branche les événements de mise à jour en temps réel
if (champRecherche) {
    champRecherche.addEventListener("input", mettreAJourAffichageCompetences);
}
if (selectPriorite) {
    selectPriorite.addEventListener("change", mettreAJourAffichageCompetences);
}

// Premier rendu au chargement de la page
mettreAJourAffichageCompetences();

if (boutonEffacer && listeHistorique) {
    boutonEffacer.addEventListener("click", function () {
        localStorage.removeItem(CLE_MESSAGES);

        historiqueMessages = [];
        afficherHistorique(historiqueMessages, listeHistorique);

        if (messageStatut){
             afficherEtat(messageStatut, "Historique local effacé", "succes");
        }

    });
}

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
// Table de correspondance numérique pour trier les priorités de façon déterministe
const POIDS_PRIORITE = {
    Haute: 2,
    Moyenne: 1,
    Basse: 0
};

// Retourne un nouveau tableau trié sans modifier la liste reçue
function trierCompetences(liste, modeTri) {
    // Copie le tableau pour éviter toute mutation inattendue
    const copie = [...liste];

    // Tri alphabétique croissant sur le titre (respecte les accents français)
    if (modeTri === "titre-asc") {
        return copie.sort(function (a, b) {
            return a.titre.localeCompare(b.titre, "fr", { sensitivity: "base" });
        });
    }

    // Tri alphabétique décroissant sur le titre
    if (modeTri === "titre-desc") {
        return copie.sort(function (a, b) {
            return b.titre.localeCompare(a.titre, "fr", { sensitivity: "base" });
        });
    }

    // Tri par priorité décroissante, puis par titre en cas d'égalité
    if (modeTri === "priorite-desc") {
        return copie.sort(function (a, b) {
            const diff = (POIDS_PRIORITE[b.priorite] ?? 0) - (POIDS_PRIORITE[a.priorite] ?? 0);
            return diff !== 0 ? diff : a.titre.localeCompare(b.titre, "fr", { sensitivity: "base" });
        });
    }

    // Ordre par défaut : retourne la copie telle quelle
    return copie;
}

// Clé dédiée aux préférences de filtrage/tri (distincte de CLE_MESSAGES)
const CLE_FILTRES_COMPETENCES = "profil_filtres_competences";

// Sélectionne les nouveaux contrôles DOM
const selectTri = document.querySelector("#tri-competences");
const boutonResetFiltres = document.querySelector("#btn-reset-filtres");

// Sauvegarde l'état courant des filtres et du tri dans localStorage
function sauvegarderFiltres(etat) {
    try {
        localStorage.setItem(CLE_FILTRES_COMPETENCES, JSON.stringify(etat));
    } catch (erreur) {
        console.error("Erreur sauvegarde filtres :", erreur);
    }
}

// Charge les filtres sauvegardés (ou des valeurs par défaut sûres)
function chargerFiltres() {
    const defaut = { recherche: "", priorite: "toutes", tri: "defaut" };
    const brut = localStorage.getItem(CLE_FILTRES_COMPETENCES);
    if (!brut) {
        return defaut;
    }

    try {
        const parsed = JSON.parse(brut);
        return {
            recherche: typeof parsed.recherche === "string" ? parsed.recherche : "",
            priorite: typeof parsed.priorite === "string" ? parsed.priorite : "toutes",
            tri: typeof parsed.tri === "string" ? parsed.tri : "defaut"
        };
    } catch (erreur) {
        console.error("Erreur lecture filtres :", erreur);
        return defaut;
    }
}

// Applique l'état sauvegardé aux contrôles HTML au chargement
function restaurerFiltresUI() {
    const etat = chargerFiltres();
    if (champRecherche) champRecherche.value = etat.recherche;
    if (selectPriorite) selectPriorite.value = etat.priorite;
    if (selectTri) selectTri.value = etat.tri;
}

// Coordonne filtrage, tri, persistance localStorage, rendu et compteur
function mettreAJourAffichageCompetences() {
    if (!conteneurCompetences) {
        return;
    }

    // 1. Lit l'état courant des contrôles
    const texte = champRecherche ? champRecherche.value : "";
    const priorite = selectPriorite ? selectPriorite.value : "toutes";
    const tri = selectTri ? selectTri.value : "defaut";

    // 2. Persiste les préférences de vue
    if(doitSauvegarder){
        sauvegarderFiltres({ recherche: texte, priorite: priorite, tri: tri });
    }
    // 3. Filtre puis trie sans muter "competences"
    const filtrees = filtrerCompetences(competences, texte, priorite);
    const resultatFinal = trierCompetences(filtrees, tri);

    // 4. Met à jour la liste visible et le compteur
    afficherCompetences(resultatFinal, conteneurCompetences);
    if (compteurCompetences) {
        const libelle = resultatFinal.length <= 1 ? "compétence affichée" : "compétences affichées";
        compteurCompetences.textContent = `${resultatFinal.length} / ${competences.length} ${libelle}`;
    }
}

// Écouteurs de changement
if (champRecherche) {
    champRecherche.addEventListener("input", mettreAJourAffichageCompetences);
}
if (selectPriorite) {
    selectPriorite.addEventListener("change", mettreAJourAffichageCompetences);
}
if (selectTri) {
    selectTri.addEventListener("change", mettreAJourAffichageCompetences);
}
if (boutonResetFiltres) {
    boutonResetFiltres.addEventListener("click", function () {
        if (champRecherche) champRecherche.value = "";
        if (selectPriorite) selectPriorite.value = "toutes";
        if (selectTri) selectTri.value = "defaut";
        localStorage.removeItem(CLE_FILTRES_COMPETENCES);
        mettreAJourAffichageCompetences();
    });
}

// Initialisation : restaure les filtres puis affiche la liste
restaurerFiltresUI();
mettreAJourAffichageCompetences();
// Fonction qui génère et affiche les cartes de compétences dans le conteneur cible
function afficherCompetences(liste, conteneur) {
    // Vide le conteneur avant d'insérer (évite les doublons si on rappelle la fonction)
    conteneur.innerHTML = "";

    if (liste.length === 0) {
        const videEl = document.createElement("p");
        videEl.classList.add("messagz-vide");
        videEl.textContent = "Aucune compétence ne correspond à ce filtre.";
        conteneur.appendChild(videEl);
        return;
    }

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