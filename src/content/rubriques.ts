import type { Rubrique } from "./types";
import { S } from "./sources";

// Contenus rédigés à partir des publications de l'OMS, de l'ONUSIDA et des recommandations nationales.
// Ils doivent être relus et validés par le responsable scientifique de l'UFR des Sciences Biologiques
// avant la mise en production (cf. cahier des charges, § 8).
const MAJ = "27 novembre 2026";

export const comprendre: Rubrique = {
  slug: "comprendre",
  titre: "Comprendre le VIH/SIDA",
  sousTitre: "Les connaissances essentielles pour comprendre le virus, la maladie et leur évolution.",
  couleur: "bleu",
  miseAJour: MAJ,
  sources: [S.omsVih, S.onusida, S.omsLignes],
  sections: [
    {
      id: "vih",
      titre: "Qu'est-ce que le VIH ?",
      md: `**VIH** signifie **Virus de l'Immunodéficience Humaine**. C'est un virus qui s'attaque au système immunitaire, c'est-à-dire aux défenses naturelles de l'organisme contre les infections.

### Origine et historique
- Le VIH provient de virus présents chez certains primates d'Afrique centrale et de l'Ouest (virus de l'immunodéficience simienne), transmis à l'être humain probablement au début du XXᵉ siècle.
- Les premiers cas de sida ont été décrits en **1981** ; le virus a été identifié en **1983** à l'Institut Pasteur de Paris.
- Depuis, la recherche a permis de mettre au point des tests fiables et des traitements très efficaces.

### Deux types de VIH : VIH-1 et VIH-2
- **VIH-1** : le plus répandu dans le monde, responsable de la grande majorité des infections.
- **VIH-2** : présent surtout en **Afrique de l'Ouest**, dont la Côte d'Ivoire. Il est en général moins transmissible et évolue plus lentement, mais il nécessite un suivi et un traitement adaptés (certains médicaments sont inefficaces contre lui).
- Une même personne peut être infectée par les deux types (**co-infection VIH-1/VIH-2**). C'est pourquoi les tests utilisés en Côte d'Ivoire doivent distinguer les deux virus.

### Les cellules ciblées
Le VIH infecte principalement les **lymphocytes T CD4** (des globules blancs qui coordonnent la défense immunitaire), ainsi que les macrophages et les cellules dendritiques.

### Comment le virus agit dans l'organisme
1. Le virus se fixe sur la cellule CD4 et y pénètre.
2. C'est un **rétrovirus** : grâce à une enzyme (la transcriptase inverse), il transforme son matériel génétique pour l'intégrer à celui de la cellule.
3. La cellule infectée fabrique alors de nouveaux virus, qui vont infecter d'autres cellules.
4. Au fil du temps, le nombre de CD4 diminue et l'organisme se défend de moins en moins bien.

### L'évolution de l'infection
Sans traitement, l'infection évolue généralement sur plusieurs années, de la primo-infection jusqu'au stade sida. **Avec un traitement antirétroviral pris régulièrement, cette évolution est stoppée** et la personne peut vivre longtemps et en bonne santé.`,
    },
    {
      id: "sida",
      titre: "Qu'est-ce que le SIDA ?",
      md: `**SIDA** signifie **Syndrome d'ImmunoDéficience Acquise**.

- **Syndrome** : un ensemble de signes et de maladies.
- **Immunodéficience** : un affaiblissement important du système immunitaire.
- **Acquise** : ce déficit n'est pas héréditaire, il est provoqué par le virus.

### Différence entre VIH et SIDA
Le **VIH est le virus** ; le **sida est le stade avancé** de l'infection par le VIH, lorsque le système immunitaire est très affaibli. Une personne vivant avec le VIH **n'a pas forcément le sida** : grâce au dépistage précoce et au traitement, la grande majorité des personnes n'atteignent jamais ce stade.

### Les phases de l'infection
| Phase | Ce qui se passe |
|---|---|
| Primo-infection | Dans les semaines qui suivent la contamination, le virus se multiplie très rapidement. Des signes ressemblant à une grippe peuvent apparaître. La personne est alors très contagieuse. |
| Phase asymptomatique | Pendant plusieurs années, la personne peut ne ressentir aucun symptôme, mais le virus continue de détruire les CD4. |
| Phase symptomatique | Des infections et symptômes plus fréquents apparaissent (amaigrissement, fièvres, diarrhées, infections de la peau ou de la bouche). |
| Stade sida | Le système immunitaire est très affaibli : des maladies graves, dites « opportunistes », surviennent. |

### Conséquences de l'affaiblissement immunitaire
Quand les défenses diminuent, des microbes habituellement maîtrisés par l'organisme provoquent des maladies graves : tuberculose, pneumonies, infections du cerveau, certains cancers. **Ces complications peuvent être évitées par un dépistage précoce et un traitement continu.**`,
    },
    {
      id: "symptomes",
      titre: "Les symptômes et les manifestations",
      md: `### La primo-infection
Entre **2 et 4 semaines** après la contamination, certaines personnes présentent des signes qui ressemblent à ceux d'une grippe : fièvre, fatigue, maux de tête, douleurs musculaires, maux de gorge, ganglions, éruption cutanée. Ces signes disparaissent spontanément en quelques semaines. **Beaucoup de personnes ne remarquent rien.**

### La phase asymptomatique
Elle peut durer plusieurs années sans aucun symptôme. La personne se sent bien, mais **le virus est actif et peut être transmis**.

### Les signes d'un stade avancé
Amaigrissement important, fièvre ou diarrhée prolongées, sueurs nocturnes, toux persistante, infections répétées.

### Les infections opportunistes
Elles profitent de la faiblesse du système immunitaire. Les plus fréquentes sont :
- la **tuberculose**, première cause de décès chez les personnes vivant avec le VIH dans le monde ;
- la pneumocystose (une pneumonie) ;
- la toxoplasmose cérébrale et la cryptococcose (infections du cerveau et des méninges) ;
- les candidoses (mycoses) de la bouche et de l'œsophage ;
- certains cancers, comme le sarcome de Kaposi.

> **Important : on ne peut pas savoir si l'on a le VIH en se basant sur ses symptômes.** Seul un test de dépistage permet de connaître son statut. Faites-vous dépister même si vous vous sentez en bonne santé.`,
    },
    {
      id: "transmission",
      titre: "Les modes de transmission",
      md: `Le VIH se transmet uniquement par certains liquides biologiques d'une personne vivant avec le VIH dont la charge virale n'est pas indétectable : **le sang, le sperme, le liquide pré-séminal, les sécrétions vaginales et rectales, et le lait maternel.**

### 1. La transmission sexuelle
C'est le mode de transmission le plus fréquent. Elle se produit lors de rapports **vaginaux, anaux ou, plus rarement, bucco-génitaux** non protégés. La présence d'une autre infection sexuellement transmissible (IST) augmente le risque.

### 2. La transmission sanguine
- Partage de seringues, d'aiguilles ou de tout matériel d'injection ;
- utilisation d'objets coupants ou perforants non stérilisés (lames, matériel de tatouage, de scarification, de piercing, d'excision) ;
- transfusion de sang non contrôlé (le sang transfusé est aujourd'hui systématiquement contrôlé dans les circuits officiels) ;
- accidents d'exposition au sang chez les professionnels de santé.

### 3. La transmission de la mère à l'enfant
Une mère vivant avec le VIH peut transmettre le virus à son enfant **pendant la grossesse, l'accouchement ou l'allaitement**. Ce risque est presque entièrement évité grâce au dépistage pendant la grossesse et au traitement (voir la rubrique Prévention, « PTME »).`,
    },
    {
      id: "sans-risque",
      titre: "Les situations sans risque de transmission",
      md: `Le VIH est un virus fragile qui ne survit pas longtemps hors de l'organisme. **Il ne se transmet pas** par :

- les **poignées de main** ;
- les **accolades** et les embrassades ;
- les **baisers sociaux** (sur la joue) ;
- le **partage des repas**, des couverts, des verres ;
- l'utilisation des **mêmes toilettes**, douches ou piscines ;
- les **piqûres de moustiques** ou d'autres insectes ;
- le **partage des espaces de travail ou d'étude** (salles de classe, amphithéâtres, bureaux, transports) ;
- la sueur, les larmes, la salive, la toux ou les éternuements.

> Vivre, étudier, travailler ou manger avec une personne vivant avec le VIH ne présente **aucun risque**. La peur injustifiée alimente la stigmatisation : informez-vous et informez votre entourage.`,
    },
  ],
};

export const prevention: Rubrique = {
  slug: "prevention",
  titre: "Prévention et protection",
  sousTitre: "Plusieurs moyens efficaces existent pour se protéger et protéger les autres.",
  couleur: "vert",
  miseAJour: MAJ,
  sources: [S.omsVih, S.omsLignes, S.feuilleRoute, S.pnls],
  sections: [
    {
      id: "preservatif",
      titre: "Le préservatif masculin et féminin",
      md: `Le préservatif, **masculin ou féminin**, est le seul moyen qui protège à la fois du VIH, des autres IST et des grossesses non désirées.

**Bien utiliser le préservatif masculin :**
1. Vérifier la date de péremption et l'état de l'emballage ; l'ouvrir avec les doigts, jamais avec les dents ou des ciseaux.
2. Le dérouler sur le pénis en érection **avant toute pénétration**, en pinçant le réservoir pour en chasser l'air.
3. Utiliser uniquement un lubrifiant à base d'eau ou de silicone (jamais d'huile, de beurre ou de vaseline, qui fragilisent le latex).
4. Après l'éjaculation, se retirer en tenant la base du préservatif, puis le jeter à la poubelle.
5. **Un préservatif neuf pour chaque rapport.**

**Le préservatif féminin** se place dans le vagin, jusqu'à quelques heures avant le rapport. Il ne doit pas être utilisé en même temps qu'un préservatif masculin.`,
    },
    {
      id: "depistage-regulier",
      titre: "Le dépistage régulier",
      md: `Connaître son statut est la première étape de la prévention. Un dépistage régulier permet, en cas de résultat positif, de commencer rapidement un traitement qui protège sa santé et empêche la transmission. Il est recommandé de se faire dépister après toute prise de risque, avant d'arrêter le préservatif dans un couple, et pendant chaque grossesse.`,
    },
    {
      id: "prevention-combinee",
      titre: "La prévention combinée",
      md: `Aucun outil ne convient à tout le monde, à tout moment. La **prévention combinée** associe plusieurs moyens selon la situation de chacun :
- préservatifs et lubrifiants ;
- dépistage régulier du VIH et des IST ;
- traitement des personnes vivant avec le VIH (**I = I** : une charge virale indétectable empêche la transmission sexuelle) ;
- PrEP et traitement post-exposition ;
- prévention de la transmission mère-enfant ;
- matériel d'injection stérile ;
- information, éducation et lutte contre la stigmatisation.`,
    },
    {
      id: "prep",
      titre: "La prophylaxie pré-exposition (PrEP)",
      md: `La **PrEP** est un traitement préventif destiné aux personnes **séronégatives** exposées à un risque élevé d'infection. Prise correctement, elle réduit très fortement le risque de contracter le VIH par voie sexuelle.

- Elle se présente principalement sous forme de comprimés à prendre selon le schéma prescrit. L'OMS recommande aussi d'autres formes (anneau vaginal, injections à action prolongée) dont la disponibilité dépend des programmes nationaux.
- Elle est prescrite **après un test VIH négatif** et nécessite un suivi médical régulier (tests VIH, fonction rénale, IST).
- **Elle ne protège pas des autres IST ni des grossesses.**

Renseignez-vous auprès d'une structure de santé sur la disponibilité de la PrEP près de chez vous.`,
    },
    {
      id: "tpe",
      titre: "Le traitement post-exposition (TPE)",
      md: `Le **TPE** est un traitement antirétroviral d'urgence, pris **pendant 28 jours**, qui réduit le risque d'infection après une exposition au VIH. **Il doit être commencé le plus tôt possible, idéalement dans les premières heures, et au plus tard dans les 72 heures.**`,
    },
    {
      id: "apres-exposition",
      titre: "Que faire après une exposition potentielle au VIH ?",
      md: `> **Urgence : chaque heure compte.** Après un rapport non protégé, un préservatif qui a rompu, une agression sexuelle, une piqûre avec une aiguille usagée ou un contact de sang sur une plaie ou une muqueuse, **consultez immédiatement** un professionnel de santé (urgences d'un hôpital, centre de santé, service de prise en charge du VIH).

**Les bons réflexes :**
1. **Piqûre ou coupure :** laver immédiatement à l'eau et au savon, rincer, puis désinfecter. Ne pas faire saigner ni frotter. **Projection dans l'œil ou la bouche :** rincer abondamment à l'eau.
2. **Consulter sans attendre**, de préférence dans les premières heures et **au plus tard dans les 72 heures**, pour que le professionnel évalue si un traitement post-exposition est nécessaire.
3. Suivre le traitement prescrit jusqu'au bout et se rendre aux rendez-vous de contrôle (tests de suivi).
4. Utiliser le préservatif jusqu'à la confirmation d'un résultat négatif à la fin du suivi.
5. En cas de violence sexuelle, la prise en charge comprend aussi la prévention des IST, la contraception d'urgence et un accompagnement psychologique.

*Cette page ne remplace pas une consultation : seul un professionnel de santé peut évaluer votre situation.*`,
    },
    {
      id: "ptme",
      titre: "La prévention de la transmission mère-enfant (PTME)",
      md: `Une femme vivant avec le VIH peut avoir un enfant **non infecté**. Pour cela :
- se faire **dépister dès le début de la grossesse** (et de nouveau en fin de grossesse ou pendant l'allaitement si une exposition est possible) ;
- prendre son **traitement antirétroviral** tout au long de la grossesse et de l'allaitement pour obtenir une charge virale indétectable ;
- accoucher dans une structure de santé ;
- donner au nouveau-né le traitement préventif prescrit et réaliser son **dépistage précoce** selon le calendrier national ;
- suivre les conseils du personnel de santé sur l'alimentation du nourrisson.

Avec ces mesures, le risque de transmission devient très faible. Le partenaire est également invité au dépistage.`,
    },
    {
      id: "injections",
      titre: "Sécurité des injections et du matériel médical",
      md: `- Exiger du **matériel stérile à usage unique** (seringues, aiguilles) ; ne jamais partager ni réutiliser une seringue.
- Les professionnels de santé appliquent les précautions standard (gants, élimination des objets piquants dans des conteneurs dédiés) et déclarent tout accident d'exposition au sang.
- Ne pas recourir à des injections de médicaments en dehors des structures de santé.`,
    },
    {
      id: "tatouage",
      titre: "Tatouage, piercing et scarifications",
      md: `Les aiguilles, lames et instruments utilisés pour le **tatouage, le piercing, les scarifications** ou le rasage doivent être **neufs ou stérilisés** pour chaque personne. Ne partagez jamais de lames de rasoir ni de brosses à dents, qui peuvent porter des traces de sang.`,
    },
    {
      id: "ist",
      titre: "Les infections sexuellement transmissibles (IST)",
      md: `Les IST (syphilis, gonococcie, chlamydia, trichomonase, herpès génital, hépatite B…) sont fréquentes et souvent sans symptômes. **Elles augmentent le risque de transmission et d'acquisition du VIH.**

Consultez en cas d'écoulement anormal, de brûlures en urinant, de plaies ou de boutons sur les organes génitaux, de douleurs dans le bas-ventre. La plupart des IST se soignent facilement ; il est important que le ou les partenaires soient aussi traités. La vaccination contre l'hépatite B et contre le papillomavirus (HPV) protège contre certaines IST.`,
    },
  ],
};

export const depistage: Rubrique = {
  slug: "depistage",
  titre: "Le dépistage du VIH",
  sousTitre: "Se faire dépister, c'est prendre soin de soi et des autres. C'est simple, rapide et confidentiel.",
  couleur: "rouge",
  miseAJour: MAJ,
  sources: [S.omsVih, S.omsLignes, S.pnls],
  sections: [
    {
      id: "pourquoi",
      titre: "Pourquoi se faire dépister ?",
      md: `- Le VIH peut rester **sans symptôme pendant des années** : le test est le seul moyen de savoir.
- En cas de résultat positif, un **traitement précoce** permet de rester en bonne santé et d'avoir une espérance de vie proche de celle de la population générale.
- Une personne traitée dont la charge virale est indétectable **ne transmet pas le VIH** par voie sexuelle.
- En cas de résultat négatif, c'est l'occasion de choisir les moyens de prévention les plus adaptés.`,
    },
    {
      id: "qui",
      titre: "Qui peut se faire dépister ?",
      md: `**Tout le monde.** Le dépistage est volontaire et confidentiel. Il est particulièrement recommandé :
- après une prise de risque (rapport non protégé, rupture de préservatif, partage de matériel) ;
- aux personnes ayant plusieurs partenaires ;
- aux femmes enceintes et à leur partenaire ;
- aux personnes ayant une IST ou la tuberculose ;
- aux couples qui souhaitent arrêter le préservatif ;
- aux étudiants et aux jeunes, au moins une fois, puis régulièrement en fonction des situations.

Pour les mineurs, les conditions d'accès au dépistage suivent la réglementation nationale : renseignez-vous auprès de la structure de santé.`,
    },
    {
      id: "quand",
      titre: "Quand réaliser un test ? La période fenêtre",
      md: `Après une contamination, il faut un certain temps avant que le test puisse détecter l'infection : c'est la **période fenêtre** (ou fenêtre sérologique).

- La plupart des tests détectent l'infection quelques semaines après l'exposition. Selon le type de test, la période fenêtre varie d'environ **2 à 6 semaines** (tests de laboratoire de dernière génération) jusqu'à **3 mois** (certains tests rapides et autotests, qui détectent les anticorps).
- **Un test négatif réalisé pendant la période fenêtre ne permet pas d'exclure une infection récente.** Le professionnel de santé vous indiquera quand refaire un test.
- Après une exposition récente (moins de 72 heures), **n'attendez pas** la fin de la période fenêtre : consultez tout de suite pour le traitement post-exposition.`,
    },
    {
      id: "methodes",
      titre: "Les différentes méthodes de dépistage",
      md: `### Le test rapide (TDR)
Réalisé à partir d'une goutte de sang prélevée au bout du doigt, il donne un résultat en **15 à 30 minutes environ**, pendant la même séance, avec un conseiller.

### Le dépistage en laboratoire
Une prise de sang est analysée en laboratoire. Les tests dits « combinés » détectent à la fois les anticorps et une partie du virus (antigène p24), ce qui réduit la période fenêtre.

### L'autodépistage (autotest)
L'autotest se réalise soi-même, à partir d'un prélèvement de salive ou d'une goutte de sang. Il faut suivre scrupuleusement la notice.

> **Un résultat d'autotest réactif ne constitue pas, à lui seul, un diagnostic définitif.** Il doit **obligatoirement être confirmé** dans une structure sanitaire, selon les recommandations nationales. Un autotest négatif n'est fiable qu'en dehors de la période fenêtre.`,
    },
    {
      id: "deroulement",
      titre: "Le déroulement d'une séance de dépistage",
      md: `1. **Accueil et entretien pré-test** avec un conseiller : informations sur le test, la confidentialité, vos questions. Le test se fait avec **votre consentement**.
2. **Prélèvement** (goutte de sang au bout du doigt ou prise de sang).
3. **Remise du résultat** lors d'un entretien individuel et confidentiel.
4. **Conseils post-test** : prévention si le résultat est négatif ; si le résultat est réactif, test de confirmation et orientation vers la prise en charge.

Le résultat est **strictement confidentiel** : il ne peut être communiqué à personne sans votre accord.`,
    },
    {
      id: "resultats",
      titre: "Comprendre les résultats",
      md: `| Résultat | Signification | Que faire ? |
|---|---|---|
| **Non réactif (négatif)** | Aucune infection détectée au moment du test. | Si le test a été fait en dehors de la période fenêtre, vous n'avez pas le VIH. Sinon, refaire un test au moment indiqué. Continuer à se protéger. |
| **Réactif** | Le test a détecté des marqueurs du VIH. Ce n'est pas encore un diagnostic. | Réaliser les **tests de confirmation** dans une structure sanitaire. |
| **Indéterminé** | Le résultat ne permet pas de conclure. | Refaire un test selon les indications du professionnel de santé. |`,
    },
    {
      id: "confirmation",
      titre: "La confirmation selon l'algorithme national",
      md: `En Côte d'Ivoire comme le recommande l'OMS, un diagnostic de VIH n'est posé qu'après **plusieurs tests successifs différents**, réalisés selon l'**algorithme national de dépistage** défini par le Ministère de la Santé et le PNLS. Cet algorithme permet aussi de distinguer le VIH-1, le VIH-2 et la co-infection, ce qui est indispensable pour choisir le traitement.

Aucun diagnostic ne doit être considéré comme définitif sur la base d'un seul test.`,
    },
    {
      id: "orientation",
      titre: "En cas de résultat réactif : être orienté et pris en charge",
      md: `Un résultat positif confirmé est une nouvelle difficile, mais **le VIH se soigne** : avec un traitement, on peut vivre longtemps, travailler, étudier, se marier et avoir des enfants.

- Vous serez orienté vers un **service de prise en charge** où le traitement antirétroviral pourra commencer rapidement, si possible le jour même ou dans les jours qui suivent.
- Un accompagnement psychologique et social est proposé, ainsi que le dépistage du ou des partenaires et des enfants.
- Vous pouvez être accompagné par des associations de personnes vivant avec le VIH.

👉 Utilisez notre **annuaire des centres** pour trouver une structure près de chez vous.`,
    },
  ],
};

export const traitement: Rubrique = {
  slug: "traitement",
  titre: "Traitement et prise en charge",
  sousTitre: "Le VIH n'est plus une condamnation : les traitements permettent de vivre longtemps et en bonne santé.",
  couleur: "bleu",
  miseAJour: MAJ,
  sources: [S.omsVih, S.omsLignes, S.onusidaII],
  sections: [
    {
      id: "arv",
      titre: "Les traitements antirétroviraux (ARV)",
      md: `Les **antirétroviraux** sont des médicaments qui empêchent le VIH de se multiplier. Ils sont généralement associés (plusieurs molécules, souvent réunies en **un seul comprimé par jour**). L'OMS recommande aujourd'hui de proposer le traitement **à toute personne vivant avec le VIH, dès le diagnostic**, quel que soit son taux de CD4.

> À ce jour, les traitements permettent de **contrôler durablement l'infection**, mais **ils ne constituent pas un traitement curatif** : ils n'éliminent pas le virus de l'organisme. Le traitement doit donc être pris **à vie**.`,
    },
    {
      id: "fonctionnement",
      titre: "Comment fonctionnent les traitements ?",
      md: `Chaque famille de médicaments bloque une étape différente de la multiplication du virus (transcriptase inverse, intégrase, protéase…). En associant plusieurs médicaments, on empêche le virus de se multiplier et de devenir résistant. Le système immunitaire peut alors se reconstituer : le nombre de CD4 remonte.`,
    },
    {
      id: "observance",
      titre: "L'importance de l'observance",
      md: `L'**observance**, c'est le fait de prendre son traitement **tous les jours, à heure régulière, sans interruption**, selon la prescription.
- Les oublis répétés permettent au virus de se multiplier à nouveau et de devenir **résistant** aux médicaments.
- Astuces : associer la prise à une habitude quotidienne, utiliser une alarme, garder une réserve en cas de déplacement, anticiper le renouvellement.
- En cas d'effets indésirables, **ne pas arrêter seul** : en parler au médecin, qui pourra adapter le traitement.`,
    },
    {
      id: "suivi",
      titre: "Le suivi médical et la charge virale",
      md: `Le suivi médical régulier permet de vérifier l'efficacité et la tolérance du traitement.

- La **charge virale** mesure la quantité de virus dans le sang. C'est le meilleur indicateur de l'efficacité du traitement.
- Le taux de **CD4** renseigne sur l'état du système immunitaire.
- Le suivi comprend aussi le dépistage de la tuberculose et d'autres infections, la vaccination, la santé mentale, la santé sexuelle et reproductive.

### Charge virale indétectable
Quand le traitement est efficace, la quantité de virus devient si faible que les examens ne la détectent plus : la charge virale est dite **indétectable**. Le virus est toujours présent dans l'organisme, mais il est contrôlé.`,
    },
    {
      id: "i-egal-i",
      titre: "Indétectable = Intransmissible (I = I)",
      md: `Les grandes études scientifiques ont démontré qu'**une personne vivant avec le VIH sous traitement, dont la charge virale est durablement indétectable, ne transmet pas le VIH à ses partenaires sexuels.**

- Ce principe concerne la **transmission sexuelle**.
- Il suppose une prise régulière du traitement et un contrôle de la charge virale.
- Il ne protège pas des autres IST : le préservatif reste utile.
- Pour l'allaitement, le risque est très fortement réduit mais n'est pas nul : suivre les recommandations du personnel de santé.`,
    },
    {
      id: "psychosocial",
      titre: "L'accompagnement psychosocial",
      md: `Vivre avec le VIH peut entraîner de l'anxiété, de l'isolement ou la peur du rejet. Un accompagnement est possible : conseillers, psychologues, travailleurs sociaux, groupes de parole et **associations de personnes vivant avec le VIH**. Le soutien de l'entourage, sans jugement, est essentiel.`,
    },
    {
      id: "infections-opportunistes",
      titre: "Prévenir les infections opportunistes",
      md: `- Débuter le traitement ARV tôt et le prendre régulièrement est la meilleure prévention.
- Selon la situation, le médecin peut prescrire des traitements préventifs (par exemple contre la tuberculose ou certaines infections).
- Dépistage régulier de la tuberculose ; vaccinations recommandées ; hygiène alimentaire et eau potable.`,
    },
    {
      id: "suivi-regulier",
      titre: "L'importance d'un suivi régulier",
      md: `Se rendre à tous ses rendez-vous, faire ses examens et renouveler son traitement à temps permet de vivre longtemps et en bonne santé. En cas de déménagement, de voyage ou de difficultés, informez votre équipe soignante pour assurer la continuité des soins.`,
    },
  ],
};

export const jeunes: Rubrique = {
  slug: "jeunes",
  titre: "VIH/SIDA chez les jeunes et les étudiants",
  sousTitre: "Informations et conseils pratiques pour la communauté universitaire et les jeunes.",
  couleur: "vert",
  miseAJour: MAJ,
  sources: [S.omsVih, S.onusida, S.feuilleRoute],
  sections: [
    {
      id: "jeunesse",
      titre: "VIH/SIDA et jeunesse",
      md: `Les adolescents et les jeunes, en particulier les **jeunes femmes**, restent parmi les populations les plus exposées au VIH en Afrique subsaharienne, selon l'ONUSIDA. Les débuts de la vie affective et sexuelle, le manque d'information et la difficulté à en parler augmentent les risques. S'informer, c'est déjà se protéger.`,
    },
    {
      id: "sexualite-responsable",
      titre: "Une sexualité responsable",
      md: `- Avoir des relations fondées sur le **respect et le consentement** : chacun a le droit de dire non, à tout moment.
- Retarder le premier rapport tant que l'on ne se sent pas prêt ; réduire le nombre de partenaires.
- **Utiliser systématiquement le préservatif**, surtout avec un nouveau partenaire.
- Parler de dépistage avec son ou sa partenaire et se faire dépister ensemble.`,
    },
    {
      id: "etudiants",
      titre: "Prévention chez les étudiants",
      md: `La vie étudiante (soirées, nouvelles rencontres, consommation d'alcool ou de drogues, difficultés financières) peut favoriser les prises de risque. Quelques réflexes :
- avoir toujours des préservatifs sur soi ;
- se méfier des situations où l'alcool ou les drogues diminuent la vigilance ;
- refuser les relations sexuelles en échange d'argent, de notes ou de faveurs : c'est une forme d'exploitation ;
- connaître le chemin vers le centre de santé universitaire ou la structure de santé la plus proche.`,
    },
    {
      id: "depistage-jeunes",
      titre: "L'importance du dépistage",
      md: `Faire un test, c'est un geste simple et responsable. Profitez des **campagnes de dépistage organisées sur le campus** (notamment autour du 1er décembre) ou rendez-vous dans une structure de santé. Le résultat est confidentiel.`,
    },
    {
      id: "risques",
      titre: "Les conséquences des comportements à risque",
      md: `Les rapports non protégés exposent au VIH, aux autres IST (dont certaines peuvent rendre stérile) et aux grossesses non désirées, qui peuvent compromettre les études. Une infection découverte tardivement a des conséquences plus lourdes sur la santé.`,
    },
    {
      id: "ssr",
      titre: "Santé sexuelle et reproductive",
      md: `La santé sexuelle, c'est aussi la contraception, le dépistage et le traitement des IST, la vaccination (hépatite B, HPV), la prévention des violences sexuelles et le bien-être affectif. N'hésitez pas à consulter un professionnel de santé : ces consultations sont confidentielles.`,
    },
    {
      id: "discriminations",
      titre: "Lutter contre les discriminations à l'école et à l'université",
      md: `Un élève, un étudiant ou un enseignant vivant avec le VIH a les **mêmes droits** que tout le monde : étudier, se loger en résidence universitaire, pratiquer un sport, participer à la vie associative. Le statut sérologique est une **information confidentielle** : personne ne doit le divulguer, l'exiger ou s'en servir pour exclure. Les moqueries, rumeurs et exclusions sont des formes de discrimination à signaler aux responsables de l'établissement.`,
    },
    {
      id: "conseils",
      titre: "Conseils pratiques pour les jeunes",
      md: `1. Informe-toi auprès de sources fiables (professionnels de santé, OMS, ONUSIDA, PNLS) et non des rumeurs.
2. Protège-toi : préservatif à chaque rapport.
3. Fais-toi dépister et encourage tes amis à le faire.
4. Après une prise de risque, consulte **dans les 72 heures** pour le traitement post-exposition.
5. Ne juge pas : soutiens les personnes vivant avec le VIH.
6. Partage ces informations autour de toi.`,
    },
  ],
};

export const stigmatisation: Rubrique = {
  slug: "temoignages",
  titre: "Témoignages et lutte contre la stigmatisation",
  sousTitre: "Respect, dignité et confidentialité : la solidarité est aussi un outil de prévention.",
  couleur: "rouge",
  miseAJour: MAJ,
  sources: [S.onusida, S.omsVih],
  sections: [
    {
      id: "pourquoi",
      titre: "Pourquoi lutter contre la stigmatisation ?",
      md: `La peur d'être rejeté pousse de nombreuses personnes à **renoncer au dépistage** ou à **interrompre leur traitement**. Selon l'ONUSIDA, la stigmatisation et la discrimination restent parmi les principaux obstacles à la fin de l'épidémie. Chacun peut agir en s'informant, en refusant les propos blessants et en soutenant les personnes concernées.`,
    },
    {
      id: "confidentialite",
      titre: "Confidentialité et dignité humaine",
      md: `- Le statut sérologique d'une personne lui appartient : **personne n'a le droit de le révéler** sans son accord.
- Un employeur, un établissement scolaire ou un propriétaire ne peut exiger un test VIH ni discriminer sur cette base.
- Les témoignages publiés sur cette plateforme le sont **uniquement avec le consentement éclairé** des personnes, après validation, et sans révéler leur identité sans autorisation explicite.`,
    },
  ],
};

export const RUBRIQUES = { comprendre, prevention, depistage, traitement, jeunes, stigmatisation };
