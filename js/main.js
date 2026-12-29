/* =====================================================================
   main.js — Scripts communs à toutes les pages
   ---------------------------------------------------------------------
   1. Menu mobile (bouton « Menu »)
   2. Image de remplacement si une photo n'est pas encore ajoutée
   3. Année automatique dans le pied de page
   4. Formulaire de contact : vérification puis envoi par mailto:
   ===================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  initialiserMenu();
  initialiserImages();
  afficherAnnee();
  initialiserContact();
});

/* ---------- 1. Menu mobile ---------- */
function initialiserMenu() {
  const bouton = document.getElementById("menu-toggle");
  const menu = document.getElementById("main-nav");
  if (!bouton || !menu) return;

  bouton.addEventListener("click", function () {
    const ouvert = menu.classList.toggle("ouvert");
    bouton.setAttribute("aria-expanded", ouvert ? "true" : "false");
  });
}

/* ---------- 2. Images manquantes ----------
   Les images portant l'attribut data-remplacement affichent une image
   par défaut tant que la vraie photo n'a pas été copiée dans assets/. */
function initialiserImages() {
  const images = document.querySelectorAll("img[data-remplacement]");
  images.forEach(function (image) {
    function remplacer() {
      image.removeEventListener("error", remplacer);
      image.src = image.dataset.remplacement;
    }
    image.addEventListener("error", remplacer);
    // L'image a peut-être déjà échoué avant l'exécution du script
    if (image.complete && image.naturalWidth === 0) remplacer();
  });
}

/* ---------- 3. Année du pied de page ---------- */
function afficherAnnee() {
  const annee = document.getElementById("annee");
  if (annee) annee.textContent = new Date().getFullYear();
}

/* ---------- 4. Formulaire de contact ---------- */
const EMAIL_DESTINATAIRE = "benameursami52@gmail.com";

function initialiserContact() {
  const formulaire = document.getElementById("form-contact");
  if (!formulaire) return;

  const etat = document.getElementById("etat-contact");

  formulaire.addEventListener("submit", function (evenement) {
    evenement.preventDefault();

    const nom = formulaire.nom.value.trim();
    const email = formulaire.email.value.trim();
    const sujet = formulaire.sujet.value;
    const message = formulaire.message.value.trim();

    // Vérification de chaque champ
    let valide = true;
    valide = verifierChamp(formulaire.nom, nom.length >= 3, "Indiquez votre nom (3 caractères minimum).") && valide;
    valide = verifierChamp(formulaire.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), "Adresse email invalide.") && valide;
    valide = verifierChamp(formulaire.sujet, sujet !== "", "Choisissez un sujet.") && valide;
    valide = verifierChamp(formulaire.message, message.length >= 10, "Le message doit contenir au moins 10 caractères.") && valide;

    if (!valide) {
      etat.textContent = "Veuillez corriger les champs signalés.";
      etat.className = "message-etat ko";
      return;
    }

    // Préparation de l'email dans le logiciel de messagerie
    const corps = message + "\n\n---\n" + nom + " (" + email + ")";
    window.location.href = "mailto:" + EMAIL_DESTINATAIRE +
      "?subject=" + encodeURIComponent("[Portfolio] " + sujet) +
      "&body=" + encodeURIComponent(corps);

    etat.textContent = "Votre logiciel de messagerie va s'ouvrir avec le message prêt à être envoyé.";
    etat.className = "message-etat ok";
  });

  formulaire.addEventListener("reset", function () {
    formulaire.querySelectorAll(".champ-invalide").forEach(function (champ) {
      champ.classList.remove("champ-invalide");
    });
    formulaire.querySelectorAll(".erreur").forEach(function (p) { p.textContent = ""; });
    etat.textContent = "";
  });
}

/* Affiche ou efface le message d'erreur d'un champ.
   Renvoie true si le champ est correct. */
function verifierChamp(champ, condition, texteErreur) {
  const zoneErreur = document.getElementById(champ.id + "-erreur");
  if (condition) {
    champ.classList.remove("champ-invalide");
    champ.removeAttribute("aria-invalid");
    zoneErreur.textContent = "";
    return true;
  }
  champ.classList.add("champ-invalide");
  champ.setAttribute("aria-invalid", "true");
  zoneErreur.textContent = texteErreur;
  return false;
}
