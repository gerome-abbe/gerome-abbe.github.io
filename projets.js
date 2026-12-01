/* =============================================================
   FICHIER DE CONTENU

   Regles a respecter :
   - Je garde les guillemets autour de chaque texte
   - Je garde les virgules entre les blocs
   - Pour ecrire un guillemet dans un texte, ecrire \"
   ============================================================= */


/* -------------------------------------------------------------
   1. IDENTITE
   Affichee tout en haut de la page.
   ------------------------------------------------------------- */

const IDENTITE = {
  nom: "Kokou Xolagna Gérome Abbe",
  titre: "<strong>Ingénieur recherche opérationnelle et optimisation</strong> · PMO Junior en alternance",
  specialites: "Optimisation combinatoire, méthodes exactes, aide à la décision, pilotage de projets",
  accroche: [
    "Master Mathématiques appliquées, option recherche opérationnelle et optimisation, <strong>Université Toulouse III / ENAC</strong>.",
    "Je travaille sur des problèmes combinatoires de grande taille : formulation mathématique, méthodes exactes, accélération de la résolution. J'interviens aussi sur le pilotage de projets, le sourcing et la construction d'indicateurs de décision, à partir des données d'exploitation.",
    "<strong>Actuellement PMO Junior en alternance à la DSI BSCC de La Poste, en parallèle d'un MBA Management de projets industriels.</strong>"
  ],
  liens: [
    { libelle: "GitHub", url: "https://github.com/gerome-abbe" },
    { libelle: "LinkedIn", url: "https://www.linkedin.com/in/gerome-abbe" },
    { libelle: "Courriel", url: "mailto:gerome.abbe.9837@gmail.com" }
  ]
};


/* -------------------------------------------------------------
   2. COMPETENCES
   Chaque bloc a un intitule et une liste d'elements.
   L'ordre des blocs est l'ordre d'affichage : le plus important
   en premier.
   ------------------------------------------------------------- */

const COMPETENCES = [

  {
    intitule: "Modélisation et méthodes",
    elements: [
      "Programmation linéaire en nombres entiers",
      "Génération de colonnes, branch and price",
      "Théorie des graphes, problèmes de tournées de véhicules (VRP)",
      "Ordonnancement de production, flowshop, jobshop, open shop",
      "Métaheuristiques, recuit simulé",
      "Complexité et schémas d'approximation"
    ]
  },
  {
    intitule: "Outils de résolution",
    elements: ["CPLEX et docplex", "PuLP", "Python scientifique (NumPy, pandas)"]
  },
  {
    intitule: "Management de projet et pilotage par les données",
    elements: [
      "Management de projet : cadrage, planification, suivi budgétaire, reporting (MBA en cours)",
      "Rôle de PMO : suivi des projets, des ressources et des commandes de prestations",
      "Construction et fiabilisation d'indicateurs (KPI)",
      "Tableaux de bord Power BI, préparation des données avec Power Query (M)",
      "Excel avancé, consolidation de sources multiples",
      "Rédaction de procédures et documentation fonctionnelle",
      "Suivi du cycle de commande de prestations, du besoin au paiement"
    ]
  },
  {
    intitule: "Compétences complémentaires",
    elements: [
      "Apprentissage automatique supervisé (scikit-learn)",
      "Analyse et préparation de jeux de données",
      "Simulation multi-robots sous ROS 2",
      "Git, LaTeX, environnement Linux",
      "Travail en branches sur dépôt partagé (Azure DevOps)"
    ]
  }
];


/* -------------------------------------------------------------
   3. PROJETS

   id        : identifiant court, sans espace ni accent (sert au menu)
   titre     : nom du projet
   cadre     : module, etablissement, annee
   resume    : deux ou trois phrases, lues en premier
   parties   : les sections detaillees du projet
   outils    : liste de technologies, affichees en etiquettes
   niveau    : niveau atteint, formule honnetement
   travail   : seul ou en groupe, et ton role precis
   diffusion : phrase affichee si le code ou le rapport n'est pas
               publiable. Laisser "" si tout est publiable.
   liens     : boutons en bas du projet
   ------------------------------------------------------------- */

const PROJETS = [

  {
    id: "pmo-la-poste",
    titre: "PMO Junior (alternance) : pilotage de projets et fiabilisation des données de sourcing à la DSI de La Poste",
    cadre: "Alternance PMO Junior, DSI BSCC de La Poste, Montpellier, depuis octobre 2026 (2026-2028). En parallèle d'un MBA Management de projets industriels",
    resume: [
      "Alternance au sein de l'équipe PMO chargée du pilotage et de la stratégie de sourcing des prestations informatiques de la DSI, au service de ses lignes de produit.",
      "Ma mission : contribuer au pilotage des projets, fiabiliser les indicateurs de sourcing et structurer des données aujourd'hui réparties entre plusieurs outils et fichiers."
    ],
    parties: [
      {
        titre: "Cadre de la mission",
        texte: "La DSI est organisée en lignes de produit, chacune portant ses projets informatiques. Pour les réaliser, chaque ligne de produit mobilise des collaborateurs internes et des prestataires externes, en France et à l'étranger. L'équipe PMO suit ces ressources et les commandes de prestations, de l'expression du besoin jusqu'au paiement, et produit les indicateurs qui éclairent les décisions de sourcing : répartition entre internes, externes et offshore par ligne de produit, coûts journaliers, échéances des commandes et des contrats."
      },
      {
        titre: "Pilotage de projet",
        texte: "En tant que PMO, j'appuie les responsables de lignes de produit dans le suivi de leurs projets : traduction des besoins en commandes de prestations, contrôle de la cohérence entre devis, budget et plan de staffing, suivi des commandes jusqu'à leur émission. Je rédige les procédures de commande de prestations et de gestion des comptes prestataires, destinées à l'ensemble de l'équipe, et j'ai formalisé le circuit d'une commande, du contrat cadre au paiement, pour le rendre lisible par les nouveaux arrivants. Je prépare des supports de pilotage et des comptes rendus, et je mets en pratique les méthodes de management de projet étudiées dans mon MBA : cadrage, planification, suivi budgétaire et reporting."
      },
      {
        titre: "Données et indicateurs",
        texte: "Je reprends en main le tableau de bord Power BI de suivi des demandes d'achat, qui sert à piloter les ressources et les commandes de chaque ligne de produit : lecture de la chaîne de préparation Power Query étape par étape, documentation des règles de calcul, repérage des valeurs codées en dur et des points de fragilité. J'assure aussi sa mise à jour hebdomadaire à partir des exports des outils de commande et d'achat."
      },
      {
        titre: "Ce que j'en retiens",
        texte: "Comme pendant mon stage, je commence par comprendre un système construit par d'autres avant de le modifier. Un indicateur faux ne vient pas toujours du tableau de bord : il peut venir d'un export incomplet, d'une règle implicite dans la préparation des données, ou d'une définition différente selon le lecteur. Remonter la chaîne, de la source jusqu'au chiffre affiché, est la première étape de toute fiabilisation."
      }
    ],
    outils: ["Power BI", "Power Query (M)", "Excel", "PowerPoint", "Outils internes de commande et d'achat"],
    niveau: "Alternance en cours. Depuis octobre 2026 : procédures rédigées, circuit de commande formalisé, tableau de bord documenté et repris en main. La fiabilisation des indicateurs est en cours.",
    travail: "Au sein de l'équipe PMO, sous la supervision de mes tutrices. Je suis responsable de la rédaction des procédures et de la reprise du tableau de bord de suivi des demandes d'achat.",
    diffusion: "Les données, les outils internes et les livrables sont la propriété de La Poste et ne sont pas diffusables.",
    liens: []
  },

  {
    id: "flotte-amr",
    titre: "Optimisation pour la gestion de flotte robotique en logistique interne",
    cadre: "Stage de fin d'études, ALTEN, Direction de l'Innovation, Lab de Toulouse, mars à septembre 2026. Encadrement académique ENAC",
    resume: [
      "Six mois au sein d'une équipe de recherche appliquée, sur l'optimisation de la logistique interne d'un atelier de production desservi par une flotte de robots mobiles autonomes.",
      "Le projet est confidentiel. Cette page se limite au cadre de la mission et à mon rôle. Le sujet traité, les méthodes employées et les résultats obtenus ne sont pas diffusables."
    ],
    parties: [
      {
        titre: "Cadre de la mission",
        texte: "Projet de recherche appliquée mené en trois phases : cadrage et état de l'art, modélisation, puis prototypage et validation expérimentale. Les travaux étaient capitalisés sous forme de notes techniques, avec un reporting quotidien et hebdomadaire au pilote du projet. La mission s'est conclue par un rapport de synthèse et une soutenance."
      },
      {
        titre: "Mon rôle",
        texte: "J'ai conçu et implémenté seul deux composants algorithmiques venant s'ajouter à un cadre de résolution préexistant, que je n'ai ni défini ni modifié. Les premières semaines ont été consacrées à sa prise en main. J'étais responsable de la planification de mes activités et de la restitution de mes travaux."
      },
      {
        titre: "Ce que j'en retiens",
        texte: "Intervenir sur un modèle et une base de code construits par d'autres impose d'en comprendre les hypothèses avant d'écrire la première ligne. Le temps passé à reconstituer les règles implicites d'un système existant n'est pas du temps perdu : c'est lui qui détermine si ce qu'on ajoute s'y intègre ou le contredit."
      }
    ],
    outils: ["Python", "Linux, WSL", "Azure DevOps"],
    niveau: "Mission de six mois menée à son terme, avec rapport de synthèse et soutenance. Les livrables sont la propriété d'ALTEN.",
    travail: "Travail individuel sur mon périmètre, au sein d'une équipe projet.",
    diffusion: "Le projet est couvert par une clause de confidentialité qui court cinq ans après la fin du stage. Ni le sujet précis, ni les méthodes, ni les résultats, ni le code ne sont diffusables.",
    liens: []
  },

  {
    id: "decoupe-verre",
    titre: "Découpe guillotine de plaques de verre avec défauts",
    cadre: "Projet tuteuré, Master 2 Recherche opérationnelle et optimisation, Université Toulouse III / ENAC, soutenu en février 2026",
    resume: [
      "Sujet du challenge ROADEF/EURO 2018, proposé par le Datalab de Saint-Gobain. Il s'agit de découper des plaques de verre de 6000 par 3210 mm en articles rectangulaires, sous contraintes de coupe guillotine, en contournant des défauts ponctuels relevés au scanner.",
      "Nous avons exploré deux représentations géométriques successives. Aucune des deux ne passe à l'échelle. L'intérêt du projet est de comprendre précisément pourquoi."
    ],
    parties: [
      {
        titre: "Problème",
        texte: "Problème de placement en deux dimensions avec coupes guillotine, proche du 2D bin packing. Trois familles de contraintes : structure de coupe imposée par la physique du verre, évitement strict de zones de défaut, distances technologiques minimales et maximales entre coupes. L'objectif minimise la perte de matière, en tenant compte de la chute réutilisable laissée sur la dernière plaque. Le corpus compte vingt instances, de 5 à 392 articles."
      },
      {
        titre: "Première approche : génération de colonnes",
        texte: "Décomposition de Dantzig-Wolfe, résolue par génération de colonnes. Un modèle maître de couverture sélectionne des patrons de découpe, un sous-problème de type sac à dos bidimensionnel en génère de nouveaux à partir des variables duales. Le sous-problème a été construit sur une grille de discrétisation spatiale. C'est là que l'approche s'arrête : chaque défaut interdit des cellules de la grille, et le maillage nécessaire pour éviter les défauts au millimètre rend le sous-problème soit trop lourd à résoudre, soit générateur de patrons trop pauvres pour améliorer le maître."
      },
      {
        titre: "Seconde approche : PLNE à coordonnées continues",
        texte: "Nous avons abandonné la grille pour un modèle unique où les articles se positionnent librement sur la plaque. L'évitement des défauts est traité par disjonctions linéarisées en grand M, quatre par couple article-défaut. Implémentation en Python avec docplex, résolution par CPLEX 22.1.1, limite de 300 secondes par instance."
      },
      {
        titre: "Résultat, et ce qu'il vaut",
        texte: "Le modèle produit un plan de découpe géométriquement valide sur la première instance (A1), vérifié par une fonction de visualisation qui contrôle le respect de la structure de coupe et l'isolement des défauts dans les chutes. Mais l'écart relatif à la borne inférieure reste de 79 %, donc rien n'est prouvé optimal, même sur cinq articles. Dès l'instance suivante, à 72 articles, la résolution ne converge plus dans le temps imparti : les contraintes de non-chevauchement croissent au carré du nombre d'articles, et les variables binaires d'évitement suivent la densité des défauts."
      },
      {
        titre: "Ce que j'en retiens",
        texte: "Le choix de la représentation géométrique décide de tout le reste. La grille rend le sous-problème de la génération de colonnes inexploitable, les coordonnées continues rendent le modèle global ingérable au-delà de quelques dizaines d'articles. Avec le recul, deux choses seraient à reprendre avant toute autre optimisation : notre lecture de la contrainte de perte minimale, que nous avons traduite par une marge systématique entre articles voisins alors que le sujet ne l'exige pas, et la restriction à une structure de coupe à deux niveaux là où le sujet en autorise trois. La suite logique serait une heuristique constructive pour obtenir des solutions réalisables sur les grandes instances, le modèle exact servant alors de référence sur les petites."
      }
    ],
    outils: ["Python", "docplex", "CPLEX", "PLNE", "Génération de colonnes", "pandas", "matplotlib"],
    niveau: "Projet universitaire. Le modèle exact ne traite qu'une instance sur vingt et sans preuve d'optimalité. Les limites sont identifiées et expliquées.",
    travail: "Projet tuteuré réalisé en trinôme. Le travail a été mené en commun, sur un même poste : j'ai participé aux deux approches, de la génération de colonnes à la PLNE globale.",
    diffusion: "Le code n'est pas publié : il s'agit d'un travail de groupe, et son état actuel ne permet pas une reprise directe. Le sujet et les instances du challenge sont publics et librement accessibles.",
    liens: []
  },

  {
    id: "phishing",
    titre: "Détection d'URL de phishing",
    cadre: "Module d'apprentissage artificiel, ISAE-SUPAERO, 2025",
    resume:
      "Classification d'URL légitimes et frauduleuses sur le jeu de données PhiUSIIL. Les modèles atteignent un score quasi parfait dès les premiers essais. L'intérêt du projet n'est pas ce score, c'est de comprendre pourquoi il ne prouve presque rien.",
    parties: [
      {
        titre: "Problème",
        texte:
          "Décider si une URL est frauduleuse à partir de caractéristiques extraites de la chaîne et de la page cible. Jeu de données PhiUSIIL, dépôt UCI, environ 235 000 exemples et 54 variables."
      },
      {
        titre: "Démarche",
        texte:
          "Analyse exploratoire, préparation des données, puis comparaison de plusieurs classifieurs supervisés. Évaluation par validation croisée, matrices de confusion et courbes ROC."
      },
      {
        titre: "Ce que j'en retiens",
        texte:
          "La convention de codage des étiquettes du fichier source était inversée par rapport à celle que nous avions supposée. L'erreur ne dégradait pas les scores, elle inversait seulement l'interprétation des classes. Cela m'a appris à vérifier la sémantique d'un jeu de données avant de commenter un résultat. Au-delà de cette correction, le projet montre surtout qu'un jeu de données très peu bruité rend la tâche presque triviale, et qu'un score de 0,99 doit déclencher une vérification plutôt qu'une conclusion."
      }
    ],
    outils: ["Python", "scikit-learn", "pandas", "Jupyter"],
    niveau:
      "Projet de cours mené à terme. Le code est complet, exécutable et documenté.",
    travail:
      "Réalisé en trinôme. J'ai participé à l'ensemble des étapes. La correction de la convention d'étiquettes et la réécriture de l'analyse finale sont de moi.",
    diffusion: "",
    liens: [
      {
        libelle: "Code et notebook",
        url: "https://github.com/gerome-abbe/phishing-url-detection"
      }
    ]
  }

  /* ---------------------------------------------------------
     MODELE VIERGE. Pour l'utiliser, je vais juste retirer les deux lignes de
     commentaire qui l'encadrent, et j'ajoute une virgule apres
     l'accolade du projet precedent.

  ,{
    id: "",
    titre: "",
    cadre: "",
    resume: "",
    parties: [
      { titre: "Problème", texte: "" },
      { titre: "Méthode", texte: "" },
      { titre: "Ma contribution", texte: "" },
      { titre: "Résultat", texte: "" }
    ],
    outils: [],
    niveau: "",
    travail: "",
    diffusion: "",
    liens: []
  }

     --------------------------------------------------------- */

];