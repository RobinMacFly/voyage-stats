/* Onglet « Poissons » : sorties snorkeling / plongée et espèces vues.
   Données synchronisées avec le reste (dépôt privé) : « sortie-… » {type:'sortie',mode:'S'|'P',lieu,date,who:'robin'|'eleonore'|'both',note,sp:[ids],cree}
   et « poisson-… » {type:'poisson',nom} pour une espèce ajoutée à la main. Ne jamais changer les identifiants du catalogue.
   Photos : iNaturalist, licences Creative Commons seulement ; adresses gardées dans le téléphone, images mises en cache par sw.js. */
{
const A=window.STATS,{esc,put,del,of,ls,pl,BAR,SUMX,WHO}=A,$=i=>document.getElementById(i);
// id | nom | nom scientifique | famille | signe | forme | corps | queue | motifs
const RAW=`ocell|Poisson-clown à trois bandes (Nemo)|Amphiprion ocellaris|Clowns et demoiselles|Orange, 3 bandes blanches, toujours dans une anémone|oval|#f2801e|#f2801e|v#fff:20:36:52
clark|Poisson-clown de Clark|Amphiprion clarkii|Clowns et demoiselles|Sombre, bandes blanches, museau et nageoires jaune-orangé|oval|#2c2420|#f4d35e|f#f0a030:20;v#fff:25:42
skunk|Poisson-clown mouffette|Amphiprion akallopisos|Clowns et demoiselles|Rose-orangé, fine ligne blanche sur tout le dos|oval|#f0a27a|#f0a27a|h#fff:10
tomate|Poisson-clown à selle noire|Amphiprion ephippium|Clowns et demoiselles|Rouge-orangé, grosse tache noire à l'arrière, sans bande blanche chez l'adulte|oval|#e2512b|#e2512b|r#2b1a18:42
serg|Sergent-major (poisson-bagnard)|Abudefduf vaigiensis|Clowns et demoiselles|Rayures noires verticales, dos jaune, souvent en bancs|oval|#dfe9ec|#c5d2d6|t#f2d13c:14;v#22292c:18:28:38:48
chrom|Demoiselle bleu-vert|Chromis viridis|Clowns et demoiselles|Petite, bleu-vert clair, en nuage au-dessus des coraux branchus|oval|#7fd6cf|#7fd6cf|
citron|Demoiselle citron|Pomacentrus moluccensis|Clowns et demoiselles|Petite, entièrement jaune vif|oval|#f7d21e|#f7d21e|
domino|Demoiselle à trois taches (domino)|Dascyllus trimaculatus|Clowns et demoiselles|Noire, un point blanc sur le front et un de chaque côté|disk|#23262a|#23262a|o#fff:20,15:40,13
aruan|Demoiselle à queue blanche|Dascyllus aruanus|Clowns et demoiselles|Petite, blanche à 3 larges bandes noires, autour d'un corail|disk|#f5f6f4|#f5f6f4|v#1d2023:16:32:48
coll|Poisson-papillon à collier|Chaetodon collare|Papillons et anges|Brun-gris, bande blanche derrière l'œil, queue rouge ; souvent en couple|disk|#8a7a5c|#d2452d|f#33302c:22;v#fff:25
raton|Poisson-papillon raton laveur|Chaetodon lunula|Papillons et anges|Jaune, masque noir de raton laveur surmonté de blanc|disk|#f1c531|#f1c531|v#1f1f1f:18;v#fff:26
auriga|Poisson-papillon cocher|Chaetodon auriga|Papillons et anges|Blanc à chevrons gris, arrière jaune, filament sur la dorsale|disk|#f6f5ef|#f4c724|r#f4c724:44;v#1f1f1f:17
vagab|Poisson-papillon vagabond|Chaetodon vagabundus|Papillons et anges|Blanc à fines lignes croisées, barres noires sur l'œil et à l'arrière|disk|#f4f1e4|#f0c93c|v#1f1f1f:17:54;h#b9b6a8:16:24:32
pince|Poisson-pincette jaune|Forcipiger flavissimus|Papillons et anges|Jaune vif, très long museau fin, tête noire au-dessus|nose|#f8d021|#f8d021|f#2a2a2a:20
coche|Poisson-cocher commun|Heniochus acuminatus|Papillons et anges|Bandes noires et blanches, très long filament blanc sur le dos|banner|#fbfbf8|#f5cf2f|v#1e1e1e:24:44;r#f5cf2f:54
idole|Idole maure (zancle)|Zanclus cornutus|Papillons et anges|Noir, blanc, jaune ; long filament ; queue noire et museau pointu|banner|#f7e9a0|#1d1d1d|v#1d1d1d:22:48
emper|Poisson-ange empereur|Pomacanthus imperator|Papillons et anges|Rayures horizontales jaunes et bleues, masque foncé, queue jaune|disk|#3a5fb0|#f3b32a|h#f5d33c:13:19:25:31:37;v#1c2340:20
annul|Poisson-ange à anneau|Pomacanthus annularis|Papillons et anges|Brun doré, arcs bleu électrique, anneau bleu derrière la tête, queue blanche|disk|#b98232|#fff|h#3b8fe8:16:23:30
royal|Poisson-ange royal|Pygoplites diacanthus|Papillons et anges|Bandes verticales orange et blanches bordées de bleu, queue jaune|disk|#f19a27|#f7cf2c|v#e9f0ff:20:30:40:50
poudre|Chirurgien à poitrine blanche (poudré bleu)|Acanthurus leucosternon|Chirurgiens et nasons|Bleu ciel, tête noire, dorsale jaune, gorge blanche|oval|#4aa3e0|#e9f0f3|f#1d2530:21;t#f6d52b:12
ligne|Chirurgien zébré|Acanthurus lineatus|Chirurgiens et nasons|Lignes horizontales bleues et jaunes, ventre pâle ; vit dans les vagues, territorial|oval|#efb935|#5d6570|h#2f6fce:13:19:25:31
bagn|Chirurgien-bagnard|Acanthurus triostegus|Chirurgiens et nasons|Gris-vert pâle, fines rayures noires verticales, en bancs|oval|#cfd6bd|#cfd6bd|w#2a2a2a:17:27:37:47
nason|Nason à éperons orange|Naso elegans|Chirurgiens et nasons|Gris, lèvres et épines de la queue orange, dorsale jaune|oval|#7c8688|#e5e5df|t#f2c52e:12;r#ee7c22:54
licor|Nason à éperon (poisson-licorne)|Naso unicornis|Chirurgiens et nasons|Gris-olive, petite corne sur le front|unicorn|#8f9a86|#8f9a86|
lapin|Poisson-lapin à points orange|Siganus guttatus|Chirurgiens et nasons|Gris-bleu à points orange, tache jaune vers la queue|oval|#a9bcc4|#a9bcc4|d#e08a2e;o#f6d327:52,17
labre|Labre nettoyeur|Labroides dimidiatus|Labres et perroquets|Tout petit et fin, bleu clair avec une ligne noire ; nettoie les autres poissons|slim|#8fc9ee|#8fc9ee|h#16191d:25
girel|Girelle paon|Thalassoma lunare|Labres et perroquets|Verte, tête rose et bleue, queue jaune en croissant|long|#2fa487|#f5d835|f#c65b9a:22
napo|Napoléon|Cheilinus undulatus|Labres et perroquets|Énorme, bleu-vert, bosse sur le front, lèvres épaisses|hump|#3c8c8a|#3c8c8a|w#26625f:30:38:46
oisea|Labre-oiseau|Gomphosus caeruleus|Labres et perroquets|Long museau en bec courbé ; mâle bleu, femelle plus claire|nose|#2c5fb3|#2c9ab3|
ghobb|Perroquet à écailles jaunes|Scarus ghobban|Labres et perroquets|Femelle jaune à bandes bleues, mâle bleu-vert ; bec qui croque le corail|long|#eec14e|#eec14e|w#5aa5dd:22:32:42:52
sordi|Perroquet brûlé|Chlorurus sordidus|Labres et perroquets|Mâle vert et rose, bec bleu-vert ; femelle brune|long|#4fb39a|#3a92b8|s#e38fa6:30
bosse|Perroquet à bosse|Bolbometopon muricatum|Labres et perroquets|Très gros, gris-vert, bosse au front, en troupeau|hump|#7f9a8c|#7f9a8c|
titan|Baliste titan|Balistoides viridescens|Balistes et coffres|Très gros, jaune-vert sombre, « moustache » noire. Agressif près de son nid : s'éloigner sur le côté|trig|#8d8b4a|#c79a35|f#c9b65a:20
clown|Baliste-clown|Balistoides conspicillum|Balistes et coffres|Noir, gros ronds blancs sous le ventre, bouche jaune|trig|#1e2023|#e8dfb0|o#fff:24,33:34,35:44,34:54,30;f#f2b52c:14
ondul|Baliste strié|Balistapus undulatus|Balistes et coffres|Vert foncé, lignes orange obliques, queue orange|trig|#2c5a48|#f08a24|h#f08a24:14:20:26:32
picas|Baliste Picasso|Rhinecanthus aculeatus|Balistes et coffres|Beige, dessin abstrait, trait bleu et jaune à la bouche ; sable et eau peu profonde|trig|#e5d9bb|#d6c9a8|r#4a4036:46;h#e0a72c:28
niger|Baliste à dents rouges|Odonus niger|Balistes et coffres|Bleu-noir, queue en longue lyre, en grands bancs en pleine eau|trig|#2b4275|#4b74c4|
coffr|Poisson-coffre jaune|Ostracion cubicum|Balistes et coffres|Cube jaune à points noirs (jeune), plus bleuté adulte|box|#f5cd1f|#f5cd1f|d#1d1d1d
porc|Poisson porc-épic|Diodon hystrix|Balistes et coffres|Gros yeux, corps couvert d'épines couchées, points noirs|puff|#c9b184|#c9b184|d#4a3b28
ballo|Poisson-ballon à taches noires|Arothron nigropunctatus|Balistes et coffres|Tête de chien, gris ou jaune, points noirs épars|puff|#b9bcb4|#b9bcb4|d#22252a
canth|Canthigaster à selles|Canthigaster valentini|Balistes et coffres|Tout petit, blanc à points, 4 selles noires sur le dos, queue jaune|puff|#f1ead8|#f0c22e|v#2b2724:22:36:48
rouge|Mérou de corail (vieille de corail)|Cephalopholis miniata|Mérous, bancs et prédateurs|Rouge-orangé vif à petits points bleus|grou|#d9412a|#c93622|d#6fb9ff
paon|Mérou céleste (vieille cuisinière)|Cephalopholis argus|Mérous, bancs et prédateurs|Brun foncé, petits points bleus cernés, barres claires à l'arrière|grou|#4a3a33|#33292a|d#62a8ea;w#8d7a6d:44:52
anthi|Anthias à queue de lyre (barbier)|Pseudanthias squamipinnis|Mérous, bancs et prédateurs|Petit, orange (femelle) ou violacé (mâle), en nuage au bord du récif|oval|#f28a3c|#f28a3c|
kasmi|Vivaneau à lignes bleues|Lutjanus kasmira|Mérous, bancs et prédateurs|Jaune vif, 4 lignes bleues horizontales, en banc serré|long|#f5cb26|#f5cb26|h#3f93e6:18:22:26:30
gater|Gaterin rayé (diagramme oriental)|Plectorhinchus vittatus|Mérous, bancs et prédateurs|Rayures noires et blanches, nageoires jaunes à pois, grosses lèvres|long|#f4f2ea|#f2c92d|h#26241f:17:22:27:32
fusil|Fusilier à dos jaune|Caesio xanthonota|Mérous, bancs et prédateurs|Fuselé, bleu argenté, dos et queue jaunes, bancs rapides|slim|#7fb9e6|#f4cf2b|t#f4cf2b:22
solda|Poisson-soldat (marignan)|Myripristis sp.|Mérous, bancs et prédateurs|Rouge, très gros yeux noirs, sous les surplombs le jour|oval|#d6432f|#d6432f|
ecure|Poisson-écureuil à longue mâchoire|Sargocentron spiniferum|Mérous, bancs et prédateurs|Rouge, plus grand, longue épine sur la joue, sous les surplombs|grou|#d84a35|#eb8f52|w#f0a08e:28:38:48
rouge2|Rouget-barbet à tache noire|Parupeneus barberinus|Mérous, bancs et prédateurs|Deux barbillons sous la bouche, fouille le sable, ligne sombre et point noir|long|#f3ead8|#eadfc9|h#3a2f2a:20;o#3a2f2a:58,25
barra|Grand barracuda|Sphyraena barracuda|Mérous, bancs et prédateurs|Très long, argenté, mâchoire du bas en avant, souvent immobile|slim|#b9c6cc|#58666d|w#7e8f97:26:34:42:50
caran|Carangue bleue|Caranx melampygus|Mérous, bancs et prédateurs|Argent bleuté, petits points, nageoires bleu électrique, chasse vite|grou|#8fb3bd|#2b7fd0|d#2c4b63
plata|Platax (poule d'eau)|Platax teira|Mérous, bancs et prédateurs|Grand disque argenté et plat, curieux, en petits groupes|disk|#c8cfcf|#a7b0b0|w#4b5354:18:28
rasca|Rascasse volante (poisson-lion)|Pterois volitans / miles|Cachés et allongés|Rayures rouges et blanches, grandes nageoires en éventail. Épines venimeuses|lion|#a8402f|#d9a58f|v#f6e6da:18:26:34:42:50
scorp|Poisson-scorpion|Scorpaenopsis sp.|Cachés et allongés|Posé au fond, rougeâtre et couvert de lambeaux. Épines venimeuses|stone|#9c5545|#7d4438|d#d79a82
pierr|Poisson-pierre|Synanceia verrucosa|Cachés et allongés|Ressemble à un caillou, bouche vers le haut. Très venimeux : ne jamais poser le pied|stone|#7a7060|#645b4d|d#a79b83
javan|Murène géante|Gymnothorax javanicus|Cachés et allongés|Brune tachetée, très grosse, tête hors d'un trou, gueule ouverte|eel|#7b5f3c|#7b5f3c|d#33261a
leopa|Murène léopard|Gymnothorax favagineus|Cachés et allongés|Blanche à taches noires en nid d'abeille|eel|#f0ead9|#f0ead9|d#1f1d1b
tromp|Poisson-trompette|Aulostomus chinensis|Cachés et allongés|Long tube rigide, brun ou jaune, souvent à la verticale|pipe|#b98a4a|#d8b06d|
flute|Poisson-flûte|Fistularia commersonii|Cachés et allongés|Très long et fin, bleu-vert argenté, filament au bout de la queue|pipe|#9fc2bd|#6a9a95|
hippo|Hippocampe|Hippocampus sp.|Cachés et allongés|Petit, debout, accroché par la queue aux herbes ou coraux|horse|#d6a63a|#d6a63a|
point|Requin à pointes noires|Carcharhinus melanopterus|Requins et raies|Ailerons à bout noir très net, en eau peu profonde|shark|#9a9184|#9a9184|tip#1c1c1c
recif|Requin corail (aileron blanc du lagon)|Triaenodon obesus|Requins et raies|Bout de l'aileron blanc, fin, souvent posé au fond|shark|#7f888c|#7f888c|tip#fff
leop|Requin-léopard (requin-zèbre)|Stegostoma tigrinum|Requins et raies|Beige à points, queue très longue, posé sur le sable|shark|#d9c08c|#d9c08c|d#4d3b22
balei|Requin-baleine|Rhincodon typus|Requins et raies|Immense, points blancs en damier, large bouche à l'avant|shark|#47626f|#47626f|d#e8f0f2
pasti|Pastenague à points bleus|Taeniura lymma|Requins et raies|Petite raie jaune-brun à points bleu vif, sous les coraux. Dard venimeux|ray|#c29a4b|#c29a4b|d#2f86e8
aigle|Raie aigle|Aetobatus ocellatus|Requins et raies|Dos sombre à points blancs, museau en bec, longue queue|ray|#39454d|#39454d|d#f2f5f5
manta|Raie manta|Mobula sp.|Requins et raies|Très grande, deux cornes devant la bouche, ventre clair|ray|#2b3338|#2b3338|
verte|Tortue verte|Chelonia mydas|Tortues et autres|Tête ronde, bec lisse, broute les herbiers|turt|#7c8a4d|#a8a878|
imbri|Tortue imbriquée|Eretmochelys imbricata|Tortues et autres|Bec pointu de faucon, bord de carapace en dents de scie|turt|#a4662f|#c99d5c|
poulp|Poulpe|Octopus sp.|Tortues et autres|Change de couleur, yeux surélevés, au bord de son trou|octo|#b5705a|#b5705a|
seich|Seiche|Sepia sp.|Tortues et autres|Corps ovale bordé d'une nageoire qui ondule, flotte sur place|cutt|#b99a78|#dcc7a8|w#8a6c4e:34:42:50
nudi|Nudibranche|Nudibranchia|Tortues et autres|Petite limace très colorée, panache de branchies sur le dos|slug|#4a6fd0|#f5d033|h#f5d033:24
`;
const CAT=RAW.trim().split('\n').map(l=>l.split('|')).filter(a=>a[2]).map(a=>({id:a[0],nom:a[1],sci:a[2],g:a[3],signe:a[4],sh:a[5],c:a[6],t:a[7],p:a[8]||''}));
const GR=[...new Set(CAT.map(s=>s.g))],MINE='Ajoutés par nous';
/* Fiches DORIS (FFESSM, en français) : numéro de référence, lien permanent https://doris.ffessm.fr/ref/specie/<n°>.
   Espèce sans fiche DORIS rédigée : fiche iNaturalist. */
const DORIS=Object.fromEntries('clark 1931,skunk 2200,serg 2109,chrom 2372,domino 2208,aruan 1111,raton 1034,auriga 1041,vagab 1045,pince 2209,coche 2213,idole 2225,emper 768,royal 2283,poudre 2199,ligne 2176,bagn 1110,nason 2802,licor 2467,labre 2269,napo 975,oisea 3413,bosse 2258,titan 1334,clown 1335,ondul 1336,picas 2223,niger 2276,coffr 2245,porc 2379,ballo 1481,canth 402,rouge 2434,paon 2400,anthi 2221,kasmi 2216,gater 1307,ecure 1820,rouge2 3153,barra 2330,plata 833,rasca 835,pierr 564,javan 1564,leopa 1567,tromp 2201,flute 2450,point 2204,recif 1258,leop 950,balei 836,pasti 1000,aigle 4771,manta 786,verte 746,imbri 504'.split(',').map(x=>x.split(' ')));
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
/* ---------- dessins (tête à gauche) ---------- */
const E=(x,y,a,b)=>`M${x-a} ${y}a${a} ${b} 0 1 0 ${2*a} 0a${a} ${b} 0 1 0 ${-2*a} 0Z`;
const fork='M56 25L74 12Q68 25 74 38Z';
const S={
oval:[E(36,25,26,14),fork,'M26 12Q40 3 56 17ZM28 38Q40 47 54 34Z'],disk:[E(35,25,23,19),'M55 25L70 15V35Z','M30 7Q50 1 58 18ZM30 43Q50 49 58 32Z'],
banner:[E(35,27,22,17),'M54 27L69 18V36Z','M28 12Q40 -2 74 4Q50 4 46 15Z'],nose:['M3 27L16 22Q34 3 56 22V29Q36 46 16 30Z','M54 25L70 15V36Z','M30 10Q46 3 54 20Z'],
unicorn:[E(36,26,26,14)+'M13 20L3 13L20 15Z',fork,'M26 13Q42 5 56 19Z'],long:[E(36,25,29,11),'M62 25L76 14Q71 25 76 36Z','M22 15Q40 7 56 18ZM34 36Q46 41 56 31Z'],
slim:['M4 26Q20 17 44 19Q58 21 64 25Q56 31 44 32Q20 33 4 26Z','M62 25L77 15Q71 25 77 35Z','M38 19L46 12L50 20Z'],grou:['M6 27Q20 8 42 12Q56 15 62 23V29Q50 40 34 39Q16 38 6 27Z','M60 26L74 15V37Z','M24 12Q42 3 56 17Z'],
hump:['M6 28Q4 8 22 8Q46 8 62 23V29Q46 44 26 41Q8 38 6 28Z','M60 26L74 15V37Z','M30 9Q46 5 58 20Z'],trig:['M5 25Q24 4 44 10L60 22V29L44 41Q24 46 5 25Z','M58 25L74 13Q69 25 74 38Z','M40 10L56 5L58 20ZM40 41L56 46L58 30ZM26 9L30 1L34 9Z'],
box:['M10 14Q12 11 16 11H50Q55 12 55 17V35Q54 39 50 39H14Q9 38 9 32Z','M54 25L70 17V34Z',''],puff:[E(32,26,24,17),'M54 26L70 18V35Z','M44 12L54 8L53 18Z'],
lion:[E(36,27,24,10),'M58 27L74 18V37Z','M18 20L12 2L23 17L24 1L30 16L35 1L38 16L46 3L46 18ZM26 32L14 48L32 36L30 49L40 37L44 48L48 34Z'],stone:['M5 34Q8 20 18 19L22 12L28 17L34 10L40 17L48 14L60 27V36Q34 46 5 34Z','M58 30L72 24V39Z',''],
eel:['M4 18Q14 8 24 15Q34 24 44 20Q60 14 76 30Q60 28 48 33Q32 38 20 28Q12 24 4 22Z','',''],pipe:['M3 25L24 22H62L66 25L62 28H24Z','M64 25L77 19V31Z','M52 22L58 16L60 22Z'],
shark:['M3 25Q22 14 46 19L62 23V27Q40 34 18 31Z','M60 25L77 8L70 25L74 35Z','M32 17L40 4L45 19ZM28 31L36 43L40 31Z'],ray:['M6 25Q22 20 36 4Q46 14 52 25Q46 36 36 46Q22 30 6 25Z','M50 24L78 22V24L50 27Z',''],
turt:[E(42,25,20,14),'',E(14,25,9,6)+'M28 15Q14 0 12 6Q16 14 24 20ZM28 35Q14 50 12 44Q16 36 24 30ZM56 16L68 8L64 20ZM56 34L68 42L64 30Z'],octo:['M20 20Q20 4 38 4Q56 4 56 20Q56 30 66 42Q58 44 50 34Q50 44 44 47Q40 42 40 35Q36 44 28 47Q28 40 29 34Q20 44 11 42Q20 32 20 20Z','',''],
cutt:[E(44,25,26,12)+'M22 18L4 20L16 24L3 26L16 28L5 32L22 32Z','',E(44,25,29,16)],slug:['M5 34Q8 24 14 24L12 14L17 23L22 13L22 24Q48 18 74 36Q40 42 5 34Z','M54 24L50 10L57 18L62 8L62 19L70 14L64 28Z',''],
horse:['M28 14L14 18L15 22L29 22Q24 30 30 36Q36 42 34 46Q28 48 29 42L26 43Q26 50 34 49Q42 46 40 38Q50 24 42 12Q36 2 28 8Z','','M44 20L53 24L44 30Z'],
inc:[E(36,25,26,14),fork,'']};
let un=0;
function pic(s){const[b,t,f]=S[s.sh]||S.inc,c=s.c||'#8fa6ad',k='c'+(++un);let p='';
for(const m of(s.p||'').split(';')){const r=/^(tip|[vwhdfrtso])(#\w+)(?::(.*))?$/.exec(m);if(!r)continue;const a=(r[3]||'').split(':'),x=r[2],n=a.map(Number);
if(r[1]=='v'||r[1]=='w')p+=n.map(q=>`<path d="M${q} 0Q${q+4} 25 ${q} 50" stroke="${x}" stroke-width="${r[1]=='v'?5:2.2}" fill="none"/>`).join('');
if(r[1]=='h')p+=n.map(q=>`<path d="M0 ${q}Q40 ${q-3} 80 ${q}" stroke="${x}" stroke-width="2.4" fill="none"/>`).join('');
if(r[1]=='d')for(let i=0;i<40;i++)p+=`<circle cx="${9+(i%10)*6.6+(i/10&1)*3}" cy="${10+(i/10|0)*9}" r="1.5" fill="${x}"/>`;
if(r[1]=='f')p+=`<rect width="${n[0]}" height="50" fill="${x}"/>`;if(r[1]=='r')p+=`<rect x="${n[0]}" width="40" height="50" fill="${x}"/>`;
if(r[1]=='t')p+=`<rect width="80" height="${n[0]+5}" fill="${x}"/>`;if(r[1]=='s')p+=`<rect y="${n[0]}" width="80" height="30" fill="${x}"/>`;
if(r[1]=='o')p+=a.map(q=>{const[u,v]=q.split(',').map(Number);return`<circle cx="${u}" cy="${v}" r="3.6" fill="${x}"/>`}).join('');
if(r[1]=='tip')p+='';}
const tip=/tip(#\w+)/.exec(s.p||''),eye={banner:[20,24],nose:[19,24],ray:[14,25],turt:[10,23],octo:[32,15],cutt:[25,22],slug:null,horse:[29,14],shark:[12,23],eel:[10,17],pipe:[20,24],slim:[12,24],stone:[16,26],unicorn:[18,23]}[s.sh];
const ey=eye===null?'':(([u,v])=>`<circle cx="${u}" cy="${v}" r="2.7" fill="#fff" stroke="#1a2226" stroke-width=".5"/><circle cx="${u}" cy="${v}" r="1.5" fill="#12181b"/>`)(eye||[17,22]);
return`<svg class="po-d" viewBox="0 -1 80 52" aria-hidden="true"><defs><clipPath id="${k}"><path d="${b}"/></clipPath></defs><g stroke="#1a2c33" stroke-opacity=".45" stroke-width=".8" stroke-linejoin="round"><path d="${f}" fill="${s.sh=='cutt'||s.sh=='turt'||s.sh=='lion'?s.t:c}"/><path d="${t}" fill="${s.t||c}"/><path d="${b}" fill="${c}"/></g>${tip?`<path d="M37.5 8L40 4L42 9Z" fill="${tip[1]}"/>`:''}<g clip-path="url(#${k})">${p}<path d="M0 34Q40 46 80 34V52H0Z" fill="#0b2a33" opacity=".13"/></g>${ey}</svg>`}

/* ---------- photos ---------- */
let PH=ls.get('carnet-poissons-photos',{}),loading=false;
const sciQ=s=>s.sci.replace(/ sp\.$/,'').split(' / ')[0];
const sz=(u,n)=>u.replace(/\/(square|small|medium|large|original)\.(\w+)/,'/'+n+'.$2');
const OKP=/^https:\/\/(inaturalist-open-data\.s3\.amazonaws\.com|static\.inaturalist\.org)\//;
const wait=t=>new Promise(r=>setTimeout(r,t));
const inat=async q=>{const r=await fetch('https://api.inaturalist.org/v1/'+q);if(!r.ok)throw new Error('http'+r.status);return(await r.json()).results||[]};
/* le nom scientifique doit correspondre exactement : mieux vaut un dessin qu'une photo de la mauvaise espèce */
async function findPhoto(s){const q=sciQ(s),T=await inat('taxa?is_active=true&per_page=10&q='+encodeURIComponent(q)),k=norm(q);
 const t=T.find(x=>norm(x.name)===k)||(k.includes(' ')?T.find(x=>norm(x.matched_term||'')===k&&x.rank==='species'):null);if(!t)return{no:1};
 let p=t.default_photo;const good=p=>p&&p.license_code&&/^cc/.test(p.license_code)&&OKP.test(p.url||p.square_url||'');
 if(!good(p)){await wait(1100);const O=await inat('observations?quality_grade=research&order_by=votes&per_page=1&photo_license=cc0,cc-by,cc-by-nc,cc-by-sa,cc-by-nc-sa&taxon_id='+encodeURIComponent(t.id));p=((O[0]||{}).photos||[]).find(good)}
 return good(p)?{u:sz(p.url||p.square_url,'small'),a:String(p.attribution||''),n:+t.id}:{no:1}}
async function loadPhotos(){if(loading||!navigator.onLine)return;loading=true;const old=Date.now()-30*864e5;
 const seen=new Set(outs().flatMap(o=>o.sp||[])),L=CAT.filter(s=>{const p=PH[s.id];return!p||(p.no&&p.no<old)}).sort((a,b)=>seen.has(b.id)-seen.has(a.id));
 try{for(const s of L){if(!navigator.onLine||document.visibilityState!=='visible')break;const p=await findPhoto(s);if(p.no)p.no=Date.now();PH[s.id]=p;ls.set('carnet-poissons-photos',PH);
   if(p.u)document.querySelectorAll('[data-ph="'+s.id+'"]').forEach(e=>{e.outerHTML=img(s)});await wait(1100)}
  /* images gardées d'avance pour le hors ligne (le service worker les met en cache) */
  for(const s of CAT)if(PH[s.id]?.u&&navigator.onLine)await new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src=PH[s.id].u;setTimeout(r,8000)})}catch(_){}
 loading=false}
const img=s=>{const p=PH[s.id];return `<span class="po-i" data-ph="${esc(s.id)}">${pic(s)}${p&&p.u&&OKP.test(p.u)?`<img src="${esc(p.u)}" alt="" loading="lazy" decoding="async">`:''}</span>`};
document.addEventListener('error',e=>{if(e.target.matches?.('.po-i img,.po-big img'))e.target.remove()},true);
/* ---------- données ---------- */
const own=()=>of('poisson').map(r=>({id:r.id,nom:r.nom||'',sci:'',signe:'',g:MINE,sh:'inc'}));
const outs=()=>of('sortie').sort((a,b)=>String(b.date).localeCompare(String(a.date))||(b.cree||0)-(a.cree||0));
let D=null,grp='Tous',q='',mode='sorties';
const all=()=>{const o=own();return[...CAT,...o,...(D?.neufs||[]).filter(n=>!o.some(x=>x.id===n.id)).map(n=>({...n,sci:'',signe:'',g:MINE,sh:'inc'}))]};
const look=()=>{const m=new Map(all().map(s=>[s.id,s]));return i=>m.get(i)||{id:i,nom:'Espèce supprimée',sci:'',signe:'',g:MINE,sh:'inc'}};
const seenMap=()=>{const m=new Map();for(const o of outs().reverse())for(const i of o.sp||[])(m.get(i)||m.set(i,[]).get(i)).push(o);return m};
const fd=s=>{const[y,m,d]=String(s||'').split('-').map(Number);return y?new Date(y,m-1,d).toLocaleDateString('fr-FR',{day:'numeric',month:'short',year:'numeric'}):''};
const today=()=>{const d=new Date();return[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
const ML={S:'Snorkeling',P:'Plongée'},WL={...WHO,both:'Les deux'};
const short=n=>n.replace(/ \(.*/,'');
/* ---------- onglet ---------- */
function render(){const L=outs(),m=seenMap(),by=look(),S=L.filter(o=>o.mode!=='P').length,P=L.length-S;
 const top=[...m].sort((a,b)=>b[1].length-a[1].length)[0],rich=L.slice().sort((a,b)=>(b.sp||[]).length-(a.sp||[]).length)[0],last=[...m.keys()].pop();
 SUMX('sumPo','Espèces vues sous l\'eau',m.size,L.length?pl(L.length,'sortie'):'aucune sortie pour l\'instant',BAR([[S||.001,'#8ecae6'],[P||.001,'#e9c46a']])+`<div class="lg"><span><b style="background:#8ecae6"></b>Snorkeling ${S}</span><span><b style="background:#e9c46a"></b>Plongée ${P}</span></div>`,
  [[top?esc2(short(by(top[0]).nom)):'–',top?'le plus vu ('+top[1].length+'×)':'le plus vu'],[last?esc2(short(by(last).nom)):'–','dernière découverte'],[rich?(rich.sp||[]).length:'–',rich?'espèces, record à '+esc(rich.lieu||'?'):'record en une sortie']]);
 $('po-body').innerHTML=`<button type="button" class="pri po-new" data-po="new">Nouvelle sortie</button><nav class="tabs"><button type="button" data-pm="sorties" class="${mode==='sorties'?'on':''}">Sorties · ${L.length}</button><button type="button" data-pm="especes" class="${mode==='especes'?'on':''}">Espèces vues · ${m.size}</button></nav>`+
 (mode==='sorties'?(L.map(o=>{const sp=o.sp||[],nw=sp.filter(i=>m.get(i)[0].id===o.id).length;return `<button type="button" class="po-o" data-pout="${esc(o.id)}"><b>${esc(o.lieu||'Sans lieu')}</b><small>${ML[o.mode]||ML.S} · ${esc(fd(o.date))} · ${WL[o.who]||''}</small><span class="po-n">${pl(sp.length,'espèce')}${nw?' · '+nw+(nw>1?' nouvelles':' nouvelle'):''}</span>${sp.length?`<span class="po-s">${sp.slice(0,12).map(i=>img(by(i))).join('')}</span>`:''}</button>`}).join('')||'<div class="empty">Crée une sortie, puis coche ce que vous avez vu.</div>'):
  ([...m].sort((a,b)=>b[1].length-a[1].length||by(a[0]).nom.localeCompare(by(b[0]).nom,'fr')).map(([i,l])=>row(by(i),`<em>${l.length}×</em>`,`data-psp="${esc(i)}"`)).join('')||'<div class="empty">Aucune espèce cochée pour l\'instant.</div>'))}
const esc2=s=>s; /* SUMX échappe déjà la valeur */
const fiche=s=>DORIS[s.id]?'https://doris.ffessm.fr/ref/specie/'+DORIS[s.id]:!s.sci?'':PH[s.id]?.n?'https://www.inaturalist.org/taxa/'+(+PH[s.id].n)+'?locale=fr':'https://www.inaturalist.org/search?q='+encodeURIComponent(sciQ(s));
const row=(s,end,at)=>`<div class="po-r" role="button" tabindex="0" ${at}>${img(s)}<span><b>${esc(s.nom)}</b><small>${esc(s.signe)}</small></span><span class="po-e">${end}${fiche(s)?`<a class="po-f" target="_blank" rel="noopener" href="${esc(fiche(s))}" aria-label="Fiche : ${esc(s.nom)}">Fiche ›</a>`:''}</span></div>`;
/* ---------- saisie d'une sortie (plein écran) ---------- */
const ed=document.createElement('div');ed.className='po-ed';ed.id='po-ed';document.body.appendChild(ed);
const keep=()=>D?ls.set('carnet-sortie',D):localStorage.removeItem('carnet-sortie');
const seg=(k,o)=>`<div class="po-seg">${Object.entries(o).map(([v,l])=>`<button type="button" data-set="${k}:${v}" class="${D[k]===v?'on':''}">${l}</button>`).join('')}</div>`;
function open(d){D=d;grp='Tous';q='';const pls=d.old?[]:[...new Set(outs().map(o=>o.lieu).filter(Boolean))].slice(0,5);
 ed.innerHTML=`<div class="po-w"><div class="po-h"><button type="button" data-po="close">Annuler</button>${d.old?'<button type="button" data-po="del">Supprimer</button>':''}</div><h1>${d.old?'Modifier la sortie':'Nouvelle sortie'}</h1>
 <div id="po-m"></div><label>Lieu<input id="po-lieu" autocomplete="off" placeholder="Île, plage ou site" value="${esc(d.lieu)}"></label>${pls.length?`<div><p class="small" style="margin:0 0 4px">Reprendre un lieu déjà saisi</p><div class="chips">${pls.map(p=>`<button type="button" class="chip" data-place="${esc(p)}">${esc(p)}</button>`).join('')}</div></div>`:''}
 <label>Date<input id="po-date" type="date" value="${esc(d.date)}"></label><label>Note (facultatif)<input id="po-note" autocomplete="off" placeholder="Visibilité, profondeur, moment fort" value="${esc(d.note)}"></label>
 <h2>Espèces vues</h2><div class="po-sel" id="po-sel"></div><div class="po-find"><div class="art-q" style="margin:0 0 8px"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><input id="po-q" type="search" placeholder="Nom, couleur, rayures…" aria-label="Chercher une espèce" autocomplete="off" autocorrect="off" spellcheck="false"></div><div class="chips" id="po-g"></div></div><div id="po-list"></div></div>
 <div class="po-bar"><button type="button" class="pri" data-po="save" id="po-save"></button></div>`;
 segs();groups();list();sel();ed.classList.add('on');ed.scrollTop=0;document.documentElement.style.overflow='hidden';keep()}
function shut(){D=null;keep();ed.classList.remove('on');ed.innerHTML='';document.documentElement.style.overflow='';render();A.fit()}
function segs(){$('po-m').innerHTML=seg('mode',ML)+seg('who',WL)}
function groups(){$('po-g').innerHTML=['Tous',...(outs().length?['Déjà vues']:[]),...GR,...(all().some(s=>s.g===MINE)?[MINE]:[])].map(g=>`<button type="button" class="chip" data-g="${esc(g)}" aria-pressed="${g===grp}">${esc(g)}</button>`).join('')}
function sel(){const by=look();$('po-sel').innerHTML=D.sp.map(i=>`<button type="button" class="chip" data-off="${esc(i)}" aria-label="Retirer ${esc(by(i).nom)}">${esc(short(by(i).nom))} ×</button>`).join('');$('po-save').textContent='Enregistrer'+(D.sp.length?' ('+pl(D.sp.length,'espèce')+')':'')}
const hit=(s,w)=>{const h=norm([s.nom,s.sci,s.signe,s.g].join(' '));return w.every(x=>/^(ray|band|lign|zebr)/.test(x)?/ray|band|lign|zebr|barre/.test(h):h.includes(x.length>4?x.replace(/e?s$/,''):x))};
function list(){const w=norm(q).split(/\s+/).filter(Boolean),m=seenMap(),L=all().filter(s=>w.length?hit(s,w):grp==='Tous'||(grp==='Déjà vues'?m.has(s.id):s.g===grp));
 $('po-list').innerHTML=L.map(s=>row(s,'<span class="un-ck"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>',`data-tog="${esc(s.id)}" aria-pressed="${D.sp.includes(s.id)}"`)).join('')+(q.trim()?`<button type="button" class="po-add" data-po="add">Ajouter « ${esc(q.trim())} »</button>`:'<p class="small" style="padding:14px 0">Pas dans la liste ? Tape son nom ou une description dans la recherche pour l\'ajouter.</p>')}
function flip(i){D.sp=D.sp.includes(i)?D.sp.filter(x=>x!==i):[...D.sp,i];ed.querySelectorAll('[data-tog]').forEach(b=>{if(b.dataset.tog===i)b.setAttribute('aria-pressed',D.sp.includes(i))});sel();keep()}
ed.addEventListener('input',e=>{const k={'po-lieu':'lieu','po-date':'date','po-note':'note'}[e.target.id];if(k){D[k]=e.target.value;keep()}if(e.target.id==='po-q'){q=e.target.value;list()}});
ed.addEventListener('click',e=>{if(e.target.closest('a'))return;
 const ph=e.target.closest('[data-tog] .po-i');if(ph&&D){document.activeElement?.blur?.();return info(ph.closest('[data-tog]').dataset.tog)} // la photo ouvre la fiche, le reste de la ligne coche
 const b=e.target.closest('button,[data-tog]');if(!b||!D)return;const d=b.dataset;
 if(d.tog)return flip(d.tog);if(d.off)return flip(d.off);if(d.place){$('po-lieu').value=D.lieu=d.place;return keep()}
 if(d.set){const[k,v]=d.set.split(':');D[k]=v;segs();return keep()}
 if(d.g){grp=d.g;q='';$('po-q').value='';groups();return list()}
 if(d.po==='close')return shut();
 if(d.po==='add'){const n={id:'poisson-'+A.uid(),nom:q.trim()};D.neufs.push(n);D.sp.push(n.id);q='';$('po-q').value='';groups();list();sel();return keep()}
 if(d.po==='del'){if(!d.sure){d.sure=1;b.textContent='Confirmer la suppression';return}const id=D.id;D=null;shut();return del(id)}
 if(d.po==='save'){const x=D,v={type:'sortie',mode:x.mode,lieu:x.lieu.trim(),date:x.date||today(),who:x.who,note:x.note.trim(),sp:x.sp,cree:x.cree};const nn=x.neufs.filter(n=>x.sp.includes(n.id));ls.set('carnet-sortie-who',x.who);mode='sorties';
  for(const n of nn)put(n.id,{type:'poisson',nom:n.nom});put(x.id,v);shut();scrollTo(0,0)}});
/* ---------- fiche d'une espèce ---------- */
function info(i){const s=look()(i),p=PH[i]||{},l=(seenMap().get(i)||[]).slice().reverse(),dl=$('dlg');
 dl.innerHTML=`<h2>${esc(s.nom)}</h2><div class="po-big">${pic(s)}${p.u&&OKP.test(p.u)?`<img src="${esc(sz(p.u,'medium'))}" alt="Photo : ${esc(s.nom)}">`:''}</div>${p.u?`<p class="small">Photo : ${esc(p.a)}, iNaturalist</p>`:''}${s.sci?`<p class="small"><i>${esc(s.sci)}</i></p>`:''}${s.signe?`<p style="margin:0">${esc(s.signe)}</p>${p.u?`<div class="po-sk">${pic(s)}<span class="small">Dessin simplifié, pour retenir le signe</span></div>`:''}`:''}
 <p class="notice"><b>${l.length?'Vu '+l.length+' fois':'Pas encore noté'}</b>${l.length?'<br>':''}${l.map(o=>esc(o.lieu||'Sans lieu')+', '+esc(fd(o.date))).join('<br>')}</p>${s.sci?`<div class="art-go" style="grid-template-columns:${DORIS[i]&&p.n?'1fr 1fr':'1fr'}"><a target="_blank" rel="noopener" href="${esc(fiche(s))}">${DORIS[i]?'Fiche DORIS':'Fiche iNaturalist'}</a>${DORIS[i]&&p.n?`<a target="_blank" rel="noopener" href="https://www.inaturalist.org/taxa/${+p.n}?locale=fr">Plus de photos</a>`:''}</div>`:''}<div class="row"><button type="button" class="cancel">Fermer</button></div>`;
 dl.dataset.mode='poisson';dl.classList.remove('one');$('over').classList.add('show')}
$('po-body').addEventListener('click',e=>{if(e.target.closest('a'))return;const b=e.target.closest('button,[data-psp]');if(!b)return;const d=b.dataset;
 if(d.pm){mode=d.pm;return render()}if(d.psp)return info(d.psp);
 if(d.po==='new')return open({id:'sortie-'+A.uid(),old:false,mode:outs()[0]?.mode||'S',lieu:'',date:today(),who:ls.get('carnet-sortie-who',A.me()||'both'),note:'',sp:[],neufs:[],cree:Date.now()});
 if(d.pout){const o=outs().find(x=>x.id===d.pout);if(o)open({id:o.id,old:true,mode:o.mode||'S',lieu:o.lieu||'',date:o.date||'',who:o.who||'both',note:o.note||'',sp:[...(o.sp||[])],neufs:[],cree:o.cree||Date.now()})}});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches?.('.po-r')){e.preventDefault();e.target.click()}});
window.POISSONS={render,open:()=>!!D,show:loadPhotos,text:()=>{const by=look();return outs().map(o=>(ML[o.mode]||ML.S)+' à '+(o.lieu||'?')+', '+fd(o.date)+' ('+(WL[o.who]||'')+') : '+((o.sp||[]).map(i=>by(i).nom).join(', ')||'rien de coché')+(o.note?' ['+o.note+']':''))}};
render();A.fit();if(A.view()==='poissons')loadPhotos();window.addEventListener('online',()=>{if(A.view()==='poissons')loadPhotos()});
{const d=ls.get('carnet-sortie',null);if(d&&d.id&&Array.isArray(d.sp)&&Array.isArray(d.neufs))open(d)}
}
