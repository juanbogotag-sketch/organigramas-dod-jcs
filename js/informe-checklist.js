// informe-checklist.js — Generador genérico del informe de asistencia de un evento.
// Lo usa el botón "📊 Generar informe" de cada checklist (hipopotamo.html, checkin.html, ...).
// Toma los datos en vivo (invitados, checks, extras) y abre el informe en una ventana nueva,
// con los mismos gráficos y el mismo estilo del sitio (azul marino, dorado, franja tricolor).
// Uso: generarInformeChecklist({titulo, fecha, hora, lugar, invitados, checks, extras})

const GENERO_NOMBRES = {"adne":"M","age":"M","agot":"F","agoth":"F","ake":"M","aaron":"M","ase":"F","asgeir":"M","ashild":"F","aslaug":"F","asmund":"M","aste":"F","abdulhalim":"M","abdulhamid":"M","abdulkadir":"M","abdulkerim":"M","abdullatif":"M","abdulsamet":"M","abel":"M","abilia":"F","abilio":"M","acacio":"M","aalbjorg":"F","aalbjorn":"M","adam":"M","adan":"M","adel":"M","adela":"F","adelaide":"F","adele":"F","adelia":"F","adelio":"M","aderito":"M","adilia":"F","adrian":"M","adrienne":"F","adu":"M","agidius":"M","gir":"M","annchen":"F","anne":"F","sa":"F","var":"M","varr":"M","aferdita":"F","agata":"F","agnes":"F","agnieska":"F","agostina":"F","agota":"F","agustin":"M","agustina":"F","aida":"F","aili":"F","ailis":"F","aimee":"F","ainars":"M","aine":"F","aisa":"F","ajisa":"F","ajsa":"F","akgul":"F","al":"M","albina":"F","aleksejus":"M","ales":"M","alesa":"F","alevtina":"F","alex":"M","alexia":"F","alfred":"M","alicia":"F","alina":"F","alipio":"M","alise":"F","alison":"F","alix":"F","alize":"F","aljosa":"M","ally":"F","alois":"M","alona":"F","alvara":"F","alvaro":"M","alzbeta":"F","amalia":"F","ambrosio":"M","ame":"M","amelia":"F","amelie":"F","america":"F","americo":"M","amilcar":"M","amy":"F","an":"F","ana":"F","analia":"F","anastazia":"F","anbjrn":"M","anela":"F","anelija":"F","anelina":"F","anelka":"F","anelko":"M","anelo":"M","andi":"M","andras":"M","andre":"M","andreas":"M","andrej":"M","andrejus":"M","andres":"M","andy":"M","angel":"M","angela":"F","angelica":"F","angelico":"M","angeline":"F","angelique":"F","angelo":"M","anibal":"M","anita":"F","anke":"F","annaus":"M","annamaria":"F","annaros":"F","annarose":"F","annebarbel":"F","annedorte":"F","annekathe":"F","anneros":"F","anny":"F","antonia":"F","antonin":"M","antonina":"F","antonio":"M","anuska":"F","aodhan":"M","aranel":"M","arber":"M","arcade":"M","ardis":"F","argine":"F","arie":"M","ariette":"F","arinbjorn":"M","aris":"M","armenio":"M","arnbjorg":"F","arnbjorn":"M","arnor":"M","arnost":"M","arnosta":"F","arnostka":"F","arnruur":"F","aron":"M","arpad":"M","arsll":"M","arsene":"M","arsenio":"M","artis":"M","artur":"M","arturas":"M","arturs":"M","arzu":"F","asbjorg":"F","asbjrg":"F","asbjorn":"M","asbjrn":"M","asdrubal":"M","aslog":"F","asta":"F","astbjorg":"F","astbjorn":"M","asor":"M","astor":"M","atagun":"M","aena":"F","athanase":"M","aubjorg":"F","auna":"F","augustin":"M","aurea":"F","aurel":"M","aurelia":"F","aurelie":"F","aurelien":"M","aurelio":"M","ausra":"F","ausrele":"F","ausrine":"F","ausvidas":"M","ausvydas":"M","avgustin":"M","aybuke":"F","aygul":"F","aygun":"F","aysegul":"F","aytul":"F","bard":"M","babur":"M","barbel":"F","barbele":"F","barbl":"F","bring":"M","bagdagul":"F","baltazar":"M","bara":"F","barbara":"F","barbaro":"M","barisa":"M","barnabas":"M","barry":"M","bartholomaus":"M","bartolomaus":"M","basa":"M","basilio":"M","baudilio":"M","beata":"F","beatrice":"F","beatrix":"F","bebhinn":"F","bedriska":"F","begona":"F","begum":"F","behlul":"M","beluse":"F","benat":"M","benedict":"M","benedicte":"F","bengu":"F","bengul":"F","bengusu":"F","benhur":"F","benjamin":"M","bennie":"M","berenice":"F","bergljot":"F","bergor":"M","bergora":"F","bernardina":"F","besir":"M","betty":"F","betul":"F","beverley":"F","beverly":"F","bibiana":"F","bibine":"F","billy":"M","birgul":"F","bjarnor":"M","bjarnora":"F","bjorg":"F","bjrg":"F","bjorgolfur":"M","bjorgulfur":"M","bjorgvin":"M","bjork":"F","bjrk":"F","bjorn":"M","bjrn":"M","bjrnar":"M","bjort":"F","blagojce":"M","blagojco":"M","blaise":"M","blasko":"M","blaze":"M","bo":"M","bobby":"M","boi":"M","bovar":"M","borchert":"M","borge":"M","brge":"M","borje":"M","brje":"M","borjes":"M","borkur":"M","brre":"M","borries":"M","bohus":"M","bojco":"M","bonifacio":"M","bonne":"M","bonnie":"F","borbala":"F","borce":"M","borgor":"M","borivoj":"M","borromaus":"M","bosko":"M","bostjan":"M","bozana":"F","bozanka":"F","bozena":"F","bozidar":"M","bozidarka":"F","breandan":"M","brechtje":"F","brendan":"M","brennan":"M","bret":"M","brett":"M","brigida":"F","brigido":"M","bronislava":"F","brunhild":"F","brunhilde":"F","bulbul":"M","bulent":"M","bunyamin":"M","busra":"F","cacilia":"F","cacilie":"F","cazilia":"F","cazilie":"F","cai":"M","cait":"F","caitlin":"F","camelia":"F","camila":"F","camille":"F","candida":"F","candido":"M","caoimhin":"M","carmen":"F","caslav":"M","catalina":"F","catia":"F","cazir":"M","cecile":"F","cecilia":"F","cecilio":"M","cedo":"M","cedomil":"M","cedomila":"F","cedomir":"M","cedric":"M","cedrick":"M","celeste":"F","celestin":"M","celestine":"F","celia":"F","celina":"F","cemal":"M","cenek":"M","cesar":"M","cese":"F","ceslav":"M","ceslava":"F","ceslavas":"M","ceslovas":"M","cestmir":"M","charlene":"F","charly":"M","chloe":"F","chris":"M","christel":"F","christian":"M","christl":"F","crt":"M","crtomir":"M","cilia":"F","cintia":"F","ciriaco":"M","ciril":"M","clare":"F","clair":"M","clarita":"F","claude":"M","claudia":"F","claudie":"F","claudio":"M","clelia":"F","clemencia":"F","clement":"M","clementine":"F","cleo":"F","colman":"M","connie":"F","constancia":"F","coralia":"F","corne":"M","cornell":"M","cuneyt":"M","custodia":"F","custodio":"M","cy":"M","dai":"M","dagbjort":"F","dagmara":"F","dagny":"F","daithi":"M","daley":"M","dalia":"F","damian":"M","dan":"M","dana":"F","danes":"M","daniel":"M","daniela":"F","daniella":"F","danielle":"F","danny":"M","danusa":"F","danuse":"F","danuska":"F","danuta":"F","daphne":"F","daria":"F","dario":"M","daron":"M","darryl":"M","dasa":"F","dasena":"F","david":"M","davy":"M","deanne":"F","dearbhail":"F","debi":"F","debora":"F","deborah":"F","decia":"F","decio":"M","dee":"F","delaney":"F","delio":"M","demetria":"F","enan":"M","enana":"F","eni":"F","enita":"F","deolinda":"F","dervis":"M","desa":"F","desi":"F","desiderio":"M","desiree":"F","dezso":"M","diana":"F","diann":"F","diarmaid":"M","didio":"M","dilia":"F","dilja":"F","dimce":"M","dimco":"M","dimso":"M","dionisia":"F","dionisio":"M","oka":"F","oko":"M","ore":"M","orije":"M","uka":"F","ulijana":"F","ulka":"F","ura":"F","urica":"F","uro":"M","do":"M","dogg":"F","dolf":"M","dondu":"F","done":"F","donus":"F","dorte":"F","dorthe":"F","dolores":"F","domenic":"M","domicele":"F","dominic":"M","don":"M","donat":"M","donco":"M","donny":"M","dora":"F","dorian":"M","dorothe":"F","dorothea":"F","dorothee":"F","dragisa":"M","drahusa":"F","drasko":"M","dre":"M","drew":"M","drofn":"F","dundar":"M","dunya":"F","durdane":"F","duriye":"F","dusan":"M","dusanka":"F","dusica":"F","duska":"F","dusko":"M","duwayne":"M","dylan":"M","dzevdet":"M","dziugas":"M","eamonn":"M","eddie":"M","edgard":"M","edi":"M","edite":"F","evald":"M","evar":"M","efigenia":"F","efrain":"M","egidio":"M","egils":"M","egle":"F","eguskine":"F","eguzkine":"F","eilis":"F","einars":"M","elaine":"F","elbjrg":"F","elcin":"M","eldbjrg":"F","eldbjrn":"M","elen":"F","eleonora":"F","eleonore":"F","eleuteria":"F","eleuterio":"M","elfrida":"F","elias":"M","elidia":"F","elin":"F","elina":"F","elinbjorg":"F","elinora":"F","elio":"M","elis":"M","elisa":"F","elisabet":"F","eliska":"F","elke":"F","ellen":"F","elly":"F","eloi":"M","eloisa":"F","elpidio":"M","else":"F","elske":"F","elvira":"F","elzbieta":"F","emerson":"M","emidio":"M","emilia":"F","emilian":"M","emilija":"F","emilio":"M","emoke":"F","engracia":"F","eniko":"F","enio":"M","enna":"F","epifanio":"M","ercument":"M","ergun":"M","erika":"F","erin":"F","erminia":"F","ernestina":"F","erno":"M","ervin":"M","esbjorn":"M","esef":"M","esref":"M","esengul":"F","esme":"F","esmee":"F","esra":"F","estefania":"F","eugene":"M","eugenia":"F","eugenio":"M","eulalia":"F","eusebio":"M","eustache":"M","eva":"F","eve":"F","evelyn":"F","eybjorg":"F","eylul":"F","eyor":"M","eyora":"F","eyup":"M","eyvor":"F","eyyup":"M","fabia":"F","fadl":"M","fanica":"F","fanny":"F","fatima":"F","fazl":"M","fea":"M","federica":"F","federico":"M","felicia":"F","felicien":"M","felicio":"M","felix":"M","fidelia":"F","filomena":"F","finn":"M","finnbjorg":"F","finnbjorn":"M","fiona":"F","fionn":"M","fjolnir":"M","flavia":"F","flavio":"M","fleur":"F","flora":"F","florencia":"F","florian":"M","fonn":"F","fokke":"M","folke":"M","franze":"F","franzi":"F","franciska":"F","frantisek":"M","frantiska":"F","frauke":"F","fre":"M","freddy":"M","frederic":"M","frederick":"M","frederique":"F","fribjorg":"F","fribjorn":"M","frijofur":"M","frior":"M","friedel":"M","friedjorg":"M","frydis":"F","fugen":"F","fulop":"M","fusun":"F","gabriel":"M","gabrielle":"F","gaby":"F","gael":"M","gaetan":"M","galina":"F","garbine":"F","gari":"M","gaspar":"M","gasper":"M","ge":"M","geirruur":"F","geke":"F","gencay":"M","genevieve":"F","genoveva":"F","george":"M","georgina":"F","gerald":"M","geraldine":"F","gerard":"M","gerardine":"F","geraud":"M","gerdi":"F","gergo":"M","germaine":"F","german":"M","gerrit":"M","gertruda":"F","gertrude":"F","gerty":"F","gervasio":"M","gery":"M","gezim":"M","gjran":"M","glen":"M","glenn":"M","glisa":"M","gloria":"F","glynis":"F","gocke":"M","gokalp":"M","gokay":"M","gokben":"F","gokberk":"M","gokcan":"M","goke":"M","goker":"M","gokhan":"M","gokhun":"M","gokmen":"M","goko":"M","goksan":"M","goksel":"M","goksu":"F","gokten":"M","gokturk":"M","goktug":"M","gonke":"M","gontje":"F","gonul":"F","gopf":"M","goran":"M","gran":"M","gorel":"F","gril":"F","gorkem":"M","gosta":"M","gsta":"M","gote":"M","gotha":"F","gothe":"M","gotz":"M","gozde":"F","goranco":"M","gose":"M","gre":"F","gregorio":"M","gregory":"M","greta":"F","guadalupe":"F","guclu":"M","gubjorg":"F","gudbjrg":"F","gubjorn":"M","gubjort":"F","gulin":"F","gul":"F","gulan":"F","gulay":"F","gulbahar":"F","gulbeyaz":"F","gulcan":"F","gulce":"F","gulcihan":"F","gulcin":"F","guldal":"F","guldane":"F","gulden":"F","guldeniz":"F","gulderen":"F","gulen":"F","gulendam":"F","gulender":"F","gulengul":"F","guler":"F","guleser":"F","gulfem":"F","gulfer":"F","gulfidan":"F","gulgun":"F","gulhan":"F","gulhanim":"F","gulhatun":"F","gulistan":"F","guliz":"F","gulizar":"F","guller":"F","gullu":"F","gulluzar":"F","gulnaz":"F","gulnur":"F","gulperi":"F","gulriz":"F","gulsah":"F","gulsen":"F","gulser":"F","gulseren":"F","gulseven":"F","gulsevim":"F","gulsin":"F","gulsina":"F","gulsu":"F","gulsum":"F","gulsun":"F","gultekin":"M","gulten":"F","gulumser":"F","gulusen":"F","gulustan":"F","guluzar":"F","gunce":"F","gunduz":"M","gunes":"M","guney":"M","gungor":"M","gunhan":"M","gunnur":"F","gunsel":"F","gunseli":"F","gunter":"M","gunther":"M","guray":"M","gurbuz":"M","gurcu":"F","gurel":"M","gurhan":"M","gurkan":"M","gurman":"M","gurol":"M","gursel":"M","gursoy":"M","guven":"M","guvenc":"M","guzide":"F","guzin":"F","gunnbjrg":"F","gunnbjorn":"M","gunnor":"M","gunnora":"F","gunnorunn":"F","gunnvor":"F","gustaf":"M","gustav":"M","gwenael":"M","gwenaelle":"F","gyongyi":"F","gyongyver":"F","gyorgy":"M","gyorgyi":"F","gyozo":"M","hakan":"M","hakon":"M","harek":"M","havar":"M","havard":"M","hafor":"M","halfdan":"M","hallbjorg":"F","hallbjorn":"M","han":"M","hanicka":"F","hanne":"F","hannsjorg":"M","hannsjurgen":"M","hanny":"F","hansgunter":"M","hansgunther":"M","hansjorg":"M","hansjorn":"M","hansjurg":"M","hansjurgen":"M","harriette":"F","hasa":"M","hasema":"F","hasim":"M","hayat":"M","hayden":"M","haydn":"M","hector":"M","heibjort":"F","heike":"F","heinzjorg":"M","heinzjurgen":"M","helen":"F","helena":"F","helene":"F","helge":"M","helina":"F","helio":"M","helja":"F","hella":"F","helle":"F","heloise":"F","hennie":"F","henny":"F","henriet":"F","henriette":"F","heraclio":"M","herbjrn":"M","herdis":"F","hermina":"F","herminia":"F","herminio":"M","hervor":"F","hester":"F","hilaria":"F","hilario":"M","hilbjrg":"F","hilde":"F","hilkaa":"F","hipolito":"M","hisam":"M","hjalmar":"M","hjordis":"F","hjrdis":"F","hjorleifur":"M","hjortur":"M","hjorvar":"M","hlover":"M","hodd":"F","hogni":"M","horur":"M","horn":"F","hoskuldur":"M","horacio":"M","hortensia":"F","hortensio":"M","hronn":"F","hudaye":"F","hudayi":"M","hulya":"F","humeyra":"F","huner":"F","hunkar":"M","hurrem":"F","hurriyet":"F","husamettin":"M","huseyin":"M","husne":"F","husniye":"F","husnu":"M","husnuye":"F","husrev":"M","hunter":"M","hvonn":"F","ia":"F","ibrahim":"M","ibricim":"M","ida":"F","idalia":"F","idris":"M","ignac":"M","igorce":"M","ihsan":"M","ilce":"M","ildiko":"F","ilham":"M","ilidio":"M","ilke":"F","ilkin":"M","ilsebarbel":"F","ilyas":"M","imke":"F","immanuel":"M","ina":"F","inaki":"M","inara":"F","ines":"F","ingebjrg":"F","ingegard":"F","ingibjorg":"F","ingibjorn":"M","ingrida":"F","ingor":"M","inguna":"F","inigo":"M","inocencia":"F","inocencio":"M","iona":"F","ionas":"M","ionut":"M","iren":"F","irena":"F","irenaus":"M","irene":"F","irfan":"M","irina":"F","iris":"F","isabella":"F","isaias":"M","isak":"M","isidor":"M","iskender":"M","islam":"M","ismail":"M","ismet":"M","ismigul":"F","iva":"F","ivan":"M","ivancica":"F","ivanco":"M","ivar":"M","jacky":"M","jade":"F","james":"M","jakobina":"F","jaksa":"M","janina":"F","janko":"M","janny":"F","janusas":"M","jarka":"F","jaromir":"M","jarruur":"F","jaruska":"F","jeane":"F","jelena":"F","jenicka":"F","jenneke":"F","jenny":"F","jeno":"M","jeppe":"M","jeremias":"M","jeremie":"M","jeremy":"M","jerome":"M","jeronimo":"M","jerry":"M","jesse":"M","jessi":"F","jessie":"F","jesus":"M","jette":"F","jevgenija":"F","jevgenijs":"M","jimmie":"M","jindriska":"F","jirina":"F","joann":"F","joe":"M","jokull":"M","joel":"M","joelle":"F","joran":"M","jran":"M","jordis":"F","jorg":"M","jrg":"M","jorgen":"M","jrgen":"M","jorgfried":"M","jrgine":"F","jork":"M","jorn":"M","jrn":"M","jorundur":"M","joey":"M","johann":"M","johanna":"F","johanne":"F","johannes":"M","johnnie":"M","jolynn":"F","jon":"M","jona":"F","jonas":"M","jonbjorg":"F","jonbjorn":"M","jordanco":"M","jorunn":"F","jos":"M","josko":"M","jost":"M","josee":"F","josef":"M","josefina":"F","josep":"M","josephine":"F","josue":"M","jovisa":"M","joyce":"F","jozef":"M","jozefa":"F","juchem":"M","jude":"M","judite":"F","julide":"F","jurdine":"F","jurendine":"F","jurg":"M","jurgen":"M","jurina":"F","jurine":"F","jurino":"M","jurinus":"M","jurn":"M","jurren":"M","jurrine":"F","julia":"F","julian":"M","juliana":"F","julianna":"F","juliette":"F","julija":"F","julio":"M","julius":"M","junius":"M","jurgis":"M","jurrien":"M","kare":"M","karstin":"F","kart":"F","katchen":"F","kate":"F","kathchen":"F","kathe":"F","kathi":"F","kathy":"F","katli":"F","katlin":"F","kamal":"M","karel":"M","karitas":"F","karlgunter":"M","karly":"F","karolina":"F","katarina":"F","katerina":"F","katjusa":"F","katrin":"F","katrina":"F","kazimir":"M","keely":"F","kelli":"F","kellie":"F","kelly":"F","kerri":"F","kimberley":"F","kirti":"F","kitty":"F","klare":"F","klari":"F","klary":"F","klara":"F","klaine":"F","klausjurgen":"M","kobi":"M","koce":"M","koksal":"M","kolbjrn":"M","konstantin":"M","kornel":"M","kornelia":"F","kornelija":"F","kresimir":"M","kreso":"M","krisjanis":"M","kristbjorg":"F","kristbjorn":"M","kristel":"F","kristian":"M","kristiana":"F","kristin":"F","kristina":"F","kristine":"F","kristjan":"M","kristof":"M","kristofer":"M","kristor":"M","krystof":"M","kubra":"F","kudret":"M","kulle":"F","kulli":"F","kullike":"F","kulliki":"F","kursad":"M","kursat":"M","kveta":"F","kvetoslav":"M","kvetoslava":"F","kvetuse":"F","kyosti":"M","laetitia":"F","laimute":"F","lakstute":"F","lara":"F","laurel":"F","laurentiu":"M","laurie":"F","laury":"F","laverne":"F","lavinia":"F","lazar":"M","lazarina":"F","lea":"F","leandra":"F","leane":"F","leann":"F","leanne":"F","lena":"F","leo":"M","leocadia":"F","leocadio":"M","leon":"M","leona":"F","leonard":"M","leoncia":"F","leonia":"F","leonida":"M","leonie":"F","leonor":"F","leonore":"F","leontina":"F","leontine":"F","leopold":"M","leopoldina":"F","leopoldine":"F","leos":"M","leroy":"M","leta":"F","leticia":"F","letitia":"F","lia":"F","liana":"F","liborio":"M","libusa":"F","libuse":"F","licinia":"F","licinio":"M","lidia":"F","lien":"F","ligia":"F","lilia":"F","lilly":"F","lin":"F","lina":"F","linnea":"F","lisa":"F","lisbet":"F","liuda":"F","livia":"F","livio":"M","ljubisa":"M","ljupce":"M","ljupco":"M","lorene":"F","lovisa":"F","luan":"M","luana":"F","luann":"F","luba":"F","lubba":"F","lubbe":"M","lubbert":"M","lubbine":"F","lubbo":"M","lubertus":"M","lubkea":"F","lubomir":"M","lubomira":"F","lubor":"M","lubos":"M","luce":"F","luci":"F","lucia":"F","lucian":"M","lucidio":"M","lucien":"M","lucienne":"F","lucija":"F","lucilio":"M","lucio":"M","luckea":"F","lucretia":"F","ludecke":"M","luder":"M","ludmila":"F","ludo":"M","ludvik":"M","luer":"M","lukea":"F","lukko":"M","luko":"M","lumko":"M","lupko":"M","luppo":"M","lur":"M","lurro":"M","lutfi":"M","lutfiye":"F","lutfu":"M","lutken":"M","luur":"M","luis":"M","luisa":"F","lukas":"M","lukosas":"M","luksa":"M","lumir":"M","lupe":"F","luther":"M","lydia":"F","malfrid":"F","manika":"F","mans":"M","marten":"M","mae":"F","mael":"M","manetta":"F","marit":"F","mart":"M","marta":"F","martha":"F","magdalena":"F","maggy":"F","magnora":"F","magnus":"M","magny":"F","mai":"F","maike":"F","maire":"F","malvina":"F","mani":"M","manoel":"M","mara":"F","maras":"M","marcia":"F","marcio":"M","mare":"F","margareta":"F","margret":"F","maria":"F","marianna":"F","marie":"F","mariel":"F","mariella":"F","marielle":"F","mariet":"F","mariette":"F","marijana":"F","marilene":"F","marino":"M","mario":"M","marion":"F","marius":"M","marjanco":"M","mark":"M","markus":"M","marlene":"F","marlyn":"F","maros":"M","martin":"M","martins":"M","marton":"M","marusa":"F","maruse":"F","maryann":"F","maryjo":"F","masa":"F","mateusas":"M","mathaus":"M","matias":"M","matthaus":"M","matthias":"M","mattie":"F","matus":"M","mauricia":"F","mauricio":"M","max":"M","maximo":"M","mckenzie":"F","mecislavas":"M","mecislovas":"M","mecys":"M","medard":"M","mefkure":"F","meike":"F","melania":"F","melanie":"F","melinda":"F","meline":"F","melisa":"F","melissa":"F","melodie":"F","merry":"F","mette":"F","mevlude":"F","mevlut":"M","mevluthan":"M","micah":"M","micha":"M","michael":"M","micheal":"M","mico":"M","mickael":"M","mikulas":"M","milasin":"M","milco":"M","milos":"M","miluse":"F","miluska":"F","mise":"M","misic":"M","misko":"M","miso":"M","mjoll":"F","mlaan":"M","morur":"M","moise":"M","moises":"M","momcilo":"M","monica":"F","monika":"F","mose":"M","muberra":"F","mucahit":"M","mucella":"F","mufit":"M","muge":"F","mujdat":"M","mujde":"F","mujgan":"F","mukremin":"M","mukrime":"F","mulkiye":"F","mumin":"M","mumtaz":"M","munevver":"F","munir":"M","munire":"F","munur":"M","mursude":"F","muruvvet":"F","murvet":"F","muserref":"F","muslum":"M","muyesser":"F","muzeyyen":"F","muriel":"F","musan":"M","my":"F","nada":"F","naa":"F","nadezda":"F","nan":"F","napoleon":"M","nat":"M","natalia":"F","natalie":"F","natalija":"F","natalio":"M","natalja":"F","natasa":"F","nebojsa":"M","neada":"F","neeljka":"F","neeljko":"M","neelka":"F","neelko":"M","neib":"M","neo":"M","neel":"F","nele":"F","nelia":"F","nell":"F","neset":"M","nessa":"F","nice":"M","nick":"M","nicolas":"M","nicolo":"M","niels":"M","nikki":"F","nikolce":"M","niksa":"M","nilgul":"F","nilgun":"F","nilufer":"F","nina":"F","nirgul":"F","nita":"F","njorur":"M","nokkvi":"M","noel":"M","noelia":"F","noelle":"F","noemi":"F","noemia":"F","nora":"F","nuket":"F","nur":"F","nurdagul":"F","nurgul":"F","nuria":"F","nusa":"F","octavia":"F","octavio":"M","oddbjorg":"F","oddny":"F","oddrun":"F","odhran":"M","odilia":"F","odon":"M","ogmundur":"M","ogn":"F","istein":"M","oivind":"M","ivind":"M","jvind":"M","okkes":"M","olver":"M","olvir":"M","omer":"M","omercan":"M","onder":"M","oner":"M","onundur":"M","orjan":"M","rjan":"M","orlygur":"M","orn":"M","orne":"F","ornolfur":"M","rnulf":"M","orvar":"M","osp":"F","ossur":"M","osten":"M","oyku":"F","ystein":"M","yvind":"M","yvor":"F","ozay":"M","ozcan":"M","ozdal":"M","ozdemir":"M","ozden":"F","ozen":"M","ozer":"M","ozge":"F","ozgen":"F","ozgenur":"F","ozgu":"M","ozgul":"F","ozgun":"M","ozgur":"M","ozhan":"M","ozkan":"M","ozlem":"F","ozmen":"M","oznur":"F","ozturk":"M","ofelia":"F","ognjanco":"M","ogun":"M","oisin":"M","oldriska":"F","olga":"F","oli":"M","olimpia":"F","olimpio":"M","olive":"F","olivia":"F","olivio":"M","olli":"M","olwen":"F","omar":"M","ondrej":"M","one":"F","ophelia":"F","ora":"F","oran":"M","ordanco":"M","ormar":"M","orri":"M","oscar":"M","oskar":"M","otilia":"F","otilio":"M","ottar":"M","ottilia":"F","otto":"M","pal":"M","paivi":"F","paivikki":"F","paivio":"M","palvi":"F","par":"M","pance":"M","pasko":"M","patricia":"F","patricio":"M","patrocinia":"F","patrocinio":"M","paule":"F","paulina":"F","pavels":"M","pavlina":"F","penelope":"F","perisa":"M","perpetua":"F","perry":"M","peta":"F","peter":"M","petrina":"F","pietje":"F","placido":"M","plinio":"M","polina":"F","polivio":"M","polly":"F","poppaus":"M","porfirio":"M","pranciska":"F","pranciskus":"M","prosper":"M","prospero":"M","prudencia":"F","rachele":"F","radisa":"M","radomir":"M","rados":"M","rato":"M","rafael":"M","rahel":"F","raman":"M","ramon":"M","ramus":"M","randi":"F","raphael":"M","rasid":"M","rasida":"F","raul":"M","regina":"F","reginald":"M","regine":"F","regis":"M","rejane":"F","remigio":"M","remy":"M","renald":"M","renata":"F","renate":"F","rene":"M","renee":"F","rense":"M","resad":"M","resat":"M","rezso":"M","ricardas":"M","ricards":"M","richard":"M","rieke":"F","riette":"F","rike":"F","riona":"F","robby":"M","rober":"M","robert":"M","rognvaldur":"M","rnnaug":"F","ros":"F","roschen":"F","rosel":"F","rosi":"F","rosli":"F","rosly":"F","rosy":"F","rotger":"M","rottger":"M","rogelia":"F","roger":"M","rogerio":"M","roman":"M","romans":"M","romeo":"M","ronan":"M","ronny":"M","rosa":"F","rosalia":"F","rosalind":"F","rosaria":"F","rosbjorg":"F","roza":"F","rozalia":"F","rozana":"F","ruaidhri":"M","ruairi":"M","ruben":"M","rudiger":"M","rumeysa":"F","runno":"M","rustem":"M","rustu":"M","rutger":"M","ruveyda":"F","ruya":"F","runa":"F","runar":"M","rut":"F","ruta":"F","ruza":"F","ruzena":"F","ryan":"M","saban":"M","sberg":"M","sabine":"F","sbjorg":"F","sbjorn":"M","sacir":"M","sade":"F","sdis":"F","smundur":"M","sr":"M","sros":"F","srun":"F","sor":"M","sunn":"F","svald":"M","svaldur":"M","svar":"M","salbjorg":"F","salome":"F","salomon":"M","salvor":"F","sam":"M","samuel":"M","sandie":"F","sanja":"F","sanne":"F","sara":"F","sari":"F","sarka":"F","sarlota":"F","sarmite":"F","sarunas":"M","sasko":"M","saso":"M","saule":"F","sefcet":"M","sefik":"M","sefika":"F","sefkija":"M","sefkije":"F","sefko":"M","seina":"F","semsa":"F","semso":"M","semsudin":"M","serif":"M","serifa":"F","seval":"F","sevala":"F","sime":"M","simun":"M","spela":"F","spelca":"F","spiro":"M","stefa":"F","stefan":"M","stefania":"F","stefanija":"F","stefica":"F","stefka":"F","stepan":"M","stepanka":"F","sucro":"M","sukrija":"M","szeir":"M","seamus":"M","sean":"M","sebastian":"M","sebastien":"M","sebnem":"F","selvije":"F","sengul":"F","senol":"M","senturk":"M","serafina":"F","sergio":"M","seringul":"F","sertorio":"M","severin":"M","severine":"F","sevinc":"F","sezgin":"M","shelley":"F","shelly":"F","shirley":"F","sid":"M","sidonia":"F","siebe":"M","sigbjorn":"M","sigbjrn":"M","sigrun":"F","sigor":"M","sigora":"F","sigruur":"F","sigurbjorg":"F","sigurbjorn":"M","siguror":"M","sigurora":"F","silveria":"F","silverio":"M","silvio":"M","simeon":"M","simon":"M","simplicio":"M","sinelija":"F","sinisa":"M","sivia":"F","sjofn":"F","skringur":"M","skender":"M","skjoldur":"M","slaan":"M","slaana":"F","slavco":"M","slavisa":"M","slavka":"F","slavomir":"M","snbjorg":"F","snbjorn":"M","sndis":"F","snfriur":"F","snr":"M","snor":"M","snvar":"M","snvarr":"M","snezana":"F","sohnke":"M","soke":"M","solvi":"M","slvi":"F","soncke":"M","sonke":"M","sonmez":"M","sontke":"M","soren":"M","sren":"M","ss":"F","sofia":"F","sofus":"M","solbjorg":"F","solbjrg":"F","solbjort":"F","solveig":"F","sona":"F","songul":"F","sonia":"F","sra":"M","sran":"M","srecko":"M","sreco":"M","srsan":"M","stale":"M","stanco":"M","stanica":"F","stanisa":"M","stanislava":"F","stasimir":"M","stefana":"F","steinor":"M","steinora":"F","steinvor":"F","stelio":"M","stephan":"M","stephanie":"F","stevce":"M","stevco":"M","stigbjorn":"M","stojance":"M","stojce":"M","storm":"M","strasko":"M","styrbjorn":"M","su":"F","suheda":"F","suhel":"M","suheyl":"M","suheyla":"F","sukran":"F","sukriye":"F","sukru":"M","suleyman":"M","sumer":"M","sumeyra":"F","sumeyya":"F","sumeyye":"F","sunje":"F","sunke":"M","sunko":"M","suntje":"F","suntke":"M","sureyya":"F","surmeli":"F","suncana":"F","suncica":"F","susanna":"F","svatoslav":"M","svanbjorg":"F","svanbjorn":"M","svanor":"M","sveinbjorg":"F","sveinbjorn":"M","sveinor":"M","svetla":"F","svetlana":"F","svetluse":"F","sylvia":"F","synnove":"F","synnve":"F","synve":"F","tadeas":"M","tadeusas":"M","take":"M","talis":"M","tamara":"F","tamas":"M","tan":"M","tana":"F","tania":"F","tarcisio":"M","tasko":"M","tatana":"F","tatjana":"F","engill":"M","teodora":"F","teofilo":"M","terese":"F","terezia":"F","terezija":"F","terry":"M","teso":"M","eyr":"M","thaddaus":"M","theo":"M","theodor":"M","theodora":"F","therese":"F","thie":"M","oll":"F","or":"M","oranna":"F","orarinn":"M","orbergur":"M","orbjorg":"F","thorbjrg":"F","orbjorn":"M","thorbjorn":"M","thorbjrn":"M","ordis":"F","orur":"M","orey":"F","orfinnur":"M","orfriur":"F","orgeir":"M","orgerur":"F","orgils":"M","orgrimur":"M","orgunnur":"F","orhalla":"F","orhallur":"M","orheiur":"F","orhildur":"F","orir":"M","orkatla":"F","orkell":"M","orlakur":"M","orlaug":"F","orleif":"F","orleifur":"M","orlindur":"M","ormour":"M","ormundur":"M","orny":"F","oroddur":"M","orolfur":"M","orsteina":"F","orsteinn":"M","orstina":"F","orunn":"F","orvaldur":"M","orvarur":"M","orveig":"F","rainn":"M","randur":"M","rostur":"M","ruur":"F","uriur":"F","yri":"F","tiberio":"M","tiburcio":"M","tiffany":"F","tilly":"F","timoteo":"M","tita":"F","tjade":"M","tjasa":"F","tjebbe":"M","tjorvi":"M","tobea":"F","tonjes":"M","tonna":"F","tonnies":"M","tonno":"M","tons":"M","tomas":"M","tomce":"M","tommie":"M","tommy":"M","tonci":"M","tonni":"M","tonny":"M","tony":"M","torbjrg":"F","torbjorn":"M","torbjrn":"M","tovjasas":"M","trajce":"M","trajco":"M","trientje":"F","tristan":"M","tulay":"F","tulbeyda":"F","tulin":"F","tulun":"F","tumay":"M","tumer":"M","tunde":"F","turkay":"M","turker":"M","tulio":"M","ular":"M","ulari":"M","ulevi":"M","ulker":"F","ulku":"F","ullar":"M","ulle":"F","ulo":"M","ulviye":"F","umit":"M","umitcan":"M","ummiye":"F","ummu":"F","ummugulsum":"F","ummuhan":"F","umran":"F","unal":"M","unsal":"M","unver":"M","unzile":"F","uzeyir":"M","ugljesa":"M","uk":"M","uke":"M","ulla":"F","una":"F","undine":"F","unnor":"M","uros":"M","ursa":"F","urska":"F","ursula":"F","ursule":"F","vaclava":"F","vainamo":"M","vaino":"M","vardi":"M","valbjorg":"F","valbjorn":"M","valentin":"M","valentina":"F","valeria":"F","valerie":"F","valerija":"F","valerijs":"M","valerio":"M","valor":"M","van":"M","vanco":"M","vasko":"M","velia":"F","venancia":"F","venancio":"M","venceslav":"M","venceslava":"F","venuse":"F","vera":"F","verity":"F","veronica":"F","veronique":"F","veroslava":"F","veruska":"F","viaceslavas":"M","victor":"M","vigdis":"F","viggo":"M","viktoria":"F","vilem":"M","vilhelmina":"F","vilous":"M","virgilia":"F","virgilio":"M","virginia":"F","viseslava":"F","visnja":"F","visnjica":"F","vitalijs":"M","vitorio":"M","viveka":"F","vivienne":"F","vjaceslavs":"M","vjatseslav":"M","vladimir":"M","vladimira":"F","vlastimir":"M","voggur":"M","volundur":"M","vojtech":"M","vojteska":"F","vuceta":"F","vucina":"F","vukasin":"M","warner":"M","wessel":"M","will":"M","willi":"M","willy":"M","winnie":"F","wolfgunter":"M","wubbe":"M","wubbina":"F","wubbine":"F","wubbo":"M","wubke":"F","wubkea":"F","yael":"F","yannick":"M","yoni":"M","yrjo":"M","yuksel":"M","yurdagul":"F","zazilia":"F","zazilie":"F","zana":"F","zanas":"M","zaneta":"F","zanna":"F","zbysek":"M","zdenek":"M","zdenka":"F","zelimir":"M","zelmira":"F","zinaida":"F","ziva":"F","zlatuse":"F","zoe":"F","zohre":"F","zofia":"F","zoje":"F","zubeyda":"F","zubeyde":"F","zuhre":"F","zuhriye":"F","zuhtu":"M","zuleyha":"F","zulfiye":"F","zulfu":"M","zulkuf":"M","zumrut":"F","zusi":"F","zurine":"F","miguel":"M","maryam":"F","jarrett":"M","jaylene":"F","chase":"M","liz":"F","jonathan":"M","sandra":"F","adriana":"F","pamela":"F","jessica":"F","juan":"M","beatriz":"F","diego":"M","silvia":"F","anamaria":"F","cristina":"F","christine":"F","william":"M","petter":"M","heather":"F","leesa":"F","fredrik":"M","carlos":"M","paris":"M","cristian":"M","pablo":"M","tamia":"F","naoya":"M","stuart":"M","tanny":"F","charles":"M","katherine":"F","burcu":"F","mitchell":"M","naomi":"F","aria":"F","laura":"F","martina":"F","kirsty":"F","juanita":"F","jason":"M","dennis":"M","isabel":"F","marco":"M","jack":"M","conor":"M","sedat":"M","miriam":"F","paul":"M","liza":"F","glenny":"F","fabiola":"F","patrick":"M","victoria":"F","manuela":"F","milena":"F","carolina":"F","betsy":"F","ximena":"F","steve":"M","luz":"F","jeanne":"F","jillian":"F","eric":"M","liam":"M","maja":"F","petar":"M","emily":"F","hanna":"F","nestor":"M","santiago":"M","felipe":"M","lowe":"M","paula":"F","nancy":"F","megan":"F","alejandra":"F","tamar":"F","zaruhi":"F","pierre":"M","costanza":"F","konrad":"M","yara":"F","philip":"M","ingrid":"F","gabriele":"F","emma":"F","alexa":"F"};

const NAVY = '#0a1d38', TEAL = '#1d5c63', GOLD = '#d4a017', GREY = '#b9b2a4', BG = '#faf8f4';

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function normTxt(s) {
  return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

// Suplemento de nombres comunes ES/EN que el diccionario grande no trae.
const GENERO_EXTRA = {};
('adelita norma ruby karen sydney abigail adriana alicia ana antonella antonia aria aubrey ava avery beatriz camila carmen carolina catalina claudia concepcion courtney cristina daniela dawn debbie dolores eleanor elena elizabeth ella emily emma encarnacion evelyn fernanda francisca gabriela gianna hannah harper isabel isabella jill josefa kele kristen laura layla lily lucia luciana lucile luisa luna manuela maria mariana marta martina mercedes mia mila monica natalia nora nuria olivia patricia paula penelope pilar rachel raegan raquel riley rosa rosario sandra sara scarlett silvia sofia sophia teresa valentina victoria zoey').split(' ').forEach(n => { GENERO_EXTRA[n] = 'F'; });
('adriano darren maxwell bill paulo mauricio osvaldo fabricio nelson guido thiago aaron adam adrian alan alberto alejandro alexander alfonso alvaro andres andrew angel anthony antonio ariel austin benjamin billy bobby brandon brian bruce bryan carl carlos charles chris christian christophe christopher clarence craig cuauhtemoc curtis dale daniel danny david dennis diego donald douglas dylan earl eduardo edward edy efren enrique eric erik ernest ethan felipe fernando francisco frank franklin gabriel gary george gerald gerson gianfranco gregory harold henry ignacio ivan jack jacob james jason javier jeffrey jeremy jerry jesse jimmy joaquin joel john johnny jonathan jordan jorge jose joseph joshua juan julian justin keith kenneth kevin kyle larry leonard luc luis manuel mario mark martin matthew michael miguel mike nathan neyder nicholas nielsen noah oscar pablo patrick paul pedro philip phillip rafael ralph ramon randall raul ricardo richard robert roberto rodney roger ronald ruben russell ryan salvador samuel santiago scott sean sergio shawn stanley stephen steven terry thomas timothy tobias todd tony tyler varun vicente victor walter william zachary').split(' ').forEach(n => { GENERO_EXTRA[n] = 'M'; });

// El nombre en la checklist puede venir con prefijo o rango delante
// («Mr. Keith Madigan», «Captain ...», «Amb. ...»): el prefijo manda
// (Mr./Sr. = hombre, Ms./Mrs./Sra. = mujer) y los rangos/títulos se
// saltan para buscar el primer nombre en el diccionario.
const PREFIJO_GENERO = { mr: 'hombres', sr: 'hombres', senor: 'hombres', don: 'hombres',
  ms: 'mujeres', mrs: 'mujeres', miss: 'mujeres', sra: 'mujeres', srta: 'mujeres',
  senora: 'mujeres', senorita: 'mujeres', dona: 'mujeres' };
const TITULOS_NOMBRE = new Set(('dr doctor amb ambassador embajador embajadora captain capitan ' +
  'lieutenant teniente commander comandante major mayor general colonel coronel rear vice ' +
  'brigadier commodore comodoro admiral almirante sergeant sargento corporal cabo private ' +
  'soldado specialist especialista officer oficial chief jefe inspector detective agent agente ' +
  'reverend reverendo hon judge juez prof professor profesor profesora father padre sister hermana').split(' '));
function generoDe(nombre) {
  if (nombre && typeof nombre === 'object') {
    const sex = String(nombre.sex || nombre.sexo || '').trim().toUpperCase();
    if (sex === 'F') return 'mujeres';
    if (sex === 'M') return 'hombres';
    const pre = normTxt(nombre.pre || nombre.prefix || '').replace(/[^a-z ]/g, ' ').trim();
    if (PREFIJO_GENERO[pre]) return PREFIJO_GENERO[pre];
    nombre = nombre.n || nombre.nombre || '';
  }
  const toks = normTxt(nombre).replace(/[^a-z ]/g, ' ').split(/\s+/).filter(Boolean);
  if (['staffer', 'staff', 'asistente', 'ayudante', 'acompanante'].includes(toks[0])) return 'sin_determinar';
  if (toks.includes('embajadora') || toks.includes('ministra')) return 'mujeres';
  if (toks.includes('embajador') || toks.includes('ministro')) return 'hombres';
  if (!toks.length) return 'sin_determinar';
  if (PREFIJO_GENERO[toks[0]]) return PREFIJO_GENERO[toks[0]];
  let i = 0;
  while (i < toks.length && TITULOS_NOMBRE.has(toks[i])) i++;
  // Saltar iniciales sueltas («J. Smith» -> buscar el siguiente token).
  while (i < toks.length && toks[i].length === 1) i++;
  if (i >= toks.length) return 'sin_determinar';
  const g = GENERO_EXTRA[toks[i]] || GENERO_NOMBRES[toks[i]];
  return g === 'M' ? 'hombres' : g === 'F' ? 'mujeres' : 'sin_determinar';
}
function normOrg(o) {
  let s = normTxt(o).replace(/\s+/g, ' ');
  if (!s || ['n/a', 'n-a', 'na', 'none', '.', 'n/a.', 'sin organizacion', 'no organization'].includes(s)) return 'Sin organización';
  if (['au', 'american university', 'american university washington college of law', 'auwcl',
       'auwcl ll.m. trade law and intl business candidate', 'au alumni', 'au washington college of law',
       'american university museum'].includes(s)) return 'American University';
  if (['oea', 'oas', 'organization of american states (oas)'].includes(s)) return 'OEA / OAS';
  if (['iadb', 'idb'].includes(s)) return 'BID / IADB';
  if (s.indexOf('georgetown') === 0) return 'Georgetown University';
  return s.replace(/\b\w/g, c => c.toUpperCase());
}
function horaFmt(t) {
  const d = new Date(t); let h = d.getHours(), m = String(d.getMinutes()).padStart(2, '0');
  const ap = h >= 12 ? 'p. m.' : 'a. m.'; h = h % 12 || 12;
  return h + ':' + m + ' ' + ap;
}
function horaCorta(t) {
  const d = new Date(t);
  return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
}

function hbar(label, val, maxv, color, txt) {
  // Ancho en % del riel, no en px fijos: con 640 px fijos, en ventanas donde
  // el riel mide menos las barras altas se recortaban todas al mismo largo
  // (ONDCP 7 y State 5 se veían iguales).
  const w = maxv && val ? Math.max(3, Math.round(val / maxv * 100)) : 0;
  return '<div class="fila"><div class="et">' + esc(label) + '</div>'
    + '<div class="barra"><div class="relleno" style="width:' + w + '%;background:' + color + '"></div></div>'
    + '<div class="num">' + esc(txt) + '</div></div>';
}
// Etiquetas del eje de horas: cada 30 min (cada 3 intervalos). Si el último
// intervalo queda a solo 1 de la última etiqueta (p. ej. 13:00 y 13:10), se
// salta la penúltima y se muestra la última, para que no se solapen
// («13:00:10») y la última hora sí se vea.
function etiquetaEje(i, n) {
  if (n <= 6) return true;
  if (i === n - 1) return true;
  if (i % 3 !== 0) return false;
  if ((n - 1) % 3 === 1 && i === n - 2) return false;
  return true;
}
function svgBars(data, peakI) {
  const w = 720, h = 200, n = data.length, bw = w / n, maxv = Math.max.apply(null, data.map(d => d[1]));
  // Las barras solo llegan hasta h-24: la más alta deja sitio arriba para su
  // cantidad (antes llegaba a y=0 y la etiqueta quedaba fuera del SVG).
  const tope = h - 24;
  let out = '<svg viewBox="0 0 ' + w + ' ' + (h + 28) + '" class="svg">';
  data.forEach((d, i) => {
    const bh = maxv ? Math.round(d[1] / maxv * tope) : 0, x = Math.round(i * bw + 6), y = h - bh;
    const col = i === peakI ? GOLD : NAVY;
    out += '<rect x="' + x + '" y="' + y + '" width="' + Math.round(bw - 12) + '" height="' + bh + '" rx="4" fill="' + col + '"/>';
    out += '<text x="' + Math.round(x + (bw - 12) / 2) + '" y="' + (y - 6) + '" class="v" text-anchor="middle">' + d[1] + '</text>';
    if (etiquetaEje(i, n)) {
      const anchor = i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle';
      out += '<text x="' + Math.round(x + (bw - 12) / 2) + '" y="' + (h + 18) + '" class="e" text-anchor="' + anchor + '">' + d[0] + '</text>';
    }
  });
  return out + '</svg>';
}
function svgLine(labels, vals) {
  const w = 720, h = 200, n = vals.length, maxv = Math.max.apply(null, vals);
  const pad = 24, span = w - pad * 2, step = n > 1 ? span / (n - 1) : 0;
  // La curva solo llega hasta y=24: el punto más alto deja sitio arriba para
  // su cantidad (antes llegaba a y=0 y la etiqueta quedaba fuera del SVG,
  // por eso solo se veía el 62).
  const tope = 24, alto = h - tope;
  // Cantidades: se rotula cada cambio de valor; con muchos puntos se rotula
  // uno de cada 3 cambios para que no se solapen.
  const pasoV = n > 30 ? 3 : 1;
  let pts = '', dots = '', labs = '', vt = '';
  vals.forEach((v, i) => {
    const x = Math.round(pad + i * step), y = maxv ? Math.round(tope + (1 - v / maxv) * alto) : h;
    pts += (i ? ' ' : '') + x + ',' + y;
    dots += '<circle cx="' + x + '" cy="' + y + '" r="4" fill="' + NAVY + '"/>';
    if (i === 0 || i === n - 1 || (v !== vals[i - 1] && i % pasoV === 0)) {
      const anchorV = i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle';
      vt += '<text x="' + x + '" y="' + (y - 10) + '" class="v" text-anchor="' + anchorV + '">' + v + '</text>';
    }
    if (etiquetaEje(i, n)) {
      const anchor = i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle';
      labs += '<text x="' + x + '" y="' + (h + 18) + '" class="e" text-anchor="' + anchor + '">' + labels[i] + '</text>';
    }
  });
  return '<svg viewBox="0 0 ' + w + ' ' + (h + 28) + '" class="svg"><polyline points="' + pts
    + '" fill="none" stroke="' + NAVY + '" stroke-width="3" stroke-linejoin="round"/>' + dots + vt + labs + '</svg>';
}
function svgPie(partes) {
  // partes: [[etiqueta, valor, color], ...]. Torta con % dentro de cada
  // porción (si cabe) y leyenda a la derecha con cantidad y %.
  const total = partes.reduce((a, p) => a + p[1], 0);
  if (!total) return '';
  const cx = 110, cy = 110, r = 95;
  let ang = -Math.PI / 2, out = '';
  partes.forEach(p => {
    if (!p[1]) return;
    if (p[1] === total) {
      out += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + p[2] + '"/>';
      out += '<text x="' + cx + '" y="' + (cy + 5) + '" class="vp" text-anchor="middle">100%</text>';
      return;
    }
    const a0 = ang, a1 = ang + p[1] / total * Math.PI * 2;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const grande = (a1 - a0) > Math.PI ? 1 : 0;
    out += '<path d="M' + cx + ',' + cy + ' L' + x0.toFixed(1) + ',' + y0.toFixed(1)
      + ' A' + r + ',' + r + ' 0 ' + grande + ' 1 ' + x1.toFixed(1) + ',' + y1.toFixed(1) + ' Z" fill="' + p[2] + '"/>';
    if (a1 - a0 >= 0.63) {
      const am = (a0 + a1) / 2, lx = cx + r * 0.62 * Math.cos(am), ly = cy + r * 0.62 * Math.sin(am);
      out += '<text x="' + lx.toFixed(1) + '" y="' + (ly + 5).toFixed(1) + '" class="vp" text-anchor="middle">' + Math.round(p[1] / total * 100) + '%</text>';
    }
    ang = a1;
  });
  let leg = '';
  partes.forEach(p => {
    leg += '<div class="leg"><span class="sw" style="background:' + p[2] + '"></span><span class="lt">' + esc(p[0]) + '</span><b>' + p[1] + ' · ' + Math.round(p[1] / total * 100) + '%</b></div>';
  });
  return '<div class="torta"><svg viewBox="0 0 220 220" class="svgTorta">' + out + '</svg><div class="leyenda">' + leg + '</div></div>';
}
function mostrarAvisoInforme(msg) {
  let t = document.getElementById('avisoInforme');
  if (!t) {
    t = document.createElement('div');
    t.id = 'avisoInforme';
    t.style.cssText = 'position:fixed;left:50%;top:16px;transform:translateX(-50%);background:#0a1d38;color:#fff;font:600 14px Montserrat,Arial,sans-serif;padding:12px 18px;border-radius:10px;box-shadow:0 4px 16px rgba(0,0,0,.3);z-index:9999;max-width:92vw;text-align:center';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  clearTimeout(t._tm);
  t._tm = setTimeout(() => { if (t.parentNode) t.parentNode.removeChild(t); }, 7000);
}

function generarInformeChecklist(opts) {
  const invitados = opts.invitados || [], checks = opts.checks || {}, extras = opts.extras || {};
  const porId = {}; invitados.forEach(g => { porId[g.id] = g; });
  const idsLlegaron = invitados.filter(g => checks[g.id]).map(g => g.id);
  const total = invitados.length, llegaron = idsLlegaron.length, faltaron = total - llegaron;
  const extrasArr = Object.keys(extras).map(k => extras[k]).sort((a, b) => (a.t || 0) - (b.t || 0));
  const extrasNombre = extrasArr.filter(e => (e.n || '').trim() && (e.n || '').trim() !== '1');
  const extrasSinNombre = extrasArr.length - extrasNombre.length;
  const identificados = llegaron + extrasNombre.length;
  const pct = total ? Math.round(llegaron / total * 100) : 0;

  // Género de los que llegaron (por primer nombre; lo que no se puede determinar se dice).
  const gen = { mujeres: 0, hombres: 0, sin_determinar: 0 };
  idsLlegaron.forEach(id => { gen[generoDe(porId[id])]++; });
  extrasNombre.forEach(e => { gen[generoDe(e)]++; });
  const genLista = { mujeres: 0, hombres: 0, sin_determinar: 0 };
  invitados.forEach(g => { genLista[generoDe(g)]++; });

  // Línea de tiempo: llegadas por cada 10 minutos + acumulado.
  const tiempos = idsLlegaron.map(id => checks[id].t).sort((a, b) => a - b);
  let buckets = [], cum = [], picoI = -1, picoV = 0;
  if (tiempos.length) {
    const d0 = new Date(tiempos[0]); d0.setMinutes(Math.floor(d0.getMinutes() / 10) * 10, 0, 0);
    const d1 = new Date(tiempos[tiempos.length - 1]); d1.setMinutes(Math.ceil(d1.getMinutes() / 10) * 10, 0, 0);
    for (let t = d0.getTime(); t <= d1.getTime(); t += 600000) {
      const lab = horaCorta(t);
      const c = tiempos.filter(x => x >= t && x < t + 600000).length;
      buckets.push([lab, c]);
      cum.push((cum.length ? cum[cum.length - 1] : 0) + c);
      if (c > picoV) { picoV = c; picoI = buckets.length - 1; }
    }
  }
  const primera = tiempos.length ? horaFmt(tiempos[0]) : '—';
  const ultima = tiempos.length ? horaFmt(tiempos[tiempos.length - 1]) : '—';
  let por19 = 0;
  if (tiempos.length) {
    const lim = new Date(tiempos[0]); lim.setHours(19, 0, 0, 0);
    por19 = tiempos.filter(x => x < lim.getTime()).length;
  }

  // Organizaciones (agrupadas por nombre equivalente).
  const orgs = {};
  idsLlegaron.forEach(id => { const o = normOrg(porId[id].o); orgs[o] = (orgs[o] || 0) + 1; });
  const orgsTop = Object.keys(orgs).map(o => [o, orgs[o]]).sort((a, b) => b[1] - a[1]).slice(0, 10);
  const orgsUna = Object.keys(orgs).filter(o => orgs[o] === 1).length;
  const orgsLista = {};
  invitados.forEach(g => { orgsLista[normOrg(g.o)] = true; });
  const orgsSinNadie = Object.keys(orgsLista).filter(o => !orgs[o]).length;

  const ahora = new Date();
  const fechaGen = ahora.toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' })
    + ' a las ' + horaFmt(ahora.getTime());

  const css = '<style>*{box-sizing:border-box}body{margin:0;font-family:Montserrat,Arial,sans-serif;background:' + BG + ';color:#1c1a17}'
    + '.tricolor{height:7px;background:linear-gradient(to right,#FCD116 0 50%,#003893 50% 75%,#CE1126 75% 100%)}'
    + 'header{background:' + NAVY + ';color:#fff;padding:26px 22px 22px}header h1{margin:0;font-size:26px;font-weight:800}'
    + 'header p{margin:6px 0 0;opacity:.85;font-size:14px}.wrap{max-width:860px;margin:0 auto;padding:20px 16px 40px}'
    + '.tarjetas{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:18px 0}@media(max-width:640px){.tarjetas{grid-template-columns:repeat(2,1fr)}}'
    + '.t{background:#fff;border:1px solid #ddd6c9;border-radius:14px;padding:16px;text-align:center}'
    + '.t b{display:block;font-size:30px;color:' + NAVY + '}.t span{font-size:12px;color:#6b675f}.t.oro b{color:' + GOLD + '}'
    + 'h2{color:' + NAVY + ';font-size:18px;margin:28px 0 6px}.nota{color:#6b675f;font-size:13px;margin:0 0 10px}'
    + '.card{background:#fff;border:1px solid #ddd6c9;border-radius:14px;padding:18px;margin:10px 0}'
    + '.fila{display:flex;align-items:center;gap:10px;margin:9px 0;width:100%}.et{width:250px;flex:0 1 250px;min-width:0;font-size:13px;text-align:right;overflow-wrap:anywhere}'
    + '.barra{flex:1 1 auto;min-width:0;width:100%;background:#eee9df;border-radius:6px;height:22px;overflow:hidden}.relleno{height:100%;border-radius:6px}'
    + '.num{width:64px;flex:none;font-weight:600;font-size:14px}.svg{display:block;width:100%;max-width:100%;height:auto}.svg .v{font-size:12px;font-weight:600;fill:' + NAVY + '}'
    + '.svg .e{font-size:11px;fill:#6b675f}ul{margin:6px 0;padding-left:20px;font-size:14px}li{margin:4px 0}'
    + 'footer{color:#6b675f;font-size:12px;border-top:1px solid #ddd6c9;margin-top:30px;padding-top:12px;line-height:1.6}'
    + '.destacado{font-size:15px;line-height:1.6}.destacado b{color:' + NAVY + '}'
    + '.torta{display:flex;align-items:center;gap:20px;flex-wrap:wrap;justify-content:center}'
    + '.svgTorta{width:220px;height:220px;flex:none}'
    + '.svgTorta .vp{font-size:14px;font-weight:700;fill:#fff;paint-order:stroke;stroke:' + NAVY + ';stroke-width:3px}'
    + '.leyenda{display:flex;flex-direction:column;gap:10px;min-width:220px}'
    + '.leg{display:flex;align-items:center;gap:8px;font-size:14px}'
    + '.leg .sw{width:16px;height:16px;border-radius:4px;flex:none}'
    + '.leg .lt{flex:1}.leg b{color:' + NAVY + '}'
    + '.btnPdf{position:fixed;right:16px;bottom:16px;z-index:50;background:' + NAVY + ';color:#fff;border:0;border-radius:999px;padding:13px 20px;font:700 14px Montserrat,Arial,sans-serif;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.3)}'
    + '@media(max-width:640px){.wrap{padding:16px 12px 36px}.card{padding:14px}.fila{display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-areas:"et num" "barra barra";gap:6px 10px;margin:14px 0}.et{grid-area:et;width:auto;flex:none;text-align:left;font-weight:600}.barra{grid-area:barra;width:100%;height:24px}.num{grid-area:num;width:auto;text-align:right}.torta{flex-direction:column;gap:14px}.svgTorta{width:min(220px,80vw);height:auto}.leyenda{width:100%;min-width:0}}'
    + '@media print{.no-print{display:none!important}body{background:#fff}}</style>';

  let html = '<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
    + '<title>Informe de asistencia — ' + esc(opts.titulo) + '</title>'
    + '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
    + '<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;800&display=swap" rel="stylesheet">'
    + css + '</head><body><div class="tricolor"></div>'
    + '<button class="btnPdf no-print" onclick="window.print()" title="Abre el diálogo de imprimir: elige «Guardar como PDF» como destino">Descargar como PDF</button>'
    + '<header><h1>' + esc(opts.titulo) + '</h1><p>Informe de asistencia · ' + esc(opts.fecha || '') + (opts.hora ? ' · ' + esc(opts.hora) : '') + (opts.lugar ? ' · ' + esc(opts.lugar) : '') + '</p></header>'
    + '<div class="wrap"><p class="nota">Datos tomados de la checklist en vivo el ' + esc(fechaGen) + '.</p>'
    + '<div class="tarjetas">'
    + '<div class="t"><b>' + total + '</b><span>confirmados en la lista</span></div>'
    + '<div class="t oro"><b>' + llegaron + '</b><span>llegaron (' + pct + '%)</span></div>'
    + '<div class="t"><b>' + faltaron + '</b><span>faltaron (' + (100 - pct) + '%)</span></div>'
    + '<div class="t"><b>' + identificados + '</b><span>personas identificadas en el evento</span></div></div>'

    + '<h2>¿Cuántos vinieron y cuántos faltaron?</h2>'
    + '<p class="destacado">De los <b>' + total + ' invitados confirmados</b>, llegaron <b>' + llegaron + '</b> y faltaron <b>' + faltaron + '</b>. La asistencia fue del <b>' + pct + '%</b>.</p>'
    + '<div class="card">'
    + hbar('Llegaron', llegaron, total || 1, GOLD, llegaron + ' · ' + pct + '%')
    + hbar('Faltaron', faltaron, total || 1, GREY, faltaron + ' · ' + (100 - pct) + '%') + '</div>'

    + '<h2>¿Estaban registrados los que vinieron?</h2>'
    + '<p class="destacado">Los <b>' + llegaron + ' marcados en la checklist estaban todos en la lista</b> de confirmados. Además se registraron <b>' + extrasArr.length + ' personas fuera de la lista</b>: ' + extrasNombre.length + ' con nombre y ' + extrasSinNombre + ' anotadas solo como «1», sin nombre, así que no se pueden identificar.</p>'
    + '<div class="card">'
    + hbar('En la lista', llegaron, identificados || 1, NAVY, String(llegaron))
    + hbar('Fuera de la lista (con nombre)', extrasNombre.length, identificados || 1, TEAL, String(extrasNombre.length))
    + hbar('Fuera de la lista (sin nombre)', extrasSinNombre, identificados || 1, GREY, String(extrasSinNombre)) + '</div>';
  if (extrasNombre.length) {
    html += '<p class="nota">Personas fuera de la lista con nombre: '
      + extrasNombre.map(e => esc(e.n) + ' (' + horaFmt(e.t) + ')').join(', ') + '.</p>';
  }

  html += '<h2>¿A qué hora llegó la gente?</h2>';
  if (buckets.length) {
    const picoLab = buckets[picoI][0];
    html += '<p class="destacado">La primera llegada marcada fue a las <b>' + primera + '</b> y la última a las <b>' + ultima + '</b>. '
      + 'El momento con más llegadas fue <b>entre las ' + picoLab + ' y las ' + horaSuma10(picoLab) + ', con ' + picoV + ' personas</b>. '
      + 'Para las 7:00 p. m. ya había llegado el <b>' + (llegaron ? Math.round(por19 / llegaron * 100) : 0) + '%</b> de los asistentes (' + por19 + ' de ' + llegaron + ').</p>'
      + '<div class="card"><p class="nota">Llegadas por cada 10 minutos (el pico está en dorado):</p>'
      + svgBars(buckets, picoI)
      + '<p class="nota" style="margin-top:14px">Total acumulado de llegadas (la curva sube y se aplana cuando ya llegó casi todo el mundo):</p>'
      + svgLine(buckets.map(b => b[0]), cum) + '</div>';
  } else {
    html += '<p class="destacado">Todavía no hay llegadas marcadas.</p>';
  }

  html += '<h2>¿Cuántos hombres y cuántas mujeres vinieron?</h2>'
    + '<p class="destacado">Entre las ' + identificados + ' personas identificadas que vinieron (lista + extras con nombre): <b>' + gen.mujeres + ' mujeres (' + (identificados ? Math.round(gen.mujeres / identificados * 100) : 0) + '%)</b> y <b>' + gen.hombres + ' hombres (' + (identificados ? Math.round(gen.hombres / identificados * 100) : 0) + '%)</b>. En ' + gen.sin_determinar + ' casos (' + (identificados ? Math.round(gen.sin_determinar / identificados * 100) : 0) + '%) el nombre no permitió determinarlo.</p>'
    + '<div class="card">'
    + (identificados ? svgPie([['Mujeres', gen.mujeres, TEAL], ['Hombres', gen.hombres, NAVY], ['Sin determinar', gen.sin_determinar, GREY]])
      : '<p class="destacado">Todavía no hay llegadas para clasificar por género.</p>') + '</div>'
    + '<p class="nota">En la lista completa de ' + total + ' confirmados la proporción era parecida: ' + genLista.mujeres + ' mujeres, ' + genLista.hombres + ' hombres y ' + genLista.sin_determinar + ' sin determinar. El género se tomó del campo sex/pre cuando consta y, si no, se infirió del primer nombre; los sin determinar son registros sin nombre propio o nombres ambiguos.</p>'

    + '<h2>¿De qué organizaciones vino más gente?</h2>';
  if (orgsTop.length) {
    html += '<p class="destacado">La organización con más asistentes fue <b>' + esc(orgsTop[0][0]) + ', con ' + orgsTop[0][1] + ' personas</b>.</p>'
      + '<div class="card">'
      + orgsTop.map((o, i) => hbar(o[0], o[1], orgsTop[0][1], i === 0 ? NAVY : i < 5 ? TEAL : '#7a8896', String(o[1]))).join('')
      + '</div>'
      + '<p class="nota">En total llegaron personas de <b>' + Object.keys(orgs).length + ' organizaciones distintas</b>. <b>' + orgsUna + ' organizaciones aportaron una sola persona</b> cada una, y <b>' + orgsSinNadie + ' organizaciones de la lista no tuvieron a ningún asistente</b>. Las organizaciones se agruparon por nombre equivalente (por ejemplo, AU, AUWCL y American University Washington College of Law cuentan como American University; OEA y OAS como una sola).</p>';
  } else {
    html += '<p class="destacado">Todavía no hay llegadas para clasificar por organización.</p>';
  }

  html += '<footer><b>Cómo se hizo este informe.</b> Fuente: la base en vivo del evento (Firebase): lista de confirmados publicada por el gestor (' + total + ' personas), marcas de llegada de la checklist (' + llegaron + ') y personas agregadas fuera de la lista (' + extrasArr.length + '). El género se tomó del campo sex/pre cuando consta y, si no, se infirió del primer nombre; los sin determinar son registros sin nombre propio o nombres ambiguos. Las organizaciones se agruparon por nombre equivalente y los valores N/A, «none» y vacíos se cuentan como «Sin organización». Las entradas de extras anotadas solo como «1» no se cuentan como personas identificadas. Informe generado el ' + esc(fechaGen) + '.</footer>'
    + '</div></body></html>';

  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  let w = null;
  try { w = window.open(url, '_blank'); } catch (e) { w = null; }
  if (!w) {
    // El navegador bloqueó la ventana nueva: descarga el informe y avisa en la página.
    const a = document.createElement('a');
    a.href = url;
    a.download = 'informe-asistencia-' + new Date().toISOString().slice(0, 10) + '.html';
    document.body.appendChild(a); a.click(); a.remove();
  }
  mostrarAvisoInforme('Informe generado. Si no se abrió una pestaña nueva, revisa tus descargas.');
  setTimeout(() => URL.revokeObjectURL(url), 300000);
}
function horaSuma10(hhmm) {
  const p = hhmm.split(':'); const d = new Date();
  d.setHours(+p[0], +p[1] + 10, 0, 0);
  return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
}
