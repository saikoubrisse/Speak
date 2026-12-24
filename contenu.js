// Contenu de départ. Premier nombre de chaque ligne : difficulté, de 1 à 3.
// q quiz [niv, phrase à trou, bonne, fausse, fausse, règle]   f faute [niv, phrase avec *mot faux*, bon mot, règle]
// e oreille [niv, dit, piège, piège, note]   i interview [niv, question, bonne, fausse, fausse, note]   r réflexe [niv, français, anglais]
window.EN=[
{id:'s',t:'Le « s »',can:'Mettre le « s » au bon endroit',rule:['Avec he, she et it, le verbe prend un « s ». Avec does et doesn\'t, il le perd.','He trains.','She doesn\'t train.','Does he train?'],
q:[
[1,'My fighter ___ every day.','trains','train','training','Avec he, she ou it, le verbe prend un « s ».'],
[1,'They ___ in the same gym.','train','trains','is training','Avec they, pas de « s ».'],
[1,'She ___ like losing.','doesn\'t','don\'t','isn\'t','Avec she, « don\'t » devient « doesn\'t ».'],
[2,'My brother ___ manga every night.','reads','read','reading','My brother, c\'est « he » : le verbe prend un « s ».'],
[2,'He doesn\'t ___ meat.','eat','eats','eating','Après doesn\'t, le verbe reste nu.'],
[2,'Everyone ___ nervous before a fight.','gets','get','getting','Everyone compte comme une seule personne.'],
[2,'The main event ___ at ten.','starts','start','starting','The main event, c\'est « it ».'],
[3,'Neither of them ___ to quit.','wants','want','wanting','Neither est au singulier.'],
[3,'The news ___ good.','is','are','be','News est toujours au singulier.'],
[3,'One of my students ___ on Saturday.','fights','fight','fighting','Le sujet est « one » : singulier.']],
f:[
[1,'She *don\'t* like losing.','doesn\'t','She doesn\'t like losing.'],
[1,'He *train* twice a day.','trains','He trains twice a day.'],
[2,'My coach *say* I\'m ready.','says','My coach says I\'m ready.'],
[2,'Does he *speaks* English?','speak','Après does, le verbe perd son « s ».'],
[2,'People *is* watching us.','are','People est au pluriel.'],
[3,'He gave me two good *advices*.','pieces of advice','Advice ne se met jamais au pluriel.'],
[3,'The guys who train here *works* hard.','work','Le sujet est « the guys » : pas de « s ».']],
e:[
[1,'She trains hard.','She trained hard.','She\'s trained hard.','Trains : on entend le « s », pas le « d ».'],
[1,'He works a lot.','He walks a lot.','He worked a lot.','Work et walk n\'ont pas la même voyelle.'],
[2,'He\'s got a point.','He got a point.','He gets a point.','« He\'s got a point » : il n\'a pas tort.'],
[2,'It depends on him.','It depended on him.','It depends on them.','Him perd souvent son « h » à l\'oral.'],
[3,'What does he want to do?','What did he want to do?','What does she want to do?','« Want to » devient « wanna ».']],
i:[
[1,'Does your fighter feel ready?','Yes, he does. He feels great.','Yes, he do. He feel great.','Yes, he feels. He is great feel.','On répond avec does.'],
[2,'What does a normal day look like for him?','He wakes up early and trains twice.','He wake up early and train two times.','He is wake up early and training.','Deux verbes, deux « s ».'],
[3,'What makes him different?','He never panics, and he listens.','He never panic, and he listen.','He don\'t never panics.','Never ne change rien au « s ».']],
r:[
[1,'Il s\'entraîne tous les jours.','He trains every day.'],[1,'Elle combat samedi.','She fights on Saturday.'],[1,'Il n\'aime pas perdre.','He doesn\'t like losing.'],
[1,'Mon frère parle anglais.','My brother speaks English.'],[2,'Mon élève progresse vite.','My student is improving fast.'],[2,'Est-ce qu\'il parle anglais ?','Does he speak English?'],
[2,'Elle ne mange pas avant la pesée.','She doesn\'t eat before the weigh-in.'],[2,'Tout le monde le connaît.','Everyone knows him.'],[3,'Il ne sait pas ce qu\'il veut.','He doesn\'t know what he wants.'],
[3,'Ça dépend de l\'adversaire.','It depends on the opponent.'],[3,'Il finit toujours ce qu\'il commence.','He always finishes what he starts.']]},

{id:'quest',t:'Les questions',can:'Poser une question',rule:['On place do, does ou did avant la personne. Le verbe reste nu.','Do you train here?','Where does he live?','What did you say?'],
q:[
[1,'___ you train here?','Do','Does','Are','You va avec do.'],
[1,'Where ___ he live?','does','do','is','He va avec does.'],
[1,'What ___ you say?','did','do','were','Did met la question au passé.'],
[2,'How long ___ the fight last?','did','was','has','Au passé, did, et last reste nu.'],
[2,'___ your fighter ready?','Is','Does','Do','Ready est un adjectif : on utilise be.'],
[2,'How ___ does he weigh?','much','many','long','Le poids ne se compte pas en unités : much.'],
[2,'Why ___ you call me yesterday?','didn\'t','don\'t','weren\'t','Yesterday : c\'est du passé.'],
[3,'Who ___ the first round?','won','did win','did won','Quand who est le sujet, pas de did.'],
[3,'Do you know where he ___?','is','is he','does','Question indirecte : on ne renverse pas.'],
[3,'You\'re coming, ___ you?','aren\'t','don\'t','isn\'t','On reprend le même verbe, à la forme inverse.']],
f:[
[1,'*Does* you like manga?','Do','You va avec do.'],
[1,'Where *do* she train?','does','She va avec does.'],
[2,'Did you *saw* the fight?','see','Après did, le verbe reste nu.'],
[2,'What time *is* it start?','does','Start est un verbe : il faut does.'],
[2,'How *many* time do you have?','much','Time ne se compte pas : much.'],
[3,'Can you tell me what *does* he want?','(rien)','Can you tell me what he wants?'],
[3,'Who *did* told you that?','(rien)','Who told you that?']],
e:[
[1,'What do you do?','What did you do?','What are you doing?','« What do you do? » demande ton métier.'],
[1,'Where\'s he from?','Where is she from?','Where was he from?','Where\'s he : les deux mots se collent.'],
[2,'Did you see it?','Do you see it?','Did you eat it?','« Did you » devient « didja ».'],
[2,'How\'s it going?','Who\'s it going?','How is he going?','« How\'s it going? » : comment ça va ?'],
[3,'What are you gonna do about it?','What were you gonna do about it?','What are you going to doubt?','« What are you » devient « whaddaya ».']],
i:[
[1,'Do you have any questions?','Yes. What time does he fight?','Yes. What time he fights?','Yes. What time is he fight?','Question directe : does he fight.'],
[2,'Anything you need from us?','Yes, could you tell me when the weigh-in is?','Yes, could you tell me when is the weigh-in?','Yes, can you say me when the weigh-in?','Question indirecte : le verbe va à la fin.'],
[3,'We\'d like him on the card. Interested?','Yes. Who would he fight, and at what weight?','Yes. Who he would fight, and what weight?','Yes. Against who he fight and which weight?','Would passe avant he.']],
r:[
[1,'Tu t\'entraînes où ?','Where do you train?'],[1,'Tu aimes les mangas ?','Do you like manga?'],[1,'Tu as vu le combat ?','Did you see the fight?'],[1,'Tu viens d\'où ?','Where are you from?'],
[2,'À quelle heure ça commence ?','What time does it start?'],[2,'Pourquoi tu n\'es pas venu ?','Why didn\'t you come?'],[2,'Combien il pèse ?','How much does he weigh?'],[2,'Qui a gagné ?','Who won?'],
[3,'Tu sais où il est ?','Do you know where he is?'],[3,'Tu peux me dire combien ça coûte ?','Can you tell me how much it costs?'],[3,'Ça fait combien de temps que tu t\'entraînes ?','How long have you been training?']]},

{id:'past',t:'Le passé',can:'Raconter au passé',rule:['Une action finie se met au passé. À la forme négative, didn\'t suivi du verbe nu.','He won last night.','He didn\'t fight.','We were ready.'],
q:[
[1,'He ___ the fight last night.','won','win','winned','Win est irrégulier : won.'],
[1,'I ___ tired yesterday.','was','were','am','I, he, she, it : was.'],
[1,'She didn\'t ___ up.','give','gave','given','Après didn\'t, le verbe reste nu.'],
[2,'We ___ until midnight.','talked','talk','have talk','Action finie : passé simple.'],
[2,'He ___ me by the arm.','caught','catched','catch','Catch donne caught.'],
[2,'They ___ ready for that.','weren\'t','wasn\'t','didn\'t','They va avec weren\'t.'],
[2,'I ___ him two years ago.','met','have met','meet','Avec ago, toujours le passé simple.'],
[3,'He was ___ when the bell rang.','winning','won','win','Action en cours au passé : was + -ing.'],
[3,'I used to ___ every morning.','run','running','ran','Used to + verbe nu : une ancienne habitude.'],
[3,'The show had already ___ when we arrived.','begun','began','begin','Had + participe : begun.']],
f:[
[1,'He *winned* by knockout.','won','Win, won, won.'],
[1,'I didn\'t *saw* it.','see','Après didn\'t, le verbe reste nu.'],
[2,'We *was* late.','were','We va avec were.'],
[2,'She *teached* me everything.','taught','Teach, taught, taught.'],
[2,'I *have* seen him yesterday.','(rien)','Avec yesterday : I saw him yesterday.'],
[3,'When he called, I *slept*.','was sleeping','Action en cours : I was sleeping.'],
[3,'He *use* to box when he was young.','used','He used to box : il boxait avant.']],
e:[
[1,'I worked with him.','I work with him.','I walked with him.','Worked se termine par un petit « t ».'],
[1,'He wasn\'t ready.','He was ready.','He isn\'t ready.','Le « t » de wasn\'t disparaît presque.'],
[2,'I should\'ve won.','I should\'ve gone.','I shouldn\'t have won.','« Should have » devient « should\'ve ».'],
[2,'They fought well.','They thought well.','They fight well.','Fought avec un « f », thought avec la langue.'],
[3,'He could\'ve told us.','He couldn\'t tell us.','He could tell us.','« Could have » devient « could\'ve ».']],
i:[
[1,'How did the fight go?','It went well. He won in round two.','It goed well. He win in round two.','It was go well. He has win.','Go donne went, win donne won.'],
[2,'What happened in the last round?','He got tired, but he didn\'t give up.','He get tired, but he didn\'t gave up.','He was got tired, but he no gave up.','Un verbe au passé, puis didn\'t et verbe nu.'],
[3,'Were you worried after the first round?','A little, but we knew he was getting stronger.','A little, but we know he is get stronger.','A little, but we knowed he gets stronger.','Know donne knew.']],
r:[
[1,'Il a gagné hier soir.','He won last night.'],[1,'J\'étais fatigué.','I was tired.'],[1,'On a bien mangé.','We ate well.'],[1,'Je n\'ai pas dormi.','I didn\'t sleep.'],
[2,'Il n\'a pas abandonné.','He didn\'t give up.'],[2,'Je l\'ai rencontré il y a deux ans.','I met him two years ago.'],[2,'Elle m\'a tout appris.','She taught me everything.'],[2,'On n\'était pas prêts.','We weren\'t ready.'],
[3,'Je dormais quand tu as appelé.','I was sleeping when you called.'],[3,'Avant, je courais tous les matins.','I used to run every morning.'],[3,'J\'aurais dû t\'écouter.','I should have listened to you.']]},

{id:'perf',t:'I have trained',can:'Choisir entre « I did » et « I have done »',rule:['Quand le moment est fini, passé simple. Quand cela compte encore maintenant, have.','I trained yesterday.','I have trained for ten years.','Have you ever tried?'],
q:[
[1,'I ___ here for ten years.','have worked','work','am working','Depuis dix ans et encore maintenant : have.'],
[1,'Have you ever ___ sushi?','tried','try','tries','Have + participe passé.'],
[1,'I ___ him yesterday.','saw','have seen','have saw','Yesterday est fini : passé simple.'],
[2,'She has known him ___ 2015.','since','for','from','Since avec une date de départ.'],
[2,'We\'ve been friends ___ a long time.','for','since','during','For avec une durée.'],
[2,'He hasn\'t arrived ___.','yet','already','still','Pas encore : not… yet.'],
[2,'I\'ve ___ finished the book.','just','yet','since','Je viens de finir : have just.'],
[3,'How long ___ you been coaching?','have','are','did','Commencé avant, encore vrai : have been.'],
[3,'It\'s the best fight I\'ve ever ___.','seen','saw','see','See, saw, seen.'],
[3,'He ___ to London. He\'s back tomorrow.','has gone','has been','went to','Has gone : il y est encore.']],
f:[
[1,'I have *saw* that film.','seen','See, saw, seen.'],
[1,'I *live* here since 2018.','have lived','Avec since, on utilise have.'],
[2,'We\'ve known him *since* five years.','for','Five years est une durée : for.'],
[2,'*Have* you watch the fight last night?','Did','Last night est fini : did.'],
[2,'I haven\'t finished *already*.','yet','Pas encore : not… yet.'],
[3,'I *am* training for three hours, I\'m exhausted.','have been','Commencé avant, encore vrai : have been training.'],
[3,'It\'s the first time I *see* him lose.','have seen','Après « it\'s the first time » : have seen.']],
e:[
[1,'I\'ve lost it.','I lost it.','I\'ll lose it.','Le « \'ve » s\'entend à peine.'],
[2,'She\'s been there.','She\'s being there.','She was there.','Been est court : « bin ».'],
[2,'Have you eaten yet?','Have you beaten it?','Have you eaten it?','Yet se colle à eaten.'],
[3,'He\'s never been beaten.','He\'s never been eaten.','He was never beating.','Never been beaten : invaincu.'],
[3,'I haven\'t seen him in ages.','I hadn\'t seen him in ages.','I haven\'t seen him in a cage.','In ages : depuis une éternité.']],
i:[
[1,'How long have you been a coach?','I\'ve been a coach for ten years.','I am coach since ten years.','I was a coach since ten years.','For avec une durée, et « a coach ».'],
[2,'Have you worked with this promotion before?','Yes, we have. We fought here last year.','Yes, we did. We have fought here last year.','Yes, we have work here last year.','Last year est fini : fought.'],
[3,'What has changed since his last fight?','He\'s improved his wrestling a lot.','He improves his wrestling a lot since.','He has improve a lot his wrestling.','Has + improved, et a lot à la fin.']],
r:[
[1,'Je connais Paul depuis longtemps.','I\'ve known Paul for a long time.'],[1,'Tu as déjà mangé ?','Have you eaten yet?'],[1,'J\'ai perdu mes clés.','I\'ve lost my keys.'],
[2,'J\'habite ici depuis 2018.','I\'ve lived here since 2018.'],[2,'Je viens de finir.','I\'ve just finished.'],[2,'Tu es déjà allé à Londres ?','Have you ever been to London?'],[2,'Il n\'est pas encore arrivé.','He hasn\'t arrived yet.'],
[3,'C\'est le meilleur combat que j\'aie vu.','It\'s the best fight I\'ve ever seen.'],[3,'Il n\'a jamais été battu.','He\'s never been beaten.'],[3,'J\'entraîne depuis dix ans.','I\'ve been coaching for ten years.']]},

{id:'fut',t:'Le futur',can:'Parler de l\'avenir',rule:['Going to pour un projet, will pour une décision prise à l\'instant ou une promesse.','We\'re going to win.','I\'ll call you.','He\'s fighting on Saturday.'],
q:[
[1,'We\'re ___ to train tomorrow.','going','go','will','Be going to : c\'est prévu.'],
[1,'I ___ call you tonight, I promise.','will','am','going to','Une promesse : will.'],
[1,'He won\'t ___ late.','be','is','being','Après won\'t, le verbe reste nu.'],
[2,'Someone\'s at the door. I ___ get it.','\'ll','\'m going to','\'m','Décision prise à l\'instant : I\'ll.'],
[2,'If he wins, he ___ fight for the title.','will','would','is','Si + présent, puis will.'],
[2,'When he ___, we\'ll start.','arrives','will arrive','arrive','Après when, on garde le présent.'],
[2,'She ___ fighting next month.','is','will','goes','Rendez-vous fixé : be + -ing.'],
[3,'He\'s about ___ walk out.','to','for','at','About to : sur le point de.'],
[3,'By June, he ___ ten fights.','will have had','will have','has had','Fait avant une date future : will have + participe.'],
[3,'I\'m looking forward to ___ you.','meeting','meet','met','Looking forward to + -ing.']],
f:[
[1,'I will *to* help you.','(rien)','I will help you.'],
[1,'He is *go* to win.','going','He is going to win.'],
[2,'If it *will* rain, we\'ll stay inside.','(rien)','Après if, pas de will : if it rains.'],
[2,'I *don\'t will* go.','won\'t','Will not devient won\'t.'],
[2,'When you *will* get there, call me.','(rien)','When you get there, call me.'],
[3,'I look forward to *see* you.','seeing','Look forward to + -ing.'],
[3,'Unless he *doesn\'t* rest, he\'ll get hurt.','(rien)','Unless contient déjà la négation : unless he rests.']],
e:[
[1,'I\'ll be there.','I\'d be there.','I\'m there.','I\'ll se dit presque « all ».'],
[1,'He won\'t fight.','He wants to fight.','He won the fight.','Won\'t rime avec don\'t.'],
[2,'We\'re gonna be late.','We were late.','We\'re gonna wait.','Going to devient gonna.'],
[2,'I\'ll let you know.','I let you go.','I\'d let you know.','Let you se dit « letcha ».'],
[3,'She\'ll have to wait.','She has to wait.','She\'d have to wait.','She\'ll et she\'d sont très proches.']],
i:[
[1,'What\'s next for your team?','We\'re going to rest, then we\'ll get back to work.','We go to rest, then we will to work.','We are rest, then we going work.','Going to pour le projet.'],
[2,'Will he be on weight?','Yes, he\'ll make weight, no problem.','Yes, he will makes the weight.','Yes, he do the weight.','To make weight : être au poids.'],
[3,'When can you confirm?','I\'ll let you know as soon as I\'ve talked to him.','I let you know as soon as I will talk to him.','I will say you when I will have talk.','Après as soon as, jamais will.']],
r:[
[1,'Je t\'appelle ce soir.','I\'ll call you tonight.'],[1,'On va gagner.','We\'re going to win.'],[1,'Il ne viendra pas.','He won\'t come.'],[1,'Je vais dormir.','I\'m going to sleep.'],
[2,'Il combat le mois prochain.','He\'s fighting next month.'],[2,'S\'il gagne, on fêtera ça.','If he wins, we\'ll celebrate.'],[2,'Je te tiens au courant.','I\'ll let you know.'],[2,'On commence quand il arrive.','We\'ll start when he arrives.'],
[3,'J\'ai hâte de te rencontrer.','I\'m looking forward to meeting you.'],[3,'Il est sur le point de partir.','He\'s about to leave.'],[3,'Je te réponds dès que je lui ai parlé.','I\'ll answer you as soon as I\'ve talked to him.']]},

{id:'pres',t:'Se présenter',can:'Me présenter et parler de mes combattants',rule:['On dit son métier avec a, et ses points forts avec good at.','I\'m a coach.','He\'s good at grappling.','He\'s 25 years old.'],
q:[
[1,'I\'m ___ coach.','a','the','(rien)','Devant un métier, on met a.'],
[1,'He ___ 25 years old.','is','has','have','L\'âge se dit avec be.'],
[1,'Nice to ___ you.','meet','know','see','Première rencontre : nice to meet you.'],
[2,'He\'s good ___ grappling.','at','in','to','Good at.'],
[2,'I\'m in charge ___ the pro team.','of','from','for','In charge of.'],
[2,'He\'s from France, but he lives ___ London.','in','at','to','Une ville : in.'],
[2,'I ___ fighters for a living.','coach','am coach','coaching','To coach est aussi un verbe.'],
[3,'He has a record ___ eight wins and one loss.','of','with','from','A record of.'],
[3,'He\'s used to ___ pressure.','handling','handle','handled','Be used to + -ing : avoir l\'habitude de.'],
[3,'He\'s the kind of fighter ___ never backs down.','who','which','what','Une personne : who.']],
f:[
[1,'I *have* 30 years old.','am','I am 30 years old.'],
[1,'My fighter is very good *in* wrestling.','at','Good at wrestling.'],
[2,'I *am* agree with you.','(rien)','Agree est un verbe : I agree with you.'],
[2,'He is *more* strong than last year.','(rien)','Adjectif court : he is stronger.'],
[2,'I have *a lot* experience.','a lot of','A lot of experience.'],
[3,'He is a *professionnal* fighter.','professional','Un seul « n » en anglais.'],
[3,'He *assists* to every training session.','comes','Assister à : to attend ou come to.']],
e:[
[1,'I\'m a coach.','I\'m the coach.','I\'m on the coach.','Le « a » se dit « euh ».'],
[1,'He\'s thirteen.','He\'s thirty.','He\'s the team.','Thirteen appuie sur la fin, thirty sur le début.'],
[2,'He\'s eight and one.','He ate one.','He\'s eighty-one.','Eight and one : huit victoires, une défaite.'],
[2,'We\'ve worked together for years.','We work together for you.','We\'ve walked together for years.','For years : depuis des années.'],
[3,'He\'s got nothing left to prove.','He\'s got nothing to improve.','He got nothing left to approve.','Nothing left to prove : plus rien à prouver.']],
i:[
[1,'Tell us who you are.','I\'m a coach from France. I train MMA fighters.','I\'m coach of France. I train the fighters of MMA.','I am a coach French. I trains fighters.','A coach from France.'],
[2,'How would you describe your fighter?','He\'s calm, he\'s smart, and he\'s good at wrestling.','He is calm, smart and good in the wrestling.','He have calm, and he is good for wrestling.','Good at wrestling.'],
[3,'Why should we put him on the card?','Because he\'s exciting, and he always shows up ready.','Because he is excited, and he always show ready.','Because he\'s exciting and he always come prepare.','Exciting : spectaculaire. Excited : excité.']],
r:[
[1,'Je suis coach.','I\'m a coach.'],[1,'Enchanté.','Nice to meet you.'],[1,'Il a 25 ans.','He\'s 25 years old.'],[1,'Je viens de France.','I\'m from France.'],
[2,'Il est très bon en lutte.','He\'s very good at wrestling.'],[2,'Il a huit victoires et une défaite.','He has eight wins and one loss.'],[2,'Je suis d\'accord avec toi.','I agree with you.'],[2,'Il est plus fort que l\'an dernier.','He\'s stronger than last year.'],
[3,'Il a l\'habitude de la pression.','He\'s used to the pressure.'],[3,'Il ne recule jamais.','He never backs down.'],[3,'On travaille ensemble depuis des années.','We\'ve been working together for years.']]}
];
// Mots nouveaux, quatre par quatre
window.VOC=[
[1,'la pesée|the weigh-in','un adversaire|an opponent','un match nul|a draw','abandonner|to give up'],
[1,'un coup|a strike','une prise|a hold','la cage|the cage','le coin|the corner'],
[1,'se réveiller|to wake up','se dépêcher|to hurry up','se détendre|to relax','s\'habiller|to get dressed'],
[1,'un rendez-vous|an appointment','un horaire|a schedule','un retard|a delay','une réunion|a meeting'],
[1,'fier|proud','têtu|stubborn','timide|shy','fiable|reliable'],
[1,'un personnage|a character','l\'intrigue|the plot','la fin|the ending','un méchant|a villain'],
[2,'une blessure|an injury','se remettre|to recover','le mal de tête|a headache','un bleu|a bruise'],
[2,'une bourse|a purse','un contrat|a contract','signer|to sign','la ceinture|the belt'],
[2,'gérer|to handle','réussir|to succeed','échouer|to fail','améliorer|to improve'],
[2,'pourtant|yet','cependant|however','donc|therefore','sauf si|unless'],
[2,'repousser|to postpone','annuler|to cancel','prévoir|to plan','confirmer|to confirm'],
[2,'se rendre compte|to realize','se souvenir|to remember','oublier|to forget','deviner|to guess'],
[2,'un pari|a bet','un défi|a challenge','un objectif|a goal','une récompense|a reward'],
[2,'d\'ailleurs|by the way','en fait|actually','finalement|in the end','au moins|at least'],
[2,'chercher|to look for','avoir hâte|to look forward to','s\'occuper de|to take care of','découvrir|to find out'],
[2,'trahir|to betray','se venger|to take revenge','un allié|an ally','un pouvoir|a power'],
[3,'un remplaçant|a replacement','au dernier moment|on short notice','un désistement|a withdrawal','un agent|a manager'],
[3,'encaisser un coup|to take a punch','avoir le dessus|to have the upper hand','jeter l\'éponge|to throw in the towel','tenir bon|to hang in there'],
[3,'éviter|to avoid','convaincre|to convince','négocier|to negotiate','accepter|to agree'],
[3,'évident|obvious','épuisant|exhausting','bouleversant|moving','sous-estimé|underrated'],
[3,'donner un coup de main|to give a hand','ça ne me dit rien|it doesn\'t ring a bell','laisse tomber|never mind','ça vaut le coup|it\'s worth it'],
[3,'les frais de voyage|travel expenses','un acompte|a deposit','une amende|a fine','un délai|a deadline']
];
// Thèmes suivants : l'IA écrit les questions, puis invente la suite toute seule
window.EN2=[['comp','Comparer','Comparer deux choses'],['prep','In, on, at','Placer in, on et at'],['modal','Can, should, must','Donner un conseil ou une règle'],['small','Discuter de tout et de rien','Tenir une petite conversation'],['if','Avec des « si »','Imaginer avec if'],['phr','Get, take, put','Comprendre les verbes à particule'],['pod','Vitesse podcast','Suivre un podcast rapide'],['story','Raconter une histoire','Raconter une histoire de manga'],['opin','Donner son avis','Défendre un avis'],['the','A, the, ou rien','Mettre le bon article'],['nego','Parler à une organisation','Négocier un combat'],['itw','Interview','Répondre en interview'],['ing','To ou -ing','Choisir entre to et -ing'],['acc','Les accents','Comprendre un accent britannique'],['pass','He was beaten','Utiliser le passif'],['idi','Expressions courantes','Utiliser des expressions naturelles'],['phone','Au téléphone','Téléphoner en anglais'],['conf','Conférence de presse','Tenir une conférence de presse'],['nuan','Nuancer','Nuancer ma pensée en anglais'],['fast','Conversation rapide','Suivre des natifs entre eux']];

// d duel [niv, bonne, mauvaise, note]   a autrement [niv, phrase, [version, ton]×3]   l échelle [niv, du plus familier au plus élégant]
// s synonymes [niv, mot, "synonyme|nuance"…]   m mission [mot, sens, exemple avec *mot*]
window.FR=[
{id:'tics',t:'Sans « du coup »',can:'Remplacer « du coup » et « en fait »',rule:['Pour une conséquence, trois mots remplacent « du coup ».','par conséquent','c\'est pourquoi','dès lors'],
a:[[1,'J\'étais malade, du coup je suis pas venu.',['J\'étais souffrant, je n\'ai donc pas pu venir.','Simple et élégant'],['Étant malade, je n\'ai pu me joindre à vous.','Soutenu'],['La maladie m\'a empêché de venir.','Sobre']],[2,'En fait, c\'est un truc que j\'aime bien.',['À vrai dire, c\'est une chose que j\'apprécie.','Simple et élégant'],['J\'y suis, à vrai dire, assez attaché.','Chaleureux'],['C\'est, je l\'avoue, un de mes plaisirs.','Soutenu']],[3,'Voilà, du coup, on fait comme ça.',['Eh bien, c\'est entendu.','Bref'],['Nous procéderons donc ainsi.','Soutenu'],['L\'affaire est donc réglée.','Élégant']]],
l:[[1,'Du coup, je suis parti.','Alors, je suis parti.','C\'est pourquoi je suis parti.','Dès lors, je m\'en suis allé.'],[2,'C\'est un truc de fou.','C\'est incroyable.','C\'est remarquable.','C\'est proprement stupéfiant.']],
s:[[1,'Content','heureux|Un bonheur plus profond.','joyeux|La joie se voit.','ravi|Très content.','satisfait|On a obtenu ce qu\'on voulait.','enchanté|Content, avec politesse.','comblé|Il ne manque plus rien.','radieux|La joie se lit sur le visage.'],[2,'Donc','ainsi|De cette manière.','alors|Le plus courant.','par conséquent|Conséquence logique.','c\'est pourquoi|Pour expliquer.','dès lors|À partir de là.','partant|Rare et soutenu.']],
m:[['par conséquent','Donc, en plus soigné.','La salle était fermée ; *par conséquent*, nous avons couru dehors.'],['à vrai dire','Pour être franc.','*À vrai dire*, je ne m\'y attendais pas.']]},

{id:'nuance',t:'Nuancer',can:'Placer « néanmoins » et « certes »',rule:['Certes accorde un point. Néanmoins et toutefois marquent la réserve.','Certes, il est jeune.','Il a néanmoins gagné.','Toutefois, restons prudents.'],
a:[[1,'Il a perdu, mais il s\'est bien battu.',['Il s\'est incliné, non sans avoir vaillamment combattu.','Soutenu'],['Malgré la défaite, il a livré un beau combat.','Élégant'],['Il a perdu ; il n\'a toutefois pas démérité.','Précis']],[2,'C\'est bien, mais c\'est trop cher.',['C\'est certes de qualité, mais le prix est excessif.','Élégant'],['L\'objet me plaît ; son prix, beaucoup moins.','Avec esprit'],['La qualité est là, le prix aussi.','Avec ironie']],[3,'Même si c\'est dur, on continue.',['Si difficile que ce soit, nous poursuivrons.','Soutenu'],['En dépit des difficultés, nous persévérons.','Élégant'],['La tâche est rude ; nous tiendrons bon.','Direct']]],
l:[[1,'Il a gagné quand même.','Il a pourtant gagné.','Il a toutefois gagné.','Il l\'a néanmoins emporté.'],[2,'Ok, t\'as raison, mais…','D\'accord, mais…','Vous avez raison, cependant…','J\'en conviens ; toutefois…']],
s:[[1,'Mais','cependant|Le plus sûr.','pourtant|Avec une surprise.','toutefois|Une réserve.','néanmoins|Malgré cela.','en revanche|Pour opposer.','or|Dans un raisonnement.'],[2,'Courageux','brave|Simple et noble.','vaillant|Au combat ou au travail.','intrépide|Sans aucune peur.','audacieux|Il ose.','valeureux|Avec du mérite.','téméraire|Trop courageux, imprudent.']],
m:[['néanmoins','Malgré cela, pourtant.','Il était blessé ; il a *néanmoins* terminé le combat.'],['certes','Oui, je l\'accorde.','Il est jeune, *certes*, mais il apprend vite.']]},

{id:'syn',t:'Le mot juste',can:'Trouver le mot juste',rule:['Un verbe précis remplace « faire », « dire » et « mettre ».','faire un effort : fournir un effort','dire un secret : confier un secret','mettre du temps : consacrer du temps'],
a:[[1,'C\'est trop bien.',['C\'est remarquable.','Simple'],['J\'en suis enchanté.','Élégant'],['Voilà qui est admirable.','Soutenu']],[2,'Il parle bien.',['Il s\'exprime avec aisance.','Élégant'],['Il a le verbe facile.','Imagé'],['Son éloquence est certaine.','Soutenu']],[3,'Ça m\'a fait bizarre.',['J\'en ai éprouvé un sentiment étrange.','Soutenu'],['Cela m\'a troublé.','Sobre'],['J\'en suis resté songeur.','Imagé']]],
l:[[1,'Je suis crevé.','Je suis fatigué.','Je suis épuisé.','Je suis à bout de forces.'],[2,'Il est trop fort.','Il est très fort.','Il est redoutable.','Il est d\'une force peu commune.']],
s:[[1,'Fatigué','las|Fatigué, avec lassitude.','épuisé|Plus aucune énergie.','éreinté|Après un gros effort.','exténué|Au bout de ses forces.','fourbu|Le corps est lourd.','harassé|Par trop de travail.'],[1,'Difficile','ardu|Demande un effort de l\'esprit.','rude|Dur à supporter.','délicat|Demande du tact.','complexe|Beaucoup d\'éléments.','éprouvant|Use les forces.','épineux|Plein de pièges.'],[2,'Beau','splendide|D\'une beauté éclatante.','élégant|Avec du goût.','sublime|Au plus haut point.','ravissant|Charmant et délicat.','magnifique|Beau et grand.','harmonieux|Bien équilibré.'],[2,'Dire','affirmer|Avec certitude.','déclarer|Officiellement.','confier|En secret.','avouer|À contrecœur.','préciser|Pour être exact.','soutenir|Défendre une idée.'],[3,'Triste','chagriné|Peiné.','morose|Sans entrain.','mélancolique|Une tristesse rêveuse.','abattu|Sans force.','affligé|Une grande peine.','accablé|Écrasé par la peine.']],
m:[['remarquable','Digne d\'être remarqué.','Tu as fait un travail *remarquable*.'],['volontiers','Avec plaisir.','Je prendrais *volontiers* un café.']]},

{id:'avis',t:'Donner son avis',can:'Donner mon avis avec élégance',rule:['Quelques débuts de phrase remplacent « moi je pense que ».','Il me semble que','J\'estime que','À mon sens'],
a:[[1,'J\'ai pas trop aimé ce film.',['Ce film ne m\'a pas convaincu.','Simple et élégant'],['Ce film m\'a laissé sur ma faim.','Imagé'],['Je n\'ai guère apprécié ce film.','Soutenu']],[2,'Je suis pas d\'accord.',['Je ne partage pas cet avis.','Poli'],['Permettez-moi d\'en douter.','Avec esprit'],['Je me vois contraint de vous contredire.','Soutenu']],[3,'Tout le monde sait que c\'est le meilleur.',['Sa supériorité ne fait aucun doute.','Élégant'],['Nul ne conteste son talent.','Soutenu'],['Il est, de l\'avis général, le meilleur.','Mesuré']]],
l:[[1,'Je kiffe.','J\'aime beaucoup.','J\'apprécie énormément.','J\'y suis très sensible.'],[2,'C\'est nul.','Ce n\'est pas bon.','C\'est décevant.','Cela laisse à désirer.']],
s:[[1,'Penser','croire|Sans certitude.','estimer|Après réflexion.','considérer|Avec recul.','juger|Avec sévérité parfois.','présumer|On suppose.','songer|Penser à quelque chose.'],[2,'Important','essentiel|On ne peut s\'en passer.','crucial|Tout en dépend.','capital|De premier ordre.','majeur|Plus grand que les autres.','décisif|Il fait la différence.','primordial|Avant tout le reste.']],
m:[['à mon sens','Selon moi.','*À mon sens*, il faut attendre.'],['tout à fait','Oui, entièrement.','Vous avez *tout à fait* raison.']]},

{id:'tact',t:'Avec tact',can:'Dire non ou critiquer avec tact',rule:['Adoucir au conditionnel, puis proposer.','Je crains de ne pouvoir venir.','Il serait préférable de recommencer.','Puis-je vous suggérer une idée ?'],
a:[[1,'Non, j\'ai pas le temps.',['Je crains de manquer de temps.','Poli'],['Mon emploi du temps ne me le permet pas.','Soigné'],['Ce serait avec plaisir, une autre fois.','Chaleureux']],[2,'T\'es encore en retard.',['Je t\'attendais plus tôt.','Avec tact'],['La ponctualité n\'est pas ton fort.','Avec humour'],['J\'aimerais pouvoir compter sur ton heure d\'arrivée.','Ferme et poli']],[3,'Ton idée est nulle.',['Je ne suis pas certain que ce soit la meilleure voie.','Avec tact'],['L\'idée mérite d\'être retravaillée.','Constructif'],['Permets-moi d\'être plus réservé.','Élégant']]],
l:[[1,'Laisse-moi tranquille.','J\'aimerais être seul.','Je préférerais rester seul.','Je souhaiterais un moment de solitude.'],[2,'File-moi le sel.','Passe-moi le sel.','Peux-tu me passer le sel ?','Aurais-tu l\'amabilité de me passer le sel ?']],
s:[[2,'Refuser','décliner|Refuser poliment.','rejeter|Sans hésiter.','repousser|Écarter.','s\'opposer|Dire non à une décision.','écarter|Mettre de côté.','récuser|Refuser l\'autorité de quelqu\'un.'],[2,'Gentil','aimable|Agréable avec les autres.','bienveillant|Il veut votre bien.','attentionné|Il pense aux détails.','prévenant|Il devance vos besoins.','généreux|Il donne.','affable|Accueillant et doux.']],
m:[['je crains que','Pour annoncer une gêne.','*Je crains que* ce ne soit pas possible.'],['avec plaisir','Oui, volontiers.','*Avec plaisir*, à quelle heure ?']]},

{id:'recit',t:'Raconter',can:'Raconter une histoire avec style',rule:['Pour tenir l\'attention, varier les débuts de phrase.','Ce jour-là, tout a basculé.','À peine était-il entré que…','Contre toute attente, il se releva.'],
a:[[1,'Et là, il se passe un truc de fou.',['C\'est alors que tout bascule.','Vif'],['Survient alors l\'inattendu.','Soutenu'],['Personne n\'était prêt pour la suite.','Suspense']],[2,'Le héros est trop fort mais il est seul.',['Sa force est immense ; sa solitude, plus encore.','Élégant'],['Il peut tout vaincre, sauf la solitude.','Imagé'],['Puissant, certes, mais seul.','Bref']],[3,'À la fin j\'ai pleuré.',['La fin m\'a tiré des larmes.','Simple et élégant'],['Je n\'ai pu retenir mes larmes.','Soutenu'],['La fin a eu raison de moi.','Imagé']]],
l:[[1,'Il s\'est barré.','Il est parti.','Il s\'en est allé.','Il a pris congé.'],[2,'Il a flippé.','Il a eu peur.','Il a pris peur.','L\'effroi l\'a saisi.']],
s:[[1,'Peur','crainte|Une peur mesurée.','effroi|Une peur qui glace.','angoisse|Une peur sans objet précis.','frayeur|Vive et courte.','terreur|Extrême.','appréhension|Avant que cela n\'arrive.'],[2,'Combat','lutte|Un effort long.','affrontement|Face à face.','duel|À deux.','bataille|À plusieurs.','joute|Un combat dans les règles.','empoignade|Corps à corps.']],
m:[['contre toute attente','Alors que personne ne le prévoyait.','*Contre toute attente*, il est venu.'],['dont','Remplace « de qui » ou « de quoi ».','C\'est le livre *dont* je t\'ai parlé.']]}
];
window.SUJETS=['Explique ton métier.','Raconte ta journée d\'hier.','Présente un ami.','Résume un film ou un manga.','Décris l\'endroit où tu vis.','Explique une règle de ton sport.','Raconte un bon souvenir.','Défends un livre que tu aimes.','Parle de ton plat préféré.','Donne un conseil à un débutant.','Raconte un voyage.','Explique pourquoi tu apprends l\'anglais.'];
window.TICS=[['du coup','par conséquent, dès lors'],['en fait','à vrai dire, en réalité'],['genre','par exemple, environ'],['truc','le mot précis'],['voilà','ne rien dire, simplement']];
window.FR2=[['image','Les images','Parler avec des images'],['convaincre','Convaincre','Convaincre avec des arguments'],['subj','Le subjonctif','Employer le subjonctif'],['verbe','Verbes précis','Remplacer faire, mettre et avoir'],['oral','Prendre la parole','Ouvrir et conclure un discours'],['remerc','Remercier','Remercier et féliciter avec style'],['repartie','La répartie','Répondre avec esprit'],['ecrit','Bien écrire','Écrire un message soigné'],['emotion','Les émotions','Nommer précisément une émotion'],['fautes','Les fautes courantes','Éviter les fautes courantes'],['soutenu','Les mots rares','Placer un mot rare avec justesse'],['rythme','Le rythme','Varier le rythme de mes phrases']];

// Règle : une mauvaise réponse est toujours crédible, jamais caricaturale. Une seule réponse possible.
// j conjugue [niv, phrase à trou, verbe, réponses acceptées séparées par |, règle]   w mots à placer [niv, phrase à trous, réponses, intrus, note]
// c sublime [niv, phrase de départ, phrase avec {bonne|fausse|fausse}, note]
const PLUS={
s:{j:[
[1,"My fighters ___ ready.","be","are","My fighters, c'est « they » : are."],
[1,"He ___ in Paris.","live","lives","Avec he, le verbe prend un « s »."],
[1,"I ___ a coach.","be","am|'m","Avec I : am."],
[2,"She ___ two fights this year.","have","has|'s got|has got","Avec she, have devient has."],
[2,"He ___ losing.","like (négatif)","doesn't like|does not like","Doesn't, puis le verbe nu."],
[2,"Every night, the crowd ___ his name.","shout","shouts","The crowd compte comme une seule personne."],
[2,"My sister ___ English on Mondays.","study","studies","Consonne suivie de y : le y devient « ies »."],
[3,"Each of them ___ a coach.","have","has|'s got|has got","Each est au singulier."],
[3,"Fifty euros ___ enough.","be","is|'s","Une somme d'argent est au singulier."]]},
quest:{j:[
[1,"Where ___ he live?","do","does","Avec he : does."],
[1,"___ you see the fight last night?","do","did","Last night, c'est du passé : did."],
[1,"Where ___ your gloves?","be","are","Gloves est au pluriel."],
[2,"What time ___ the show start?","do","does","The show, c'est « it » : does."],
[2,"Why ___ they late yesterday?","be","were","Yesterday et they : were."],
[2,"How many times did he ___?","win","win","Après did, le verbe reste nu."],
[3,"Who ___ the belt last year?","win","won","Quand who est le sujet, pas de did."],
[3,"Who ___ you train with these days?","do","do","Le sujet est you : do."]]},
past:{j:[
[1,"We ___ to the gym yesterday.","go","went","Go devient went."],
[1,"We ___ tired after the trip.","be","were","Avec we au passé : were."],
[2,"He ___ his hand in 2019.","break","broke","Break devient broke."],
[2,"They ___ last night.","fight (négatif)","didn't fight|did not fight","Didn't, puis le verbe nu."],
[2,"He ___ me everything I know.","teach","taught|has taught|'s taught","Teach devient taught."],
[3,"He ___ him with a left hook in round two.","catch","caught","Catch devient caught."],
[3,"While I ___, the phone rang.","sleep","was sleeping|slept","Une action en cours : was, puis -ing."],
[3,"I ___ asleep when you called.","be","was","Avec I au passé : was."]]},
perf:{j:[
[1,"I ___ him yesterday.","see","saw","Yesterday est fini : passé simple."],
[1,"Have you ever ___ sushi?","eat","eaten","Après have : eaten."],
[2,"I ___ him since 2015.","know","have known|'ve known","Since 2015 et encore vrai : have known."],
[2,"She ___ yet.","arrive (négatif)","hasn't arrived|has not arrived","Avec yet : hasn't, puis le participe."],
[2,"They ___ in 2020.","meet","met","Une date passée : passé simple."],
[2,"I have ___ this book twice.","read","read","Read ne change pas à l'écrit."],
[3,"He ___ here for ten years, and he still loves it.","live","has lived|has been living|'s lived|'s been living","L'action dure encore : has lived."],
[3,"We ___ three fights so far this year.","win","have won|'ve won","So far : jusqu'à maintenant, donc have won."]]},
fut:{j:[
[1,"He is going to ___ on Saturday.","fight","fight","Après going to, le verbe reste nu."],
[1,"I promise I ___ you tonight.","call","will call|'ll call|am going to call|'m going to call","Une promesse : will."],
[2,"Look, he ___ to win!","go","is going|'s going","On le voit déjà : is going to."],
[2,"Don't worry, it ___ fine tomorrow.","be","will be|'ll be|is going to be|'s going to be","Pour rassurer : will be."],
[3,"If he ___ tomorrow, we will celebrate.","win","wins","Après if, le présent, jamais will."],
[3,"When she ___, tell me.","arrive","arrives|has arrived|'s arrived","Après when, le présent, jamais will."],
[3,"I promise I ___ late tomorrow.","be (négatif)","won't be|will not be|'ll not be|'m not going to be|am not going to be","Will not se contracte en won't."]]},
pres:{j:[
[1,"I ___ 34 years old.","be","am|'m","L'âge se dit avec be."],
[1,"She ___ from Lyon.","come","comes","Avec she, le verbe prend un « s »."],
[2,"He ___ professional in 2021.","turn","turned","Une date passée : passé simple."],
[2,"I enjoy ___ with beginners.","work","working","Après enjoy : -ing."],
[3,"I look forward to ___ you.","meet","meeting","Après look forward to : -ing."],
[3,"He is used to ___ up early.","wake","waking","Après be used to : -ing."],
[3,"We ___ together since 2020.","work","have worked|have been working|'ve worked|'ve been working","Since 2020 et encore vrai : have."]]},

tics:{d:[
[1,"Il a réussi grâce à ton aide.","Il a réussi à cause de ton aide.","« Grâce à » pour un résultat heureux."],
[1,"C'est la raison pour laquelle je pars.","C'est la raison pourquoi je pars.","La raison pour laquelle."],
[2,"Finalement, il a renoncé.","Au final, il a renoncé.","« Au final » est critiqué ; « finalement » est sûr."],
[2,"Par conséquent, nous partons.","Donc par conséquent, nous partons.","Les deux mots disent la même chose."],
[3,"Il est tard ; aussi dois-je partir.","Il est tard ; aussi je dois partir.","« Aussi » au sens de « donc » inverse le sujet."],
[3,"Je suis parti, car il était tard.","Je suis parti, car en effet il était tard.","« Car » et « en effet » font double emploi."]],
w:[
[1,"La salle était fermée ; nous avons ___ couru dehors, ce qui, ___, nous a fait du bien.",["donc","à vrai dire"],["car","faute de"],"« Donc » conclut, « à vrai dire » confie."],
[2,"Il s'est blessé en mars ; ___, il a revu ses ambitions, ___ de pouvoir s'entraîner.",["dès lors","faute"],["puisque","quitte"],"« Faute de » : parce que cela manque."],
[2,"La réunion a commencé sans lui ___ de son retard ; c'est ___ il ignore notre décision.",["en raison","pourquoi"],["à cause que","pour ça"],"« Pour ça » demanderait « que »."],
[3,"Le budget a fondu, ___ l'abandon du projet ; nul ne s'en étonne, ___ les retards s'accumulaient.",["d'où","puisque"],["par conséquent","dès lors"],"« D'où » se place devant un nom."],
[3,"Il n'a pas répondu, si ___ que je m'interroge ; ___ dit, je suis inquiet.",["bien","autrement"],["tant","à vrai"],"« Si bien que » : une conséquence."]],
c:[
[2,"En fait, j'ai pas compris ce qu'il voulait.","{À vrai dire|Au final|À vrai parler}, je n'ai pas {saisi|réalisé|conçu} {ce qu'il|ce dont il|de quoi il} voulait.","On veut quelque chose : « ce que », et non « ce dont »."],
[3,"Du coup, on a changé de plan.","{Aussi avons-nous|Aussi nous avons|Du fait nous avons} {revu|solutionné|révolu} notre plan.","« Aussi » en tête de phrase inverse le sujet."],
[2,"C'est pour ça qu'il est venu me voir.","C'est la raison {pour laquelle|que|dont} il est venu me {trouver|visiter|parvenir}.","On visite un lieu, pas une personne."],
[2,"Il a raté son train, du coup il est arrivé tard.","Il a manqué son train, {si bien qu'il|de peur qu'il|à moins qu'il} est arrivé {tardivement|tardif|sur le tard}.","« Sur le tard » : à un âge avancé."]]},

nuance:{d:[
[1,"Bien qu'il soit fatigué, il viendra.","Bien qu'il est fatigué, il viendra.","« Bien que » demande le subjonctif."],
[1,"Malgré sa blessure, il a combattu.","Malgré qu'il soit blessé, il a combattu.","« Malgré » est suivi d'un nom."],
[2,"Quoi qu'il en soit, nous partons.","Quoiqu'il en soit, nous partons.","En deux mots : peu importe la chose."],
[2,"Quoique jeune, il est prêt.","Quoi que jeune, il est prêt.","En un mot : bien que."],
[2,"Il est doué, mais il manque de patience.","Il est doué, mais cependant il manque de patience.","Un seul mot d'opposition suffit."],
[3,"Si talentueux soit-il, il doit travailler.","Si talentueux qu'il est, il doit travailler.","« Si… soit-il » demande le subjonctif."]],
w:[
[1,"Il est ___ jeune, mais redoutable ; ___ sa petite taille, il ne recule jamais.",["certes","malgré"],["bien que","quoique"],"« Malgré » est suivi d'un nom."],
[2,"Il a tenu trois rounds, ___ épuisé, et n'a ___ jamais baissé les mains.",["bien que","pourtant"],["malgré","en dépit"],"« Bien que » peut précéder un adjectif."],
[2,"Je l'apprécie ; je ne partage ___ pas son avis, ___ à le décevoir.",["toutefois","quitte"],["malgré","afin"],"« Quitte à » : en acceptant ce risque."],
[3,"Son frère est bavard ; lui, ___, parle peu, ___ on l'interroge sur son métier.",["en revanche","sauf si"],["au contraire de","à moins de"],"« En revanche » oppose deux personnes."],
[3,"Il a beau être ___, il n'en reste pas ___ humble.",["célèbre","moins"],["célébrité","autant"],"« Il n'en reste pas moins » : malgré tout."]],
c:[
[2,"C'est bien, mais c'est trop cher.","L'offre est {certes|malgré|quoique} séduisante, {mais|mais cependant|or mais} le prix me paraît {excessif|trop excessif|excédé}.","« Trop excessif » dit deux fois la même chose."],
[3,"Il a perdu, mais il s'est bien battu.","Il {s'est incliné|a été incliné|s'est penché}, {non sans avoir|non sans qu'il a|sans non avoir} {livré|délivré|rendu} un beau combat.","On livre un combat."],
[2,"Même s'il est blessé, il veut y aller.","{Bien qu'il soit|Bien qu'il est|Malgré qu'il soit} blessé, il tient {à|de|pour} y aller.","« Bien que » et le subjonctif ; « tenir à »."],
[3,"T'as raison, mais c'est risqué.","{J'en conviens|Je le conviens|J'y conviens} ; {il n'en demeure pas moins|il n'en demeure que moins|il ne s'en demeure pas moins} que l'entreprise est risquée.","On convient de quelque chose : « j'en conviens »."]]},

syn:{d:[
[1,"Il faut résoudre ce problème.","Il faut solutionner ce problème.","« Résoudre » est le verbe juste."],
[1,"Je me rappelle ce combat.","Je me rappelle de ce combat.","On se rappelle quelque chose, on se souvient de quelque chose."],
[2,"Elle a pallié ce manque.","Elle a pallié à ce manque.","« Pallier » se passe de « à »."],
[2,"Cette décision touchera tout le monde.","Cette décision impactera tout le monde.","« Impacter » est un anglicisme critiqué."],
[3,"Il a recouvré la santé.","Il a recouvert la santé.","« Recouvrer » : retrouver. « Recouvrir » : couvrir."],
[3,"Nous avons atteint notre objectif.","Nous avons rempli notre objectif.","On atteint un objectif, on remplit une mission."]],
w:[
[1,"Il a ___ une faute, puis a ___ ses excuses.",["commis","présenté"],["procédé","rendu"],"On commet une faute, on présente des excuses."],
[2,"Elle ___ un profond respect à son maître et lui ___ ses secrets.",["voue","confie"],["tient","consacre"],"On voue du respect, on confie un secret."],
[2,"Avant de ___ une décision, il faut ___ le pour et le contre.",["prendre","peser"],["faire","compter"],"On pèse le pour et le contre."],
[3,"Le juge a ___ une enquête, qui a ___ des faits troublants.",["ordonné","révélé"],["commandité","dévoué"],"« Commanditer » : financer, souvent en secret."],
[3,"Il a ___ les soupçons en ___ un silence obstiné.",["éveillé","gardant"],["allumé","tenant"],"On éveille les soupçons, on garde le silence."]],
c:[
[2,"Il m'a dit que j'avais fait une erreur.","Il m'a fait {remarquer|part|savant} que j'avais {commis|procédé|perpétré} une erreur.","On perpètre un crime, on commet une erreur."],
[2,"Ce livre m'a trop touché.","Ce livre m'a {profondément|trop|grandiosement} {ému|émotionné|émouvant} ; j'en {garde|tiens|maintiens} un vif souvenir.","« Émouvoir » donne « ému »."],
[3,"Il a fait beaucoup d'efforts pour y arriver.","Il a {fourni|rendu|procuré} des efforts {considérables|conséquents|considérés} pour {y parvenir|en parvenir|le parvenir}.","« Conséquent » ne veut pas dire « important »."],
[3,"Ça fait un problème.","Cela {soulève|surélève|élève} une difficulté qu'il nous faut {surmonter|surpasser|sursauter}.","On soulève une difficulté, puis on la surmonte."]]},

avis:{d:[
[1,"Je ne pense pas qu'il ait raison.","Je ne pense pas qu'il a raison.","Après « je ne pense pas que » : subjonctif."],
[1,"À mon avis, il a tort.","À mon avis, je pense qu'il a tort.","L'un ou l'autre, jamais les deux."],
[2,"Quant à moi, je préfère attendre.","Tant qu'à moi, je préfère attendre.","« Quant à » : en ce qui concerne."],
[2,"C'est ce dont je suis convaincu.","C'est ce que je suis convaincu.","Convaincu de quelque chose : « dont »."],
[3,"Il me semble que c'est juste.","Il me semble que ce soit juste.","« Il me semble que » : indicatif."],
[3,"Force est de constater qu'il progresse.","Force est à constater qu'il progresse.","L'expression est « force est de »."]],
w:[
[1,"À mon ___, il mérite sa victoire ; je n'en ___ pas un instant.",["sens","doute"],["point","soupçonne"],"« Douter de » donne « j'en doute »."],
[2,"Les autres hésitent ; ___ à moi, je ___ que le risque en vaut la peine.",["quant","considère"],["quand","partage"],"« Quant à », avec un t."],
[2,"Il me ___ que vous avez raison, bien ___ rien ne soit prouvé.",["semble","que"],["pense","quand"],"« Bien que » demande le subjonctif : soit."],
[3,"Sa méthode me dérange à tel ___ que je ne ___ l'approuver.",["point","saurais"],["mesure","puisse"],"« Je ne saurais » : je ne peux pas, en soutenu."],
[3,"Permettez-moi d'en ___ : ___ n'est moins certain.",["douter","rien"],["hésiter","aucun"],"« Rien n'est moins certain » : c'est très douteux."]],
c:[
[2,"Moi je trouve que c'est pas juste.","À mon {sens|point de vue|regard}, cette décision {manque|se manque|est manquée} d'équité.","On dit « de mon point de vue », avec « de »."],
[2,"J'ai pas trop aimé ce film.","{Je n'ai guère|Je n'ai pas guère|J'ai guère} {goûté|dégusté|savouré de} ce film.","« Ne… guère » : pas beaucoup. « Pas » est en trop."],
[2,"Je suis pas d'accord, et je vais te dire pourquoi.","Je ne {partage|rejoins à|concorde} pas ton avis, et je {m'en|m'y|me l'} explique volontiers.","On s'explique de quelque chose : « je m'en explique »."],
[3,"Tout le monde sait que c'est le meilleur.","{Nul n'ignore|Nul n'est sans ignorer|Nul ne l'ignore} qu'il est {sans rival|sans pareille|hors de paire}.","« N'être pas sans savoir », jamais « sans ignorer »."]]},

tact:{d:[
[1,"Si j'avais su, je serais venu.","Si j'aurais su, je serais venu.","Après « si », jamais de conditionnel."],
[1,"Je vous prie de m'excuser.","Je m'excuse.","On demande pardon, on ne se l'accorde pas."],
[2,"Je vous saurais gré de me répondre.","Je vous serais gré de me répondre.","L'expression est « savoir gré »."],
[2,"Je crains qu'il ne soit trop tard.","Je crains qu'il est trop tard.","« Craindre que » demande le subjonctif."],
[3,"Ce travail gagnerait à être repris.","Ce travail gagnerait d'être repris.","« Gagner à » : tirer avantage."],
[3,"Auriez-vous l'amabilité de m'attendre ?","Auriez-vous l'amabilité à m'attendre ?","L'amabilité de faire quelque chose."]],
w:[
[1,"Je ___ de ne pouvoir venir ; j'en suis sincèrement ___.",["crains","navré"],["doute","regretté"],"« Je crains de » adoucit le refus."],
[2,"Je vous ___ gré de bien ___ me répondre.",["saurais","vouloir"],["serais","pouvoir"],"« Savoir gré » : être reconnaissant."],
[2,"Votre texte ___ à être raccourci ; il n'en serait que plus ___.",["gagnerait","percutant"],["mériterait","percuté"],"« Gagner à », mais « mériter de »."],
[3,"Sans vouloir vous ___, il me semble que vous faites ___ route.",["offenser","fausse"],["offusqué","mauvais"],"« Faire fausse route » : se tromper."],
[3,"Je ne ___ accepter, ___ touché que je sois par votre offre.",["saurais","si"],["puisse","tel"],"« Si touché que je sois » : bien que très touché."]],
c:[
[2,"Non, j'ai pas le temps.","Je crains {de manquer|que je manque|à manquer} de temps ; ce sera {avec plaisir|à plaisir|de plaisir} une autre fois.","« À plaisir » veut dire : sans raison, par caprice."],
[2,"Réponds-moi vite.","Je vous {saurais gré|serais gré|saurais grâce} de me répondre dans les {meilleurs|plus meilleurs|mieux} délais.","On sait gré, on rend grâce."],
[3,"T'as rien compris.","Je me suis {sans doute|sans doutes|sans nul doutes} mal exprimé ; permettez {que je reprenne|que je reprends|à moi de reprendre}.","« Permettre que » demande le subjonctif."],
[3,"C'est à refaire, mais l'idée est bonne.","Ce travail {gagnerait à|gagnerait d'|bénéficierait d'} être repris ; l'idée, {elle|au contraire de|quand à elle}, est bonne.","On écrit « quant à elle », avec un t."]]},

recit:{d:[
[1,"Il ouvrit la porte et sortit.","Il ouvra la porte et sortit.","Ouvrir au passé simple : il ouvrit."],
[1,"C'est l'homme dont je vous ai parlé.","C'est l'homme que je vous ai parlé.","Parler de quelqu'un : « dont »."],
[2,"Soudain, la lumière s'éteignit.","Soudain, la lumière s'éteigna.","Éteindre au passé simple : il éteignit."],
[2,"À peine était-il arrivé qu'il repartit.","À peine qu'il était arrivé, il repartit.","« À peine » en tête inverse le sujet."],
[2,"Avant qu'il ne parte, elle lui parla.","Avant qu'il ne part, elle lui parla.","« Avant que » demande le subjonctif."],
[3,"Après qu'il est parti, tout a changé.","Après qu'il soit parti, tout a changé.","« Après que » : indicatif, car le fait est réel."]],
w:[
[1,"La nuit tombait ; ___, un cri ___ le silence.",["soudain","déchira"],["aussitôt que","cassa"],"Un cri déchire le silence."],
[2,"À ___ avait-il franchi la porte ___ la salle se leva.",["peine","que"],["moins","dont"],"« À peine… que » : deux actions presque en même temps."],
[2,"Le favori s'inclina, ___ toute attente, ___ avoir mené deux rounds.",["contre","après"],["malgré","avant"],"« Contre toute attente » : une surprise."],
[3,"Il se releva tant ___ que mal, la foule ___ son nom.",["bien","scandant"],["mieux","scanda"],"« Tant bien que mal » : avec difficulté."],
[3,"C'est alors que ___ le champion, ___ nul n'attendait plus.",["surgit","que"],["surgi","dont"],"On attend quelqu'un : « que »."]],
c:[
[2,"Et là, tout change.","C'est {alors|lors|or} que tout {bascule|se bascule|chavire à}.","« Basculer » s'emploie sans « se »."],
[3,"Il a eu très peur.","{L'effroi|L'effroyable|L'effarant} le {saisit|saisissa|saisa}.","« L'effroi » est le nom ; saisir donne « saisit »."],
[2,"Il s'est levé et il est parti sans rien dire.","Il se leva et {prit congé|prit le congé|rendit congé} sans mot {dire|dit|disant}.","« Sans mot dire » : l'infinitif après « sans »."],
[3,"À la fin, tout le monde pleurait.","Au {dénouement|dénuement|dénouage}, nul {ne put|ne pût|put} retenir ses larmes.","« Dénuement » : la misère. « Dénouement » : la fin."]]}
};
for(const s of [...window.EN,...window.FR])Object.assign(s,PLUS[s.id]);
