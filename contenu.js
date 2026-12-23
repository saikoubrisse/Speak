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
d:[[1,'Il pleuvait, je suis donc resté.','Il pleuvait, du coup je suis resté.','« Donc » suffit pour une conséquence.'],[1,'À vrai dire, je préfère partir.','En fait, genre, je préfère partir.','« À vrai dire » annonce une confidence.'],[1,'Il me faut cet outil.','Il me faut ce truc.','Le mot précis vaut mieux que « truc ».'],[2,'Il s\'est blessé ; dès lors, tout a changé.','Il s\'est blessé, du coup tout a changé.','« Dès lors » : à partir de ce moment.'],[2,'C\'est pourquoi je vous ai appelé.','C\'est pour ça que du coup je vous ai appelé.','Un seul lien logique par phrase.'],[3,'Il s\'est avéré que le dossier était incomplet.','En fait, le dossier était pas complet.','« Il s\'est avéré que » : on l\'a découvert ensuite.']],
a:[[1,'J\'étais malade, du coup je suis pas venu.',['J\'étais souffrant, je n\'ai donc pas pu venir.','Simple et élégant'],['Étant malade, je n\'ai pu me joindre à vous.','Soutenu'],['La maladie m\'a empêché de venir.','Sobre']],[2,'En fait, c\'est un truc que j\'aime bien.',['À vrai dire, c\'est une chose que j\'apprécie.','Simple et élégant'],['J\'y suis, à vrai dire, assez attaché.','Chaleureux'],['C\'est, je l\'avoue, un de mes plaisirs.','Soutenu']],[3,'Voilà, du coup, on fait comme ça.',['Eh bien, c\'est entendu.','Bref'],['Nous procéderons donc ainsi.','Soutenu'],['L\'affaire est donc réglée.','Élégant']]],
l:[[1,'Du coup, je suis parti.','Alors, je suis parti.','C\'est pourquoi je suis parti.','Dès lors, je m\'en suis allé.'],[2,'C\'est un truc de fou.','C\'est incroyable.','C\'est remarquable.','C\'est proprement stupéfiant.']],
s:[[1,'Content','heureux|Un bonheur plus profond.','joyeux|La joie se voit.','ravi|Très content.','satisfait|On a obtenu ce qu\'on voulait.','enchanté|Content, avec politesse.','comblé|Il ne manque plus rien.','radieux|La joie se lit sur le visage.'],[2,'Donc','ainsi|De cette manière.','alors|Le plus courant.','par conséquent|Conséquence logique.','c\'est pourquoi|Pour expliquer.','dès lors|À partir de là.','partant|Rare et soutenu.']],
m:[['par conséquent','Donc, en plus soigné.','La salle était fermée ; *par conséquent*, nous avons couru dehors.'],['à vrai dire','Pour être franc.','*À vrai dire*, je ne m\'y attendais pas.']]},

{id:'nuance',t:'Nuancer',can:'Placer « néanmoins » et « certes »',rule:['Certes accorde un point. Néanmoins et toutefois marquent la réserve.','Certes, il est jeune.','Il a néanmoins gagné.','Toutefois, restons prudents.'],
d:[[1,'Il était blessé ; il a néanmoins combattu.','Il était blessé, mais il a combattu quand même.','« Néanmoins » : malgré cela.'],[1,'Bien que fatigué, j\'irai.','Malgré que je sois fatigué, j\'irai.','« Malgré que » est à éviter.'],[2,'Certes, il est jeune, mais il est prêt.','Ok il est jeune, mais il est prêt.','« Certes » accorde un point avant de répondre.'],[2,'Je viendrai, à moins qu\'il ne pleuve.','Je viendrai, sauf si jamais il pleut pas.','« À moins que » demande le subjonctif.'],[2,'Quoi qu\'il en soit, nous partons.','Quoiqu\'il en soit, nous partons.','« Quoi qu\'il en soit » s\'écrit en deux mots.'],[3,'Si talentueux soit-il, il doit travailler.','Même s\'il est trop fort, il doit travailler.','« Si… soit-il » : quel que soit son talent.']],
a:[[1,'Il a perdu, mais il s\'est bien battu.',['Il s\'est incliné, non sans avoir vaillamment combattu.','Soutenu'],['Malgré la défaite, il a livré un beau combat.','Élégant'],['Il a perdu ; il n\'a toutefois pas démérité.','Précis']],[2,'C\'est bien, mais c\'est trop cher.',['C\'est certes de qualité, mais le prix est excessif.','Élégant'],['L\'objet me plaît ; son prix, beaucoup moins.','Avec esprit'],['La qualité est là, le prix aussi.','Avec ironie']],[3,'Même si c\'est dur, on continue.',['Si difficile que ce soit, nous poursuivrons.','Soutenu'],['En dépit des difficultés, nous persévérons.','Élégant'],['La tâche est rude ; nous tiendrons bon.','Direct']]],
l:[[1,'Il a gagné quand même.','Il a pourtant gagné.','Il a toutefois gagné.','Il l\'a néanmoins emporté.'],[2,'Ok, t\'as raison, mais…','D\'accord, mais…','Vous avez raison, cependant…','J\'en conviens ; toutefois…']],
s:[[1,'Mais','cependant|Le plus sûr.','pourtant|Avec une surprise.','toutefois|Une réserve.','néanmoins|Malgré cela.','en revanche|Pour opposer.','or|Dans un raisonnement.'],[2,'Courageux','brave|Simple et noble.','vaillant|Au combat ou au travail.','intrépide|Sans aucune peur.','audacieux|Il ose.','valeureux|Avec du mérite.','téméraire|Trop courageux, imprudent.']],
m:[['néanmoins','Malgré cela, pourtant.','Il était blessé ; il a *néanmoins* terminé le combat.'],['certes','Oui, je l\'accorde.','Il est jeune, *certes*, mais il apprend vite.']]},

{id:'syn',t:'Le mot juste',can:'Trouver le mot juste',rule:['Un verbe précis remplace « faire », « dire » et « mettre ».','faire un effort : fournir un effort','dire un secret : confier un secret','mettre du temps : consacrer du temps'],
d:[[1,'Il a commis une erreur.','Il a fait une erreur.','« Commettre » va avec erreur, faute et crime.'],[1,'Elle m\'a confié un secret.','Elle m\'a dit un secret.','On confie un secret.'],[2,'Ce livre m\'a bouleversé.','Ce livre m\'a trop touché de ouf.','Un seul mot fort suffit.'],[2,'Il a dressé la liste.','Il a fait la liste.','On dresse une liste.'],[2,'Cela pose une difficulté.','Ça fait un problème.','Une difficulté se pose.'],[3,'Il convient d\'agir vite.','Faut faire vite.','« Il convient de » : il est bon de.']],
a:[[1,'C\'est trop bien.',['C\'est remarquable.','Simple'],['J\'en suis enchanté.','Élégant'],['Voilà qui est admirable.','Soutenu']],[2,'Il parle bien.',['Il s\'exprime avec aisance.','Élégant'],['Il a le verbe facile.','Imagé'],['Son éloquence est certaine.','Soutenu']],[3,'Ça m\'a fait bizarre.',['J\'en ai éprouvé un sentiment étrange.','Soutenu'],['Cela m\'a troublé.','Sobre'],['J\'en suis resté songeur.','Imagé']]],
l:[[1,'Je suis crevé.','Je suis fatigué.','Je suis épuisé.','Je suis à bout de forces.'],[2,'Il est trop fort.','Il est très fort.','Il est redoutable.','Il est d\'une force peu commune.']],
s:[[1,'Fatigué','las|Fatigué, avec lassitude.','épuisé|Plus aucune énergie.','éreinté|Après un gros effort.','exténué|Au bout de ses forces.','fourbu|Le corps est lourd.','harassé|Par trop de travail.'],[1,'Difficile','ardu|Demande un effort de l\'esprit.','rude|Dur à supporter.','délicat|Demande du tact.','complexe|Beaucoup d\'éléments.','éprouvant|Use les forces.','épineux|Plein de pièges.'],[2,'Beau','splendide|D\'une beauté éclatante.','élégant|Avec du goût.','sublime|Au plus haut point.','ravissant|Charmant et délicat.','magnifique|Beau et grand.','harmonieux|Bien équilibré.'],[2,'Dire','affirmer|Avec certitude.','déclarer|Officiellement.','confier|En secret.','avouer|À contrecœur.','préciser|Pour être exact.','soutenir|Défendre une idée.'],[3,'Triste','chagriné|Peiné.','morose|Sans entrain.','mélancolique|Une tristesse rêveuse.','abattu|Sans force.','affligé|Une grande peine.','accablé|Écrasé par la peine.']],
m:[['remarquable','Digne d\'être remarqué.','Tu as fait un travail *remarquable*.'],['volontiers','Avec plaisir.','Je prendrais *volontiers* un café.']]},

{id:'avis',t:'Donner son avis',can:'Donner mon avis avec élégance',rule:['Quelques débuts de phrase remplacent « moi je pense que ».','Il me semble que','J\'estime que','À mon sens'],
d:[[1,'À mon sens, il mérite de gagner.','Moi personnellement, je pense qu\'il mérite de gagner.','« Moi personnellement » dit deux fois la même chose.'],[1,'Je ne pense pas qu\'il ait raison.','Je ne pense pas qu\'il a raison.','Après « je ne pense pas que » : subjonctif.'],[2,'J\'en suis convaincu.','Je suis sûr de ça à mort.','« Convaincu » suffit.'],[2,'Permettez-moi d\'en douter.','J\'y crois pas trop.','Une façon polie de marquer son désaccord.'],[2,'Je partage votre avis.','Je suis d\'accord avec vous sur ça.','Plus court et plus net.'],[3,'Force est de constater qu\'il progresse.','Faut bien dire qu\'il progresse.','« Force est de constater » : on ne peut le nier.']],
a:[[1,'J\'ai pas trop aimé ce film.',['Ce film ne m\'a pas convaincu.','Simple et élégant'],['Ce film m\'a laissé sur ma faim.','Imagé'],['Je n\'ai guère apprécié ce film.','Soutenu']],[2,'Je suis pas d\'accord.',['Je ne partage pas cet avis.','Poli'],['Permettez-moi d\'en douter.','Avec esprit'],['Je me vois contraint de vous contredire.','Soutenu']],[3,'Tout le monde sait que c\'est le meilleur.',['Sa supériorité ne fait aucun doute.','Élégant'],['Nul ne conteste son talent.','Soutenu'],['Il est, de l\'avis général, le meilleur.','Mesuré']]],
l:[[1,'Je kiffe.','J\'aime beaucoup.','J\'apprécie énormément.','J\'y suis très sensible.'],[2,'C\'est nul.','Ce n\'est pas bon.','C\'est décevant.','Cela laisse à désirer.']],
s:[[1,'Penser','croire|Sans certitude.','estimer|Après réflexion.','considérer|Avec recul.','juger|Avec sévérité parfois.','présumer|On suppose.','songer|Penser à quelque chose.'],[2,'Important','essentiel|On ne peut s\'en passer.','crucial|Tout en dépend.','capital|De premier ordre.','majeur|Plus grand que les autres.','décisif|Il fait la différence.','primordial|Avant tout le reste.']],
m:[['à mon sens','Selon moi.','*À mon sens*, il faut attendre.'],['tout à fait','Oui, entièrement.','Vous avez *tout à fait* raison.']]},

{id:'tact',t:'Avec tact',can:'Dire non ou critiquer avec tact',rule:['Adoucir au conditionnel, puis proposer.','Je crains de ne pouvoir venir.','Il serait préférable de recommencer.','Puis-je vous suggérer une idée ?'],
d:[[1,'Je crains de ne pas pouvoir venir.','Je peux pas venir, désolé.','« Je crains de » adoucit le refus.'],[1,'Pourriez-vous répéter, s\'il vous plaît ?','Hein ? Tu peux redire ?','Le conditionnel rend la demande polie.'],[2,'Ce travail gagnerait à être repris.','Ce travail est à refaire.','« Gagnerait à » : la critique ouvre une solution.'],[2,'Je me suis sans doute mal exprimé.','T\'as rien compris.','On prend sur soi, l\'autre reste à l\'aise.'],[3,'Je décline votre offre, avec regret.','Non merci, ça m\'intéresse pas.','« Décliner » : refuser poliment.'],[3,'Je vous saurais gré de me répondre.','Merci de me répondre vite.','« Savoir gré » : être reconnaissant.']],
a:[[1,'Non, j\'ai pas le temps.',['Je crains de manquer de temps.','Poli'],['Mon emploi du temps ne me le permet pas.','Soigné'],['Ce serait avec plaisir, une autre fois.','Chaleureux']],[2,'T\'es encore en retard.',['Je t\'attendais plus tôt.','Avec tact'],['La ponctualité n\'est pas ton fort.','Avec humour'],['J\'aimerais pouvoir compter sur ton heure d\'arrivée.','Ferme et poli']],[3,'Ton idée est nulle.',['Je ne suis pas certain que ce soit la meilleure voie.','Avec tact'],['L\'idée mérite d\'être retravaillée.','Constructif'],['Permets-moi d\'être plus réservé.','Élégant']]],
l:[[1,'Laisse-moi tranquille.','J\'aimerais être seul.','Je préférerais rester seul.','Je souhaiterais un moment de solitude.'],[2,'File-moi le sel.','Passe-moi le sel.','Peux-tu me passer le sel ?','Aurais-tu l\'amabilité de me passer le sel ?']],
s:[[2,'Refuser','décliner|Refuser poliment.','rejeter|Sans hésiter.','repousser|Écarter.','s\'opposer|Dire non à une décision.','écarter|Mettre de côté.','récuser|Refuser l\'autorité de quelqu\'un.'],[2,'Gentil','aimable|Agréable avec les autres.','bienveillant|Il veut votre bien.','attentionné|Il pense aux détails.','prévenant|Il devance vos besoins.','généreux|Il donne.','affable|Accueillant et doux.']],
m:[['je crains que','Pour annoncer une gêne.','*Je crains que* ce ne soit pas possible.'],['avec plaisir','Oui, volontiers.','*Avec plaisir*, à quelle heure ?']]},

{id:'recit',t:'Raconter',can:'Raconter une histoire avec style',rule:['Pour tenir l\'attention, varier les débuts de phrase.','Ce jour-là, tout a basculé.','À peine était-il entré que…','Contre toute attente, il se releva.'],
d:[[1,'Soudain, il s\'est relevé.','Et là, d\'un coup, il se relève.','« Soudain » suffit à créer la surprise.'],[1,'Ensuite, nous sommes partis.','Et après, on est partis, quoi.','« Ensuite » remplace « et après ».'],[2,'Contre toute attente, il a gagné.','Personne s\'y attendait, et bah il a gagné.','« Contre toute attente » : une surprise.'],[2,'C\'est l\'homme dont je vous ai parlé.','C\'est l\'homme que je vous ai parlé.','Parler de : « dont ».'],[3,'À peine était-il arrivé qu\'il repartit.','Il était juste arrivé qu\'il est reparti.','« À peine » renverse le sujet et le verbe.'],[3,'Après qu\'il est parti, tout a changé.','Après qu\'il soit parti, tout a changé.','« Après que » est suivi de l\'indicatif.']],
a:[[1,'Et là, il se passe un truc de fou.',['C\'est alors que tout bascule.','Vif'],['Survient alors l\'inattendu.','Soutenu'],['Personne n\'était prêt pour la suite.','Suspense']],[2,'Le héros est trop fort mais il est seul.',['Sa force est immense ; sa solitude, plus encore.','Élégant'],['Il peut tout vaincre, sauf la solitude.','Imagé'],['Puissant, certes, mais seul.','Bref']],[3,'À la fin j\'ai pleuré.',['La fin m\'a tiré des larmes.','Simple et élégant'],['Je n\'ai pu retenir mes larmes.','Soutenu'],['La fin a eu raison de moi.','Imagé']]],
l:[[1,'Il s\'est barré.','Il est parti.','Il s\'en est allé.','Il a pris congé.'],[2,'Il a flippé.','Il a eu peur.','Il a pris peur.','L\'effroi l\'a saisi.']],
s:[[1,'Peur','crainte|Une peur mesurée.','effroi|Une peur qui glace.','angoisse|Une peur sans objet précis.','frayeur|Vive et courte.','terreur|Extrême.','appréhension|Avant que cela n\'arrive.'],[2,'Combat','lutte|Un effort long.','affrontement|Face à face.','duel|À deux.','bataille|À plusieurs.','joute|Un combat dans les règles.','empoignade|Corps à corps.']],
m:[['contre toute attente','Alors que personne ne le prévoyait.','*Contre toute attente*, il est venu.'],['dont','Remplace « de qui » ou « de quoi ».','C\'est le livre *dont* je t\'ai parlé.']]}
];
window.SUJETS=['Explique ton métier.','Raconte ta journée d\'hier.','Présente un ami.','Résume un film ou un manga.','Décris l\'endroit où tu vis.','Explique une règle de ton sport.','Raconte un bon souvenir.','Défends un livre que tu aimes.','Parle de ton plat préféré.','Donne un conseil à un débutant.','Raconte un voyage.','Explique pourquoi tu apprends l\'anglais.'];
window.TICS=[['du coup','par conséquent, dès lors'],['en fait','à vrai dire, en réalité'],['genre','par exemple, environ'],['truc','le mot précis'],['voilà','ne rien dire, simplement']];
window.FR2=[['image','Les images','Parler avec des images'],['convaincre','Convaincre','Convaincre avec des arguments'],['subj','Le subjonctif','Employer le subjonctif'],['verbe','Verbes précis','Remplacer faire, mettre et avoir'],['oral','Prendre la parole','Ouvrir et conclure un discours'],['remerc','Remercier','Remercier et féliciter avec style'],['repartie','La répartie','Répondre avec esprit'],['ecrit','Bien écrire','Écrire un message soigné'],['emotion','Les émotions','Nommer précisément une émotion'],['fautes','Les fautes courantes','Éviter les fautes courantes'],['soutenu','Les mots rares','Placer un mot rare avec justesse'],['rythme','Le rythme','Varier le rythme de mes phrases']];
