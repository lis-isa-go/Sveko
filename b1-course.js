/* Sveko B1.1 · plan de estudio original coordinado con På svenska! 2 (2017).
   No incluye reproducciones de los libros ni del curso privado. */
const B1_UNITS=['Språk','Familj','Historia','Geografi','Motgångar och svårigheter'];
// title, reading pages, workbook pages/exercises, grammar, hours, audio numbers, goal, activity, writing
const B1_LESSONS=[
['Att lära sig språk','8–9','8–9 · 1:1–1:3','§30 (48); repaso §29 (47), §40 (58)',3.5,[1],'Conectar ideas y hablar de métodos de estudio.','Intervjua varandra: Vilka metoder fungerar bäst för er? Förklara varför.','50 palabras: Mina bästa språktips. Använd men, och, för och så.'],
['Svenska och engelska','10–11','10–11 · 1:4–1:6','§36 (54); repaso §32–33 (49–50), §40 (58)',3.5,[2],'Introducir el discurso indirecto.','Diskutera: När behövs engelska i Sverige? Återberätta den andras åsikt.',''],
['Språkinlärning och ordföljd','12–15','12–16 · 1:7–1:13','§16 (30), §29–32 (47–49), §35 (52), §36 (54), §49 (63); §33–34 (50–51)',5,[3,4],'Controlar V2 y la posición del satsadverb en huvudsats y bisats.','Lyssna på spår 4 utan text. Skriv tre fakta, jämför sedan med s. 108.','80 palabras: Vilken språkkurs skulle du välja och varför?'],
['Vardagsliv och stress','16–17','17–19 · 2:1–2:4','§2 (7), §37 (54); repaso §26 (43), §32 (49)',3.5,[5,6],'Usar pronombres negativos y relatar hábitos.','Berätta hur ni delar på hushållsarbetet. Vad gör ni när ni är stressade?',''],
['Bröllop och familjeliv','18–21','20–23 · 2:5–2:8','§37–38 (54–55); repaso §32 (49), §36 (54)',4,[7,8],'Formular preguntas indirectas y narrar celebraciones.','Fråga varandra om en fest och återberätta svaren med indirekt tal.','100 palabras: Skriv ett mejl till en vän om en fest du har varit på.'],
['Familjer och relationer','22–23','24–26 · 2:9–2:12','§2 (7), §38 (55), §49 (63); §36 (54)',4.5,[9],'Comprender entrevistas y comunicar respuestas.','Lyssna utan att läsa. Skriv vad två personer tycker; kontrollera mot s. 108.','100–120 palabras: Vad betyder familj för dig?'],
['Vikingar och runor','24–25','27–28 · 3:1–3:2','§38 (55); repaso §36 (54), §2 (7)',3.5,[10],'Leer información histórica y transmitirla.','Ställ tre frågor om texten till din studiepartner. Återberätta svaren.',''],
['Nordisk mytologi','26–29','29–30 · 3:3–3:4','§26 (43); repaso §23–25 (40–42), §40 (58)',3.5,[11],'Usar man, en, ens y posesivos reflexivos.','Beskriv hur man levde förr. Berätta om en myt från ett land du känner.',''],
['Släkten och livet förr','30–34','31–37 · 3:5–3:12','§27 (44), §29 (47), §32 (49), §35 (52), §49 (63); repaso §15 (29), §2 (7)',5,[12,13],'Utilizar relativas y narrar historias familiares.','Gör ett släktträd och berätta om tre personer med som/vars. Dela gärna i två pass, s. 30–32 och 33–34.','150 palabras: Berätta om en äldre person i din familj.'],
['Turistmål i Sverige','35–37','38–39 · 4:1–4:2','§13 (26), §17 (32), §18 (33); repaso §14 (28)',3.5,[14],'Concordancia de adjetivos y sustantivos.','Rekommendera en plats i Sverige och beskriv vad man kan göra där.',''],
['Resor, snö och kyla','38–41','40–45 · 4:3–4:7','§19 (35), §50 (65), §26 (43), §18 (33)',4.5,[15,16,17],'Comparar experiencias y describir el clima.','Jämför två resmål och berätta om en resa som inte gick som planerat.',''],
['Bostad och drömhuset','42–43','46–50 · 4:8–4:12','§16 (30), §26 (43), §49 (63); repaso §17–18 (32–33)',4,[18],'Comprender anuncios y describir una vivienda.','Lyssna först utan text; kontrollera med s. 109. Spela upp ett samtal med en hyresvärd.','150 palabras: Beskriv ditt framtida hem i Sverige.'],
['Olyckor och problem','44–45','51–56 · 5:1–5:4','§8 (15); repaso §1–2 (6–7)',4,[19],'Distinguir supinum y perfekt particip.','Berätta om en påhittad olycka och beskriv skadorna och vad som har hänt.','100 palabras: Skriv ett meddelande om en olycka och dess följder.'],
['Semester med förhinder','46–48','57–58 · 5:5–5:6','§16 (30); repaso §8 (15), §17–18 (32–33)',3.5,[20],'Resolver problemas de viaje y describir objetos.','Rollspel: en resenär har tappat sin väska; en anställd ställer frågor.',''],
['Berättelser och repetition','49–50','59–61 · 5:7–5:10','§8 (15), §49 (63); repaso §2, §29–38, §40',4.5,[21],'Integrar narración, discurso indirecto y participios.','Återberätta en oväntad händelse på 2–3 minuter. Be din partner ställa följdfrågor.','150–180 palabras: Berätta om en oväntad händelse med en inledning, ett problem och en lösning.']
];
const B1_VOCAB=[
'knep|truco;härma|imitar;föreläsning|clase magistral;uttryck|expresión;översätta|traducir;förklara|explicar',
'påverka|influir;annons|anuncio;åsikt|opinión;hälften|la mitad;försvinna|desaparecer;använda|utilizar',
'uttal|pronunciación;betoning|acentuación;dialekt|dialecto;ordföljd|orden de palabras;modersmål|lengua materna;fördel|ventaja',
'ansvar|responsabilidad;hushåll|hogar;klaga|quejarse;oro|preocupación;hinna|tener tiempo;vila|descansar',
'bröllop|boda;gäster|invitados;fira|celebrar;skilsmässa|divorcio;förhållande|relación;gemensam|común',
'enkät|encuesta;intervju|entrevista;släkting|pariente;ensamstående|sin pareja;trygghet|seguridad;tillhöra|pertenecer',
'runsten|piedra rúnica;handel|comercio;krigare|guerrero;upptäcka|descubrir;forntid|antigüedad;bosätta sig|establecerse',
'gud|dios;saga|cuento;myt|mito;tro|creer;skapa|crear;äventyr|aventura',
'förfader|antepasado;generation|generación;arbeta|trabajar;ärva|heredar;minne|recuerdo;uppväxt|infancia y crianza',
'sevärdhet|lugar de interés;kust|costa;fjäll|montaña escandinava;landskap|paisaje;besökare|visitante;utflykt|excursión',
'oväder|temporal;frysa|tener frío;kyla|frío;upplevelse|experiencia;försening|retraso;överraska|sorprender',
'stuga|cabaña;hyra|alquilar;knut|esquina;annons|anuncio;granne|vecino;trädgård|jardín',
'olycka|accidente;skada|lesión;bryta|romper;operera|operar;gips|yeso;läka|curarse',
'bagage|equipaje;resenär|viajero;kvittens|recibo;bagageband|cinta de equipaje;förlorad|perdido;ersättning|compensación',
'rykte|rumor;händelse|suceso;berättelse|relato;misstänka|sospechar;förvånad|sorprendido;minnas|recordar'
];
// Originales: cada pregunta tiene respuesta y dos distractores inequívocos.
const B1_ITEMS=[
['Jag förstår texten, ___ jag förstår inte skämtet. (kontrast)|men|och|eller','Vill du läsa ___ lyssna, bara ett av alternativen?|eller|för|så','Det var sent, ___ vi gick hem. (följd)|så|eller|men','Jag tog paraplyet ___ det regnade. (orsak)|för|eller|så','Jag lär mig nya ord ___ skriver egna meningar. (tillägg)|och|men|eller','I går ___ jag svenska.|studerade|jag studerade|studera','Jag tycker ___ att läsa på svenska.|om|på|till','Jag lyssnar ___ en podd.|på|av|till'],
['Hon säger: ”Jag är trött.” → Hon säger ___ .|att hon är trött|att jag är trött|är hon trött','Han säger: ”Jag kommer inte.” → Han säger ___ .|att han inte kommer|att han kommer inte|att kommer han inte','De frågar: ”Kommer du?” → De undrar ___.|om jag kommer|att jag kommer|kommer jag','Jag håller inte ___ dig.|med|på|av','Vi talar ___ svenska språkets framtid.|om|på|av','”Vi bor här.” → De säger att ___ bor här.|de|vi|ni','”Jag kan inte tyska.” → Hon säger att hon ___.|inte kan tyska|kan inte tyska|inte tyska kan','I går ___ vi om språket.|pratade|vi pratade|pratar'],
['Huvudsats: I dag ___ jag inte jobba.|ska|jag ska|inte ska','Bisats: eftersom jag ___ kan komma.|inte|kan inte|kommer inte','Jag vet att hon ___.|alltid ringer|ringer alltid|alltid ringa','I morgon ___ vi svenska.|läser|vi läser|läsa','Han är sjuk. ___ stannar han hemma.|Därför|Eftersom|Att','Vi stannar hemma ___ han är sjuk.|eftersom|därför|att därför','säng + lampa = ___|sänglampa|säng lampa|lampasäng','Vi vet inte ___ bussen kommer.|när|vad som|att när'],
['Ingen är hemma. → Det finns ___ person hemma.|inte någon|någon inte|ingen någon','Jag har ___ pengar.|inga|inget|ingen','Han hittade ___ nyckel.|ingen|inget|inga','”Jag har inget svar.” → Han säger att han ___ har något svar.|inte|inget|ingen','Igår ___ jag hemma.|var|är|vara','Jag har redan ___ maten.|lagat|lagade|laga','När jag är stressad ___ jag ofta en promenad.|tar|tog|tagit','Vi har ___ frågor kvar.|inga|ingen|inget'],
['Vem kommer? → Jag undrar vem ___ kommer.|som|att|om','Vem såg du? → Jag undrar ___.|vem du såg|vem som du såg|vem såg du','Vad hände? → Hon frågar vad ___ hände.|som|att|om','Var bor ni? → Han undrar ___.|var vi bor|var bor vi|var som vi bor','Jag känner ingen. → Hon säger att hon ___.|inte känner någon|känner inte någon|inte känner ingen','”Är festen på lördag?” → Hon undrar ___ festen är på lördag.|om|att|som','”Jag är gift.” → Han säger att han ___ gift.|är|varit|vara','Jag gratulerade dem ___ bröllopet.|till|på|av'],
['Vem ringde? → Jag vet inte vem ___ ringde.|som|om|att','När började de? → Hon frågar ___.|när de började|när började de|när som de började','I går ___ vi en intervju.|gjorde|gör|gjort','Vi har ___ två personer.|intervjuat|intervjuade|intervjua','Vad säger hon? → Jag undrar ___.|vad hon säger|vad säger hon|vad som hon säger','”Jag trivs här.” → Han berättar att ___.|han trivs här|trivs han här|jag trivs här','Om du inte hör, be personen att ___.|upprepa|upprepade|upprepat','De är två syskon ___ bor tillsammans.|som|vars|vem'],
['Vem skrev runorna? → Jag undrar vem ___ skrev runorna.|som|att|om','Hur reste de? → Jag undrar ___.|hur de reste|hur reste de|hur som de reste','Förr ___ många människor på landet.|bodde|bott|bor','De har ___ långt.|rest|reste|resa','Kvinnan berättar att resan ___ lång.|var|vara|varit','Vem träffade de? → Vi undrar ___.|vem de träffade|vem som de träffade|vem träffade de','De reste ___ skepp.|med|av|till','Sagor berättades från generation ___ generation.|till|på|av'],
['När man är sjuk bör ___ vila.|man|en|ens','Det kan hjälpa ___ att vila.|en|man|ens','Man ska ta med ___ egna saker.|sina|min|vårt','När man studerar förbättras ___ kunskaper.|ens|en|man','Man ska tvätta ___ händer.|sina|sitt|sin','Jag tycker ___ sagor.|om|på|av','Vi gav ___ när ovädret kom.|upp|av|åt','Han berättade ___ myten.|om|på|av'],
['Jag har en vän ___ bor i Umeå.|som|vars|vem','Jag har en vän ___ mamma är läkare.|vars|som|vem','Det är en bok ___ jag läste i går.|som|vars|vem','Det är en kvinna ___ barn bor här.|vars|som|vem','Förr ___ han inte i stan.|bodde|han bodde|bo','Han berättar att han ___ bodde i stan.|aldrig|bodde aldrig|aldrig bodde','Ett hus ___ ägare bor utomlands ligger nära sjön.|vars|vem|att','Vi är stolta ___ vår släkt.|över|på|till'],
['en vacker sjö → den ___ sjön|vackra|vacker|vackert','ett stort hus → det ___ huset|stora|stort|stor','två ___ städer (gammal)|gamla|gammalt|gammal','ett ___ landskap (vacker)|vackert|vackra|vacker','den röda ___ (stuga)|stugan|stuga|stugor','de höga ___ (berg)|bergen|berg|berget','en ___ kust (lång)|lång|långt|långa','ett intressant ___ (museum)|museum|museet|museer'],
['Det är ___ i Kiruna än i Lund. (kall)|kallare|kallast|kallt','Den här resan är ___ än den förra. (bra)|bättre|bäst|bra','Det var den ___ dagen. (kall, superlativ)|kallaste|kallast|kallare','Jag kände mig ___ efter promenaden. (trött)|trött|trötthet|trötta','Det var ett ___ oväder. (kraftig)|kraftigt|kraftig|kraftiga','Man bör ta med ___ varma kläder.|sina|sin|sitt','I går ___ jag igen min gamla vän.|kände|känner|känt','Välj korrekt mening.|Jag stannade hemma eftersom det snöade.|Jag stannade hemma, eftersom snöade det.|Jag stannade hemma eftersom snöade det.'],
['Det är ett ___ hus. (röd)|rött|röda|röd','Den ___ lägenheten. (ljus)|ljusa|ljust|ljus','Man bör tänka på ___ ekonomi.|sin|sitt|sina','Man kan välja ___ egen bostad.|sin|sitt|sina','hyra + kontrakt = ___|hyreskontrakt|hyrakontrakt|hyra kontrakt','sova + rum = ___|sovrum|sövrum|sova rum','Vi letar ___ en lägenhet.|efter|på|av','Om man har hund behöver ___ gå ut ofta.|man|en|ens'],
['Läkaren har ___ patienten. (operera)|opererat|opererad|opererade','Patienten är ___. (operera)|opererad|opererat|opererade','Benet är ___. (bryta)|brutet|bruten|brutit','Armen är ___. (bryta)|bruten|brutit|brutet','Båda fönstren är ___. (stänga)|stängda|stängt|stängd','Jag har ___ brevet. (skriva)|skrivit|skriven|skrivet','Brevet är ___. (skriva)|skrivet|skriven|skrivit','Patienterna är ___. (skada)|skadade|skadat|skadad'],
['Väskan är ___. (försvinna)|försvunnen|försvunnet|försvunnit','Mitt pass är ___. (förlora)|förlorat|förlorad|förlorade','Vi har ___ vårt bagage. (förlora)|förlorat|förlorad|förlorade','flyg + plats = ___|flygplats|flyg plats|platsflyg','rese + försäkring = ___|reseförsäkring|resaförsäkring|rese försäkring','Väskorna är ___. (tung)|tunga|tungt|tung','Ett ___ bagage. (liten)|litet|liten|små','Jag behöver hjälp ___ att hitta väskan.|med|på|av'],
['Dörren är ___. (låsa)|låst|låsta|låser','De har ___ dörrarna. (låsa)|låst|låsta|låser','Hon sa att hon ___ hade hört ryktet.|inte|hade inte|hörde inte','Vem berättade det? → Han undrar vem ___ berättade det.|som|att|om','Vi tror inte ___ allt vi hör.|på|av|till','En berättelse ___ slut är oväntat.|vars|som|vem','De ___ hem innan det började regna.|gick|gått|går','Jag ringde, ___ ingen svarade. (kontrast)|men|eller|så']
];

// Original supplementary practice: three prepositions, four verb forms and three written gaps per lesson.
// Each line is a separate item; the first answer is canonical. Cues constrain written answers.
const B1_EXTRA=[
[
['Jag är intresserad ___ svenska språket.|av|på|till','Vi övar ___ uttalet tillsammans.|på|av|till','Hon ber läraren ___ ett råd.|om|på|till'],
['I går ___ jag en kort text. (läsa, preteritum)|läste','Jag har ___ många nya ord. (lära sig, supinum + reflexivo)|lärt mig','Varje dag ___ hon i sin anteckningsbok. (skriva, presens)|skriver','I morgon ska vi ___ en text. (översätta, infinitiv)|översätta'],
['Jag förstår ordet, ___ jag kan inte uttala det. (pero)|men','I morgon ___ jag till biblioteket. (gå, presens)|går','Vi vill ___ några uttryck från filmen. (imitar, infinitiv)|härma']
],
[
['Hon är bra ___ att förklara svåra ord.|på|av|till','Vad tycker du ___ förslaget?|om|av|till','Det beror ___ vem som lyssnar.|på|av|till'],
['Förra året ___ han engelska varje dag. (använda, preteritum)|använde','Vi har ___ om språkets framtid. (diskutera, supinum)|diskuterat','Han ___ ofta sin kollega om hjälp. (be, presens)|ber','De vill ___ på svenska. (svara, infinitiv)|svara'],
['Hon säger: ”Jag är nöjd.” → Hon säger att ___ är nöjd. (pronomen)|hon','Jag undrar ___ du kan översätta meningen. (si; pregunta indirecta)|om','Han skrev en ___ i tidningen. (anuncio, singular)|annons']
],
[
['Hon har svårt ___ uttalet.|med|från|åt','Jag är van ___ att läsa på svenska.|vid|med|av','Vi koncentrerar oss ___ uppgiften.|på|för|av'],
['I går ___ jag ett nytt uttryck. (höra, preteritum)|hörde','Jag har aldrig ___ det ordet. (förstå, supinum)|förstått','Hon ___ alltid på svenska. (tänka, presens)|tänker','Vi måste ___ mer. (träna, infinitiv)|träna'],
['Jag stannar hemma eftersom jag ___ kan komma. (no)|inte','I morgon ___ vi på uttalet. (öva, presens)|övar','Spanska är mitt ___. (lengua materna, singular)|modersmål']
],
[
['Hon tar hand ___ barnen.|om|på|av','Jag blir trött ___ allt oväsen.|av|till|på','Vi delar ___ arbetet hemma. (repartir)|på|av|till'],
['I går ___ jag inte städa. (hinna, preteritum)|hann','Vi har redan ___ disken. (ta, supinum)|tagit','Varje kväll ___ han efter jobbet. (vila, presens)|vilar','Hon behöver ___ tidigare. (somna, infinitiv)|somna'],
['Jag har ___ tid över. (ningún, en-ord)|ingen','Vi hittade ___ fel i texten. (ningún, plural)|inga','Han vill ___ efter jobbet. (descansar, infinitiv)|vila']
],
[
['De bjöd oss ___ kaffe efter bröllopet.|på|av|från','Hon gifte sig ___ sin partner.|med|på|av','Vi skålade ___ brudparet.|för|av|på'],
['I lördags ___ vi en väns födelsedag. (fira, preteritum)|firade','De har ___ gästerna till festen. (bjuda, supinum)|bjudit','Hon ___ ofta blommor till sin mamma. (köpa, presens)|köper','De tänker ___ en gemensam fest. (ordna, infinitiv)|ordna'],
['Vem hjälpte dig? → Jag undrar vem ___ hjälpte dig. (pronombre relativo)|som','Var bor han? → Jag undrar var han ___. (bo, presens)|bor','De firade sitt ___ i juni. (boda, singular)|bröllop']
],
[
['Jag känner mig trygg ___ min familj.|med|av|till','Vi har mycket gemensamt ___ våra grannar.|med|av|på','Barnet längtar ___ sin pappa.|efter|på|av'],
['I går ___ hon en släkting. (träffa, preteritum)|träffade','De har ___ om sina erfarenheter. (berätta, supinum)|berättat','Han ___ i samma stad som sin syster. (bo, presens)|bor','Vill du ___ på en enkät? (svara, infinitiv)|svara'],
['Vem ringde? → Jag undrar vem ___ ringde. (pronombre relativo)|som','Hur mår du? → Hon frågar hur jag ___. (må, presens)|mår','Min kusin är en nära ___. (pariente, singular)|släkting']
],
[
['Vikingarna seglade ___ olika länder. (destino)|till|av|åt','De bytte varor ___ silver. (a cambio de)|mot|på|av','Vi läser ___ vikingarnas vardag.|om|av|till'],
['Förr ___ människor över havet. (segla, preteritum)|seglade','De har ___ spår från forntiden. (hitta, supinum)|hittat','Museet ___ gamla föremål. (visa, presens)|visar','Vi vill ___ mer om handeln. (veta, infinitiv)|veta'],
['Jag undrar hur de ___ över havet. (resa, preteritum)|reste','En ___ kan berätta om människor förr. (piedra rúnica, singular)|runsten','Vem ristade stenen? → Vi undrar vem ___ ristade stenen. (pronombre relativo)|som']
],
[
['De tror ___ gamla gudar.|på|av|till','Berättelsen handlar ___ en hjälte.|om|av|till','Han var rädd ___ åskan.|för|på|av'],
['Barnen ___ en saga i går. (höra, preteritum)|hörde','Vi har ___ flera berättelser. (läsa, supinum)|läst','Hon ___ ofta egna berättelser. (skapa, presens)|skapar','Kan du ___ en saga? (berätta, infinitiv)|berätta'],
['Man ska ta hand om ___ egna saker. (posesivo reflexivo plural)|sina','När man är trött bör ___ vila. (pronombre impersonal)|man','Det kan göra ___ glad att höra en bra berättelse. (objeto de man)|en']
],
[
['Hon ärvde ringen ___ sin mormor. (de)|från|på|till','Vi tittar ___ gamla fotografier.|på|av|till','Han berättar ___ sin barndom.|om|av|till'],
['Min morfar ___ på en gård. (växa upp, preteritum)|växte upp','Jag har ___ ett foto av honom. (spara, supinum)|sparat','Hon ___ fortfarande sina barndomsvänner. (minnas, presens)|minns','Vi vill ___ mer om vår släkt. (forska, infinitiv)|forska'],
['Det är en man ___ syster bor i Uppsala. (cuyo)|vars','Jag har en granne ___ föddes i Kiruna. (que)|som','Min mormor ___ i en liten by. (bo, preteritum)|bodde']
],
[
['Vi åker ___ Göteborg på lördag. (destino)|till|av|för','Museet ligger ___ havet. (junto a)|vid|av|till','Vi går ___ stan och tittar på husen. (por toda la ciudad)|runt i|av|för'],
['I somras ___ vi ett museum. (besöka, preteritum)|besökte','Vi har ___ en lång promenad. (ta, supinum)|tagit','Turisten ___ efter en karta. (fråga, presens)|frågar','Vi ska ___ ett nytt resmål. (välja, infinitiv)|välja'],
['Den ___ bron är värd ett besök. (gammal, forma definida)|gamla','Det är ett ___ landskap. (vacker)|vackert','Två ___ städer (stor).|stora']
],
[
['Tåget var försenat ___ grund av snön.|på|av|till','Vi skyddar oss ___ kylan.|mot|av|på','Hon väntar ___ tåget.|på|av|för'],
['I går ___ det hela dagen. (snöa, preteritum)|snöade','Jag har ___ i stark kyla. (frysa, supinum)|frusit','Han ___ ofta varmt te på vintern. (dricka, presens)|dricker','Vi måste ___ oss varmt. (klä, infinitiv)|klä'],
['I januari är det ofta ___ än i april. (kall, komparativ)|kallare','En ___ jacka (varm).|varm','Det var den ___ resan hittills. (bra, forma definida superlativ)|bästa']
],
[
['Vi är nöjda ___ lägenheten.|med|av|på','Vi flyttar ___ ett större hus. (destino)|till|av|för','Soffan står ___ fönstret. (junto a)|vid|av|till'],
['I våras ___ vi till en ny bostad. (flytta, preteritum)|flyttade','Vi har ___ ett kontrakt. (skriva, supinum)|skrivit','Hon ___ en lägenhet i centrum. (hyra, presens)|hyr','De hoppas kunna ___ ett hus. (köpa, infinitiv)|köpa'],
['Den ___ stugan ligger nära sjön. (liten, forma definida)|lilla','Man bör betala ___ hyra i tid. (posesivo reflexivo)|sin','Ett ___ sovrum (ljus).|ljust']
],
[
['Han blev skadad ___ en olycka.|i|på|till','Hon har ont ___ knät.|i|på|till','Patienten behöver hjälp ___ att gå.|med|av|till'],
['I går ___ han armen. (bryta, preteritum)|bröt','Läkaren har ___ såret. (sy, supinum)|sytt','Patienten ___ långsamt bättre. (bli, presens)|blir','Hon måste ___ armen. (vila, infinitiv)|vila'],
['Armen är ___. (bryta, participio)|bruten','Båda knäna är ___. (skada, participio)|skadade','Läkaren har ___ patienten. (undersöka, supinum)|undersökt']
],
[
['Vi anmälde förlusten ___ flygbolaget. (a)|till|av|på','Resenären fick ersättning ___ sitt bagage.|för|av|på','Jag letar ___ mitt pass.|efter|av|på'],
['I går ___ vi på fel buss. (stiga, preteritum)|steg','Hon har ___ sin mobil. (tappa, supinum)|tappat','Han ___ på flygplatsen. (arbeta, presens)|arbetar','Kan du ___ kvittot? (visa, infinitiv)|visa'],
['Passet är ___. (försvinna, participio)|försvunnet','Väskorna är ___. (packa, participio)|packade','Vi har ___ bagaget. (hitta, supinum)|hittat']
],
[
['Han tvivlar ___ berättelsen.|på|av|till','Vi pratade ___ vad som hände.|om|av|till','Hon blev förvånad ___ nyheten.|över|på|till'],
['I går ___ jag ett märkligt rykte. (höra, preteritum)|hörde','Vi har ___ flera olika versioner. (få, supinum)|fått','Han ___ fortfarande händelsen. (minnas, presens)|minns','Hon hade redan ___ när jag ringde. (gå, supinum)|gått'],
['Hon sade att hon ___ hade sett honom. (no)|inte','Det var en berättelse ___ slut förvånade oss. (cuyo)|vars','Brevet är ___. (skriva, participio)|skrivet']
]
];

const B1_AUDIO=["https://media.pasvenska123.se/2017/03/01-Hur-lar-du-dig-ett-nytt-s-8.mp3","https://media.pasvenska123.se/2017/03/02-Farmor-och-engelska-s-10.mp3","https://media.pasvenska123.se/2017/03/03-Lar-dig-ett-nytt-sprak-s-12.mp3","https://media.pasvenska123.se/2017/03/04-Horovning-lite-om-sven-s-14.mp3","https://media.pasvenska123.se/2017/03/05-Ingen-gor-nagonting-s-16.mp3","https://media.pasvenska123.se/2017/03/06-Dagens-fraga-stress-s-17.mp3","https://media.pasvenska123.se/2017/03/07-Brollopsbesvar-s-18.mp3","https://media.pasvenska123.se/2017/03/08-Familjeliv-s-20.mp3","https://media.pasvenska123.se/2017/03/09-Horovning-vad-ar-en-fam-s-22.mp3","https://media.pasvenska123.se/2017/03/10-Vikingarna-s-24.mp3","https://media.pasvenska123.se/2017/03/11-Lite-om-nordisk-mytologi-s-28.mp3","https://media.pasvenska123.se/2017/03/12-Daniels-farfars-farfars-far-s-30.mp3","https://media.pasvenska123.se/2017/03/13-En-dag-i-familjen-s-33.mp3","https://media.pasvenska123.se/2017/03/14-Nagra-turistmal-s-35.mp3","https://media.pasvenska123.se/2017/03/15-Jag-tror-att-vi-kanner-s-38.mp3","https://media.pasvenska123.se/2017/03/16-En-aventyrlig-resa-s-39.mp3","https://media.pasvenska123.se/2017/03/17-Sno-is-och-kyla-s-40.mp3","https://media.pasvenska123.se/2017/03/18-Horforstaelse-den-roda-s-42.mp3","https://media.pasvenska123.se/2017/03/19-Det-ar-farligt-att-vara-s-44.mp3","https://media.pasvenska123.se/2017/03/20-Semester-med-forhinder-s-46.mp3","https://media.pasvenska123.se/2017/03/21-Tro-inte-pa-allt-du-hor-s-49.mp3"];
const B1_DICTATION=[
'Jag lär mig nya ord varje dag.','Hon säger att hon inte förstår frågan.','I dag kan jag inte komma till lektionen.','Vi har ingen tid på morgonen.','Jag undrar vem som kommer på festen.','De berättar att de trivs tillsammans.','Många människor reste till andra länder.','När man är trött behöver man vila.','Jag har en vän vars syster bor i Umeå.','Vi besökte den gamla staden.','Det är kallare här än i södra Sverige.','Vi letar efter en liten lägenhet.','Patientens arm är bruten.','Min väska är försvunnen.','Hon berättade att hon inte hade hört något.'
];
// Guided dictation hides one word in the early lessons and two from lesson 7 onward.
const B1_GAP_WORDS=[['nya'],['inte'],['komma'],['ingen'],['som'],['trivs'],['reste','länder'],['trött','vila'],['vars','Umeå'],['gamla','staden'],['kallare','södra'],['liten','lägenhet'],['arm','bruten'],['väska','försvunnen'],['inte','hört']];
let b1Current=0,b1Assessment=false,b1DictMode='guided',b1PracticeKind='Ordförråd',b1PracticeIndex=0;
const B1_PRACTICE_KINDS=['Ordförråd','Grammatik','Prepositioner','Verb & tempus','Fyll i luckorna'];
function b1GapWords(n){return B1_GAP_WORDS[n-1]}
function b1GapResult(n,values){const expected=b1GapWords(n);return expected.map((word,i)=>b1Normalize(values?.[i])===b1Normalize(word));}
const b1E=s=>escapeHTML(s);
function b1State(){return db.settings.b1course??={lessons:{},tests:{}}}
function b1LessonState(n){return b1State().lessons[n]??={checked:{},answers:{},draft:'',dictation:''}}
function b1Unit(n){return Math.floor((n-1)/3)}
function b1Questions(n){
 const vocab=B1_VOCAB[n-1].split(';').map(x=>x.split('|'));
 const questions=B1_ITEMS[n-1].map((x,i)=>{const [q,...opts]=x.split('|');return {id:n+'-g'+i,q,opts,correct:opts[0],kind:'Grammatik'}});
 for(let i=0;i<vocab.length;i++){
  const [sv,es]=vocab[i],d=[vocab[(i+2)%vocab.length],vocab[(i+4)%vocab.length]];
  questions.push({id:n+'-v'+i,q:'Vad betyder '+sv+'?',opts:[es,d[0][1],d[1][1]],correct:es,kind:'Ordförråd'});
  questions.push({id:n+'-r'+i,q:'¿Cómo se dice «'+es+'»?',opts:[sv,d[0][0],d[1][0]],correct:sv,kind:'Ordförråd'});
 }
 B1_EXTRA[n-1].forEach((group,k)=>group.forEach((item,i)=>{const [q,...opts]=item.split('|');questions.push({id:n+'-'+['p','t','f'][k]+i,q,opts,correct:opts[0],kind:B1_PRACTICE_KINDS[k+2],input:k!==0});}));
 return questions;
}
function b1Options(q){const a=[...q.opts],i=Array.from(q.id).reduce((s,c)=>s+c.charCodeAt(0),0)%a.length;return a.slice(i).concat(a.slice(0,i))}
function b1Tasks(n){return ['words','read','grammar','workbook','audio'];}
function b1WordsDone(s,qs){const words=qs.filter(q=>q.kind==='Ordförråd');return !!s.checked.words||(words.length>0&&words.every(q=>s.answers[q.id]===q.correct));}
function b1Score(n){const s=b1LessonState(n),qs=b1Questions(n),tasks=b1Tasks(n);return {done:tasks.filter(k=>k==='words'?b1WordsDone(s,qs):s.checked[k]).length+qs.filter(q=>s.answers[q.id]===q.correct).length,total:tasks.length+qs.length}}
function b1Pct(n){const s=b1Score(n);return Math.round(s.done/s.total*100)}
function b1FolkEntry(original){
 const total=Array.from({length:15},(_,i)=>b1Pct(i+1)).reduce((a,b)=>a+b,0)/15;
 const html='<section class="card" style="margin-bottom:16px"><div class="section-title"><h2>Kurser</h2></div><button class="mode-tile mode-green" style="width:100%;text-align:left" data-b1="open"><span class="mode-icon">📚</span><strong>B1.1 · På svenska! 2</strong><small>15 lektioner · '+Math.round(total)+' %</small><span class="mode-arrow">↗</span></button></section>';
 return original.replace('</header>','</header>'+html);
}
function b1Check(k,label,s){return '<label class="b1-check" title="'+b1E(label)+'"><input type="checkbox" aria-label="'+b1E(label)+'" data-b1-check="'+k+'" '+(s.checked[k]?'checked':'')+'><span aria-hidden="true"></span></label>'}
function b1Heading(title,check=''){return '<div class="b1-section-head"><h2>'+b1E(title)+'</h2>'+check+'</div>'}
function b1Info(){return '<details class="b1-info"><summary aria-label="Información del material" title="Material">ⓘ</summary><div class="b1-info-panel"><p><strong>På svenska! 2 · edición 2017</strong></p><p>Lärobok: s. 8–50<br>Övningsbok: s. 8–61<br>Facit: s. 125–133<br>Grammatik: referencias en cada lección.</p><a href="https://pasvenska123.se/pa-svenska-2/ljud/" target="_blank" rel="noopener noreferrer">Ljud · editorial ↗</a></div></details>'}
function b1VocabTile(sv,es){return '<div class="b1-vocab-item"><button class="b1-vocab-lookup" data-b1-lookup="'+b1E(sv)+'" lang="sv" title="Consultar en el diccionario"><strong>'+b1E(sv)+'</strong><small>'+b1E(es)+'</small></button><button class="btn btn-sm btn-soft b1-vocab-audio" data-b1-speak="'+b1E(sv)+'" aria-label="Escuchar '+b1E(sv)+'">♫</button></div>'}
function b1ActiveQuestions(n){const all=b1Assessment?b1TestQuestions(n):b1Questions(n);return b1Assessment?all:all.filter(q=>q.kind===b1PracticeKind);}
function b1ActiveAnswers(n){return b1Assessment?(b1State().tests[n]??={}):b1LessonState(n).answers;}
function b1SelectPractice(n,kind=b1PracticeKind){b1PracticeKind=kind;const qs=b1ActiveQuestions(n),answers=b1ActiveAnswers(n);b1PracticeIndex=Math.max(0,qs.findIndex(q=>answers[q.id]!==q.correct));}
function b1PracticeView(n){
 const qs=b1ActiveQuestions(n),answers=b1ActiveAnswers(n),done=qs.filter(q=>answers[q.id]===q.correct).length;
 b1PracticeIndex=Math.max(0,Math.min(b1PracticeIndex,qs.length-1));
 const q=qs[b1PracticeIndex],all=b1Questions(n);
 const tabs=b1Assessment?'': '<div class="b1-practice-tabs" aria-label="Tipo de ejercicio">'+B1_PRACTICE_KINDS.map((kind,i)=>{const g=all.filter(x=>x.kind===kind),count=g.filter(x=>answers[x.id]===x.correct).length;return '<button class="b1-practice-tab '+(kind===b1PracticeKind?'is-active':'')+'" data-b1="practice-kind-'+i+'" aria-pressed="'+(kind===b1PracticeKind)+'"><strong>'+b1E(kind)+'</strong><span>'+count+'/'+g.length+(count===g.length?' ✓':'')+'</span></button>'}).join('')+'</div>';
 const review=!b1Assessment&&b1PracticeKind==='Ordförråd'?'<details class="b1-vocab-review"><summary>Nya ord · Visa ordlista</summary><div class="b1-vocab">'+B1_VOCAB[n-1].split(';').map(x=>b1VocabTile(...x.split('|'))).join('')+'</div></details>':'';
 return tabs+'<div class="b1-practice-body"><div class="b1-practice-meta"><span>'+b1E(b1Assessment?q.kind:b1PracticeKind)+'</span><span>'+ (b1PracticeIndex+1)+' / '+qs.length+' · '+done+' rätt</span></div>'+progress(done,qs.length)+b1QuestionView(q,answers)+'<div class="b1-practice-nav"><button class="btn btn-sm btn-soft" data-b1="practice-prev" '+(b1PracticeIndex===0?'disabled':'')+'>‹ Föregående</button><button class="btn btn-sm btn-primary" data-b1="practice-next">'+(b1PracticeIndex===qs.length-1?(done===qs.length?'Klar ✓':'Repetera'):'Nästa ›')+'</button></div>'+review+'</div>';
}
function b1RefreshPractice(n){const panel=document.getElementById('b1-practice');if(panel)panel.innerHTML=b1PracticeView(n);b1UpdateSummary(n);}
function b1ArchiveView(s){
 if(!s.draft&&!s.dictation&&!s.dictationGap?.length&&!s.checked.oral&&!s.checked.dictation&&!s.checked.writing)return '';
 return '<details class="b1-archive"><summary>Tidigare uppgifter</summary>'+ (s.draft?'<p class="muted small">Sparad skrivuppgift</p><textarea id="b1-draft" class="field" rows="4" maxlength="16000">'+b1E(s.draft)+'</textarea><button class="btn btn-sm btn-soft" data-b1="save-draft">Spara text</button> <button class="btn btn-sm btn-soft" data-b1="copy-draft">Kopiera</button>':'')+(s.checked.oral?'<p>✓ Tala · tidigare klar</p>':'')+(s.checked.dictation?'<p>✓ Diktamen · tidigare klar</p>':'')+(s.dictation?'<p class="muted small">'+b1E(s.dictation)+'</p>':'')+(s.dictationGap?.length?'<p class="muted small">'+b1E(s.dictationGap.join(' · '))+'</p>':'')+(s.checked.writing?'<p>✓ Skrivuppgift · tidigare klar</p>':'')+'</details>';
}
function b1DictationView(n,s){
 const sentence=B1_DICTATION[n-1],expected=b1GapWords(n),values=Array.isArray(s.dictationGap)?s.dictationGap:[],graded=!!s.dictationGapGraded,results=b1GapResult(n,values);
 const full=b1DictMode==='full',fullCorrect=b1Normalize(s.dictation)===b1Normalize(sentence);
 let i=0;
 const parts=sentence.split(/(\p{L}+)/u).map(part=>{
  if(i<expected.length&&part===expected[i]){
   const ix=i++;return '<input class="field b1-gap '+(graded?(results[ix]?'b1-correct':'b1-wrong'):'')+'" data-b1-gap="'+ix+'" aria-label="Palabra '+(ix+1)+'" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" value="'+b1E(values[ix]||'')+'" placeholder="…" />';
  }
  return b1E(part);
 }).join('');
 const feedback=full?(s.dictation?'<p role="status" class="b1-dict-feedback '+(fullCorrect?'good':'bad')+'">'+(fullCorrect?'✓ Rätt!':'Escucha de nuevo y corrige la frase.')+'</p>':''):(graded?'<p role="status" class="b1-dict-feedback '+(results.every(Boolean)?'good':'bad')+'">'+(results.every(Boolean)?'✓ Rätt!':results.filter(Boolean).length+' / '+expected.length+' correctas. Escucha otra vez.')+'</p>':'');
 return b1Heading('Diktamen',s.checked.dictation?'<span class="b1-completion" aria-label="Dictado completado" title="Dictado completado">✓</span>':'')+
 '<div class="b1-dict-controls"><button class="btn btn-sm btn-soft" data-b1="dict-speak">♫ Lyssna</button><button class="btn btn-sm btn-plain" data-b1="dict-slow">0,85×</button><label class="b1-dict-mode"><span class="sr-only">Dificultad del dictado</span><select class="field" id="b1-dict-mode"><option value="guided" '+(!full?'selected':'')+'>Con pistas</option><option value="full" '+(full?'selected':'')+'>Frase completa</option></select></label></div>'+
 '<p class="muted small">'+(full?'Escucha y escribe la frase completa.':'Escucha y completa '+(expected.length===1?'la palabra que falta.':'las palabras que faltan.'))+'</p>'+
 (full?'<input id="b1-dictation" aria-label="Escribe la frase completa" class="field" style="width:100%" value="'+b1E(s.dictation||'')+'" placeholder="Skriv meningen" autocomplete="off" spellcheck="false">':'<div class="b1-dict-phrase" lang="sv">'+parts+'</div>')+
 feedback+'<div class="b1-dict-actions"><button class="btn btn-sm btn-primary" data-b1="dict-check">Rätta</button><details><summary>Visa lösning</summary><p lang="sv">'+b1E(sentence)+'</p></details></div>';
}
function b1QuestionView(q,answers){
 const response=answers[q.id],correct=response===q.correct;
 const feedback=response===undefined?'':'<p role="status" class="b1-practice-feedback '+(correct?'good':'bad')+'">'+(correct?'✓ Rätt!':'Inte riktigt. Försök igen.')+'</p>';
 const controls=q.input?'<form class="b1-practice-form" data-b1-input-form="'+q.id+'"><input class="field" name="answer" aria-label="Skriv svaret" lang="sv" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="120" placeholder="Skriv svaret…" value="'+b1E(response||'')+'" required><button type="submit" class="btn btn-sm btn-primary">Rätta</button></form>':'<div class="b1-practice-options">'+b1Options(q).map((a,i)=>'<button class="btn btn-sm '+(response===a?(correct?'btn-primary b1-choice-right':'btn-dark b1-choice-wrong'):'btn-soft')+'" data-b1-answer="'+q.id+'" data-b1-option="'+i+'" aria-pressed="'+(response===a)+'">'+b1E(a)+'</button>').join('')+'</div>';
 return '<div class="b1-practice-question"><p lang="sv"><strong>'+b1E(q.q)+'</strong></p>'+controls+feedback+(q.input&&response!==undefined&&!correct?'<details class="b1-practice-solution"><summary>Visa lösning</summary><span lang="sv">'+b1E(q.correct)+'</span></details>':'')+'</div>';
}
function b1TestQuestions(n){
 const first=n===15?1:n-2;
 // First pass: grammar and vocabulary from each relevant lesson; stable IDs.
 return Array.from({length:n-first+1},(_,i)=>b1Questions(first+i)).flatMap(qs=>n===15?qs.slice(0,3).concat(qs.slice(8,9)):qs.slice(0,6).concat(qs.slice(8,10)));
}
function b1CoursePage(){
 const state=b1State(),header=topbar(),back='<button class="btn btn-sm btn-soft" data-b1="shelf">‹ B1.1</button>';
 if(!b1Current){
  const courses=B1_UNITS.map((unit,u)=>'<section class="card b1-unit"><h2>'+b1E(unit)+'</h2>'+B1_LESSONS.slice(u*3,u*3+3).map((l,i)=>{const n=u*3+i+1;return '<button class="b1-lesson-link" aria-label="Lektion '+n+' · '+b1E(l[0])+'" data-b1="lesson-'+n+'"><span class="b1-lesson-number">'+n+'</span><span><strong>'+b1E(l[0])+'</strong><small>'+l[4]+' h</small>'+progress(b1Score(n).done,b1Score(n).total)+'</span><span class="b1-lesson-percent">'+b1Pct(n)+' %</span></button>'}).join('')+'</section>').join('');
  return header+'<div class="page-head"><div><h1>B1.1</h1><p class="muted">På svenska! 2 · 15 lektioner</p></div><div class="b1-head-actions">'+b1Info()+'<button data-nav="folk" class="btn btn-sm btn-soft">‹ Folkuniversitetet</button></div></div><div class="b1-unit-grid">'+courses+'</div>';

 }
 const n=b1Current,l=B1_LESSONS[n-1],s=b1LessonState(n),isEnd=n%3===0;
 if(b1Assessment){const qs=b1TestQuestions(n),a=state.tests[n]??={};const count=qs.filter(q=>a[q.id]===q.correct).length;return header+'<div class="page-head"><div><h1>'+(n===15?'Sluttest B1.1':'Avsnittstest '+(n/3))+'</h1><p>'+count+' / '+qs.length+' rätt</p></div><button class="btn btn-soft" data-b1="return">‹ Lektion '+n+'</button></div>'+progress(count,qs.length)+'<section class="card b1-practice-panel" id="b1-practice">'+b1PracticeView(n)+'</section>';}
 const qs=b1Questions(n),score=b1Score(n),voc=B1_VOCAB[n-1].split(';').map(x=>x.split('|'));
 const audio=l[5].map(i=>'<div class="b1-audio-row"><strong>Ljud '+i+'</strong><audio aria-label="Ljud '+i+'" controls preload="none" src="'+B1_AUDIO[i-1]+'"></audio><a class="b1-audio-link" href="'+B1_AUDIO[i-1]+'" target="_blank" rel="noopener noreferrer" aria-label="Abrir audio '+i+'">↗ Abrir</a></div>').join('');
 return header+'<div class="page-head b1-lesson-head"><div class="b1-lesson-title"><p class="muted">B1.1 · '+b1E(B1_UNITS[b1Unit(n)])+'</p><h1>Lektion '+n+' · '+b1E(l[0])+'</h1></div><div class="b1-lesson-progress" id="b1-lesson-progress"><strong>'+b1Pct(n)+' % · '+score.done+' / '+score.total+' actividades</strong>'+progress(score.done,score.total)+'</div><div class="b1-head-actions">'+b1Info()+back+'</div></div>'
 +'<div class="b1-book-stack"><section class="card b1-compact b1-reading-card b1-book-blue">'+b1Heading('Läs · Lärobok',b1Check('read','Lectura terminada',s))+'<p class="b1-book-ref">Sidorna '+l[1]+'</p><div class="b1-reading-audio"><details class="b1-listen"><summary><span aria-hidden="true">♫</span> Lyssna <small>('+l[5].length+')</small></summary><div class="b1-listen-panel">'+audio+'<p class="muted small">Lyssna först utan text. Lyssna sedan igen, läs och upprepa högt.</p></div></details>'+b1Check('audio','Escucha y comprensión realizadas',s)+'</div></section>'
 +'<section class="card b1-compact b1-book-purple">'+b1Heading('Studera · Grammatik',b1Check('grammar','Gramática estudiada',s))+'<p class="b1-book-ref">'+b1E(l[3])+'</p></section><section class="card b1-compact b1-book-orange">'+b1Heading('Skriv · Övningsbok',b1Check('workbook','Ejercicios revisados con Facit',s))+'<p class="b1-book-ref">Sidorna '+b1E(l[2])+'</p></section></div>'
 +'<section class="b1-exercises"><h2>Interaktiva övningar</h2><div class="card b1-practice-panel" id="b1-practice">'+b1PracticeView(n)+'</div></section>'
 +b1ArchiveView(s)
 +(isEnd?'<section class="card" style="margin-top:14px"><button class="btn btn-primary btn-block" data-b1="test">'+(n===15?'Sluttest B1.1':'Avsnittstest '+(n/3))+'</button><p class="muted small">Repaso de gramática y vocabulario · '+b1TestQuestions(n).length+' preguntas</p></section>':'')
 +'<div style="display:flex;justify-content:space-between;margin:16px 0">'+(n>1?'<button class="btn btn-soft" data-b1="lesson-'+(n-1)+'">‹ Föregående</button>':'<button class="btn btn-soft" data-b1="shelf">‹ B1.1</button>')+(n<15?'<button class="btn btn-primary" data-b1="lesson-'+(n+1)+'">Nästa lektion ›</button>':'<button class="btn btn-primary" data-b1="shelf">Till kursen</button>')+'</div>';
}
function b1Normalize(s){return String(s||'').trim().toLocaleLowerCase('sv-SE').replace(/[.!?]$/,'').replace(/\s+/g,' ')}
function b1Count(s){return (String(s||'').match(/[\p{L}\p{N}]+/gu)||[]).length}
function b1Persist(){markLearningDay();save();}
function b1RenderKeepScroll(){const y=window.scrollY;render();window.scrollTo(0,y);}
function b1SaveDraftIfNeeded(){
 const field=document.getElementById('b1-draft');if(!field||!b1Current)return false;
 const s=b1LessonState(b1Current);if(s.draft===field.value)return false;s.draft=field.value;s.checked.writing=false;return true;
}
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-b1],[data-b1-answer],[data-b1-lookup],[data-b1-speak]');
 if(!button)return;const act=button.dataset.b1;
 if(act==='open'){b1Current=0;b1Assessment=false;b1DictMode='guided';b1PracticeKind='Ordförråd';b1PracticeIndex=0;navigate('b1-course');return}
 if(page!=='b1-course')return;
 if(button.dataset.b1Lookup){const sv=button.dataset.b1Lookup;window.bkLookup?.(sv,sv);return}
 if(button.dataset.b1Speak){audioSpeak(button.dataset.b1Speak);return}
 const draftChanged=b1SaveDraftIfNeeded(),n=b1Current;
 if(draftChanged)b1Persist();
 if(act==='shelf'||act?.startsWith('lesson-')){b1Current=act==='shelf'?0:Number(act.slice(7));b1Assessment=false;b1DictMode='guided';b1PracticeKind='Ordförråd';b1PracticeIndex=0;if(b1Current)b1SelectPractice(b1Current);render();window.scrollTo(0,0);return}
 if(!n)return;
 const s=b1LessonState(n);
 if(button.dataset.b1Answer){const q=b1ActiveQuestions(n)[b1PracticeIndex];if(!q||q.id!==button.dataset.b1Answer||q.input)return;const answer=b1Options(q)[Number(button.dataset.b1Option)];if(answer!==undefined)b1SubmitAnswer(n,q,answer);return}
 if(act?.startsWith('practice-kind-')){const kind=B1_PRACTICE_KINDS[Number(act.slice(14))];if(kind){b1SelectPractice(n,kind);b1RefreshPractice(n);}return}
 if(act==='practice-prev'||act==='practice-next'){
  const qs=b1ActiveQuestions(n),answers=b1ActiveAnswers(n);
  if(act==='practice-prev')b1PracticeIndex=Math.max(0,b1PracticeIndex-1);
  else if(b1PracticeIndex<qs.length-1)b1PracticeIndex++;
  else if(qs.every(q=>answers[q.id]===q.correct)){if(b1Assessment){b1Assessment=false;b1SelectPractice(n);render();window.scrollTo(0,0);return}const next=B1_PRACTICE_KINDS.find(kind=>b1Questions(n).some(q=>q.kind===kind&&answers[q.id]!==q.correct));if(next)b1SelectPractice(n,next);else {toast('Alla övningar klara!');return}}
  else b1SelectPractice(n);
  b1RefreshPractice(n);return;
 }
 if(act==='dict-speak'||act==='dict-slow'){audioSpeak(B1_DICTATION[n-1],{slow:act==='dict-slow'});return}
 if(act==='dict-check'){
  if(b1DictMode==='full'){s.dictation=document.getElementById('b1-dictation')?.value||'';if(b1Normalize(s.dictation)===b1Normalize(B1_DICTATION[n-1]))s.checked.dictation=true;}
  else{s.dictationGap=Array.from(document.querySelectorAll('#b1-dict-card [data-b1-gap]')).map(el=>el.value);s.dictationGapGraded=true;if(b1GapResult(n,s.dictationGap).every(Boolean))s.checked.dictation=true;}
  b1Persist();document.getElementById('b1-dict-card').innerHTML=b1DictationView(n,s);b1UpdateSummary(n);return;
 }
 if(act==='save-draft'){b1Persist();toast('Text sparad');return}
 if(act==='copy-draft'){const draft=s.draft||'';if(!draft){toast('Skriv din text först.');return}navigator.clipboard?.writeText('Corrige mi redacción B1.1 (sueco). Explica los errores sin reescribir todo.\n\n'+draft).then(()=>toast('Text kopierad')).catch(()=>toast('No se pudo copiar.'));return}
 if(act==='test'||act==='return'){b1Assessment=act==='test';b1SelectPractice(n);render();window.scrollTo(0,0);}
});
function b1SubmitAnswer(n,q,value){const answers=b1ActiveAnswers(n),s=b1LessonState(n),qs=b1Questions(n);if(!b1Assessment&&b1WordsDone(s,qs))s.checked.words=true;answers[q.id]=q.input&&b1Normalize(value)===b1Normalize(q.correct)?q.correct:String(value).slice(0,120);if(!b1Assessment&&b1WordsDone(s,qs))s.checked.words=true;b1Persist();b1RefreshPractice(n);}
document.addEventListener('submit',e=>{const form=e.target;if(!form.matches('[data-b1-input-form]')||page!=='b1-course'||!b1Current)return;e.preventDefault();const q=b1ActiveQuestions(b1Current)[b1PracticeIndex],value=form.elements.answer.value.trim();if(q?.input&&q.id===form.dataset.b1InputForm&&value)b1SubmitAnswer(b1Current,q,value);});
function b1UpdateSummary(n){
 // Refresh only text/progress, so answering never interrupts an audio track.
 const root=document.getElementById('content');if(!root)return;
 if(b1Assessment){const qs=b1TestQuestions(n),a=b1State().tests[n]||{},p=root.querySelector('.page-head p');const count=qs.filter(q=>a[q.id]===q.correct).length;if(p)p.textContent=count+' / '+qs.length+' rätt';const fill=root.querySelector('.page-head + .progress-track .progress-fill');if(fill)fill.style.width=(100*count/qs.length)+'%';return}
 const qs=b1Questions(n),s=b1LessonState(n);root.querySelectorAll('[data-b1-group]').forEach(el=>{const group=qs.filter(q=>q.kind===el.dataset.b1Group);el.textContent=group.filter(q=>s.answers[q.id]===q.correct).length+' / '+group.length});
 const score=b1Score(n),card=root.querySelector('#b1-lesson-progress');if(card){const label=card.querySelector('strong'),fill=card.querySelector('.progress-fill');if(label)label.textContent=b1Pct(n)+' % · '+score.done+' / '+score.total+' actividades';if(fill)fill.style.width=b1Pct(n)+'%';}
}
document.addEventListener('change',e=>{const el=e.target;if(el.id==='b1-dict-mode'&&page==='b1-course'&&b1Current){b1DictMode=el.value;document.getElementById('b1-dict-card').innerHTML=b1DictationView(b1Current,b1LessonState(b1Current));return}if(!el.matches('[data-b1-check]')||page!=='b1-course'||!b1Current)return;const s=b1LessonState(b1Current);b1SaveDraftIfNeeded();if(el.dataset.b1Check==='writing'&&el.checked&&!s.draft.trim()){el.checked=false;toast('Skriv och spara texten först.');return}s.checked[el.dataset.b1Check]=el.checked;b1Persist();b1UpdateSummary(b1Current);});
document.addEventListener('input',e=>{if(e.target.id==='b1-draft'){const el=document.getElementById('b1-wordcount');if(el)el.textContent=b1Count(e.target.value)+' ord'}});
