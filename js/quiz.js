/* =====================================================================
   quiz.js — Quiz « La programmation web » (12 questions)
   ---------------------------------------------------------------------
   Fonctionnement :
   1. Les questions sont stockées dans un tableau d'objets (QUESTIONS).
   2. creerQuiz() construit le formulaire (fieldset + boutons radio).
   3. Au clic sur « Valider », corrigerQuiz() :
        - vérifie que toutes les questions ont une réponse,
        - calcule la note sur 12 et le pourcentage,
        - affiche un message et la correction de chaque question.
   4. « Recommencer » remet le quiz à zéro.
   ===================================================================== */

const QUESTIONS = [
  {
    question: "Que signifie le sigle HTML ?",
    choix: ["HyperText Transfer Language", "HyperText Markup Language", "High Text Machine Language", "HyperText Modeling Language"],
    reponse: 1,
    explication: "HTML (HyperText Markup Language) est un langage de balisage : il décrit la structure d'une page web."
  },
  {
    question: "Quelle balise crée une liste numérotée ?",
    choix: ["<ul>", "<ol>", "<li>", "<dl>"],
    reponse: 1,
    explication: "<ol> (ordered list) crée une liste numérotée ; <ul> une liste à puces ; <li> est un élément de la liste."
  },
  {
    question: "Quel attribut de <label> l'associe à un champ de formulaire ?",
    choix: ["name", "id", "for", "href"],
    reponse: 2,
    explication: "L'attribut for du label prend la valeur de l'id du champ : un clic sur le texte active alors le champ."
  },
  {
    question: "Quelle balise <meta> adapte l'affichage d'une page aux écrans de smartphone ?",
    choix: [
      "<meta charset=\"UTF-8\">",
      "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">",
      "<meta name=\"description\" content=\"...\">",
      "<meta name=\"author\" content=\"...\">"
    ],
    reponse: 1,
    explication: "La balise viewport indique au navigateur mobile d'utiliser la largeur réelle de l'écran : elle est indispensable au responsive design."
  },
  {
    question: "Quelle propriété CSS change la couleur du texte ?",
    choix: ["font-color", "text-color", "color", "background-color"],
    reponse: 2,
    explication: "La propriété color définit la couleur du texte ; background-color définit la couleur de fond."
  },
  {
    question: "Lequel de ces sélecteurs CSS a la plus forte priorité (spécificité) ?",
    choix: ["p", ".intro", "#titre", "*"],
    reponse: 2,
    explication: "Un sélecteur d'identifiant (#titre) est plus spécifique qu'une classe (.intro), elle-même plus spécifique qu'une balise (p)."
  },
  {
    question: "Un élément en position: absolute est placé par rapport à…",
    choix: [
      "la fenêtre du navigateur, toujours",
      "l'élément qui le précède",
      "son ancêtre positionné le plus proche",
      "la balise <body>, toujours"
    ],
    reponse: 2,
    explication: "Il se place par rapport au plus proche ancêtre dont la position n'est pas static (relative, absolute…). S'il n'y en a pas, c'est la page entière."
  },
  {
    question: "Quel code de réponse HTTP signifie « page introuvable » ?",
    choix: ["200", "301", "404", "500"],
    reponse: 2,
    explication: "404 = ressource introuvable. 200 = succès, 301 = redirection permanente, 500 = erreur du serveur."
  },
  {
    question: "En JavaScript, quelle est la différence entre == et === ?",
    choix: [
      "=== compare la valeur et le type",
      "== est plus strict que ===",
      "=== sert à affecter une valeur",
      "Il n'y a aucune différence"
    ],
    reponse: 0,
    explication: "=== (égalité stricte) compare la valeur ET le type : 5 === \"5\" vaut false, alors que 5 == \"5\" vaut true."
  },
  {
    question: "Quelle méthode permet d'exécuter une fonction lors du clic sur un bouton ?",
    choix: ["bouton.onEvent(\"click\", f)", "bouton.addEventListener(\"click\", f)", "bouton.listen(\"click\", f)", "bouton.attachClick(f)"],
    reponse: 1,
    explication: "addEventListener(type, fonction) associe une fonction à un événement sans écrire de JavaScript dans le HTML."
  },
  {
    question: "Que renvoie document.getElementById(\"menu\") si aucun élément n'a l'id « menu » ?",
    choix: ["undefined", "null", "false", "Une chaîne vide"],
    reponse: 1,
    explication: "getElementById renvoie null quand l'élément n'existe pas : il faut le vérifier avant de l'utiliser."
  },
  {
    question: "Quel objet conserve des données dans le navigateur même après sa fermeture ?",
    choix: ["sessionStorage", "localStorage", "window.history", "document.title"],
    reponse: 1,
    explication: "localStorage garde les données sans limite de durée ; sessionStorage les efface à la fermeture de l'onglet."
  }
];

/* Éléments de la page */
const formulaireQuiz = document.getElementById("form-quiz");
const zoneQuestions = document.getElementById("questions");
const zoneResultat = document.getElementById("resultat");
const messageQuiz = document.getElementById("message-quiz");
const boutonValider = document.getElementById("bouton-valider");

/* ---------- Création du formulaire ---------- */
function creerQuiz() {
  zoneQuestions.innerHTML = "";

  QUESTIONS.forEach(function (q, numero) {
    const fieldset = document.createElement("fieldset");
    fieldset.id = "question-" + numero;

    const legend = document.createElement("legend");
    legend.textContent = q.question;   // textContent : les balises (<ol>…) s'affichent comme du texte
    fieldset.appendChild(legend);

    q.choix.forEach(function (texte, indice) {
      const label = document.createElement("label");
      label.className = "choix";

      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "q" + numero;       // même name = un seul choix possible par question
      radio.value = indice;
      radio.required = true;

      const span = document.createElement("span");
      span.textContent = texte;

      label.appendChild(radio);
      label.appendChild(span);
      fieldset.appendChild(label);
    });

    zoneQuestions.appendChild(fieldset);
  });
}

/* ---------- Correction ---------- */
function corrigerQuiz(evenement) {
  evenement.preventDefault();

  // 1. Récupérer les réponses et compter les questions sans réponse
  const reponses = [];
  let sansReponse = 0;
  for (let i = 0; i < QUESTIONS.length; i++) {
    const coche = formulaireQuiz.querySelector('input[name="q' + i + '"]:checked');
    reponses.push(coche ? Number(coche.value) : -1);
    if (!coche) sansReponse++;
  }

  if (sansReponse > 0) {
    messageQuiz.textContent = "Il reste " + sansReponse + " question(s) sans réponse.";
    messageQuiz.className = "message-etat ko";
    const premiere = reponses.indexOf(-1);
    document.getElementById("question-" + premiere).scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }
  messageQuiz.textContent = "";

  // 2. Calcul de la note et affichage de la correction
  let note = 0;
  QUESTIONS.forEach(function (q, i) {
    const fieldset = document.getElementById("question-" + i);
    const labels = fieldset.querySelectorAll(".choix");
    const juste = reponses[i] === q.reponse;
    if (juste) note++;

    fieldset.classList.add(juste ? "juste" : "faux");
    labels[q.reponse].classList.add("bonne-reponse");
    if (!juste) labels[reponses[i]].classList.add("mauvaise-reponse");

    const explication = document.createElement("p");
    explication.className = "explication";
    explication.textContent = (juste ? "✔ Bonne réponse. " : "✘ Mauvaise réponse. ") + q.explication;
    fieldset.appendChild(explication);

    fieldset.disabled = true;   // on ne peut plus modifier après la correction
  });

  // 3. Résultat global
  const pourcentage = Math.round((note / QUESTIONS.length) * 100);
  let appreciation;
  if (pourcentage >= 90) appreciation = "Excellent ! Vous maîtrisez les bases du développement web.";
  else if (pourcentage >= 70) appreciation = "Très bien, encore quelques détails à revoir.";
  else if (pourcentage >= 50) appreciation = "Résultat moyen : relisez la correction ci-dessous.";
  else appreciation = "Il faut revoir les notions de HTML, CSS et JavaScript. Courage !";

  document.getElementById("note").textContent = note + " / " + QUESTIONS.length;
  document.getElementById("pourcentage").textContent = pourcentage + " % de bonnes réponses";
  document.getElementById("appreciation").textContent = appreciation;

  zoneResultat.hidden = false;
  boutonValider.disabled = true;
  zoneResultat.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ---------- Recommencer ---------- */
function recommencerQuiz() {
  zoneResultat.hidden = true;
  messageQuiz.textContent = "";
  boutonValider.disabled = false;
  creerQuiz();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ---------- Démarrage ---------- */
creerQuiz();
formulaireQuiz.addEventListener("submit", corrigerQuiz);
document.getElementById("bouton-recommencer").addEventListener("click", recommencerQuiz);
