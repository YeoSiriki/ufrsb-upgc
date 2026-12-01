/* Données initiales : compte administrateur, catégories, FAQ, ressources, chiffres clés sourcés, événement et page du 1er décembre.
   Aucune statistique inventée, aucun centre inventé : les centres réels s'ajoutent dans l'administration (saisie ou import). */
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const FAQ: [string, string, string][] = [
  ["comprendre", "Quelle est la différence entre le VIH et le sida ?", "Le VIH est le virus. Le sida est le stade avancé de l'infection, quand le système immunitaire est très affaibli. Grâce au traitement, la plupart des personnes vivant avec le VIH n'atteignent jamais ce stade."],
  ["comprendre", "Le VIH peut-il se guérir ?", "Pas encore. Les traitements antirétroviraux contrôlent durablement le virus mais ne l'éliminent pas : ils doivent être pris à vie. Ils permettent de vivre longtemps et en bonne santé."],
  ["comprendre", "Qu'est-ce que le VIH-2 ?", "C'est un type de VIH surtout présent en Afrique de l'Ouest. Il est en général moins transmissible et évolue plus lentement que le VIH-1, mais il nécessite un traitement adapté."],
  ["transmission", "Peut-on attraper le VIH en embrassant quelqu'un ?", "Non. La salive ne transmet pas le VIH. Les baisers, bises et accolades sont sans risque."],
  ["transmission", "Le VIH se transmet-il par les moustiques ?", "Non. Aucune transmission par les insectes n'a jamais été observée."],
  ["transmission", "La fellation présente-t-elle un risque ?", "Le risque existe mais il est beaucoup plus faible que pour les rapports vaginaux ou anaux. Il augmente en cas de lésions dans la bouche ou d'éjaculation. Le préservatif protège."],
  ["prevention", "Le préservatif est-il efficace contre le VIH ?", "Oui, utilisé correctement à chaque rapport, il est très efficace contre le VIH et la plupart des IST."],
  ["prevention", "Qu'est-ce que la PrEP ?", "Un traitement préventif pris par des personnes séronégatives exposées à un risque élevé. Elle est prescrite après un test négatif et nécessite un suivi médical."],
  ["prevention", "Que faire après un rapport non protégé ?", "Consulter immédiatement un professionnel de santé : un traitement post-exposition peut être prescrit, à commencer le plus tôt possible et au plus tard dans les 72 heures."],
  ["depistage", "Le dépistage est-il confidentiel ?", "Oui. Le résultat n'est communiqué qu'à vous, et ne peut être transmis à personne sans votre accord."],
  ["depistage", "Combien de temps après une prise de risque puis-je faire un test ?", "Cela dépend du test : de quelques semaines pour les tests de laboratoire de dernière génération à 3 mois pour certains tests rapides et autotests. Demandez conseil au professionnel de santé."],
  ["depistage", "Mon autotest est réactif : suis-je infecté ?", "Pas forcément. Un autotest réactif doit toujours être confirmé dans une structure sanitaire, selon l'algorithme national de dépistage."],
  ["traitement", "Quand faut-il commencer le traitement ?", "L'OMS recommande de commencer le traitement dès que le diagnostic est confirmé, si possible très rapidement, quel que soit le taux de CD4."],
  ["traitement", "Que se passe-t-il si j'oublie mon traitement ?", "Un oubli occasionnel n'est pas grave, mais les oublis répétés favorisent les résistances. Parlez-en à votre équipe soignante pour trouver des solutions."],
  ["traitement", "Qu'est-ce qu'une charge virale indétectable ?", "C'est quand le virus est si bien contrôlé par le traitement que les examens ne le détectent plus. La personne ne transmet alors pas le VIH par voie sexuelle (I = I)."],
  ["vie-quotidienne", "Peut-on vivre, étudier ou travailler normalement avec le VIH ?", "Oui. Avec un traitement, la vie quotidienne, les études, le travail et le sport sont tout à fait possibles."],
  ["vie-quotidienne", "Une personne vivant avec le VIH peut-elle avoir des enfants ?", "Oui. Grâce au traitement et à la prévention de la transmission mère-enfant, l'enfant peut naître sans le VIH."],
  ["vie-quotidienne", "Comment soutenir un proche vivant avec le VIH ?", "En l'écoutant sans jugement, en respectant la confidentialité de son statut et en l'encourageant à suivre son traitement."],
  ["droits", "Mon employeur ou mon école peut-il exiger un test VIH ?", "Le dépistage est volontaire et le statut sérologique est une information confidentielle. Nul ne doit être exclu ou discriminé en raison de son statut. Renseignez-vous sur la réglementation ivoirienne applicable auprès des structures compétentes."],
  ["droits", "Cette plateforme enregistre-t-elle des données sur ma santé ?", "Non. Aucun formulaire ne demande votre statut sérologique, aucun résultat de test n'est enregistré et la géolocalisation n'est utilisée qu'avec votre accord, uniquement dans votre navigateur."],
];

async function main() {
  const mdp = process.env.ADMIN_PASSWORD || "ChangezMoi!2026";
  const hash = await bcrypt.hash(mdp, 12);
  const comptes = [
    { email: process.env.ADMIN_EMAIL || "admin@upgc.edu.ci", nom: "Administrateur principal", role: "ADMIN" as const },
  ];
  for (const c of comptes) {
    await prisma.user.upsert({ where: { email: c.email }, update: {}, create: { ...c, passwordHash: hash } });
  }

  const cats: [string, string, string][] = [
    ["Actualités", "actualite", "ARTICLE"], ["Campagnes", "campagne", "ARTICLE"], ["Activités de l'UPGC", "activite-upgc", "ARTICLE"],
    ["Comptes rendus", "compte-rendu", "ARTICLE"], ["Journées internationales de santé", "journee-internationale", "ARTICLE"],
    ["Guides de sensibilisation", "guide", "RESSOURCE"], ["Brochures et dépliants", "brochure", "RESSOURCE"], ["Affiches de prévention", "affiche", "RESSOURCE"],
    ["Documents scientifiques", "document-scientifique", "RESSOURCE"], ["Rapports nationaux", "rapport-national", "RESSOURCE"], ["Fiches de prévention", "fiche-prevention", "RESSOURCE"],
    ["Supports de formation", "support-formation", "RESSOURCE"], ["Vidéos éducatives", "video", "RESSOURCE"], ["Organismes de référence", "lien", "RESSOURCE"],
    // Rubriques proposées pour les réalisations : l'administrateur peut les renommer, les supprimer ou en ajouter
    ["Projets et fabrications", "projet", "REALISATION"], ["Cérémonies", "ceremonie", "REALISATION"], ["Prix et distinctions", "prix", "REALISATION"],
  ];
  for (const [i, [nom, slug, usage]] of cats.entries()) {
    await prisma.categorie.upsert({ where: { slug }, update: {}, create: { nom, slug, usage, ordre: i } });
  }

  if ((await prisma.statistique.count()) === 0) {
    const src = "ONUSIDA : Global HIV Factsheet 2026 (estimations 2025)";
    const url = "https://www.unaids.org/sites/default/files/2026-07/2026_UNAIDS_Global_HIV_Factsheet_en.pdf";
    const mondiales = [
      ["Personnes vivant avec le VIH dans le monde", "41,0 millions", "Intervalle d'estimation : 35,3 – 47,5 millions"],
      ["Nouvelles infections dans le monde", "1,2 million", "Intervalle : 950 000 – 1,7 million"],
      ["Décès liés au sida dans le monde", "570 000", "Intervalle : 430 000 – 780 000"],
      ["Personnes sous traitement antirétroviral (fin 2025)", "32,1 millions", "Intervalle : 28,2 – 33,4 millions"],
    ];
    for (const [i, [libelle, valeur, precision]] of mondiales.entries()) {
      await prisma.statistique.create({ data: { libelle, valeur, precision, perimetre: "Monde", annee: 2025, source: src, sourceUrl: url, ordre: i, statut: "PUBLIE", valideParScientifique: false } });
    }
    // Chiffres nationaux : laissés EN VALIDATION. Ils ne s'affichent qu'une fois vérifiés auprès du PNLS / ONUSIDA par le responsable scientifique.
    await prisma.statistique.create({ data: { libelle: "Nouvelles infections à VIH en Côte d'Ivoire", valeur: "8 209", perimetre: "Côte d'Ivoire", annee: 2024, source: "Chiffre repris par l'Agence Ivoirienne de Presse (AIP), 1er décembre 2025, à vérifier auprès du PNLS / ONUSIDA avant publication", sourceUrl: "https://www.aip.ci/285825/aip-38eme-journee-mondiale-de-lutte-contre-le-sida-8-209-nouvelles-infections-et-8-366-deces-lies-au-sida-en-cote-divoire-en-2024/", ordre: 10, statut: "EN_VALIDATION" } });
    await prisma.statistique.create({ data: { libelle: "Décès liés au sida en Côte d'Ivoire", valeur: "8 366", perimetre: "Côte d'Ivoire", annee: 2024, source: "Chiffre repris par l'Agence Ivoirienne de Presse (AIP), 1er décembre 2025, à vérifier auprès du PNLS / ONUSIDA avant publication", sourceUrl: "https://www.aip.ci/285825/aip-38eme-journee-mondiale-de-lutte-contre-le-sida-8-209-nouvelles-infections-et-8-366-deces-lies-au-sida-en-cote-divoire-en-2024/", ordre: 11, statut: "EN_VALIDATION" } });
  }

  if ((await prisma.faq.count()) === 0) {
    for (const [i, [theme, question, reponse]] of FAQ.entries()) {
      await prisma.faq.create({ data: { theme, question, reponse, ordre: i, statut: "PUBLIE", source: "OMS, ONUSIDA" } });
    }
  }

  if ((await prisma.ressource.count()) === 0) {
    const R = [
      ["Aide-mémoire de l'OMS sur le VIH et le sida", "Les principaux faits sur le VIH : transmission, prévention, dépistage, traitement.", "lien", "Lien", "https://www.who.int/fr/news-room/fact-sheets/detail/hiv-aids", "OMS"],
      ["Dernières statistiques mondiales de l'ONUSIDA", "Fiche d'information mise à jour chaque année par l'ONUSIDA.", "rapport-national", "Lien", "https://www.unaids.org/fr/resources/fact-sheet", "ONUSIDA"],
      ["Feuille de route nationale pour la prévention du VIH 2024-2026", "Document national de la Côte d'Ivoire publié par la Coalition mondiale pour la prévention du VIH.", "rapport-national", "PDF", "https://hivpreventioncoalition.unaids.org/sites/default/files/attachments/cote_divoire_feuille_de_route_nationale_pour_la_prevention_du_vih_2024-2026_juillet_2024.pdf", "Côte d'Ivoire / ONUSIDA"],
      ["Lignes directrices unifiées de l'OMS sur le VIH", "Recommandations de l'OMS sur la prévention, le dépistage, le traitement et le suivi (en anglais).", "document-scientifique", "Lien", "https://www.who.int/publications/i/item/9789240031593", "OMS"],
      ["Site de l'ONUSIDA en français", "Actualités, campagnes et publications de l'ONUSIDA.", "lien", "Lien", "https://www.unaids.org/fr", "ONUSIDA"],
    ];
    for (const [titre, description, categorie, format, url, source] of R) {
      await prisma.ressource.create({ data: { titre, description, categorie, format, url, source, telechargeable: false, statut: "PUBLIE" } });
    }
  }

  if ((await prisma.evenement.count()) === 0) {
    await prisma.evenement.create({
      data: {
        slug: "ceremonie-montee-des-couleurs-7-decembre-2026",
        titre: "Cérémonie de montée des couleurs de la Journée mondiale de lutte contre le sida",
        description: "Cérémonie organisée par l'UFR des Sciences Biologiques à l'Université Peleforo GON COULIBALY, à l'occasion de la Journée mondiale de lutte contre le sida et du lancement de la plateforme.",
        lieu: "Université Peleforo GON COULIBALY, Korhogo",
        dateDebut: new Date("2026-12-07T08:00:00Z"), // lundi 7 décembre 2026 (cérémonie de l'UFR)
        statut: "PUBLIE",
      },
    });
  }

  if ((await prisma.article.count()) === 0) {
    await prisma.article.create({
      data: {
        slug: "lancement-plateforme-vih-sida-upgc",
        titre: "L'UFR des Sciences Biologiques lance sa plateforme d'information sur le VIH/SIDA",
        resume: "À l'occasion de la Journée mondiale de lutte contre le sida du 1er décembre 2026, l'UPGC met en ligne une plateforme d'information, de sensibilisation et d'orientation vers le dépistage.",
        contenu: "À l'occasion de la **Journée mondiale de lutte contre le sida**, l'UFR des Sciences Biologiques de l'Université Peleforo GON COULIBALY lance une plateforme web destinée aux étudiants, aux jeunes et à toute la population.\n\nLa plateforme propose :\n\n- des informations fiables sur le VIH et le sida, rédigées à partir des publications de l'OMS, de l'ONUSIDA et des recommandations nationales ;\n- un annuaire et une carte des structures de dépistage, alimentés au fur et à mesure des vérifications ;\n- un quiz, une rubrique « Mythes et réalités » et des ressources à télécharger.\n\nLa plateforme ne collecte aucune donnée de santé.",
        categorie: "actualite",
        statut: "PUBLIE",
        datePublication: new Date("2026-11-27T08:00:00Z"),
        auteur: "UFR des Sciences Biologiques",
      },
    });
  }

  if ((await prisma.page.count()) === 0) {
    await prisma.page.create({
      data: {
        slug: "journee-mondiale-2026",
        titre: "Journée mondiale de lutte contre le sida 2026",
        statut: "PUBLIE",
        contenu: "### Le thème de l'année : l'accès\nPour cette 39e édition, le thème de la Journée mondiale de lutte contre le sida est **« Mettre fin au SIDA commence par l'accès »** : l'accès aux services, aux ressources et au leadership politique. Sans accès, le monde ne mettra pas fin au sida, car mettre fin au sida commence par la garantie de l'accès.\n\n#### Des services existent… mais sont-ils accessibles ?\n- Un test de dépistage du VIH existe. Mais puis-je le faire là où je vis ?\n- Un traitement existe. Mais puis-je me le payer ou le récupérer sans stigmatisation ni discrimination ?\n- La prévention existe. Mais puis-je y accéder sans craindre d'être criminalisée ?\n- Une jeune femme peut-elle y accéder sans longue attente ni autorisation parentale ou conjugale ?\n- Une organisation communautaire peut-elle fournir des services sans accès aux financements, ni aux espaces civiques où elle peut s'organiser et plaider librement, sans craindre de persécution ?\n\nL'existence de services ne garantit pas l'accès. L'accès est inégal et, dans certains cas, menacé par des lois restrictives, des inégalités d'accès aux technologies, la baisse des financements et la réaction hostile envers les droits, l'égalité de genre et l'inclusion des communautés marginalisées. Le monde dispose des connaissances et de la science nécessaires pour mettre fin au sida, mais pourrait perdre les progrès accomplis s'il ne protège pas dès aujourd'hui l'accès pour toutes et tous.\n\n#### Faciliter l'accès, à notre échelle\nCette plateforme de l'UFR des Sciences Biologiques veut rapprocher chacun de l'information et des services : [trouver un centre de dépistage](/centres), [connaître les moyens de prévention](/prevention), [comprendre le traitement](/traitement).\n\n### Les objectifs de la journée\n- Informer la communauté universitaire et la population sur le VIH/SIDA.\n- Encourager le dépistage volontaire.\n- Lutter contre la stigmatisation et la discrimination.\n- Présenter la plateforme d'information de l'UFR des Sciences Biologiques.\n\n### Les intervenants\nLa liste des intervenants sera publiée par l'UFR.",
      },
    });
  }

  await prisma.parametre.upsert({ where: { cle: "contact_email" }, update: {}, create: { cle: "contact_email", valeur: "À renseigner (adresse officielle de l'UFR)" } });
  await prisma.parametre.upsert({ where: { cle: "contact_telephone" }, update: {}, create: { cle: "contact_telephone", valeur: "À renseigner" } });
  await prisma.parametre.upsert({ where: { cle: "contact_adresse" }, update: {}, create: { cle: "contact_adresse", valeur: "UFR des Sciences Biologiques, Université Peleforo GON COULIBALY, BP 1328 Korhogo, Côte d'Ivoire" } });
  await prisma.parametre.upsert({ where: { cle: "responsables_scientifiques" }, update: {}, create: { cle: "responsables_scientifiques", valeur: "À désigner par l'UFR des Sciences Biologiques" } });

  console.log("Seed terminé. Comptes :", comptes.map((c) => `${c.email} (${c.role})`).join(", "));
}

main().finally(() => prisma.$disconnect());
