# Speak

Petite appli web de Saïkou : anglais (10 min par jour) et français élégant (5 min par jour), sous forme de jeu, sans pub.

- **Discuter avant de coder** tout changement de concept ; montrer une maquette avant un nouvel écran. Ne pas tout mélanger.
- Toujours en français, simple, franc. Ne jamais dire qu'une chose marche sans l'avoir testée.
- Décidé : anglais et français séparés ; la flamme monte seulement si les deux sont faits dans la journée, aucun jour de repos ; compteur de bonnes réponses d'affilée ; pas de points ni de ceintures ; « Ce que je sais faire » ; revanche de la semaine sur ses erreurs ; plus dur après 5 bonnes réponses d'affilée, plus facile après 2 erreurs ; ce qui est su disparaît ; ses phrases dites à voix haute sont corrigées à la fin de la partie.
- Style des applis Google (Material) avant tout, même ludique : surfaces plates, boutons en pilule, Roboto, graisses légères, une idée par carte, jamais de bloc de texte. Aucun personnage. Couleurs vives, une par jeu ; pas d'emojis, pas de boutons + et −, rien qui saute.
- Exercices : une mauvaise réponse est toujours crédible (une faute que font aussi les gens instruits), jamais caricaturale ; une seule réponse possible ; verdict clair, juste ou faux. « Dis-le autrement » seulement avec l'IA, car sans elle on ne sait pas si c'est réussi. Majuscule au début de tout texte affiché seul.
- Après une erreur : jamais de question, mais une vraie explication (sa phrase, la bonne, la règle en phrases simples, un exemple), puis une autre question de la même règle (`twin`). Règles dans `REGLES_EN` / `REGLES_FR` (contenu.js) : toute question ajoutée doit en avoir une, et toute règle au moins deux questions. L'IA donne `explication`, `exemple` et `famille`. « Je n'ai pas compris » demande une explication plus simple.
- Conjugue : après la réponse, la traduction (`TR`) et la fiche du verbe à tous les temps (`VERBES`), le temps de la phrase en vert. Tout verbe ajouté doit avoir sa fiche. Il veut du contexte, pas une note sèche.
- Traduction : toute phrase anglaise d'un quiz, d'une faute, d'une écoute ou d'une interview a la sienne (`TRQ`), affichée après la réponse à une place réservée (`trad`).
- Voix : la synthèse de l'iPhone est mauvaise, il ne la supporte pas. Toutes les phrases anglaises fixes sont enregistrées dans `son/` (Kokoro 82M, licence Apache 2.0 ; nom = `hash` du texte affiché, liste dans `son/liste.js`). **Toute phrase anglaise ajoutée ou modifiée doit être enregistrée** ; sinon l'appli retombe sur la voix de l'iPhone. Voix variées, américaines et britanniques, dans Oreille.
- Boss : phrases longues de niveau 4 (`BOSS`) avec mots pièges, tout en minuscules, bouton Valider. Il trouve vite les exercices trop faciles : remettre des mots dans l'ordre ne suffit pas, il faut des pièges.
- Parler doit toujours être possible, même sans clé : micro proposé en premier dans Réflexe et Boss. Sans IA, reconnaissance vocale du téléphone (`hearMe`, `compare` mot à mot, Réessayer) ; si elle ne répond pas, enregistrement et réécoute (Ma voix / Le modèle). Avec la clé, Gemini corrige à la fin.
- Ce qu'il dit s'écrit en direct (`hearMe`, `live`, `dictate`) quand l'iPhone le permet, sinon enregistrement.
- Durée : `extend()` ajoute des questions jusqu'au temps choisi dans les Réglages (10 et 5 min), puis le boss. Ne jamais finir une partie sur un nombre de questions.
- Ne jamais faire attendre l'IA : résultat local tout de suite, complété ensuite ; `ask(...,ms)` abandonne après 12 s. Un écran de résultat rappelle toujours le mot ou la phrase de départ.
- Mouvement : tout ce qu'on touche réagit (`react`, `verdict`, `mv`, `fly`), avec vibration (`haptic`). Uniquement des transformations : la mise en page ne bouge jamais.
- Une partie quittée reprend à la même question (`hold` / `resume`, `speak-g` ; enregistrements dans le cache `sp-voix`). Correction toujours réécoutable. Après le micro, attendre avant de parler (`say`), sinon la voix est hachée sur iPhone.
- `contenu.js` : programme de départ, format expliqué en tête. `index.html` : toute l'appli. `sw.js` : hors ligne.
- L'IA (Gemini, gratuite) corrige la voix et écrit la suite sans fin (`refill`). Sans clé, tout marche en s'évaluant soi-même. La clé reste dans l'appareil (`sp-key`), jamais ici : le dépôt est public.
- Progression dans l'appareil (`speak-2`), à sauvegarder dans Réglages. Ne jamais changer l'énoncé d'une question sans raison : son identifiant en dépend.
- Icône `icon-voix-*`, choisie par lui pour l'instant : onde à sept barres, foncées et roses en alternance, sur fond rose pastel uni, dans le style de ses autres applis. Ne pas la changer sans qu'il le demande.
- Ne rien écrire de personnel ici.
- Design : cartes pastel (`Q()`), une teinte et une forme par jeu (`COL`, `TI`, `FO`), fond clair ou sombre selon l'iPhone. Quiz à réponses courtes : la carte se lance (`.thr`) ou on touche la forme.
- Police `police.woff2` : Google Sans Flex, licence SIL OFL 1.1.
- Animations : une seule à la fois par élément, et toutes les valeurs (opacité comprise) écrites à la dernière étape ; sinon Safari fait clignoter la carte.
- Ce qu'il préfère en français : synonymes et reformulations, sous des formes variées. Sept jeux (`MOTS` dans contenu.js, `NK`), un sur deux dans chaque partie, ordre tiré au sort (`mix`). Après la réponse, le sens de chaque mot s'affiche dans sa case. L'IA en écrit d'autres (`refillM`), demande séparée.
- Une correction ne tient jamais en une ligne : après Duel, Mots à placer et Rends-la élégante, la règle puis chaque mot piège, avec pourquoi il ne va pas et une phrase où il est juste (`AUTRES` dans contenu.js, `after()`).
- Flamme gagnée : `burn()` anime l'écran une fois par jour (`st.fl`), plus grand à 7, 30, 100 jours.
- À l'oral en anglais, rien ne se valide seul : le micro écrit, il corrige, efface ou recommence, puis appuie sur « Valider » (`oksay`).
- Classer = déplacer les cases du doigt (`.mov`), jamais toucher 1, 2, 3, 4.
- Duel, Mots à placer, Rends-la élégante : le mot clé est défini avec un exemple (`DICO`, repéré dans la bonne phrase). Toute nouvelle question doit y trouver son mot.
- Une séance ne ressemble jamais à la veille : une erreur revient trois jours après, trois au plus par séance et jamais au début ; une partie quittée ne se reprend que le jour même.
- Il joue souvent 20 à 30 minutes par langue : la réserve de l'IA suit sa plus grosse journée de la semaine (`besoin`, `quota`), et un jeu dont tout a été vu ces jours-ci laisse sa place.
- La définition (`k`, `MOTS.k`) : un mot, quatre définitions ; les trois mauvaises sont les vraies définitions d'autres mots, nommés après la réponse.
- Bilan de fin (`garde`, `fin`) : pour chaque erreur, sa réponse, la bonne, pourquoi, un exemple ; puis les mots à retenir tirés de ses erreurs. L'accueil est toujours accessible.
- Les mots posés dans une phrase (`.un`) se déplacent en les maintenant ou en les glissant ; un simple toucher les enlève.
