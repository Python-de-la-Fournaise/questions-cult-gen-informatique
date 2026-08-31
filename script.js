const questions = [
    // FACILE
    {
        niveau: "Facile",
        question: "Quel périphérique permet généralement de déplacer le curseur sur un ordinateur ?",
        reponses: ["souris"]
    },
    {
        niveau: "Facile",
        question: "Quel appareil imprime des documents ?",
        reponses: ["imprimante"]
    },
    {
        niveau: "Facile",
        question: "Que signifie IA ?",
        reponses: ["intelligence artificielle"]
    },
    {
        niveau: "Facile",
        question: "Quel symbole est utilisé dans une adresse mail ?",
        reponses: ["@", "arobase"]
    },
    {
        niveau: "Facile",
        question: "Quel système de numération utilise uniquement des 0 et des 1 ?",
        reponses: ["binaire", "système binaire", "systeme binaire"]
    },

    // MOYEN
    {
        niveau: "Moyen",
        question: "Est-ce le bon ordre de grandeur : Kilo-octet, Mégaoctet, Gigaoctet ?",
        reponses: ["oui"]
    },
    {
        niveau: "Moyen",
        question: "Lequel de ces langages n'existe pas : Chicken / LolCode / Papangue / Shakespeare / Brainfuck ?",
        reponses: ["papangue"]
    },
    {
        niveau: "Moyen",
        question: "Quel moteur de recherche est le plus utilisé au monde ?",
        reponses: ["google"]
    },
    {
        niveau: "Moyen",
        question: "Que veut dire RGB ?",
        reponses: ["red green blue", "rouge vert bleu"]
    },
    {
        niveau: "Moyen",
        question: "Lequel n'est pas un système d'exploitation : Windows, Linux, macOS, ChromeOS, StarX ?",
        reponses: ["starx"]
    },

    // DIFFICILE
    {
        niveau: "Difficile",
        question: "Quel langage utilise des fichiers avec l'extension .py ?",
        reponses: ["python"]
    },
    {
        niveau: "Difficile",
        question: "Est-ce que « bug » veut dire « insecte » en anglais ?",
        reponses: ["oui"]
    },
    {
        niveau: "Difficile",
        question: "Quel système d'exploitation utilise un logo en forme de fenêtre ?",
        reponses: ["windows"]
    },
    {
        niveau: "Difficile",
        question: "Quel navigateur a remplacé Internet Explorer chez Microsoft ?",
        reponses: ["edge", "microsoft edge"]
    },
    {
        niveau: "Difficile",
        question: "Quel langage est principalement utilisé pour structurer une page web ?",
        reponses: ["html"]
    },

    // HARD
    {
        niveau: "Hard",
        question: "Qui est considérée comme la première personne ayant programmé ?",
        reponses: ["ada lovelace", "lovelace"]
    },
    {
        niveau: "Hard",
        question: "Quel langage a été créé par Guido van Rossum ?",
        reponses: ["python"]
    },
    {
        niveau: "Hard",
        question: "Que signifie l'acronyme URL ?",
        reponses: ["uniform resource locator"]
    },
    {
        niveau: "Hard",
        question: "Quel nom est associé à la machine de chiffrement dont Alan Turing a contribué au décryptage pendant la guerre ?",
        reponses: ["enigma", "énigma"]
    },
    {
        niveau: "Hard",
        question: "Quel est le nom du logiciel malveillant qui se fait passer pour un programme inoffensif ?",
        reponses: ["cheval de troie", "trojan"]
    }
];

let index = 0;
let score = 0;


// Supprime les majuscules, accents et espaces inutiles
function normaliser(texte) {
    return texte
        .toLowerCase()
        .trim()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}


function afficherQuestion() {
    const questionActuelle = questions[index];

    document.getElementById("niveau").textContent =
        questionActuelle.niveau;

    document.getElementById("progression").textContent =
        `Question ${index + 1} / ${questions.length}`;

    document.getElementById("question").textContent =
        questionActuelle.question;

    const input = document.getElementById("reponse");
    input.value = "";
    input.focus();
}


function questionSuivante() {
    const reponseUtilisateur = normaliser(
        document.getElementById("reponse").value
    );

    const bonnesReponses = questions[index].reponses.map(normaliser);

    if (bonnesReponses.includes(reponseUtilisateur)) {
        score++;
    }

    index++;

    if (index < questions.length) {
        afficherQuestion();
    } else {
        afficherResultat();
    }
}


function afficherResultat() {
    document.getElementById("quiz").style.display = "none";
    document.getElementById("resultat").style.display = "block";

    document.getElementById("note").textContent =
        `${score} / ${questions.length}`;
}


// Permet d'appuyer sur Entrée pour valider
document.getElementById("reponse").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        questionSuivante();
    }
});


afficherQuestion();
