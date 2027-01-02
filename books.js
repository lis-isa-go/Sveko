const bookGloss=Object.fromEntries(`
och y
stiger suben|stiga
upp arriba
tidigt temprano
på en
lördagsmorgonen la mañana del sábado|lördagsmorgon
de ellos
ska van a
träffa quedar con
kompisar amigos|kompis
för porque
segla navegar a vela
tillsammans juntos
under durante
helgen el fin de semana|helg
tänker tienen pensado|tänka
till a
en un/una
liten pequeña
ö isla
sova dormir
där allí
över durante
natten la noche|natt
det sujeto impersonal
är es|vara
fin bonito
segelbåt velero
men pero
bara solo
fyra cuatro
personer personas|person
kan pueden|kunna
i en
den él (el velero)
så así que
måste tienen que
ha tener
med con
tält tienda de campaña
också también
har han|ha
köpt comprado|köpa
drycker bebidas|dryck
grillkorv salchichas para asar
bröd pan
fixat preparado|fixa
annan otra
mat comida
packar meten|packa
in dentro
allt todo
båten el barco|båt
inklusive incluyendo
gitarr guitarra
pelles de Pelle|Pelle
grill barbacoa
sedan después
seglar navegan a vela|segla
solen el sol|sol
skiner brilla|skina
lagom justo el necesario
vind viento
18 dieciocho|arton
grader grados|grad
vattnet el agua|vatten
mitt en medio
dagen el día|dag
kastar echan|kasta
ankar ancla|ankare
vid junto a
badar se bañan|bada
solar toman el sol|sola
många muchos
båtar barcos|båt
ute fuera
havet el mar|hav
dag día
bli resultar
svårt difícil|svår
att marca de infinitivo
hitta encontrar
vill quieren|vilja
vara estar
ensamma solos|ensam
efter después de
några unas
timmar horas|timme
ropar grita|ropa
här aquí
perfekt perfecto
stannar nos quedamos|stanna
vi nosotros
absolut desde luego
säger dice|säga
tid momento
lite un poco de
jag yo
blir me pongo|bli
alltid siempre
hungrig hambriento
sjön el mar|sjö
tio diez
korvar salchichas|korv
typiskt típico de|typisk
andra demás
skrattar se ríen|skratta
tjejerna las chicas|tjej
bäddar preparan las camas|bädda
killarna los chicos|kille
sätter ponen|sätta
tältet la tienda de campaña|tält
tänder encienden|tända
grillen la barbacoa|grill
underbar maravillosa
kväll tarde-noche
klippa roca
äter comen|äta
dricker beben|dricka
sjunger cantan|sjunga
spelar toca|spela
innan antes de que
går va|gå
ner abajo
bakom detrás de
öarna las islas|ö
livet la vida|liv
`.trim().split('\n').map(l=>[l.split(' ')[0],l.slice(l.indexOf(' ')+1)]));
const bookPhrases={
'stiger upp':'se levantan|stiga upp','på lördagsmorgonen':'el sábado por la mañana|lördagsmorgon','över natten':'durante la noche|natt','ha med':'llevar consigo|ha med','packar in':'meten dentro|packa in','mitt på dagen':'al mediodía|mitt på dagen','kastar de ankar':'echan el ancla|kasta ankar','i dag':'hoy|i dag','på sjön':'en el mar|sjö','sätter upp':'montan|sätta upp','går ner':'se pone|gå ner','det här':'esto|det här','vill ha':'quiero|vilja ha','för lite mat':'para comer algo|mat','de andra':'los demás|andra','så hungrig':'tan hambriento|hungrig','på havet':'en el mar|hav','kan bli':'puede resultar|bli','det är många':'hay muchos|många','det är lagom vind':'hace el viento justo|lagom','vill vara':'quieren estar|vilja','har en underbar':'pasan una maravillosa|ha','säger de andra':'dicen los demás|säga','jonas kompisar':'los amigos de Jonas|kompis','jonas gitarr':'la guitarra de Jonas|gitarr'};
const bookQuiz=[
 ['Bara fyra personer kan sova i båten.',['Sant','Falskt'],0,'Solo hay sitio para dormir a bordo para cuatro personas.'],
 ['De vill dela ön med många andra.',['Sant','Falskt'],1,'Buscan una isla donde estar solos.'],
 ['Vem har med sig en gitarr?',['Pelle','Daniel','Jonas'],2,'Pelle lleva la barbacoa y Jonas la guitarra.'],
 ['¿Qué expresa «lagom» al hablar del viento?',['Demasiado','En su justa medida','Casi nada'],1,'El viento es adecuado para navegar.'],
 ['¿Qué hacen cuando «kastar ankar»?',['Echan el ancla','Montan la tienda','Despliegan la vela'],0,'Fondean junto a una isla.'],
 ['¿Qué significa «bäddar» aquí?',['Se bañan','Recogen la mesa','Preparan las camas'],2,'Bada es bañarse. Bädda es hacer la cama.'],
 ['Ordena los hechos',['De tänder grillen.','De packar båten.','Solen går ner.','De kastar ankar.'],'1302','Primero cargan el barco, después fondean, encienden la barbacoa y se pone el sol.']
];
const chapters=[["Jag heter Daniel", "9", "2", "Daniel bor i Lund.", "1", "Var bor du?", "¿Dónde vives?", "¿De dónde eres?", "Nombre", "País", "Idiomas", "Ciudad"], ["Daniels dag", "26", "17", "Daniel springer alltid på morgonen.", "0", "väckarklockan", "el despertador", "la universidad", "Suena el despertador", "Se ducha", "Está en la universidad", "Vuelve en bicicleta"], ["Hemma hos Daniel", "28", "19", "Daniel har ett stort kök.", "0", "ryggsäcken", "la mochila", "la maleta", "Dirección", "Cocina", "Cosas en el suelo", "Lista de equipaje"], ["Daniels lägenhet", "42", "27", "Badrummet ligger till höger.", "1", "smal", "estrecho", "amplio", "Recibidor", "Baño", "Cocina", "Foto"], ["Daniels fotoalbum", "56", "38", "Alla foton ligger i ordning.", "0", "huller om buller", "en desorden", "por fecha", "Velada en casa", "Álbum de Daniel", "Desorden de las fotos", "Daniel aparece primero"], ["Lund–Göteborg", "60", "40", "Tåget går klockan 10.55.", "0", "möter", "recibe a", "se despide de", "Despertador", "Desayuno", "Tren", "Almuerzo"], ["En skön helg på sjön", "70", "49"], ["Göteborg–Abisko", "85", "57", "De åker till Abisko för att vandra.", "1", "bryggan", "el muelle", "el bosque", "Noche en la isla", "Smögen", "Regreso a Gotemburgo", "Tren a Abisko"], ["Ett vykort till mamma", "90", "60", "Daniel skriver från Stockholm.", "0", "vandringen", "la caminata", "la postal", "Caminata", "Descanso previsto", "Visita a la ciudad", "Viaje a Estocolmo"], ["Att gifta sig eller inte …", "104", "69", "Åsa vill bo med Daniel först.", "1", "bo ihop", "vivir juntos", "casarse", "Reunión de amigas", "Pregunta de Ulrika", "Plan de convivencia", "Posible boda"], ["En söndagsmiddag", "114", "76", "Daniel äter bara en portion glass.", "0", "minst", "como mínimo", "como máximo", "Casa de los padres", "Aguacate", "Asado", "Helado"], ["Dagen efter 50-årskalaset", "124", "82", "Magnus fyllde femtio år.", "1", "småtimmarna", "la madrugada", "el mediodía", "Conversación en el salón", "Edad de Magnus", "Horario de la fiesta", "Hora a la que se fueron"]];
let bkNum=1,bkOwner='';
const bkE=x=>escapeHTML(String(x));
function bkState(){const all=db.settings.readPS??={};return all[bkNum]??={at:0,answers:[],words:[],order:''}}
function bkQuestions(){
 if(bkNum===7)return bookQuiz;
 const [title,p,tr,f,v,t,yes,no,a,b,c,d]=chapters[bkNum-1],r=bkNum%2,seq=[a,b,c,d],ids=[2,0,3,1];
 if(bkNum%3===0)ids.reverse();if(r)ids.push(ids.shift());
 return [[f,['Sant','Falskt'],v==='1'?0:1,v==='1'?'El texto lo confirma.':'El texto dice lo contrario.'],['¿Qué significa «'+t+'»?',r?[no,yes]:[yes,no],r,t+' · '+yes],['Ordena según aparecen en el texto',ids.map(j=>seq[j]),seq.map((_,j)=>ids.indexOf(j)).join(''),seq.join(' → ')]]
}
function bkData(){return storyLoad('practice')}
// Contextual multiword expressions. Keep individual tokens clickable; match longest,
 // within a phrase only (never across punctuation or paragraph boundaries).
const readingExpressions={
 'i stället för':['istället för','en lugar de; en vez de'], 'istället för':['istället för','en lugar de; en vez de'],
 'i stället':['istället','en su lugar; en vez de eso'], 'istället':['istället','en su lugar; en vez de eso'],
 'även om':['även om','aunque; incluso si'],
 'tänk om':['tänk om','¿y si…?; imagínate si… (también puede ser «reconsidera» en imperativo)'],
 'byta om':['byta om','cambiarse de ropa'], 'byt om':['byta om','cambiarse de ropa'], 'byter om':['byta om','cambiarse de ropa'], 'bytte om':['byta om','cambiarse de ropa'], 'bytt om':['byta om','cambiarse de ropa'],
 'passa på':['passa på','aprovechar la ocasión'], 'passar på':['passa på','aprovechar la ocasión'], 'passade på':['passa på','aprovechar la ocasión'], 'passat på':['passa på','aprovechar la ocasión'],
 'i lugn och ro':['i lugn och ro','con calma; tranquilamente'],
 'ta emot':['ta emot','recibir; acoger'], 'tar emot':['ta emot','recibir; acoger'], 'tog emot':['ta emot','recibir; acoger'], 'tagit emot':['ta emot','recibir; acoger'],
 'tyckt om':['tycka om','gustar; tener aprecio'], 'tyck om':['tycka om','gustar; tener aprecio'],
 'ta hand om':['ta hand om','cuidar; encargarse de'], 'tar hand om':['ta hand om','cuidar; encargarse de'], 'tog hand om':['ta hand om','cuidar; encargarse de'], 'tagit hand om':['ta hand om','cuidar; encargarse de'],
 'bädda rent':['bädda rent','cambiar la ropa de cama'], 'bäddar rent':['bädda rent','cambiar la ropa de cama'],
 'skiljs åt':['skiljas åt','separarse; despedirse'], 'skildes åt':['skiljas åt','separarse'],
 'hjälps åt':['hjälpas åt','ayudarse mutuamente'], 'hjälptes åt':['hjälpas åt','ayudarse mutuamente'],
 'åt sidan':['åt sidan','a un lado'], 'åt höger':['åt höger','hacia la derecha'], 'åt vänster':['åt vänster','hacia la izquierda'],
 'så synd':['så synd','qué pena'], 'ta examen':['ta examen','graduarse; obtener un título'],
 'tar examen':['ta examen','graduarse; obtener un título'], 'tog examen':['ta examen','graduarse; obtener un título'],
 'trots att':['trots att','a pesar de que'],
 'för att':['för att','para; para que (según contexto)'],
 'tycker om':['tycka om','gustar'], 'tyckte om':['tycka om','gustar'], 'tycka om':['tycka om','gustar'],
 'hälsar på':['hälsa på','visitar; saludar (según contexto)'], 'hälsade på':['hälsa på','visitar; saludar (según contexto)'], 'hälsa på':['hälsa på','visitar; saludar (según contexto)'],
 'i alla fall':['i alla fall','de todos modos; al menos'],
 'så småningom':['så småningom','poco a poco; con el tiempo'],
 'till och med':['till och med','incluso'],
 'huller om buller':['huller om buller','todo revuelto; sin orden'],
 'till vänster om':['till vänster om','a la izquierda de'],
 'till höger om':['till höger om','a la derecha de'],
 'stiger upp':['stiga upp','levantarse'], 'stiga upp':['stiga upp','levantarse'],
 'går ner':['gå ner','bajar; ponerse (el sol)'], 'gå ner':['gå ner','bajar'],
 'sätter upp':['sätta upp','montar; colocar'], 'sätta upp':['sätta upp','montar; colocar']
};

// v256: paradigms reused from existing Sveko verb usage and course cards.
const readingParticleCatalog={"andas in":["inhalar; inspirar",["andades in","andas in","andats in"]],"andas ut":["exhalar; espirar",["andades ut","andas ut","andats ut"]],"bestå av":["constar de",["bestod av","bestå av","består av","bestått av"]],"betala tillbaka":["devolver dinero",["betala tillbaka","betalade tillbaka","betalar tillbaka","betalat tillbaka"]],"blanda ihop":["mezclar; confundir",["blanda ihop","blandade ihop","blandar ihop","blandat ihop"]],"boka av":["cancelar una cita o reserva",["boka av","bokade av","bokar av","bokat av"]],"boka om":["cambiar una cita o reserva",["boka om","bokade om","bokar om","bokat om"]],"bygga om":["reformar",["bygg om","bygga om","byggde om","bygger om","byggt om"]],"bygga ut":["ampliar",["bygg ut","bygga ut","byggde ut","bygger ut","byggt ut"]],"byta om":["cambiarse de ropa",["byt om","byta om","byter om","bytt om","bytte om"]],"byta ut":["sustituir",["byt ut","byta ut","byter ut","bytt ut","bytte ut"]],"bära upp":["sostener; llevar hacia arriba",["bar upp","burit upp","bär upp","bära upp"]],"börja om":["volver a empezar",["börja om","började om","börjar om","börjat om"]],"dela upp":["dividir / repartir",["dela upp","delade upp","delar upp","delat upp"]],"dela ut":["repartir",["dela ut","delade ut","delar ut","delat ut"]],"dricka upp":["beberse todo",["drack upp","drick upp","dricka upp","dricker upp","druckit upp"]],"duka av":["recoger la mesa",["duka av","dukade av","dukar av","dukat av"]],"flytta in":["instalarse en una vivienda",["flytta in","flyttade in","flyttar in","flyttat in"]],"flytta ut":["marcharse de una vivienda",["flytta ut","flyttade ut","flyttar ut","flyttat ut"]],"fylla i":["rellenar",["fyll i","fylla i","fyllde i","fyller i","fyllt i"]],"följa med":["acompañar",["följ med","följa med","följde med","följer med","följt med"]],"följa upp":["hacer seguimiento",["följ upp","följa upp","följde upp","följer upp","följt upp"]],"förhandla fram":["conseguir mediante negociación",["förhandla fram","förhandlade fram","förhandlar fram","förhandlat fram"]],"ge bort":["regalar",["gav bort","ge bort","ger bort","gett bort","givit bort"]],"ge tillbaka":["devolver",["gav tillbaka","ge tillbaka","ger tillbaka","gett tillbaka","givit tillbaka"]],"ge upp":["rendirse",["gav upp","ge upp","ger upp","gett upp","givit upp"]],"glömma bort":["olvidarse de",["glöm bort","glömde bort","glömma bort","glömmer bort","glömt bort"]],"glömma kvar":["dejar algo olvidado",["glöm kvar","glömde kvar","glömma kvar","glömmer kvar","glömt kvar"]],"gå hemifrån":["salir de casa",["gick hemifrån","gå hemifrån","går hemifrån","gått hemifrån"]],"gå igenom":["repasar; atravesar; pasar por una experiencia",["gick igenom","gå igenom","går igenom","gått igenom"]],"gå in":["entrar",["gick in","gå in","går in","gått in"]],"gå ner":["bajar; ponerse (el sol)",["gick ner","gå ner","går ner","gått ner"]],"gå ner i vikt":["perder peso",["gick ner i vikt","gå ner i vikt","går ner i vikt","gått ner i vikt"]],"gå upp":["subir; levantarse",["gick upp","gå upp","går upp","gått upp"]],"göra klart":["terminar",["gjorde klart","gjort klart","gör klart","göra klart"]],"göra om":["rehacer, transformar",["gjorde om","gjort om","gör om","göra om"]],"hinna med":["tener tiempo para / alcanzar",["hann med","hinn med","hinna med","hinner med","hunnit med"]],"hitta på":["inventar / idear",["hitta på","hittade på","hittar på","hittat på"]],"hoppa av":["bajarse; abandonar (curso, proyecto)",["hoppa av","hoppade av","hoppar av","hoppat av"]],"hoppa in":["subirse; entrar de un salto; sustituir temporalmente",["hoppa in","hoppade in","hoppar in","hoppat in"]],"hoppa över":["saltarse; omitir",["hoppa över","hoppade över","hoppar över","hoppat över"]],"hyra ut":["dar en alquiler",["hyr ut","hyra ut","hyrde ut","hyrt ut"]],"hälsa på":["visitar",["hälsa på","hälsade på","hälsar på","hälsat på"]],"hämta ut":["recoger; retirar",["hämta ut","hämtade ut","hämtar ut","hämtat ut"]],"hålla med":["estar de acuerdo",["håll med","hålla med","håller med","hållit med","höll med"]],"jobba över":["hacer horas extra",["jobba över","jobbade över","jobbar över","jobbat över"]],"kasta bort":["tirar / desechar",["kasta bort","kastade bort","kastar bort","kastat bort"]],"kolla upp":["comprobar / investigar",["kolla upp","kollade upp","kollar upp","kollat upp"]],"komma fram":["llegar; salir a la luz",["kom fram","komma fram","kommer fram","kommit fram"]],"komma ihåg":["recordar",["kom ihåg","komma ihåg","kommer ihåg","kommit ihåg"]],"komma in":["entrar; llegar",["kom in","komma in","kommer in","kommit in"]],"komma på":["ocurrírsele; descubrir; sorprender a alguien",["kom på","komma på","kommer på","kommit på"]],"komma tillbaka":["volver",["kom tillbaka","komma tillbaka","kommer tillbaka","kommit tillbaka"]],"koppla av":["relajarse",["koppla av","kopplade av","kopplar av","kopplat av"]],"köpa in":["adquirir / aprovisionarse de",["köp in","köpa in","köper in","köpt in","köpte in"]],"ladda ner":["descargar",["ladda ner","laddade ner","laddar ner","laddat ner"]],"ladda upp":["subir archivos; prepararse; cargar",["ladda upp","laddade upp","laddar upp","laddat upp"]],"leta fram":["buscar hasta encontrar y sacar",["leta fram","letade fram","letar fram","letat fram"]],"leta upp":["localizar / encontrar buscando",["leta upp","letade upp","letar upp","letat upp"]],"ligga kvar":["seguir tumbado en el mismo sitio",["legat kvar","ligg kvar","ligga kvar","ligger kvar","låg kvar"]],"logga in":["iniciar sesión",["logga in","loggade in","loggar in","loggat in"]],"logga ut":["cerrar sesión",["logga ut","loggade ut","loggar ut","loggat ut"]],"lägga till":["añadir",["la till","lade till","lagt till","lägg till","lägga till","lägger till"]],"lägga undan":["guardar / ahorrar",["la undan","lade undan","lagt undan","lägg undan","lägga undan","lägger undan"]],"lämna in":["entregar",["lämna in","lämnade in","lämnar in","lämnat in"]],"lämna tillbaka":["devolver",["lämna tillbaka","lämnade tillbaka","lämnar tillbaka","lämnat tillbaka"]],"läsa igenom":["leer de principio a fin",["läs igenom","läsa igenom","läser igenom","läst igenom","läste igenom"]],"läsa på":["estudiar; informarse",["läs på","läsa på","läser på","läst på","läste på"]],"läsa ut":["terminar de leer; descifrar",["läs ut","läsa ut","läser ut","läst ut","läste ut"]],"låna ut":["prestar (a alguien)",["låna ut","lånade ut","lånar ut","lånat ut"]],"lösa in":["canjear",["lös in","lösa in","löser in","löst in","löste in"]],"lösa upp":["disolver; deshacer",["lös upp","lösa upp","löser upp","löst upp","löste upp"]],"må illa":["tener náuseas",["må illa","mådde illa","mår illa","mått illa"]],"packa in":["envolver; empaquetar",["packa in","packade in","packar in","packat in"]],"passa på":["aprovechar la ocasión",["passa på","passade på","passar på","passat på"]],"peka ut":["señalar / identificar",["peka ut","pekade ut","pekar ut","pekat ut"]],"planera in":["programar / incluir en el horario",["planera in","planerade in","planerar in","planerat in"]],"plocka bort":["retirar",["plocka bort","plockade bort","plockar bort","plockat bort"]],"plocka fram":["sacar / preparar",["plocka fram","plockade fram","plockar fram","plockat fram"]],"plocka undan":["recoger / guardar",["plocka undan","plockade undan","plockar undan","plockat undan"]],"plocka upp":["recoger / levantar",["plocka upp","plockade upp","plockar upp","plockat upp"]],"prata igenom":["hablar a fondo de algo",["prata igenom","pratade igenom","pratar igenom","pratat igenom"]],"prova på":["probar una actividad",["prova på","provade på","provar på","provat på"]],"räkna med":["contar con",["räkna med","räknade med","räknar med","räknat med"]],"räkna ut":["calcular / averiguar",["räkna ut","räknade ut","räknar ut","räknat ut"]],"röra om":["remover",["rör om","röra om","rörde om","rört om"]],"samla ihop":["reunir / recoger",["samla ihop","samlade ihop","samlar ihop","samlat ihop"]],"samla in":["recopilar; recoger",["samla in","samlade in","samlar in","samlat in"]],"sitta kvar":["seguir sentado en el mismo sitio",["satt kvar","sitt kvar","sitta kvar","sitter kvar","suttit kvar"]],"sitta ner":["sentarse / estar sentado",["satt ner","sitt ner","sitta ner","sitter ner","suttit ner"]],"sjunga med":["cantar acompañando a otros",["sjung med","sjunga med","sjunger med","sjungit med","sjöng med"]],"skicka in":["enviar / presentar",["skicka in","skickade in","skickar in","skickat in"]],"skicka tillbaka":["devolver; enviar de vuelta",["skicka tillbaka","skickade tillbaka","skickar tillbaka","skickat tillbaka"]],"skriva ner":["anotar",["skrev ner","skriv ner","skriva ner","skriver ner","skrivit ner"]],"skriva under":["firmar",["skrev under","skriv under","skriva under","skriver under","skrivit under"]],"skriva ut":["recetar; dar el alta; imprimir",["skrev ut","skriv ut","skriva ut","skriver ut","skrivit ut"]],"skära bort":["eliminar cortando",["skar bort","skurit bort","skär bort","skära bort"]],"skära upp":["trocear / cortar",["skar upp","skurit upp","skär upp","skära upp"]],"slänga bort":["tirar / desechar",["släng bort","slänga bort","slängde bort","slänger bort","slängt bort"]],"slänga ihop":["preparar rápidamente",["släng ihop","slänga ihop","slängde ihop","slänger ihop","slängt ihop"]],"sova över":["quedarse a dormir",["sov över","sova över","sover över","sovit över"]],"spela in":["grabar",["spela in","spelade in","spelar in","spelat in"]],"spela upp":["reproducir audio o vídeo",["spela upp","spelade upp","spelar upp","spelat upp"]],"springa på":["toparse con; correr sobre",["sprang på","spring på","springa på","springer på","sprungit på"]],"stanna kvar":["permanecer / quedarse",["stanna kvar","stannade kvar","stannar kvar","stannat kvar"]],"stiga upp":["levantarse",["steg upp","stig upp","stiga upp","stiger upp","stigit upp"]],"ställa in":["cancelar; ajustar; programar; colocar dentro",["ställ in","ställa in","ställde in","ställer in","ställt in"]],"ställa upp för":["apoyar / ayudar a",["ställ upp för","ställa upp för","ställde upp för","ställer upp för","ställt upp för"]],"stänga av":["apagar; desactivar; suspender",["stäng av","stänga av","stängde av","stänger av","stängt av"]],"stå kvar":["quedarse de pie en el mismo lugar",["stod kvar","stå kvar","står kvar","stått kvar"]],"stå upp":["estar de pie; levantarse",["stod upp","stå upp","står upp","stått upp"]],"säga till":["avisar",["sa till","sade till","sagt till","säg till","säga till","säger till"]],"sätta på":["poner; encender; poner en marcha",["satt på","satte på","sätt på","sätta på","sätter på"]],"sätta upp":["montar; colgar; colocar; establecer",["satt upp","satte upp","sätt upp","sätta upp","sätter upp"]],"ta emot":["recibir; acoger",["ta emot","tagit emot","tar emot","tog emot"]],"ta med":["llevar consigo; incluir",["ta med","tagit med","tar med","tog med"]],"ta reda på":["averiguar",["ta reda på","tagit reda på","tar reda på","tog reda på"]],"tala om":["contar; comunicar; hablar de",["tala om","talade om","talar om","talat om"]],"titta igenom":["revisar visualmente",["titta igenom","tittade igenom","tittar igenom","tittat igenom"]],"titta in":["asomarse; pasar a visitar",["titta in","tittade in","tittar in","tittat in"]],"titta ut":["mirar hacia fuera",["titta ut","tittade ut","tittar ut","tittat ut"]],"tycka om":["gustar",["tyck om","tycka om","tycker om","tyckt om","tyckte om"]],"vara med":["participar / estar presente",["var med","vara med","varit med","är med"]],"vinna tillbaka":["recuperar",["vann tillbaka","vinn tillbaka","vinna tillbaka","vinner tillbaka","vunnit tillbaka"]],"välja bort":["descartar / decidir no elegir",["valde bort","valt bort","välj bort","välja bort","väljer bort"]],"välja ut":["seleccionar",["valde ut","valt ut","välj ut","välja ut","väljer ut"]],"vända om":["dar media vuelta",["vänd om","vända om","vände om","vänder om","vänt om"]],"växa upp":["crecer / criarse",["vuxit upp","väx upp","växa upp","växer upp","växt upp","växte upp"]],"äta upp":["comerse todo",["ät upp","äta upp","äter upp","ätit upp","åt upp"]],"gå ut":["salir; irse afuera; vencer (plazo)",["gå ut","går ut","gick ut","gått ut"]],"ta ut":["sacar; retirar; coger (vacaciones)",["ta ut","tar ut","tog ut","tagit ut"]],"ta upp":["recoger; plantear; abordar; ocupar",["ta upp","tar upp","tog upp","tagit upp"]],"ta bort":["quitar; eliminar",["ta bort","tar bort","tog bort","tagit bort"]],"slå på":["encender; activar; golpear sobre",["slå på","slår på","slog på","slagit på"]],"slå av":["apagar; desactivar",["slå av","slår av","slog av","slagit av"]],"sätta ihop":["juntar; montar",["sätt ihop","sätta ihop","sätter ihop","satte ihop","satt ihop"]],"sätta in":["introducir; depositar; instaurar (tratamiento)",["sätt in","sätta in","sätter in","satte in","satt in"]],"lägga ner":["dejar; abandonar; dedicar (tiempo); cerrar",["lägg ner","lägga ner","lägger ner","lade ner","la ner","lagt ner"]],"lägga om":["cambiar; reorganizar; volver a vendar",["lägg om","lägga om","lägger om","lade om","la om","lagt om"]],"stå ut":["aguantar; soportar",["stå ut","står ut","stod ut","stått ut"]],"säga upp":["rescindir; despedir",["säg upp","säga upp","säger upp","sa upp","sade upp","sagt upp"]],"ta igen":["recuperar; compensar",["ta igen","tar igen","tog igen","tagit igen"]]};
function readingParticleMeaning(base,meaning,raw,end){
 const after=raw.slice(end).split(/[.!?;\n]/,1)[0].toLowerCase();
 if(base==='skriva ut'){
  // Prefer the first recognized direct-object noun, not a later complement.
  const object=after.trim().split(/\s+/).slice(0,5).join(' ').split(/\b(?:med|på|till|åt|från|för|över|och|men)\b/u,1)[0];
  const hit=object.match(/\b(recept(?:et|en)?|läkemedel|medicin(?:en|er)?|patient(?:en|er|erna)?|sjukhuset|avdelningen|papper(?:et|na)?|dokument(?:et|en)?|biljett(?:en|er)?|text(?:en|er)?|fil(?:en|er)?|list(?:a|an|or|orna)|rapport(?:en|er)?|blankett(?:en|er)?)\b/u)?.[1];
  if(hit&&/^(recept|läkemedel|medicin)/.test(hit))return 'recetar; expedir una receta';
  if(hit&&/^(patient|sjukhus|avdelning)/.test(hit))return 'dar el alta';
  if(hit)return 'imprimir';
 }
 // Infer specific meanings only when an object is explicitly present. Otherwise retain all senses.
 const object=after.trim().replace(/^(?:(?:en|ett|den|det|de|sin|sitt|sina|min|mitt|mina|hans|hennes)\s+)?/u,'').split(/\s+/).slice(0,3).join(' ');
 const rules={
  'ställa in':[[/^(möte|mötet|resa|resan|lektion|lektionen|besök|besöket|operation|operationen|träning|konsert|tåg|flyg)/u,'cancelar'],[/^(alarm|larm|temperatur|tidtagare|klock|timer|radio|apparat|kamera)/u,'ajustar; configurar']],
  'sätta på':[[/^(tv|teve|radio|lamp|ljus|musik|ugnen|spis|apparat|dator)/u,'encender; poner en marcha'],[/^(jack|tröj|möss|skor|plåster|bandage)/u,'poner; colocar']],
  'hoppa av':[[/^(kurs|utbildning|program|projekt|studier)/u,'abandonar; dejar'],[/^(buss|tåg|cykel|spårvagn)/u,'bajarse']],
  'ta ut':[[/^(pengar|kontant|sedlar)/u,'retirar dinero'],[/^(semester|ledighet)/u,'tomarse (vacaciones o permiso)']],
  'ta upp':[[/^(fråg|problem|ämne)/u,'plantear; abordar'],[/^(plats|tid|utrymme)/u,'ocupar']],
  'sätta in':[[/^(behandling|läkemedel|medicin|antibiotika)/u,'instaurar; iniciar un tratamiento'],[/^(pengar|belopp)/u,'depositar']],
  'lägga om':[[/^(sår|förband)/u,'cambiar el vendaje; hacer una cura'],[/^(schema|plan|rutiner)/u,'reorganizar; modificar']],
  'slå på':[[/^(tv|teve|radio|lamp|ljus|musik|dator|apparat)/u,'encender; activar']],
  'slå av':[[/^(tv|teve|radio|lamp|ljus|musik|dator|apparat)/u,'apagar; desactivar']]
 };
 for(const [pattern,label] of rules[base]||[])if(pattern.test(object))return label;
 return meaning;
}
const readingParticleStarts=new Map();
for(const [base,[meaning,forms]] of Object.entries(readingParticleCatalog))for(const form of forms){const parts=form.split(' ');if(!readingParticleStarts.has(parts[0]))readingParticleStarts.set(parts[0],[]);readingParticleStarts.get(parts[0]).push({base,meaning,parts});}
// Explicit paradigms for common reflexive verbs. The subject can intervene in
// V2 clauses/questions; only matching subject/object pairs are accepted.
const readingReflexives=[
 ['lägga sig','acostarse',['lägga','lägg','lägger','lade','la','lagt']],
 ['sätta sig','sentarse',['sätta','sätt','sätter','satte','satt']],
 ['känna sig','sentirse',['känna','känn','känner','kände','känt']],
 ['klara sig','arreglárselas',['klara','klarar','klarade','klarat']],
 ['bry sig','preocuparse; importarle',['bry','bryr','brydde','brytt']],
 ['gifta sig','casarse',['gifta','gifter','gifte','gift']],
 ['bestämma sig','decidirse',['bestämma','bestäm','bestämmer','bestämde','bestämt']],
 ['resa sig','levantarse',['resa','res','reser','reste','rest']],
 ['vända sig','volverse; dirigirse',['vända','vänd','vänder','vände','vänt']],
 ['skynda sig','darse prisa',['skynda','skyndar','skyndade','skyndat']],
 ['tvätta sig','lavarse',['tvätta','tvättar','tvättade','tvättat']],
 ['lära sig','aprender',['lära','lär','lärde','lärt']],
 ['ta av sig','quitarse (ropa)',['ta','tar','tog','tagit'],'av'],
 ['ta på sig','ponerse (ropa); asumir',['ta','tar','tog','tagit'],'på'],
 ['klä på sig','vestirse',['klä','klär','klädde','klätt'],'på']
];
const readingReflexiveSubjects={jag:'mig',du:'dig',han:'sig',hon:'sig',den:'sig',det:'sig',man:'sig',vi:'oss',ni:'er',de:'sig'};
function readingLexemes(raw){return [...raw.matchAll(/[\p{L}\p{N}]+/gu)].map(m=>({word:m[0].toLowerCase(),start:m.index,end:m.index+m[0].length}))}
function readingMatches(raw){
 const candidates=[],tokens=readingLexemes(raw);
 const adjacent=(a,b)=>a&&b&&/^[ \t]+$/.test(raw.slice(a.end,b.start));
 const add=(start,end,base,meaning,pos)=>candidates.push({start,end,surface:raw.slice(start,end),base,meaning,pos,kind:'expression'});
 for(const [surface,[base,meaning]] of Object.entries(readingExpressions)){
  const parts=surface.split(' ');
  for(let i=0;i+parts.length<=tokens.length;i++){
   if(!parts.every((w,j)=>tokens[i+j].word===w&&(!j||adjacent(tokens[i+j-1],tokens[i+j]))))continue;
   // Tänk om + coordinated imperative is a particle verb, not a hypothetical clause.
   const after=tokens[i+parts.length];
   if(surface==='tänk om'&&adjacent(tokens[i+1],after)&&after.word==='och')add(tokens[i].start,tokens[i+1].end,'tänka om','reconsiderar; cambiar de idea','verb');
   else add(tokens[i].start,tokens[i+parts.length-1].end,base,meaning);
  }
 }
 // Existing course and exercise paradigms; permit a subject/adverb between verb and particle.
 for(let i=0;i<tokens.length;i++)for(const p of readingParticleStarts.get(tokens[i].word)||[]){
  let j=i+1;const next=()=>adjacent(tokens[j-1],tokens[j]);
  const before=tokens[i-1];const finite=p.parts[0]!==p.base.split(' ')[0];
  if(finite&&next()&&readingReflexiveSubjects[tokens[j].word]&&!(adjacent(before,tokens[i])&&readingReflexiveSubjects[before.word]))j++;
  if(next()&&['inte','aldrig','också','alltid','nog','gärna','bara'].includes(tokens[j].word))j++;
  if(!p.parts.slice(1).every((word,k)=>tokens[j+k]?.word===word&&adjacent(tokens[j+k-1],tokens[j+k])))continue;
  const end=tokens[j+p.parts.length-2].end;
  const meaning=readingParticleMeaning(p.base,p.meaning,raw,end);
  // Replace equal-span manual glosses only for explicitly contextualized particles.
  for(let k=candidates.length-1;k>=0;k--)if(candidates[k].start===tokens[i].start&&candidates[k].end===end&&candidates[k].base===p.base)candidates.splice(k,1);
  add(tokens[i].start,end,p.base,meaning,'verb');
 }
 for(const [base,meaning,forms,particle] of readingReflexives){
  for(let i=0;i<tokens.length;i++){
   if(!forms.includes(tokens[i].word))continue;
   let j=i+1,subject=null;
   const next=()=>adjacent(tokens[j-1],tokens[j]);
   if(next()&&readingReflexiveSubjects[tokens[j].word])subject=tokens[j++].word;
   if(next()&&['inte','aldrig','också','alltid','nog'].includes(tokens[j].word))j++;
   if(particle&&next()&&tokens[j].word===particle)j++;else if(particle)continue;
   if(!next())continue;
   const object=tokens[j].word;
   if(!Object.values(readingReflexiveSubjects).includes(object)||subject&&readingReflexiveSubjects[subject]!==object)continue;
   // If a pronoun immediately precedes the verb, reject a mismatch too.
   const before=tokens[i-1];if(!subject&&adjacent(before,tokens[i])&&readingReflexiveSubjects[before.word]&&readingReflexiveSubjects[before.word]!==object)continue;
   add(tokens[i].start,tokens[j].end,base,meaning,'verb');
  }
 }
 // Longest match first, with stable left-to-right tie breaking.
 const hits=[];
 for(const x of candidates.sort((a,b)=>(b.end-b.start)-(a.end-a.start)||a.start-b.start))if(!hits.some(y=>x.start<y.end&&x.end>y.start))hits.push(x);
 return hits.sort((a,b)=>a.start-b.start);
}
function readingPhraseAt(hits,start,end){return hits.find(x=>start>=x.start&&end<=x.end)||null}
// Conservative local disambiguation: when syntax is insufficient, expose all
// exact lemma/form candidates instead of silently choosing a false meaning.
function readingSense(raw,tokens,i){
 const t=tokens[i],w=t.word;
 const adjacent=(a,b)=>a&&b&&/^[ \t]+$/.test(raw.slice(a.end,b.start));
 const prev=adjacent(tokens[i-1],t)?tokens[i-1].word:'',next=adjacent(t,tokens[i+1])?tokens[i+1].word:'';
 const prev2=prev&&adjacent(tokens[i-2],tokens[i-1])?tokens[i-2].word:'',next2=next&&adjacent(tokens[i+1],tokens[i+2])?tokens[i+2].word:'';
 const subject=Object.prototype.hasOwnProperty.call(readingReflexiveSubjects,prev);
 const make=(base,meaning,pos)=>({kind:'sense',start:t.start,end:t.end,surface:raw.slice(t.start,t.end),base,meaning,pos});
 // Context rules require overt syntactic cues. Otherwise keep alternative cards.
 const copula=/^(är|var|vara|blir|blev|bli|verkar|verkade|låter|låta|känns|kändes|ser)$/;
 const neuter=/^(ett|detta|något|inget|mitt|ditt|sitt|vårt|ert)$/;
 const degree=/^(så|ganska|väldigt|mycket|ovanligt|särskilt|riktigt|helt|för|alldeles)$/;
 const advVerbs=/^(går|gick|springer|sprang|springa|rusar|rusade|landar|landade|föll|faller|sitter|satt|sitta|sover|sov|somnar|somnade|vaknar|vaknade|vakna|skriver|skrev|pratar|pratade|talar|talade|skrattar|skrattade|ropar|ropade|skäller|arbetar|arbetade|arbeta|arbetat|håller|höll|blåser|blåste|tar|tog|slog|slår|kör|körde|hittade|hittar|lagar|laga|låt|lyssnar)$/;
 const manner={hårt:['hård','duro/intenso','con fuerza; intensamente'],högt:['hög','alto','en voz alta; a gran altura'],tidigt:['tidig','temprano','temprano'],snabbt:['snabb','rápido','rápidamente'],lugnt:['lugn','tranquilo','tranquilamente'],rakt:['rak','recto','directamente; en línea recta'],kort:['kort','corto','brevemente'],ovanligt:['ovanlig','inusual','inusualmente'],enkelt:['enkel','sencillo','fácilmente'],dåligt:['dålig','malo','mal'],normalt:['normal','normal','normalmente'],gott:['god','bueno','bien'],svårt:['svår','difícil','con dificultad'],roligt:['rolig','divertido','de manera divertida'],helt:['hel','entero','completamente'],riktigt:['riktig','verdadero','realmente'],särskilt:['särskild','especial','especialmente'],faktiskt:['faktisk','real','de hecho']};
 const nextAdj=/^(bra|dåligt|normalt|naturligt|omöjligt|möjligt|tyst|lugn|lugnt|klok|fin|fint|hårt|snabbt|vackert|stressad|glad|trötta|mycket|traditionell|annat|ensamma|stor|stort|länge)$/;
 const modal=/^(att|ska|skulle|kan|kunde|kunna|vill|ville|velat|vilja|måste|får|fick|brukar|brukade|försöker|försökte|försöka|försökt|lyckats|slippa|vågade)$/;
 // Grammatical tests for homographs: the nearby cue must be inside the sentence.
 const nounCue=/^(en|ett|den|det|de|min|mitt|mina|din|ditt|dina|sin|sitt|sina|hans|hennes|vår|vårt|våra|er|ert|era|deras)$/;
 const possessive=/^(min|mitt|mina|din|ditt|dina|sin|sitt|sina|hans|hennes|vår|vårt|våra|er|ert|era|deras)$/;
 const negOrAdv=/^(inte|bara|också|kanske|gärna|hellre|aldrig|knappt|alltid|nog|verkligen)$/;
 const verbCue=modal.test(prev)||negOrAdv.test(prev)&&modal.test(prev2)||subject&&modal.test(prev2);
 const adjectiveCue=/^(perfekt|rädda|trevligt|ensam|ensamma|ironisk|ovänlig|modig|tyst|glad|glada|snäll|trött|svensk|bra|dålig|lycklig|sjuk)$/;
 if(w==='helst')return make('gärna','superlativo: preferiblemente; de preferencia','adverb');
 if(w==='hellre')return make('gärna','comparativo: preferir; más bien','adverb');
 if(w==='kör'&&(/^(en|min|din|sin|hans|hennes|vår|deras)$/.test(prev)||prev==='i'&&/^(sjunger|sjöng|sjunga)$/.test(prev2)))return make('kör','sustantivo: coro','noun-en');
 if(w==='kör'&&(subject||/^(bil|bilen|buss|bussen|hem|fort|sakta|försiktigt)$/.test(next)))return make('köra','verbo: conducir','verb');
 if(w==='redan'&&(subject||copula.test(prev)||/^(har|hade|sitter|satt|som|och|började|börjat|skulle|ska|kom|gick)$/.test(prev)||/^(har|hade|är|var|gått|ätit|diskuterat|spridit|sålt|börjat|borta|trött|sent|över|röd)$/.test(next)))return make('redan','adverbio: ya','adverb');
 if(w==='hem'&&/^(ta|tar|tog|föra|förde|följa|följde|följer|hämta|hämtade|skicka|skickade|bjuda|bjöd|kör|körde|gå|gick|kom|kommer|reste)$/.test(prev2)&&/^(mig|dig|honom|henne|oss|er|dem)$/.test(prev))return make('hem','adverbio de dirección: a casa','adverb');
 if(w==='vara'&&adjectiveCue.test(next)&&/^(själv|honom|henne|oss|dem)$/.test(prev)&&modal.test(prev2))return make('vara','infinitivo: ser/estar','verb');
 if(w==='engelska'&&/^(prata|pratar|tala|talar|läsa|läser|på)$/.test(prev))return make('engelska','sustantivo: idioma inglés','noun-en');
 if(w==='speciellt'&&neuter.test(prev)&&/^(ljus|sätt|fall|tillfälle)$/.test(next))return make('speciell','adjetivo neutro: especial','adjective');
 if(w==='speciellt'&&prev==='något'&&!next)return make('speciell','adjetivo neutro: especial','adjective');
 if(w==='rätt'&&subject&&next==='i'&&/^(har|hade)$/.test(prev2))return make('rätt','sustantivo: razón','noun-en');
 if(w==='fast'&&/^(bättre|sämre|han|hon|jag|vi|de|du|det)$/.test(next)&&prev&&!nounCue.test(prev))return make('fast','conjunción: aunque; pero','conj');
 if(w==='vara'&&((negOrAdv.test(prev)&&adjectiveCue.test(next))||verbCue&&next))return make('vara','infinitivo: ser/estar','verb');
 if(w==='vara'&&/^(tillsammans|hemma|borta|kvar|med|hos)$/.test(next)&&!nounCue.test(prev))return make('vara','infinitivo: ser/estar','verb');
 if(['få','resa','vilja','tro'].includes(w)&&verbCue)return make(w,{få:'infinitivo: recibir; conseguir; poder',resa:'infinitivo: viajar',vilja:'infinitivo: querer',tro:'infinitivo: creer'}[w],'verb');
 if(w==='tro'&&next==='att'&&!nounCue.test(prev)||w==='tro'&&/^(knappt|aldrig|ville|vill|kunde|kan)$/.test(prev))return make('tro','verbo: creer','verb');
 if(w==='tro'&&possessive.test(prev))return make('tro','sustantivo: fe; creencia','noun-en');
 if(w==='vilja'&&/^(verkar|verkade|skulle|vill|ville|kunde|kan|måste)$/.test(prev))return make('vilja','infinitivo: querer','verb');
 if(w==='vilja'&&possessive.test(prev))return make('vilja','sustantivo: voluntad','noun-en');
 if(w==='bara'&&/^(kunde|kan|vill|ville|skulle|ska|måste|har|hade|är|var|målar|grälar|predikade|viskade|låna|hjälpa|använda|vara|va|sova|säger|sa|sade|stannade|nybörjare|vertikalt|kort|ärlig|själva|sin|sitt|hennes|hans)$/.test(next))return make('bara','adverbio: solamente','adverb');
 if(w==='hem'&&next==='till'&&!neuter.test(prev)&&!possessive.test(prev))return make('hem','adverbio de dirección: a casa','adverb');
 if(w==='hem'&&/^(långsamt|snabbt|ensam|tillsammans)$/.test(prev)&&/^(går|gick|vandrar|vandrade|kommer|kom|åker|åkte|springer|sprang)$/.test(prev2))return make('hem','adverbio de dirección: a casa','adverb');
 if(w==='hem'&&prev==='eget'&&next!=='till')return make('hem','sustantivo: hogar','noun-ett');
 if(w==='vår'&&/^(lilla|nya|gamla|egen|egna|grupp|gruppen|mor|far|by|kanot|respekt|paddlingssemester|präst|hund|familj|vän|lärare|bil|skola|stad|sommarstuga)$/.test(next))return make('vår','posesivo: nuestro/a','pronoun');
 if(w==='vår'&&/^(i|till|nästa|förra|varje|denna)$/.test(prev)&&!next)return make('vår','sustantivo: primavera','noun-en');
 if(w==='rätt'&&/^(ha|har|hade|haft|få|får|fick)$/.test(prev)&&(!next||/^(i|att|om|till)$/.test(next)))return make('rätt','sustantivo: razón, derecho','noun-en');
 if(w==='rätt'&&/^(skor|svar|ord|håll|väg|person|tid|sak|plats)$/.test(next))return make('rätt','adjetivo: correcto/a','adjective');
 if(w==='rätt'&&/^(bra|så|mycket|stor|stort|liten|litet|svårt|länge)$/.test(next))return make('rätt','adverbio: bastante','adverb');
 if(w==='fel'&&/^(något|inget|ett|mitt|ditt|sitt|vårt|ert|deras|hans|hennes)$/.test(prev))return make('fel','sustantivo: error','noun-ett');
 if(w==='fel'&&/^(håll|väg|svar|tid|plats|person|ord|buss)$/.test(next))return make('fel','adjetivo: incorrecto','adjective');
 if(w==='sent'&&(/^(för|redan|ganska|väldigt|så|mycket)$/.test(prev)||/^(kom|kommer|gick|somnade|vaknade|arbetade)$/.test(prev))&&!neuter.test(prev2))return make('sent','adverbio: tarde','adverb');
 if(w==='sent'&&neuter.test(prev)&&next)return make('sen','adjetivo neutro: tardío','adjective');
 if(w==='död'&&possessive.test(prev)||w==='död'&&prev.endsWith('ns'))return make('död','sustantivo: muerte','noun-en');
 if(w==='död'&&copula.test(prev)||w==='död'&&prev==='en'&&next==='björn')return make('död','adjetivo: muerto/a','adjective');
 if(w==='nära'&&/^(varandra|värmen|havet|staden|stationen)$/.test(next))return make('nära','cerca de (proximidad)','prep');
 if(w==='lika'&&/^(bra|dåligt|stor|stort|stora|mycket|viktig|viktigt|fattiga|varm|varmt|varma|försiktigt|snabbt|långsamt)$/.test(next))return make('lika','adverbio: igual de','adverb');
 if(w==='svensk'&&copula.test(prev)||w==='svensk'&&/^(historia|ketchup|mat|medborgare|kultur|vän|lärare)$/.test(next))return make('svensk','adjetivo: sueco/a','adjective');
 if(w==='svenska'&&/^(första|bästa|en|min|din|sin)$/.test(prev)&&/^(vän|väninna|lärare|bok|film|sång|text)$/.test(next))return make('svensk','adjetivo: sueco/a','adjective');
 if(w==='svenska'&&/^(sig|bra)$/.test(prev)&&/^(lär|lära|talar|tala|pratar|prata)$/.test(prev2))return make('svenska','sustantivo: idioma sueco','noun-en');
 if(w==='kalla'&&/^(den|det|de|många|flera|dessa)$/.test(prev)&&/^(luften|nätter|vintermorgonen|dagar|kvällar|vindar)$/.test(next))return make('kall','adjetivo: frío/a','adjective');
 if(w==='öppna'&&/^(sitt|kyrkans|den|det|de)$/.test(prev)&&/^(fönster|dörr|dörrar|fönstren)$/.test(next))return make('öppen','adjetivo: abierto/a','adjective');
 if(w==='öppet'&&next==='hus')return make('öppen','adjetivo neutro: abierto','adjective');
 if(w==='fullt'&&next==='av'&&!neuter.test(prev))return make('full','adjetivo neutro: lleno de','adjective');
 if(w==='rädda'&&next==='för'&&/^(vara|är|var|blev|blir|inte)$/.test(prev))return make('rädd','adjetivo plural: asustados','adjective');
 if(w==='riktigt'&&prev==='på'&&!next)return make('riktigt','expresión på riktigt: de verdad','adverb');
 if(w==='vanligt'&&prev==='som')return make('vanlig','expresión som vanligt: como de costumbre','adjective');
 if(w==='rakt'&&next==='fram')return make('rakt','adverbio: recto, hacia delante','adverb');
 if(w==='djupt'&&neuter.test(prev)&&next==='andetag')return make('djup','adjetivo neutro: profundo','adjective');
 if(w==='djupt'&&/^(sover|sov|somnar|somnade|andas|andades)$/.test(prev))return make('djupt','adverbio: profundamente','adverb');
 if(w==='kronor'&&/^(tre|fyra|fem|sex|sju|åtta|nio|tio|tolv|tjugo)$/.test(prev))return make('krona','sustantivo plural: coronas suecas','noun-en');
 if(w==='döda'&&/^(den|sin|min|din|hans|hennes)$/.test(prev)&&next)return make('död','adjetivo: muerto/a','adjective');
 if(w==='starkt'&&prev==='smakar')return make('starkt','adverbio: fuerte; intensamente','adverb');
 if(w==='säkert'&&next==='alla')return make('säkert','adverbio: seguramente','adverb');
 if(w==='helt'&&/^(förstår|förstod|vara|är|var)$/.test(prev)&&(!next||next==='utan'))return make('helt','adverbio: completamente','adverb');
 if(w==='svårt'&&prev==='så'&&next==='att')return make('svår','adjetivo neutro: difícil','adjective');
 if(w==='gott'&&prev==='så'&&!next)return make('god','adjetivo neutro: bueno','adjective');
 if(w==='ont'&&next==='i'&&/^(det|och)$/.test(prev))return make('ont','expresión ont i: dolor en','adverb');
 if(w==='vara'&&modal.test(prev))return make('vara','infinitivo: ser/estar','verb');
 if(w==='vara'&&/^(en|den|varje|någon|vilken)$/.test(prev))return make('vara','sustantivo: mercancía','noun-en');
 if(w==='få'&&modal.test(prev))return make('få','infinitivo: recibir; poder; conseguir','verb');
 if(w==='få'&&/^(så|väldigt|ganska|mycket|endast)$/.test(prev))return make('få','cuantificador: pocos/as','adjective');
 if(w==='resa'&&modal.test(prev))return make('resa','infinitivo: viajar','verb');
 if(w==='resa'&&/^(en|sin|min|din|vår|lång|svår|på)$/.test(prev))return make('resa','sustantivo: viaje','noun-en');
 if(w==='bara'&&/^(tio|fem|fyra|två|tre|ett|en|tills|att|kvar|vad|för|i|vertikalt|vilja|våga|försökt)$/.test(next))return make('bara','adverbio: solamente','adverb');
 if(w==='bara'&&/^(ben|fötter|armar|händer|axlar)$/.test(next))return make('bar','adjetivo plural: desnudo/sin cubrir','adjective');
 if(w==='egen'&&/^(en|min|din|sin|hans|hennes|vår|er|deras)$/.test(prev))return make('egen','adjetivo: propio/a','adjective');
 if(w==='egna'&&/^(mina|dina|sina|hans|hennes|våra|era|deras)$/.test(prev))return make('egen','adjetivo plural: propios/as','adjective');
 if(w==='svårt'&&/^(har|hade|ha)$/.test(prev)&&next==='att')return make('svår','expresión ha svårt att: tener dificultad para','adjective');
 if(w==='klockan'&&(/^\s+\d/.test(raw.slice(t.end))||/^(ett|två|tre|fyra|fem|sex|sju|åtta|nio|tio|elva|tolv)$/.test(next)))return make('klocka','hora: a las…','noun-en');
 if(w==='långsamt'&&/^(svarar|förändras|nickar|vandrar|gick|gled|talar|går|springer)$/.test(prev))return make('långsamt','adverbio: lentamente','adverb');
 if(w==='hem'){
  if(/^(gå|går|gick|gått|komma|kommer|kom|kommit|åka|åker|åkte|åkt|resa|reser|reste|cyklar|cyklade|springa|springer|sprang|vända|vänder|vände|tillbaka|väg|vägen|skicka|skickade|flytta|flyttade|bjuda|bjöd|kördes)$/.test(prev))return make('hem','adverbio de dirección: a casa','adverb');
  if(neuter.test(prev)||/^(litet|lilla|tryggt|trygga|nytt|fint)$/.test(prev))return make('hem','sustantivo: hogar','noun-ett');
 }
 if(w==='hela'&&/^(dagen|natten|veckan|månaden|året|tiden|vägen|livet|världen|familjen|huset|staden|landet|stunden|kvällen|morgonen|sommaren|vintern|gruppen|klassen|resan|kontoret|himlen|naturen|kroppen|semestern|augusti|sanningen|släkten|trakten|byn|bröllopssällskapet|tre|sitt|sin|mitt|min|ditt|hennes|den)$/.test(next))return make('hel','adjetivo: entero/a; todo/a','adjective');
 if(w==='del'&&/^(en|egen|sin|enda|stor|liten)$/.test(prev))return make('del','sustantivo: parte','noun-en');
 if(w==='svenska'&&/^(på|tala|talar|prata|pratar|läsa|läst|läser|lära|lär)$/.test(prev))return make('svenska','sustantivo: el idioma sueco','noun-en');
 if(w==='svenska'&&/^(ord|traditioner|studenter|vänner|böcker)$/.test(next))return make('svensk','adjetivo plural/definido: sueco/a','adjective');
 if(w==='nära'&&/^(mig|dig|honom|henne|oss|er|dem|vattnet|stadsporten)$/.test(next))return make('nära','cerca de (proximidad)','prep');
 if(w==='nära'&&next==='att')return make('nära','cerca de; a punto de','adverb');
 if(w==='kort'&&/^(några|flera|fler|många)$/.test(prev))return make('kort','sustantivo: tarjeta; foto','noun-ett');
 if(w==='kort'&&next==='därefter')return make('kort','adverbio: poco después','adverb');
 if(w==='fast'&&/^(bundit|sy|sytt|håller|höll|sitter|satt)$/.test(prev))return make('fast','adverbio/partícula: fijo, sujeto','adverb');
 if(w==='rest'&&/^(har|hade)$/.test(prev))return make('resa','supino de resa: viajado','verb');
 if(w==='eget'&&/^(ett|sitt|mitt|ditt|något|deras|familjens)$/.test(prev))return make('egen','adjetivo: propio/a','adjective');
 if(w==='ont'&&/^(har|hade|gör|gjorde)$/.test(prev))return make('ont','dolor; hacer daño','adverb');
 if(manner[w]){
  const [base,adj,adv]=manner[w];
  if(w==='faktiskt')return make(w,'adverbio: '+adv,'adverb');
  if(neuter.test(prev)&&next&&!nextAdj.test(next)||copula.test(prev)&&['svårt','roligt','gott','lugnt','normalt','dåligt'].includes(w))return make(base,'adjetivo neutro: '+adj,'adjective');
  if(w==='gott'&&next==='humör')return make('god','adjetivo neutro: bueno','adjective');
  if(w==='helt'&&/^(år|berg|område|hus|liv|dygn)$/.test(next))return make('hel','adjetivo neutro: entero','adjective');
  if(w==='riktigt'&&next==='hem')return make('riktig','adjetivo neutro: verdadero','adjective');
  if(advVerbs.test(prev)||nextAdj.test(next)&&['helt','riktigt','särskilt','ovanligt','tillräckligt'].includes(w)||w==='tidigt'&&prev==='upp'||w==='riktigt'&&prev==='inte')return make(w,'adverbio: '+adv,'adverb');
 }
 if(w==='rädda'){
  if(/^(ska|skulle|kan|kunde|vill|ville|måste|behöver|försöker|att)$/.test(prev))return make('rädda','verbo: salvar; rescatar','verb');
  if(/^(är|var|blir|blev|verkade|känner)$/.test(prev))return make('rädd','adjetivo plural/definido: asustados/as','adjective');
 }
 if(w==='mygg'||w==='myggen')return make('mygg','mosquitos, en sentido colectivo','noun-ett');
 if(w==='åt'){
  if(subject&&(!next||/^(mat|middag|frukost|lunch|bröd|fisk|kött|gröt|glass|en|ett|mycket|lite|upp|i|på)$/.test(next))||prev==='och'&&/^(i|på|upp)$/.test(next))return make('äta','pretérito de äta: comió/comieron','verb');
  if(/^(åt|skrattar|skrattade|skratta|vinkar|vinkade|vinka|säger|säga|sa|sade|skälla|skällde|sparkar|lutar|skriver|skrev|ger|gav|gick)$/.test(prev))return make('åt','preposición: a, para, hacia (según la frase)','prep');
 }
 if(w==='var'){
  if(subject&&next&&!['och','sin','sitt','sina'].includes(next))return make('vara','pretérito de vara: era/estaba','verb');
  if(!prev&&/^(är|finns|bor|ligger|ska|kan|kommer|går|var|har|hade|jobbar)$/.test(next))return make('var','adverbio interrogativo: dónde','adverb');
 }
 if(w==='såg'&&subject)return make('se','pretérito de se: vio/veía','verb');
 if(w==='får'&&subject&&next)return make('få','presente de få: recibe/puede','verb');
 return null;
}
function readingLookupCandidates(entries,base,lemma,context,clean){
 const surface=clean(context?.surface||lemma),lookup=clean(context?.base||base);
 const pos=e=>['verb','aux verb'].includes(e.pos)?'verb':e.pos;
 const literal=entries.filter(e=>e.lemma===lookup);
 const alternatives=entries.filter(e=>e.lemma===surface||e.forms.includes(surface));
 const contextual=context?literal.filter(e=>!context.pos||pos(e)===context.pos):[];
 const exact=context?contextual:entries.filter(e=>literal.includes(e)||alternatives.includes(e));
 return {exact,alternatives,contextual};
}
function readingTokens(raw,renderToken){
 const hits=readingMatches(raw),tokens=readingLexemes(raw);let out='',at=0;
 tokens.forEach((t,i)=>{out+=bkE(raw.slice(at,t.start));out+=renderToken(raw.slice(t.start,t.end),t.start,readingPhraseAt(hits,t.start,t.end)||readingSense(raw,tokens,i));at=t.end});
 return out+bkE(raw.slice(at));
}

function bkPages(x,n){
 if(n===7)return bkParse(x);
 return x.map(([line,es],j)=>{let ix=0;return readingTokens(line,(t,i,phrase)=>{
 const k=t.toLowerCase(),sense=es[ix++],base=({heter:'heta',talar:'tala',bor:'bo',ringer:'ringa',duschar:'duscha',cyklar:'cykla',lägenhet:'lägenhet',ryggsäcken:'ryggsäck',skrivit:'skriva',tvättade:'tvätta',köpte:'köpa',tåget:'tåg',möter:'möta',räkor:'räka',bryggan:'brygga',vandringen:'vandring',väckarklockan:'väckarklocka',föräldrar:'förälder',vänner:'vän',fyllde:'fylla',stannade:'stanna',går:'gå',är:'vara',äter:'äta',har:'ha',dricker:'dricka',sitter:'sitta',pratar:'prata',åker:'åka',ska:'ska',kommer:'komma',tänker:'tänka',tittar:'titta',springer:'springa',finns:'finnas',vaknar:'vakna',gifta:'gifta sig',gifter:'gifta sig',vet:'veta',väggen:'vägg',fönstren:'fönster',lägenheten:'lägenhet'})[k]||k;
 return '<button class="bk-token" data-bk-word="'+bkE(JSON.stringify({t,sense,base,lemma:base,es:sense,n:j,phrase}))+'">'+t+'</button>'
 })})
}
function bkSave(){
 const old=document.getElementById('dn-track');
 save();render();
 const next=document.getElementById('dn-track');
 if(old&&next&&old.src===next.src){next.replaceWith(old)}
}
function bkParse(raw){
 let ix=0;return raw.trim().split(/\n\s*\n/).map((p,n)=>{
 const dialogue=readingDialogueParts(p);if(dialogue)p=dialogue.text;
 const tokens=readingLexemes(p),lower=tokens.map(x=>x.word);let j=0;
 const content=readingTokens(p,(t,i,phrase)=>{
 const k=lower[j],key=Object.keys(bookPhrases).find(f=>{const parts=f.split(' ');return parts.some((v,offset)=>{const start=j-offset;return v===k&&start>=0&&parts.every((word,k)=>tokens[start+k]?.word===word&&(!k||/^[ \t]+$/.test(p.slice(tokens[start+k-1].end,tokens[start+k].start))))})});
 const override={ 'en fin':'un','en liten':'una','en ö':'una','en underbar':'una','en klippa':'una','för lite':'para','på en':'sobre','vill ha':'quiero','säger de':'dicen','så hungrig':'tan','har en':'pasan','ha tio':'tomar','den så':'él (el velero)','är perfekt':'es','spelar gitarr':'toca'};
 const [es,lemma=k]=(bookGloss[k]||'nombre propio').split('|');
 const gloss=override[k+' '+lower[j+1]]||es;
 const [sense,base]=key?bookPhrases[key].split('|'):[gloss,lemma];
 const data={t,lemma,es:gloss,key,sense,base,n,phrase};j++;return '<button class="bk-token" data-bk-word="'+bkE(JSON.stringify(data))+'">'+t+'</button>'
 });
 return dialogue?'<span class="reading-dialogue"><b>'+bkE(dialogue.speaker)+'</b><span>'+content+'</span></span>':content;
 })
}
function bkBtn(a,l,c='btn-soft'){return '<button class="btn btn-sm '+c+'" data-bk="'+a+'">'+l+'</button>'}
const storyChapters=[[16],[24,26],[28,32],[42],[52,56,57,58],[60,63,65],[70],[85],[90,92,93,96,98],[104,106,108],[114],[124,127,128,129,132]];
const storyNums=storyChapters.flat(),storyTracks={8:1,9:2,16:10,24:15,26:17,28:19,32:22,42:27,43:27,52:36,56:38,57:38,58:38,60:40,63:43,65:45,70:49,85:57,90:60,92:61,93:62,96:65,97:65,98:66,99:66,104:69,106:70,108:72,109:72,114:76,124:82,125:83,127:85,128:86,129:87,132:88};
let storySession=null;
function storyLoad(id){
 const user=authUser.id;
 if(storySession?.user!==user)storySession={user,items:new Map()};
 const cache=storySession.items;
 if(!cache.has(id)){
 cache.set(id,null);
 Promise.resolve().then(async()=>{
 try{
 const {data,error}=await cloud.from('sveko_readings').select('body').eq('id','ps1-'+id).single();
 if(error||!data?.body)throw Error();
 cache.set(id,JSON.parse(data.body))
 }catch{cache.set(id,false)}
 if(page==='books'&&authUser?.id===user&&storySession?.items===cache)render()
 })
 }
 return cache.get(id)
}
function storyWait(x){return x===false?'<p>No se pudo abrir la lectura. Comprueba tu conexión y tu cuenta de Sveko.</p>'+bkBtn('reload','Reintentar'):'<p role="status">Abriendo la lectura…</p>'}
const dnTests=`Var föddes Daniel?|Stockholm|Lund|Göteborg
Hur gammal var han när familjen flyttade?|20 år|24 år|22 år
Vad läser han på universitetet?|Kemi|Historia|Medicin
Vem ringer Daniel till?|Sin mamma|Jonas|Åsa
Vilken dag börjar resan?|Fredag|Tisdag|Torsdag
Vad vill Margit att han ska skicka?|Ett vykort|Ett paket|Ett foto
När ringer väckarklockan?|7.00|8.15|16.00
Hur tar han sig hem?|Han cyklar|Han går|Han tar bussen
¿Por qué no corre por la noche?|Está cansado|El parque está cerrado|Trabaja
Vad ligger på golvet?|Många saker|En katt|En matta
Vad köpte Daniel?|Jeans|En ryggsäck|En soffa
Var ska Jonas möta honom?|På stationen|På universitetet|På hotellet
Varifrån kommer Margit?|Estland|Danmark|Frankrike
Vad arbetar Åsa som?|Polis|Läkare|Lärare
¿Qué parentesco tiene Oscar con Daniel?|Abuelo paterno|Abuelo materno|Tío
Vad finns till vänster om hallen när man kommer in?|Köket|Badrummet|Balkongen
Vilken färg har soffan?|Gul|Vit|Blå
Vem är på fotot vid fönstren?|Åsa|Daniel|Jonas
Vad beställer Åsa att äta?|En sallad|Biff|En smörgås
Varför kan Åsa inte följa med?|Hon måste jobba|Hon är sjuk|Hon ska studera
Var vill Daniel dricka kaffe?|Hemma hos sig|På restaurangen|Hos Jonas
När tittar de på bilderna?|Efter middagen|Före frukosten|Vid lunch
Vem är med Daniel i Paris på bilden?|Hans syster|Hans bror|Hans pappa
¿Qué significa «huller om buller»?|En desorden|Por parejas|En blanco y negro
Vad kan Jonas laga i köket?|Kaffe|Soppa|Pasta
Vad har farfar fått pris för?|Sina rosor|Sina foton|Sitt hus
Vem är Elvis?|Mammans katt|Elsas hund|Daniels farbror
Var paddlade de?|I Småland|I Paris|I Lund
Hur fick de tag på kanoten?|De hyrde den|De köpte den|De byggde den
Vad fotograferade Daniel på examen enligt honom själv?|Diplomen|Skolan|Blommorna
När går tåget till Göteborg?|7.21|10.55|6.00
Vem möter Daniel på stationen?|Jonas|Pelle|Åsa
¿De quién van a tomar prestado el velero?|Del padre de Pelle|De Jonas|Del padre de Daniel
Vem har fixat biljetterna?|Pelle|Jonas|Daniel
Var spelas matchen?|På Ullevi|I Globen|På Liseberg
När ska de handla?|Efter matchen|Före matchen|Nästa morgon
Vad läser Daniel?|En tidning|Ett brev|En bok
Vem badar på söndagskvällarna?|Mona|Karl|Filippa
Varför badar Christer varje kväll?|Han tänker bäst då|Han vill leka|Han sparar vatten
Hur många kan sova i båten?|Fyra|Sex|Två
¿Qué hacen cuando «kastar ankar»?|Echan el ancla|Montan la tienda|Encienden el fuego
Vad gör de innan solen går ner?|De badar|De åker hem|De somnar
Vad äter de på bryggan?|Räkor|Korv|Glass
Hur reser Daniel och Jonas till Abisko?|Med tåg|Med bil|Med båt
Hur länge ska de vandra?|En vecka|En dag|En månad
Varifrån skickar Daniel vykortet?|Kiruna|Stockholm|Lund
Hur gick vandringen enligt kortet?|Bra|Dåligt|Den blev inställd
Vart åker de i morgon?|Stockholm|Göteborg|Kiruna
Vad hände när de gick över en fors?|Daniel föll i vattnet|Jonas tappade sin gitarr|De såg en björn
Vilka djur såg de mest av?|Mygg|Renar|Björnar
¿Por qué le pide a Åsa que llame a su madre?|Le pareció preocupada|Perdió su teléfono|Olvidó su dirección
Vem oroar sig för Daniel?|Margit|Gunnar|Jonas
Vad är Margit rädd att de ska göra?|Lifta|Ta tåget|Flyga
¿Qué opina Gunnar?|Daniel debe vivir su vida|Daniel debe regresar|Daniel necesita ayuda
Vad är af Chapman i berättelsen?|Ett vandrarhem|Ett slott|Ett museum
Varifrån kommer Petra?|Holland|Lettland|Sverige
Vad gör de efter konserten?|Går till Kungsträdgården|Tar tåget till Kiruna|Åker till Lund
Vem forskar i svensk historia?|Juris|Aldis|Daniel
Hur länge har Aldis läst svenska?|Tre år|Fem dagar|Två år
¿Por qué duda Daniel en ir a Letonia?|No lleva el pasaporte|Tiene un examen|No conoce a nadie
Vilken kväll träffas väninnorna?|Torsdag|Fredag|Lördag
Vad vill Åsa och Daniel göra först?|Bo ihop|Gifta sig|Flytta utomlands
Vem är Sofia?|Daniels kusin|Åsas syster|Ulrikas mamma
Vad vill Daniel köpa?|En bokhylla|Ett bord|En soffa
Var finns bokhyllorna?|På andra våningen|I källaren|Vid ingången
¿Qué le parece a Åsa el precio de la elegida?|Muy caro|Muy barato|Razonable
Hur hög är febern nästa morgon?|39,2|37,9|38,5
Hur kommer Daniel till läkaren?|Han cyklar|Han tar tåget|Han går
Vart går han direkt efter läkarbesöket?|Till apoteket|Till kiosken|Till jobbet
Hos vem äter de middag?|Åsas föräldrar|Daniels föräldrar|Jonas
Vad får de till efterrätt?|Glass med chokladsås|Kakor med mjölk|Frukt
Vad brukar Erik och Daniel göra efter maten?|Spela schack|Se på tv|Promenera
Vem fyllde 50 år?|Magnus|Gunnar|Daniel
Vad fick han av sina arbetskamrater?|En vas|En kokbok|Ett kastspö
¿Qué significa «småtimmarna»?|La madrugada|El mediodía|El atardecer
Vad drömde Sofia om att bli?|Sångerska|Läkare|Lärare
Vad arbetade Tobias med när de träffades?|Han reparerade tv-apparater|Han sjöng i kör|Han sålde bilar
Vem bor kvar med Sofia?|Harald|Tobias|Daniel
Vad gjorde Magnus när olyckan hände?|Han städade|Han lagade mat|Han läste
Vad gick sönder?|Vasen|Bordet|Dammsugaren
¿Qué le aconseja Bodil?|Dar las gracias sin contar todo|Comprar otra igual|Devolver el regalo
Var läser Åsa tidningen?|På jobbet|Hemma|På tåget
Vem vill ha en hundvalp?|Ida|Ulrika|Linnéa
Vilken högtid firar Lars-Ove alltid i Sverige?|Midsommar|Jul|Påsk
Vad äter familjen på våffeldagen?|Våfflor|Ägg|Kräftor
Vad får Erik på fars dag?|En slips|En bok|En skjorta
¿Qué sirve la familia en la cama en los cumpleaños?|Café|Champán|Helado
`.trim().split('\n').map(l=>l.split('|'));
const emmaTests=`Var landar Emma?|På Arlanda|I Göteborg|I Kanada
Vilken månad är det?|Mars|Juni|December
Vem hjälper henne på tåget?|En man bredvid henne|En kollega|En polis
Vem visar Emma runt på kontoret?|Sofia|Karin|Maja
Hur långt är det till jobbet?|Tio minuter|En timme|En halvtimme
¿Qué hacen durante la fika?|Descansan y charlan|Revisan contratos|Estudian gramática
Varifrån kommer Rami?|Syrien|Kanada|Sverige
Vad övar de på först?|Att presentera sig|Att handla mat|Att fråga om vägen
¿Cómo se siente Emma al salir?|Cansada pero contenta|Enfadada con Sofia|Decepcionada con Rami
Var träffar Emma Maja?|I Gamla stan|På jobbet|På tåget
Vad visar Maja på Stortorget?|Ett café|En skola|Ett hotell
¿Con qué compara Maja aprender un idioma?|Subir escaleras|Leer un mapa|Hacer un viaje
Vilken dag handlar Emma?|Lördag|Fredag|Måndag
Vad skannar hon när maskinen piper?|Bröd|Mjölk|Tomater
Vem hjälper henne?|En anställd|En granne|En kund
Vad har Emma med sig till Maja?|Tulpaner|En flaska vin|Choklad
Vilka är Johan och Sara?|Majas grannar|Emmas syskon|Majas arbetskamrater
¿Qué compara Sara con el kétchup sueco?|Lingonsylt|Potatismos|Filmjölk
Vad är klockan när Emma vaknar?|08.27|09.12|07.08
Var ligger busskortet?|I en sko|I jackan|På nattduksbordet
Hinner Emma till mötet?|Ja, hon kommer i tid|Nej, det är redan slut|Mötet ställs in
Hur reser de till Göteborg?|Med tåg|Med bil|Med båt
Vad köper Emma i Haga?|En anteckningsbok|En pensel|En kamera
Vad vill Emma börja göra?|Måla|Dansa|Spela gitarr
Vad köper Emma i konstbutiken?|Ett akvarellset|En tavla|Ett skrivbord
Vad arbetade Lars som?|Arkitekt|Lärare|Fotograf
När träffas målargruppen?|På torsdagar|På tisdagar|På söndagar
Vad målar Tove?|En katt med krona|En bro|Ett torn
Varifrån känner Emma Rami?|Svenskkursen|Kontoret|Konstbutiken
Hur länge målar gruppen?|Nästan två timmar|Tio minuter|Hela natten
Var ligger galleriet?|I en källare|På ett tak|I en park
Vem möter Emma i förrådet?|Agnes|Maja|Karin
¿Qué le aconseja Agnes?|Pintar lo que siente|Copiar lo que ve|Usar menos colores
Hur kommer gruppen till ön?|Med båt|Med buss|Till fots
Var hamnar penseln?|I havet|I väskan|På båten
Vad använder Emma sedan?|Fingrarna|En penna|En ny pensel
Varför går alla ut?|Det är brandövning|Det är lunch|Det är strömavbrott
Vad tappar Emma?|Skissblocket|Mobilen|Busskortet
¿Cómo reaccionan sus compañeros?|Elogian sus dibujos|Los critican|No los miran
Var är julmarknaden?|På Stortorget|Vid kontoret|I Göteborg
Vad köper Maja till sin mamma?|En tomte|En halsduk|En trästjärna
Vad dricker de när de fryser?|Varm glögg|Kaffe|Te
Vad erbjuder chefen Emma?|Ett längre kontrakt|En resa|En ny lägenhet
Vem ringer Emma på kvällen?|Sin syster|Sin mamma|Maja
¿En qué punto termina la historia?|Aún tiene que decidir|Ya ha firmado|Ya está en Canadá
`.trim().split('\n').map(l=>l.split('|'));
const emmaPages=Array.from({length:15},(_,i)=>'emma'+(i+1));
function dnExam(p,idx){
 const questions=bookScreen==='emma'?emmaTests:dnTests;

 const result=db.settings.dnTests?.[p],answers=result?.answers||[],i=answers.length;
 let body='';
 if(result&&i===3){
 body='<div class="dn-row"><strong>'+answers.filter(x=>x===0).length+' / 3 correctas</strong>'+bkBtn('test-reset','Repetir')+'</div>'+answers.map((a,j)=>{const q=questions[idx*3+j];return '<p style="font-size:15px">'+(a?'✗ ':'✓ ')+bkE(q[0])+'<br><b>'+bkE(q[1])+'</b></p>'}).join('')
 }else if(result){
 const q=questions[idx*3+i];
 body='<small>Mini test · '+(i+1)+' / 3</small><h3 style="margin:10px 0">'+bkE(q[0])+'</h3>'+result.order[i].map(a=>'<button class="dn-opt" data-bk="pick-'+i+'-'+a+'">'+bkE(q[a+1])+'</button>').join('');
 }
 return '<div id="dn-exam" style="border-top:1px solid var(--line);margin:18px 0;padding-top:16px"><div class="dn-row">'+bkBtn('test-toggle',result?.open?'Cerrar test':i===3?'Mini test · '+answers.filter(x=>x===0).length+'/3':i?'Continuar test':'Mini test · 3 preguntas')+'</div>'+(result?.open?'<div style="padding:16px;margin-top:12px;background:#edf5ef;color:#19483e;border-radius:16px">'+body+'</div>':'')+'</div>'
}
function dnAnswer(action,prefs){
 const p=bookScreen==='emma'?prefs.emmaPage:prefs.danielPage,bag=prefs.dnTests??={};
 if(!bag[p]||action==='test-reset')bag[p]={answers:[],order:Array.from({length:3},()=>shuffle([0,1,2])),open:true};
 else if(action==='test-toggle')bag[p].open=!bag[p].open;
 else{
 const [,step,pick]=action.split('-').map(Number);
 if(step!==bag[p].answers.length||step>=3||![0,1,2].includes(pick))return;
 bag[p].answers.push(pick)
 }
 bkSave();document.getElementById('dn-exam')?.scrollIntoView({block:'nearest'})
}
const dnMp={"10":"https://media.pasvenska123.se/2015/10/10-Vem-ar-det-Det-ar-Daniel.mp3","15":"https://media.pasvenska123.se/2015/10/15-Ett-telefonsamtal.mp3","17":"https://media.pasvenska123.se/2015/10/17-Daniels-dag.mp3","19":"https://media.pasvenska123.se/2015/10/19-Hemma-hos-Daniel.mp3","22":"https://media.pasvenska123.se/2015/10/22-Tva-familjer.mp3","27":"https://media.pasvenska123.se/2015/10/27-Daniels-lagenhet.mp3","36":"https://media.pasvenska123.se/2015/10/36-Ett-restaurangbesok.mp3","38":"https://media.pasvenska123.se/2015/10/38-Daniels-fotoalbum.mp3","40":"https://media.pasvenska123.se/2015/10/40-Lund-Goteborg.mp3","43":"https://media.pasvenska123.se/2015/10/43-Hemma-hos-Jonas.mp3","45":"https://media.pasvenska123.se/2015/10/45-Dagens-fraga.mp3","49":"https://media.pasvenska123.se/2015/10/49-En-skon-helg-pa-sjon.mp3","57":"https://media.pasvenska123.se/2015/10/57-Goteborg-Abisko.mp3","60":"https://media.pasvenska123.se/2015/10/60-Ett-vykort-till-mamma.mp3","61":"https://media.pasvenska123.se/2015/10/61-Ett-brev-till-Asa.mp3","62":"https://media.pasvenska123.se/2015/10/62-En-orolig-mamma.mp3","65":"https://media.pasvenska123.se/2015/10/65-I-Stockholm.mp3","66":"https://media.pasvenska123.se/2015/10/66-I-Kungstradgarden.mp3","69":"https://media.pasvenska123.se/2015/10/69-Att-gifta-sig-eller-inte.mp3","70":"https://media.pasvenska123.se/2015/10/70-I-mobelaffaren.mp3","72":"https://media.pasvenska123.se/2015/10/72-Daniel-ar-sjuk.mp3","76":"https://media.pasvenska123.se/2015/10/76-En-sondagsmiddag.mp3","82":"https://media.pasvenska123.se/2015/10/82-Dagen-efter-50-arskalaset.mp3","85":"https://media.pasvenska123.se/2015/10/85-Drommar-och-verklighet.mp3","86":"https://media.pasvenska123.se/2015/10/86-Trasig-fodelsedagspresent.mp3","87":"https://media.pasvenska123.se/2015/10/87-Dagens-fraga.mp3","88":"https://media.pasvenska123.se/2015/10/88-Svenska-traditioner.mp3"};
const classics={
 frost:['Barnen från Frostmofjället','Laura Fitinghoff',41,'#e1f1ed'],
 utv:['I utvecklingstid','Toini Topelius',18,'#f1eafa'],
 valda:['Valda berättelser','Selma Lagerlöf',9,'#fbeaec']
};
function classicTiles(){
 return Object.entries(classics).map(([id,[title,author,count,color]])=>{
 const n=db.settings[id+'Page']||1;
 return '<button class="bstile" style="background:'+color+'" data-bk="'+id+'"><span>A2–B1 · '+author+'<i>→</i></span><strong>'+title+'</strong><span>'+(db.settings[id+'Done']?'Leído ✓':n>1?'Continuar en '+n+'/'+count:'Empezar')+'</span></button>'
 }).join('')
}
function classicExam(qa,vocab){
 return '<div style="border-top:1px solid #dae6df;padding:16px 0;line-height:1.55">'+(vocab.length?'<details><summary style="cursor:pointer">Vocabulario</summary>'+vocab.map(([a,b])=>'<p><b>'+bkE(a)+'</b> · '+bkE(b)+'</p>').join('')+'</details>':'')+
 '<details style="margin:12px 0"><summary style="cursor:pointer;font-weight:700;color:#236657">Mini test · '+qa.length+' preguntas</summary>'+qa.map(([q,a],i)=>'<div style="padding:16px 0;border-bottom:1px solid #e8efeb"><b lang="sv">'+(i+1)+'. '+bkE(q)+'</b><textarea lang="sv" aria-label="Respuesta '+(i+1)+'" placeholder="Skriv ditt svar…" rows="2" style="display:block;width:100%;box-sizing:border-box;font:inherit;border:1px solid #dae6df;border-radius:12px;padding:10px;margin:10px 0"></textarea><details><summary style="cursor:pointer">Comparar con el libro</summary><p lang="sv" style="padding:12px;background:#edf5ef;border-radius:10px">'+bkE(a)+'</p></details></div>').join('')+'</details></div>'
}
const dnHints={
 'en mycket liten lägenhet':['en |mycket| liten lägenhet','un apartamento |muy| pequeño','Mycket intensifica el adjetivo liten. En es el artículo «un» de lägenhet.'],
 'till vänster om fönstren':['till vänster |om| fönstren','a la izquierda |de| las ventanas','Om introduce el punto de referencia. Till vänster por sí solo significa «a la izquierda».'],
 'till höger om fönstren':['till höger |om| fönstren','a la derecha |de| las ventanas','Om introduce el punto de referencia. Till höger por sí solo significa «a la derecha».'],
 'mycket liten':'mycket liten · muy pequeño/a. Mycket intensifica el adjetivo liten.',
 'till vänster om':'till vänster om · a la izquierda de. Om introduce el punto de referencia.',
 'till höger om':'till höger om · a la derecha de. Om introduce el punto de referencia.',
 'så synd':'Så synd att jag måste arbeta! · ¡Qué pena que tenga que trabajar!',
 'huller om buller':'huller om buller · todo revuelto, sin orden. Aquí se refiere a las fotos.',
 'sitter just nu och skriver':'Jag sitter just nu och skriver · Ahora mismo estoy escribiendo, sentado. Sitter och destaca la acción en curso.'
};
function dnWords(x){
 const lower=x.toLowerCase();
 return readingTokens(x,(t,i,phrase)=>{
 const hint=Object.keys(dnHints).sort((a,b)=>b.length-a.length).find(k=>{const j=lower.lastIndexOf(k,i);return j>=0&&i+t.length<=j+k.length&&!/[a-zåäö]/.test(lower[j-1]||'')&&!/[a-zåäö]/.test(lower[j+k.length]||'')});
 return '<span data-dn="'+bkE(t)+'" '+(hint?'data-note="'+bkE(hint)+'"':'')+(phrase?' data-phrase="'+bkE(JSON.stringify(phrase))+'"':'')+'>'+bkE(t)+'</span>'
 })
}

// Unicode names (Linnéa), capitalized hyphen compounds (Lars-Ove), multiple names and optional age.
function readingDialogueParts(raw){
 const m=String(raw).match(/^\s*(\p{Lu}[\p{L}\p{M}'’.-]*(?:[ \t]+\p{Lu}[\p{L}\p{M}'’.-]*){0,2}(?:\s*,\s*\d{1,3}(?:\s+år)?)?)\s*:\s*([\s\S]+)$/u);
 return m?{speaker:m[1],text:m[2]}:null;
}
function readingParagraphMarkup(raw){
 const m=readingDialogueParts(raw);
 return m?'<p lang="sv" class="dn-line reading-dialogue"><b>'+bkE(m.speaker)+'</b><span>'+dnWords(m.text)+'</span></p>':'<p lang="sv">'+dnWords(String(raw))+'</p>';
}

function storyView(){
 const prefs=db.settings,emma=bookScreen==='emma',classic=classics[bookScreen],all=storyLoad(classic?bookScreen:emma?'emma':'text');
 const pages=classic?Array.from({length:classic[2]},(_,i)=>i+1):emma?emmaPages:storyNums;
 const bookmark=classic?bookScreen+'Page':emma?'emmaPage':'danielPage';
 if(!pages.includes(prefs[bookmark]))prefs[bookmark]=pages[0];
 if(!all)return topbar()+'<section class="card">'+storyWait(all)+'</section>';
 const p=prefs[bookmark],idx=pages.indexOf(p),ch=classic||emma?idx+1:1+storyChapters.findIndex(a=>a.includes(p)),track=storyTracks[p],[title,lines,qa,vocab]=all[emma||classic?idx:p];
 const part=ch===1&&p>=14||ch===9&&p>=96||ch===12&&p>=129?'-del-2':[1,6,9,12].includes(ch)?'-del-1':'';
 const audio=emma?'https://www.aderalingua.com/learn-swedish/story-a2-'+ch:'https://pasvenska123.se/pa-svenska-1/ljud/larobokens-texter/avsnitt-'+ch+part+'/';
 const nav='<div class="dn-row">'+(idx?bkBtn('previous','← Anterior'):'')+'<small style="margin:auto">'+(idx+1)+' / '+pages.length+'</small>'+(idx<pages.length-1?bkBtn('forward','Siguiente →','btn-primary'):bkBtn('finish',(classic?prefs[bookScreen+'Done']:emma?prefs.emmaDone:prefs.danielDone)?'✓ Leído':'Terminar','btn-primary'))+'</div>';
 const para=x=>readingParagraphMarkup(x);
 return topbar()+`<style>
 .dn.card{max-width:814px;margin:12px auto;padding:clamp(16px,5vw,60px);border-radius:24px}
 .dn .dn-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
 .dn select{flex:1;min-width:120px;max-width:100%;border:0;border-radius:12px;background:#edf5ef;color:#194c40;padding:12px;font:inherit;font-size:15px}
 .dn h1{font-size:clamp(29px,4vw,40px);margin:7px 0 16px;line-height:1.15}
 .dn article{font:var(--dn-size)/1.76 Georgia,serif;color:inherit;overflow-wrap:anywhere;user-select:text;margin:30px auto;max-width:61ch}
 .dn article p{margin:0 0 .95em}
 .dn [data-dn]{cursor:pointer;border-radius:4px}
 .dn [data-dn]:hover{background:#e2f1e8;color:#184c40}
 .dn .dn-line{display:grid;grid-template-columns:minmax(5em,7em) minmax(0,1fr);gap:8px}
 .dn-line b{font:700 .77em/1.6 system-ui;color:#30816e;overflow-wrap:anywhere}
 .dn .dn-opt{background:white;border:1px solid #d5e6db;border-radius:11px;width:100%;text-align:left;color:#19483e;padding:12px 14px;margin:4px 0;font:inherit;cursor:pointer}.dn .dn-opt:hover{background:#deeee6}
 .dn a{text-decoration:none}
 .dn small{font-size:13px;opacity:.83}
 .dn .dn-bar{height:4px;background:#e8efeb;margin:18px 0 28px;border-radius:5px}
 .dn-bar div{background:#32836f;height:100%;border-radius:5px}
 @media(max-width:570px){.dn .dn-line{display:block}.dn-line b{display:block;line-height:1.6}}
 </style><section class="card dn">
 <div class="dn-row">${bkBtn('level','‹ A2')}<details style="margin-left:auto;max-width:72%"><summary style="cursor:pointer">Índice</summary><select id="story-page" aria-label="Elegir escena">${classic||emma?pages.map((k,j)=>'<option value="'+k+'" '+(k===p?'selected':'')+'>'+(j+1)+' · '+bkE(all[j][0])+'</option>').join(''):storyChapters.map((a,j)=>'<optgroup label="Avsnitt '+(j+1)+'">'+a.map(n=>'<option value="'+n+'" '+(n===p?'selected':'')+'>'+bkE(all[n][0])+'</option>').join('')+'</optgroup>').join('')}</select>${classic||emma?'':bkBtn('practice','Lectura con traducción')}</details></div>
 <div class="dn-bar"><div style="width:${100*(idx+1)/pages.length}%"></div></div>
 <h1 lang="sv">${bkE(title)}</h1>
 <div class="dn-row">${classic?'':(!emma&&dnMp[track]?'<audio id="dn-track" controls preload="none" style="width:min(100%,320px);height:40px" aria-label="Pista '+track+'" src="'+dnMp[track]+'"></audio>':'')+'<a class="btn btn-sm btn-soft" href="'+audio+'" rel="noopener" target="_blank">'+(emma?(ch<=13?'♫ Audio':'Aderalingua'):'Pista '+track)+' ↗</a>'}<span style="flex:1"></span>${bkBtn('smaller','A−')}${bkBtn('larger','A+')}</div>
 <article lang="sv" style="--dn-size:${prefs.danielFont||21}px">${lines.map(para).join('')}</article>
 ${classic?classicExam(qa,vocab):dnExam(p,idx)}
 ${nav}</section>`
}
const SFI_READINGS=[{"id":"journal","title":"Ett besök på vårdcentralen","lines":[["Mira har haft ont i knät i några veckor. På vårdcentralen berättar hon om sina besvär.","A Mira le duele la rodilla desde hace unas semanas. En el centro de salud cuenta sus molestias."],["Läkaren frågar när smärtan började och om hon känner sig stel på morgonen.","La médica pregunta cuándo comenzó el dolor y si se siente rígida por las mañanas."],["Efter samtalet skriver läkaren en kort anteckning i journalen. Mira får sedan information om nästa besök.","Después de la conversación, la médica escribe una breve nota en la historia clínica. Luego Mira recibe información sobre la próxima visita."]],"questions":[["Var har Mira ont?",["I knät","I örat","I magen"],0],["Var skriver läkaren en anteckning?",["I tidningen","I journalen","På en karta"],1]]},{"id":"stad","title":"En förmiddag i Stockholm","lines":[["En lördag går Alex längs vattnet i Stockholm. Där ser Alex stadshuset och dess höga torn.","Un sábado, Alex camina junto al agua en Estocolmo. Allí ve el ayuntamiento y su alta torre."],["En guide berättar om arkitekten och om byggnadens olika salar. Några besökare fotograferar utsikten.","Una guía habla del arquitecto y de las diferentes salas del edificio. Algunos visitantes fotografían las vistas."],["Efter besöket sätter sig Alex på ett kafé och skriver ett meddelande till en vän.","Después de la visita, Alex se sienta en una cafetería y escribe un mensaje a un amigo."]],"questions":[["Vad ser Alex vid vattnet?",["En vårdcentral","Ett sjukhus","Stadshuset"],2],["Vad gör Alex efter besöket?",["Skriver ett meddelande","Tar tåget hem","Köper en karta"],0]]},{"id":"caracas","title":"En hälsning från Caracas","lines":[["Nora bor i Caracas och skriver till en vän i Sverige. Hon berättar om bergen runt staden och om den varma dagen.","Nora vive en Caracas y escribe a una amiga en Suecia. Le habla de las montañas alrededor de la ciudad y del día caluroso."],["På morgonen besöker hon en marknad med sin syster. De köper frukt och pratar med en försäljare.","Por la mañana visita un mercado con su hermana. Compran fruta y hablan con un vendedor."],["På kvällen tittar Nora på bilder från Sverige. Hon vill gärna besöka sin vän någon gång.","Por la noche, Nora mira fotos de Suecia. Le gustaría visitar a su amiga algún día."]],"questions":[["Vem följer med Nora till marknaden?",["Hennes syster","En läkare","Hennes lärare"],0],["Vad vill Nora göra någon gång?",["Flytta till ett berg","Besöka sin vän","Köpa en bil"],1]]},{"id":"journalteam","title":"En tydlig journalanteckning","lines":[["På måndagsmorgonen tar två kollegor emot rapport på vårdcentralen. De läser dagens arbetsuppgifter.","El lunes por la mañana, dos compañeros reciben el informe en el centro de salud. Leen las tareas del día."],["Sara skriver en kort journalanteckning efter ett samtal med en patient. Hon använder hela ord i stället för otydliga förkortningar.","Sara escribe una breve nota en la historia clínica después de hablar con un paciente. Utiliza palabras completas en lugar de abreviaturas poco claras."],["Innan hon går hem kontrollerar hon att anteckningen är tydlig. Ett återbesök står i planeringen.","Antes de irse a casa comprueba que la nota sea clara. Hay una visita de seguimiento en la planificación."]],"questions":[["Vad skriver Sara?",["En journalanteckning","Ett vykort","En inköpslista"],0],["Vad använder Sara i stället för otydliga förkortningar?",["Siffror","Hela ord","Bilder"],1],["Vad står i planeringen?",["En semester","Ett möte i skolan","Ett återbesök"],2]]}];

let sfiReadingId='';
function sfiReadingState(id){return db.settings['sfi-reading-'+id]||{answers:{},done:false}}
function sfiReadingShelf(){return topbar()+'<section class="card"><div class="page-head"><h1>Lecturas · SFI</h1>'+bkBtn('level','‹ Libros · A2')+'</div><p class="muted">Lecturas originales de práctica, con traducción y comprensión.</p>'+SFI_READINGS.map(r=>'<div class="card"><h2>'+bkE(r.title)+'</h2>'+bkBtn('sfi-read-'+r.id,sfiReadingState(r.id).done?'✓ Leído · Abrir':'Leer','btn-primary')+'</div>').join('')+'</section>'}
function sfiReadingView(){
 const r=SFI_READINGS.find(x=>x.id===sfiReadingId);if(!r)return sfiReadingShelf();
 const st=sfiReadingState(r.id),answers=st.answers||{};
 return topbar()+'<style>.sfi-reader [data-dn]{cursor:pointer}.sfi-reader [data-dn]:hover{text-decoration:underline}.sfi-reader p[lang=sv]{font-size:21px;line-height:1.75}.sfi-reader .sfi-option{display:block;margin:8px 0}</style><section class="card sfi-reader">'+bkBtn('sfi-shelf','‹ Lecturas · SFI')+'<h1 lang="sv">'+bkE(r.title)+'</h1>'+r.lines.map(([sv,es])=>readingParagraphMarkup(sv)+'<details><summary>Traducción</summary><p>'+bkE(es)+'</p></details>').join('')+'<h2>Comprensión</h2>'+r.questions.map(([q,opts,right],i)=>'<h3>'+bkE(q)+'</h3>'+opts.map((a,j)=>'<button class="btn btn-soft sfi-option" data-bk="sfi-answer-'+r.id+'-'+i+'-'+j+'">'+bkE(a)+'</button>').join('')+(Number.isInteger(answers[i])?'<p role="status">'+(answers[i]===right?'✓ Correcto':'Inténtalo de nuevo')+'</p>':'')).join('')+bkBtn('sfi-done-'+r.id,st.done?'✓ Leído':'Marcar como leído','btn-primary')+'</section>';
}
function sfiReadingAction(action){
 if(action==='sfi-shelf'){bookScreen='sfi-shelf';render();window.scrollTo(0,0);return true}
 const open=action?.match(/^sfi-read-([a-z]+)$/);
 if(open&&SFI_READINGS.some(r=>r.id===open[1])){sfiReadingId=open[1];bookScreen='sfi-reader';render();window.scrollTo(0,0);return true}
 const answer=action?.match(/^sfi-answer-([a-z]+)-(\d+)-(\d+)$/),done=action?.match(/^sfi-done-([a-z]+)$/);
 if(!answer&&!done)return false;
 const id=(answer||done)[1],r=SFI_READINGS.find(x=>x.id===id);if(!r)return false;
 const prev=sfiReadingState(id),st={...prev,answers:{...prev.answers}};
 if(answer){const q=Number(answer[2]),a=Number(answer[3]);if(!r.questions[q]||a>=r.questions[q][1].length)return false;st.answers[q]=a}
 else st.done=true;
 db.settings['sfi-reading-'+id]=st;
 if(typeof markLearningDay==='function')markLearningDay();
 bkSave();return true;
}

// Medical books: original practice material is public; supplied book text is imported on device only.
// Never pass private pages to save(), Supabase, public assets or remote translation services.
const MEDICAL_BOOKS=[
 {id:'yrke',title:'Yrkessvenska i vård och omsorg',level:'B1–B2',pages:127,author:'Natur & Kultur',note:'Nivel estimado: sueco profesional de atención y cuidados.',practice:[
  {title:'En arbetsdag i hemtjänsten',lines:[['Nina arbetar inom hemtjänsten. Hon läser sin planering innan hon cyklar till den första vårdtagaren.','Nina trabaja en el servicio de ayuda a domicilio. Lee su planificación antes de ir en bicicleta a visitar al primer usuario.'],['När hon kommer fram frågar hon hur personen mår och lyssnar på svaret. Efter besöket dokumenterar hon vad de har gjort.','Cuando llega, pregunta cómo se encuentra la persona y escucha la respuesta. Después de la visita registra lo que han hecho.']],questions:[['Var arbetar Nina?',['På en skola','Inom hemtjänsten','På ett apotek'],1],['Vad gör hon efter besöket?',['Dokumenterar','Sover','Stänger vårdcentralen'],0]]},
  {title:'Ett samtal med en kollega',lines:[['En kollega ber Amir att berätta hur morgonen har varit. Amir beskriver vad som hände och frågar vad som behöver följas upp.','Un compañero pide a Amir que cuente cómo ha ido la mañana. Amir describe lo sucedido y pregunta qué hay que revisar.'],['De kommer överens om vem som ska skriva en anteckning.','Acuerdan quién debe escribir una nota.']],questions:[['Vad kommer de överens om?',['Vem som ska skriva','Vilken buss de tar','Vad de ska äta'],0]]}]},
 {id:'lakare',title:'Läkarsvenska',level:'B2–C1',pages:116,author:'Emil Molander och Sofi Tegsveden Deveaux · LYS',note:'Nivel estimado: comunicación médica, entrevistas y terminología especializada.',practice:[
  {title:'En kollegial diskussion',lines:[['Under ett fiktivt morgonmöte går två läkare igenom en patients tidigare journalanteckningar. De vill skilja mellan patientens egen beskrivning och de observationer som finns dokumenterade.','En una reunión ficticia de la mañana, dos médicos repasan las notas anteriores de la historia de un paciente. Quieren distinguir entre su descripción y las observaciones registradas.'],['Den ena läkaren ber kollegan att förtydliga ett uttryck innan de sammanfattar uppgifterna.','Una médica pide a su compañero que aclare una expresión antes de resumir los datos.']],questions:[['Vad vill läkarna skilja mellan?',['Patientens beskrivning och dokumenterade observationer','Två sjukhus','Två arbetspass'],0],['Vad betyder förtydliga?',['Göra något tydligare','Glömma något','Byta ämne'],0]]},
  {title:'Att återge en tidslinje',lines:[['Vid ett språkövningstillfälle beskriver en deltagare när ett fiktivt besvär först uppstod och hur det förändrades.','En una práctica lingüística, una participante describe cuándo apareció por primera vez una molestia ficticia y cómo cambió.'],['Hon använder tidsuttryck för att göra händelseförloppet lättare att följa.','Utiliza expresiones temporales para facilitar el seguimiento de la secuencia de acontecimientos.']],questions:[['Vad gör tidsuttrycken?',['De förtydligar händelseförloppet','De anger patientens yrke','De ersätter alla verb'],0]]}]},
 {id:'medicinsk',title:'Medicinsk svenska',level:'B2–C1',pages:136,author:'Thérèse Werner · Folkuniversitetets förlag',note:'El prólogo indica uso previo del material en cursos B2–C1 para médicos extranjeros.',practice:[
  {title:'Från samtal till anteckning',lines:[['Under en språklektion övar två studenter på att ställa öppna frågor. En spelar patient och berättar fritt om sina upplevelser; den andra sammanfattar med egna ord.','En una clase de idioma, dos estudiantes practican preguntas abiertas. Una hace de paciente y cuenta libremente sus experiencias; la otra las resume con sus propias palabras.'],['Efteråt jämför de det vardagliga språket med den mer formella formuleringen i en fiktiv journal.','Después comparan el lenguaje cotidiano con la formulación más formal de una historia clínica ficticia.']],questions:[['Vilken typ av frågor övar de?',['Öppna frågor','Frågor om grammatikprov','Frågor om resor'],0],['Vad jämför de efteråt?',['Vardagligt och formellt språk','Två läkemedel','Två priser'],0]]},
  {title:'Ett tydligt språk',lines:[['En läkare märker att ett fackord inte är bekant för samtalspartnern. Hon väljer därför en enklare formulering och ber personen att beskriva hur hon har förstått informationen.','Una médica nota que su interlocutora no conoce un tecnicismo. Por eso elige una formulación más sencilla y pide a la persona que explique cómo ha entendido la información.']],questions:[['Varför väljer läkaren en enklare formulering?',['För att ett fackord är obekant','För att texten ska bli längre','För att byta språk'],0]]}]},
 {id:'facit',kind:'solutions',title:'Journalsvenska · facit',level:'B2–C1',pages:5,author:'Emil Molander och Johanna Solheim Lindeberg · LYS',note:'Solucionario de Journalsvenska, identificado por la portada. No corresponde al manual Läkarsvenska.',practice:[]}
];
const MED_KEY='sveko-private-reading-v1';
let medId='',medMode='text',medPracticeIndex=0,medLevel='B2–C1',medError='';
function medLocal(){try{return JSON.parse(localStorage.getItem(MED_KEY)||'{}')}catch(e){return {}}}
function medBook(id=medId){return MEDICAL_BOOKS.find(b=>b.id===id)}
// Answer keys are retained privately, but never offered as reading books.
function medReadable(b){return !!b&&b.kind!=='solutions'}
function medReadingBooks(level){return MEDICAL_BOOKS.filter(b=>medReadable(b)&&b.level===level)}
let medCloudOwner='',medCloudData={},medCloudState='idle',medCloudGeneration=0;
function medAccount(){return typeof authUser!=='undefined'&&authUser?.id?authUser.id:''}
function medCloudAvailable(){return !!(medAccount()&&typeof cloud!=='undefined'&&cloud)}
function medPages(id){return (medCloudOwner===medAccount()&&medAccount()?medCloudData[id]:null)||medLocal()[id]||[]}
function medCloudStatus(){return medCloudOwner===medAccount()?medCloudState:'idle'}
async function medLoadPrivate(retry=false){
 const account=medAccount();if(!medCloudAvailable())return false;
 if(medCloudOwner!==account){medCloudOwner=account;medCloudData={};medCloudState='idle';medCloudGeneration++}
 if(medCloudState==='loading'||medCloudState==='ready'||(medCloudState==='error'&&!retry))return false;
 const generation=++medCloudGeneration;medCloudState='loading';
 try{
  const {data,error}=await cloud.from('sveko_private_books').select('book_id,pages').eq('user_id',account);
  if(error)throw error;
  if(generation!==medCloudGeneration||medAccount()!==account)return false;
  medCloudData=data?.length?medValidate({schema:MED_KEY,books:data.map(row=>({id:row.book_id,pages:row.pages}))}):{};
  medCloudState=Object.keys(medCloudData).length?'ready':'error';
 }catch(e){if(generation!==medCloudGeneration||medAccount()!==account)return false;medCloudData={};medCloudState='error'}
 if(typeof page!=='undefined'&&page==='books'&&['med-shelf','med-reader'].includes(bookScreen))render();
 return medCloudState==='ready'
}
function medState(id){return db.settings['medical-reading-'+id]||{page:1,read:[],answers:{}}}
function medValidate(data){
 if(data?.schema!==MED_KEY||!Array.isArray(data.books)||data.books.length>MEDICAL_BOOKS.length)throw Error('Archivo de lectura no reconocido.');
 const out={};
 for(const item of data.books){
  const def=medBook(item.id);
  if(!def||out[item.id]||!Array.isArray(item.pages)||item.pages.length!==def.pages)throw Error('Libro o número de páginas incorrecto.');
  out[item.id]=item.pages.map((p,i)=>{
   if(p.n!==i+1||typeof p.text!=='string'||p.text.length>50000||!['ocr','text'].includes(p.method))throw Error('Página no válida.');
   const result={n:p.n,text:p.text,method:p.method};
   if(p.title!==undefined){if(typeof p.title!=='string'||p.title.length>200)throw Error('Título no válido.');result.title=p.title}
   if(p.blocks!==undefined){
    if(!Array.isArray(p.blocks)||p.blocks.length>1500)throw Error('Estructura de página no válida.');
    result.blocks=p.blocks.map(block=>{
     if(!block||!['paragraph','heading','subheading','bullet','question','glossary','toc','line','table'].includes(block.type)||typeof block.text!=='string'||block.text.length>50000)throw Error('Bloque de lectura no válido.');
     const item={type:block.type,text:block.text};
     if(block.extra!==undefined){if(typeof block.extra!=='string'||block.extra.length>50000)throw Error('Columna no válida.');item.extra=block.extra}
     return item;
    });
   }
   if(['visual','layout','compared'].includes(p.review))result.review=p.review;
   if(p.chapter!==undefined){if(typeof p.chapter!=='string'||p.chapter.length>200)throw Error('Capítulo no válido.');result.chapter=p.chapter}
   if(['front','solutions','no-text','reference','continued'].includes(p.skip))result.skip=p.skip;
   if(p.needsReview===true)result.needsReview=true;
   if(['vocabulary-index','divider','answer-transcript','back-cover'].includes(p.excludeFromReading))result.excludeFromReading=p.excludeFromReading;
   return result;
  });
 }
 if(!Object.keys(out).length)throw Error('No contiene libros.');
 return out;
}
function medNoteKey(id,n){return MED_KEY+':note:'+encodeURIComponent(String(typeof activeProfile==='undefined'?'':activeProfile))+':'+id+':'+n}
function medNote(id,n){try{return localStorage.getItem(medNoteKey(id,n))||''}catch(e){return ''}}
function medImportButton(){return '<label class="btn btn-sm btn-soft" for="med-import" style="cursor:pointer">Importar archivo privado</label><input id="med-import" type="file" accept=".json,application/json" style="position:absolute;width:1px;height:1px;opacity:0" aria-label="Importar archivo privado">'}
function medTile(level){return '<button class="bstile" style="background:#e8eefb;color:#294a63" data-bk="'+(level==='B1–B2'?'med-level-b1':'med-level-b2')+'"><span>Sueco sanitario<i>→</i></span><strong>'+level+'</strong><span>'+medReadingBooks(level).length+' libros</span></button>'}
function medShelf(){return topbar()+'<section class="card"><div class="page-head"><h1>'+medLevel+' · Sueco sanitario</h1>'+bkBtn('levels','‹ Libros')+'</div><p class="muted small">Los ejemplares se abren como texto en tu cuenta privada.</p>'+(medCloudStatus()==='loading'?'<p class="muted small" role="status">Cargando tus libros…</p>':'')+(medCloudStatus()==='error'?bkBtn('med-retry','Reintentar conexión'):'')+medReadingBooks(medLevel).map(b=>{const pages=medPages(b.id),s=medState(b.id);return '<article class="card"><h2>'+bkE(b.title)+'</h2><details><summary aria-label="Información del libro">ⓘ</summary><p>'+bkE(b.author)+'</p><p>'+bkE(b.note)+'</p></details><p class="muted small">'+(pages.length?(medUnits(pages).filter(u=>medUnitRead(s,u)).length+' / '+medUnits(pages).length+' secciones leídas'):medCloudStatus()==='loading'?'Cargando ejemplar privado…':b.practice.length?'Lecturas originales disponibles':'Ejemplar privado pendiente de conexión')+'</p>'+bkBtn('med-open-'+b.id,pages.length?'Continuar lectura':'Abrir','btn-primary')+'</article>'}).join('')+'</section>'}
function medParagraphs(raw){
 return String(raw).trim().split(/\n\s*\n/).flatMap(block=>{
  const lines=block.split('\n').map(l=>l.trim()).filter(Boolean);
  if(!lines.length)return [];
  // Preserve exercises, lists, and short table rows; unwrap OCR line breaks in prose.
  if(lines.some(l=>/^(?:\d+[.)]|[-–•]|[A-ZÅÄÖÄ][a-zåäö-]{1,25}:)\s|_{2,}|\t|\s{3,}/.test(l)))return lines;
  return [lines.join(' ')];
 });
}
function medPara(raw){return readingParagraphMarkup(raw)}
function medBlock(block){
 const text=dnWords(block.text),extra=block.extra===undefined?'':dnWords(block.extra);
 switch(block.type){
  case 'heading':return '<h2>'+text+'</h2>';
  case 'subheading':return '<h3>'+text+'</h3>';
  case 'bullet':return '<div class="med-bullet"><span aria-hidden="true">•</span><span>'+text+'</span></div>';
  case 'question':return '<div class="med-exercise">'+text+'</div>';
  case 'glossary':return '<div class="med-definition"><dt>'+text+'</dt><dd>'+extra+'</dd></div>';
  case 'toc':return '<div class="med-toc"><span>'+text+'</span><span>'+bkE(block.extra||'')+'</span></div>';
  case 'table':return medTable([block]);
  case 'line':return readingDialogueParts(block.text)?readingParagraphMarkup(block.text):'<div class="med-line">'+text+'</div>';
  default:return medPara(block.text);
 }
}
function medTable(rows){
 // Keep empty cells, column order and multi-column rows; never flatten a table
 // into prose or reflow columns into an ambiguous list on narrow screens.
 const cells=rows.map(b=>[b.text,...(b.extra===undefined?[]:b.extra.split('\t'))]);
 const width=Math.max(...cells.map(row=>row.length));
 return '<div class="med-table-scroll" role="region" aria-label="Tabla de lectura" tabindex="0"><table class="med-table"><tbody>'+cells.map(row=>'<tr>'+Array.from({length:width},(_,i)=>'<td>'+dnWords(row[i]||'')+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
function medStructured(p){
 if(!p.blocks)return medParagraphs(p.text).map(medPara).join('');
 let html='',inGlossary=false;
 for(let i=0;i<p.blocks.length;i++){
  const block=p.blocks[i];
  if(block.type==='glossary'&&!inGlossary){html+='<dl class="med-glossary">';inGlossary=true}
  else if(block.type!=='glossary'&&inGlossary){html+='</dl>';inGlossary=false}
  if(block.type==='table'){const rows=[block];while(p.blocks[i+1]?.type==='table')rows.push(p.blocks[++i]);html+=medTable(rows)}
  else html+=medBlock(block);
 }
 return html+(inGlossary?'</dl>':'');
}
// Keep physical-page IDs for old reading progress. Virtual pages are short,
 // stable units of complete paragraphs/sentences, never a fixed character slice.
function medSentences(text){
 if(typeof Intl!=='undefined'&&Intl.Segmenter)return Array.from(new Intl.Segmenter('sv',{granularity:'sentence'}).segment(text),x=>x.segment.trim()).filter(Boolean);
 return [text];
}
function medCountWords(text){return (String(text).match(/[\p{L}\p{N}]+/gu)||[]).length}
function medUnits(pages){
 const units=[];
 for(const p of pages){
  if(p.skip||p.excludeFromReading)continue;
  const blocks=(p.blocks||medParagraphs(p.text).map(text=>({type:'paragraph',text}))).filter(x=>x.type!=='toc'&&(x.text.trim()||x.type==='table'&&String(x.extra||'').trim()));
  if(!blocks.length)continue;
  const pieces=[];
  for(const block of blocks){
   if(['paragraph','question'].includes(block.type)&&medCountWords(block.text)>165){
    let chunk='',count=0;
    for(const sentence of medSentences(block.text)){
     const n=medCountWords(sentence);
     if(chunk&&count+n>165){pieces.push({...block,text:chunk});chunk='';count=0}
     chunk+=(chunk?' ':'')+sentence;count+=n;
    }
    if(chunk)pieces.push({...block,text:chunk});
   }else pieces.push(block);
  }
  let bundle=[],count=0,part=0;
  const push=()=>{if(!bundle.length)return;units.push({...p,blocks:bundle,n:p.n,part:part++,unitKey:p.n+':'+(part-1),hasQuestions:bundle.some(x=>x.type==='question')});bundle=[];count=0};
  for(let i=0;i<pieces.length;i++){
   const x=pieces[i],size=medCountWords(x.text+' '+(x.extra||''));
   const heading=['heading','subheading'].includes(x.type),next=pieces[i+1];
   // A new subsection, glossary or exercise group may start the next unit;
   // never leave a heading at the bottom of a unit.
   const wasQuestion=bundle.some(y=>y.type==='question');
   const wasReading=bundle.some(y=>y.type==='paragraph')&&!wasQuestion;
   const exerciseStart=x.type==='question'&&wasReading&&count>=55&&!['heading','subheading'].includes(bundle.at(-1)?.type);
   const boundary=bundle.length&&((heading&&count>=90)||(exerciseStart)||(count+size>165&&count>=45&&!['heading','subheading'].includes(bundle.at(-1)?.type)));
   if(boundary)push();
   bundle.push(x);count+=size;
   if(count>=165&&next&&!['heading','subheading'].includes(x.type)&&!((next.type==='bullet'||next.type==='question')&&x.type==='paragraph'&&/[:;,]$/.test(x.text)))push();
  }
  push();
 }
 return units;
}
function medUnitPosition(units,s){
 if(!units.length)return -1;
 const exact=units.findIndex(u=>u.n===(s.page||1)&&u.part===(s.part||0));
 if(exact>=0)return exact;
 const next=units.findIndex(u=>u.n>=(s.page||1));return next>=0?next:units.length-1;
}
function medUnitRead(s,u){return (s.read||[]).includes(u.n)||(s.readParts||[]).includes(u.unitKey)}
function medUnitLabel(u,idx){return (idx+1)+' · '+(u.title||u.chapter||'Lectura')+(u.part?' ('+(u.part+1)+')':'')}
function medIndex(units,index){
 let html='',group=null;
 for(let i=0;i<units.length;i++){
  const u=units[i],g=u.chapter||u.title||'Lecturas';
  if(group!==g){if(group!==null)html+='</optgroup>';html+='<optgroup label="'+bkE(g)+'">';group=g}
  html+='<option value="'+i+'" '+(i===index?'selected':'')+'>'+bkE(medUnitLabel(u,i))+'</option>';
 }
 return '<details class="med-index"><summary>Índice</summary><select id="med-page" aria-label="Elegir sección de lectura">'+html+(group!==null?'</optgroup>':'')+'</select></details>';
}
function medAnswerBox(b,p){
 if(!p.hasQuestions)return '';
 return '<details class="med-questions"><summary>Responder a los ejercicios</summary><label class="muted small" for="med-note">Tus respuestas de la página original (solo en este dispositivo)</label><textarea id="med-note" maxlength="10000" rows="4">'+bkE(medNote(b.id,p.n))+'</textarea>'+bkBtn('med-note-save','Guardar respuestas')+'<p id="med-note-status" role="status"></p></details>';
}
function medReader(){
 const b=medBook();if(!medReadable(b)){bookScreen='med-shelf';return medShelf()}const s=medState(b.id),pages=medPages(b.id),units=medUnits(pages),index=medUnitPosition(units,s),p=units[index],n=p?.n||1,r=b.practice[medPracticeIndex],answers=s.answers||{},practice=medMode==='practice'&&r;
 const pdfIndex=medIndex(units,index);
 const practiceIndex='<details class="med-index"><summary>Índice</summary>'+b.practice.map((x,i)=>'<div>'+bkBtn('med-practice-'+i,(i+1)+' · '+x.title,i===medPracticeIndex?'btn-primary':'btn-soft')+'</div>').join('')+'</details>';
 const nav=practice?'<div class="dn-row med-nav">'+(medPracticeIndex>0?bkBtn('med-practice-'+(medPracticeIndex-1),'‹ Anterior'):'')+'<small>'+ (medPracticeIndex+1)+' / '+b.practice.length+'</small>'+ (medPracticeIndex+1<b.practice.length?bkBtn('med-practice-'+(medPracticeIndex+1),'Siguiente →','btn-primary'):'')+'</div>':'<div class="dn-row med-nav">'+(index>0?bkBtn('med-prev','‹ Anterior'):'')+'<small>'+(index+1)+' / '+units.length+'</small>'+(index+1<units.length?bkBtn('med-next','Siguiente →','btn-primary'):'')+'</div>';
 const title=practice?r.title:(p?.title||p?.chapter||b.title),progress=practice?(medPracticeIndex+1)*100/b.practice.length:(units.length?units.filter(u=>medUnitRead(s,u)).length/units.length*100:0);
 let body='';
 if(practice){
  body='<article lang="sv" style="--dn-size:'+Number(s.font||21)+'px">'+r.lines.map(([sv,es])=>medPara(sv)+'<details class="med-translation"><summary>Traducción</summary><p lang="es">'+bkE(es)+'</p></details>').join('')+'</article><details class="med-questions"><summary>Ejercicios de comprensión · '+r.questions.length+'</summary>'+r.questions.map(([q,opts,correct],i)=>{const a=answers[medPracticeIndex+':'+i];return '<div class="med-question"><h3 lang="sv">'+bkE(q)+'</h3>'+opts.map((op,j)=>bkBtn('med-answer-'+i+'-'+j,op,a===j?'btn-primary':'btn-soft')).join(' ')+(a!==undefined?'<p role="status">'+(a===correct?'✓ Correcto':'Inténtalo de nuevo')+'</p>':'')+'</div>'}).join('')+'</details>'+nav;
 }else if(p){
  body='<article lang="sv" style="--dn-size:'+Number(s.font||21)+'px">'+medStructured(p)+'</article>'+medAnswerBox(b,p)+'<div class="dn-row med-mark-row">'+bkBtn('med-mark',medUnitRead(s,p)?'✓ Leído':'Marcar como leído','btn-soft')+'</div>'+nav;

 }else{
  body=medCloudStatus()==='loading'?'<p role="status">Cargando el texto de tu ejemplar privado…</p>':'<p>El texto privado no está disponible en este momento.</p>'+(medCloudAvailable()?bkBtn('med-retry','Reintentar conexión'):'')+'<details><summary>Alternativa sin conexión</summary>'+medImportButton()+'</details>'+(medError?'<p role="status">'+bkE(medError)+'</p>':'')+(b.practice.length?'<p>'+bkBtn('med-practice-0','Leer práctica original','btn-primary')+'</p>':'');
 }
 return topbar()+`<style>
 .med-reader.card{max-width:814px;margin:12px auto;padding:clamp(16px,5vw,60px);border-radius:24px}
 .med-reader .dn-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
 .med-reader .med-index{margin-left:auto;max-width:75%}.med-index summary,.med-info summary,.med-questions summary,.med-translation summary{cursor:pointer}
 .med-reader select{width:100%;border:0;border-radius:12px;background:#edf5ef;color:#194c40;padding:12px;font:inherit}
 .med-reader h1{font-size:clamp(29px,4vw,40px);margin:7px 0 16px;line-height:1.15}
 .med-reader article{font:var(--dn-size)/1.76 Georgia,serif;color:inherit;overflow-wrap:anywhere;user-select:text;margin:30px auto;max-width:61ch}
 .med-reader article p{margin:0 0 .95em}
 .med-reader article h2,.med-reader article h3{font-family:system-ui;line-height:1.35;color:#286e5c;margin:1.4em 0 .55em;font-weight:750}
 .med-reader article h2{font-size:1.3em}.med-reader article h3{font-size:1.06em}
 .med-reader .med-bullet{display:grid;grid-template-columns:1em 1fr;gap:.45em;margin:.35em 0}
 .med-reader .med-bullet>span:first-child{color:#32836f}
 .med-reader .med-exercise{white-space:pre-line;padding:.45em .7em;border-left:3px solid #b5d8c8;margin:.5em 0;background:#f1f6f2;border-radius:0 7px 7px 0}
 .med-reader .med-glossary{border-top:1px solid #cfe0d6;border-bottom:1px solid #cfe0d6;margin:1.5em 0;padding:.3em 0}
 .med-reader .med-definition{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,3fr);gap:1em;padding:.6em 0;border-bottom:1px solid #e6eee8;line-height:1.5}
 .med-reader .med-table-scroll{overflow-x:auto;margin:1.15em 0;border:1px solid #d5e5db;border-radius:10px}.med-reader .med-table{border-collapse:collapse;width:100%;font-size:.86em;line-height:1.5}.med-reader .med-table td{min-width:6em;padding:.65em .8em;vertical-align:top;border-bottom:1px solid #d5e5db;border-right:1px solid #e6eee8}.med-reader .med-table td:first-child{font-weight:600}.med-reader .med-table tr:nth-child(even){background:#f4f8f5}.med-reader .med-table tr:last-child td{border-bottom:0}.med-reader .med-table td:last-child{border-right:0}
 .med-reader .med-definition:last-child{border-bottom:0}.med-reader .med-definition dt{font-weight:bold;color:#286e5c}.med-reader .med-definition dd{margin:0}
 .med-reader .med-toc{display:flex;justify-content:space-between;gap:1em;line-height:1.5;margin:.35em 0;padding-bottom:.2em;border-bottom:1px dotted #dce5df}
 .med-reader .med-toc>span:last-child{color:#6b7b72;font-variant-numeric:tabular-nums}.med-reader .med-line{margin:.22em 0}
 @media(max-width:570px){.med-reader .med-definition{grid-template-columns:1fr;gap:.15em}.med-reader .med-table td{min-width:5.5em}}

 .med-reader [data-dn]{cursor:pointer;border-radius:4px}.med-reader [data-dn]:hover{background:#e2f1e8;color:#184c40}
 .med-reader .dn-line{display:grid;grid-template-columns:minmax(5em,7em) minmax(0,1fr);gap:8px}.med-reader .dn-line b{font:700 .77em/1.6 system-ui;color:#30816e;overflow-wrap:anywhere}
 .med-reader .dn-bar{height:4px;background:#e8efeb;margin:18px 0 28px;border-radius:5px}.med-reader .dn-bar div{background:#32836f;height:100%;border-radius:5px}
 .med-reader .med-info{margin:0;font:14px system-ui}.med-reader .med-nav{justify-content:space-between;margin-top:24px}.med-reader .med-nav small{margin:auto}
 .med-reader .med-questions textarea{display:block;width:100%;box-sizing:border-box;resize:vertical;border:1px solid #d5e5db;border-radius:12px;background:#fbfcfa;padding:12px;font:inherit;margin:8px 0 12px}.med-reader .med-mark-row{justify-content:center}.med-reader .med-questions{margin:24px 0;padding-top:16px;border-top:1px solid #dae6df}.med-reader .med-question{margin:12px 0}.med-reader .med-translation{font:14px/1.6 system-ui;margin:-8px 0 20px;color:#51665e}
 @media(max-width:570px){.med-reader .dn-line{display:block}.med-reader .dn-line b{display:block;line-height:1.6}}
 </style><section class="card dn med-reader">
 <div class="dn-row">${bkBtn(b.level==='B1–B2'?'med-level-b1':'med-level-b2','‹ '+b.level)}${practice?practiceIndex:p?pdfIndex:''}</div>
 <div class="dn-bar"><div style="width:${progress}%"></div></div>
 ${!practice&&p?.title?'<small class="muted">'+bkE(b.title)+' · '+(index+1)+' / '+units.length+'</small>':''}
 <h1 lang="sv">${bkE(title)}</h1>
 <div class="dn-row"><details class="med-info"><summary aria-label="Información del libro">ⓘ</summary><p>${bkE(b.author)} · ${bkE(b.note)}</p><p>${practice?'Lectura de práctica original de Sveko (no transcripción del manual).':p?.needsReview?'Esta sección tiene discrepancias de OCR pendientes de cotejo visual.':p?.review==='visual'?'Texto cotejado con el escaneo.':p?.method==='ocr'?'Texto del ejemplar privado; cotejo OCR automático.':'Texto de tu ejemplar privado.'}</p></details>
 ${p&&practice?bkBtn('med-text','Mi ejemplar'):''}${!practice&&b.practice.length?bkBtn('med-practice-0','Practicar'):''}
 <span style="flex:1"></span>${bkBtn('med-smaller','A−')}${bkBtn('med-larger','A+')}</div>
 ${practice?'<small>Lectura original de Sveko</small>':''}
 ${body}</section>`
}
function medAction(action){
 if(action==='med-level-b1'||action==='med-level-b2'){medLevel=action==='med-level-b1'?'B1–B2':'B2–C1';bookScreen='med-shelf';void medLoadPrivate();render();window.scrollTo(0,0);return true}
 const open=action?.match(/^med-open-([a-z]+)$/);
 if(open&&medReadable(medBook(open[1]))){medId=open[1];medPracticeIndex=0;medMode=medPages(medId).length||medCloudAvailable()||!medBook(medId).practice.length?'text':'practice';bookScreen='med-reader';void medLoadPrivate();render();window.scrollTo(0,0);return true}
 if(action==='med-retry'&&['med-shelf','med-reader'].includes(bookScreen)){void medLoadPrivate(true);render();return true}
 if(bookScreen!=='med-reader'||!action?.startsWith('med-'))return false;
 const b=medBook();if(!medReadable(b))return false;const prev=medState(b.id),st={...prev,read:[...(prev.read||[])],readParts:[...(prev.readParts||[])],answers:{...(prev.answers||{})}},units=medUnits(medPages(b.id)),index=medUnitPosition(units,st),unit=units[index];
 if(action==='med-note-save'){const el=document.getElementById('med-note'),status=document.getElementById('med-note-status');if(!el||!unit?.hasQuestions)return false;try{localStorage.setItem(medNoteKey(b.id,unit.n),el.value.slice(0,10000));if(typeof markLearningDay==='function')markLearningDay();save();if(status)status.textContent='Guardado en este dispositivo.'}catch(e){if(status)status.textContent='No se ha podido guardar.'}return true}
 if(action==='med-text'){medMode='text';render();return true}
 if(action==='med-smaller'||action==='med-larger'){st.font=Math.max(16,Math.min(32,(Number(st.font)||21)+(action==='med-larger'?2:-2)));db.settings['medical-reading-'+b.id]=st;bkSave();return true}
 const practice=action.match(/^med-practice-(\d+)$/);if(practice&&b.practice[+practice[1]]){medPracticeIndex=+practice[1];medMode='practice';render();return true}
 const a=action.match(/^med-answer-(\d+)-(\d+)$/);
 if(a){if(medMode!=='practice'||!b.practice[medPracticeIndex]?.questions[+a[1]]?.[1]?.[+a[2]])return false;st.answers[medPracticeIndex+':'+a[1]]=+a[2]}
 else if(action==='med-mark'){
  if(!unit)return false;
  st.page=unit.n;st.part=unit.part;
  if(!medUnitRead(st,unit))st.readParts.push(unit.unitKey);
  if(units.filter(u=>u.n===unit.n).every(u=>medUnitRead(st,u))&&!st.read.includes(unit.n))st.read.push(unit.n);
 }
 else if(action==='med-prev'||action==='med-next'){
  if(!unit)return false;const u=units[Math.max(0,Math.min(units.length-1,index+(action==='med-next'?1:-1)))];st.page=u.n;st.part=u.part;
 }

 else return false;
 db.settings['medical-reading-'+b.id]=st;if(typeof markLearningDay==='function')markLearningDay();bkSave();if(!a)window.scrollTo(0,0);return true;
}
document.addEventListener('change',async ev=>{
 if(ev.target.id==='med-import'){
  const f=ev.target.files?.[0];if(!f)return;
  try{if(f.size>4000000)throw Error('Archivo demasiado grande.');const data=medValidate(JSON.parse(await f.text()));localStorage.setItem(MED_KEY,JSON.stringify({...medLocal(),...data}));medError='Lectura privada importada correctamente.';if(bookScreen==='med-reader'&&medPages(medId).length)medMode='text'}
  catch(e){medError='No se ha importado: '+e.message}render();
 }
 if(ev.target.id==='med-page'&&bookScreen==='med-reader'){
  const b=medBook(),units=medUnits(medPages(b?.id)),i=Number(ev.target.value),u=units[i];if(!medReadable(b)||!Number.isInteger(i)||!u)return;
  db.settings['medical-reading-'+b.id]={...medState(b.id),page:u.n,part:u.part};if(typeof markLearningDay==='function')markLearningDay();bkSave();window.scrollTo(0,0)
 }
});

let bookScreen='levels',shelfUser='';
function openBookShelf(){bookScreen='levels'}
function bookShelf(){
 const level=bookScreen==='levels',pos=storyNums.indexOf(db.settings.danielPage),done=db.settings.danielDone;
 return topbar()+`<style>
 .bshelf{max-width:980px;margin:12px auto}.bshelf h1{margin:12px 0 24px;font-size:clamp(28px,4vw,40px)}
 .bshelf .bstile{display:grid;align-content:space-between;gap:14px;width:min(100%,320px);min-height:144px;text-align:left;border:1px solid #184c4012;border-radius:20px;background:#e8f1eb;color:#19483e;padding:22px;cursor:pointer;font:inherit}
 .bshelf .bstile:hover{border-color:#508d7a;box-shadow:0 6px 16px #174c4010}
 .bshelf .bstile strong{font-size:clamp(20px,4vw,24px);overflow-wrap:anywhere;line-height:1.2}
 .bshelf .bstile span{display:flex;justify-content:space-between;align-items:center;font-size:14px}
 .bshelf .bstile i{font:22px system-ui}.bshelf .bstile.bbook{background:#e9eefb;color:#294a63}
 </style><main class="bshelf">${level?'':bkBtn('levels','‹ Libros')}<h1>${level?'Libros':'A2'}</h1>
 <div style="display:flex;flex-wrap:wrap;gap:14px"><button class="bstile ${level?'':'bbook'}" data-bk="${level?'level':'openbook'}">
 <span><svg width="26" height="22" viewBox="0 0 26 22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M13 5Q8 1 1 3V18Q8 16 13 20Q18 16 25 18V3Q18 1 13 5V20"/></svg><i>→</i></span>
 <strong>${level?'A2':'Folkuniversitetet'}</strong>
 ${level?'':'<span>Daniels historia · '+(done?'Leído ✓':pos>0?'Continuar en '+(pos+1)+'/'+storyNums.length:'Empezar')+'</span>'}
 </button>${level?'':`<button class="bstile" style="background:#fff0d9;color:#634829" data-bk="emma"><span>ADERALINGUA<i>→</i></span><strong>Nya livet i Stockholm</strong><span>Emma · ${db.settings.emmaDone?'Leído ✓':db.settings.emmaPage?'Continuar en '+(emmaPages.indexOf(db.settings.emmaPage)+1)+'/15':'Empezar'}</span></button>`}${level?'':classicTiles()}${level?'':'<button class="bstile" style="background:#e8f1eb" data-bk="sfi-shelf"><span>SFI · Ylva<i>→</i></span><strong>Lecturas de práctica</strong><span>'+SFI_READINGS.filter(r=>sfiReadingState(r.id).done).length+' / '+SFI_READINGS.length+' leídas</span></button>'}${level?ps2Tile()+medTile('B1–B2')+medTile('B2–C1'):''}</div>${level?'':'<details style="margin-top:22px"><summary class="muted small">Referencias</summary><p>På svenska! 1 · Lärobok<br>Ulla Göransson y Mai Parada · Folkuniversitetets förlag</p><p>Nya livet i Stockholm · Aderalingua · A2</p><p>Las tres lecturas A2–B1 son adaptaciones abreviadas en sueco moderno. Las preguntas y soluciones proceden de esas ediciones.</p></details>'}</main>`
}
function booksPage(){
 if(shelfUser!==activeProfile){shelfUser=activeProfile;openBookShelf()}
 if(bookScreen==='ps2')return ps2View();
 if(bookScreen==='med-shelf')return medShelf();
 if(bookScreen==='med-reader')return medReader();
 if(bookScreen==='sfi-shelf')return sfiReadingShelf();
 if(bookScreen==='sfi-reader')return sfiReadingView();
 if(classics[bookScreen]||bookScreen==='emma')return storyView();
 if(bookScreen!=='reader')return bookShelf();
 const settings=db.settings;
 if(!settings.danielTextV1){
 settings.danielPage=({7:16,8:16,33:32,43:42,88:85,97:96,99:98,102:98,109:108,125:124})[settings.danielPage]||settings.danielPage||16;
 settings.danielPractice=false;settings.danielTextV1=true
 }
 if(!storyNums.includes(settings.danielPage))settings.danielPage=16;
 if(!db.settings.danielPractice)return storyView();
 if(!bkData())return topbar()+'<section class="card">'+bkBtn('story','← Historia de Daniel')+storyWait(bkData())+'</section>';

 if(bkOwner!==activeProfile){bkOwner=activeProfile;bkNum=db.settings.readLast||1}
 const data=bkData(),raw=data?.[bkNum-1],ps=raw?bkPages(raw,bkNum):[],s=bkState(),qs=bkQuestions(),[title,p,tr]=chapters[bkNum-1],i=s.answers.length,q=qs[i],last=s.answers[i-1],review=s.mode==='review',w=s.words[s.card||0];
 return topbar()+`<style>
 .bk{max-width:820px;margin:auto;padding-bottom:60px}.bk .card{padding:clamp(16px,4vw,36px);margin:16px 0}.bk h2{margin:8px 0 14px}.bk-tools{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.bk-token{background:none;color:inherit;padding:0;border:0;font:inherit;cursor:pointer;border-radius:4px}.bk-token:hover,.bk-token:focus{background:#dcefe5}.bk p[lang]{font:clamp(19px,2vw,22px)/1.85 Georgia,serif;color:#203e37;margin:18px 0}.bk progress{width:100%;accent-color:#287966}.bk-option{display:block;width:100%;border:1px solid var(--line);border-radius:14px;background:white;padding:13px;margin:8px 0;text-align:left;color:inherit;font:inherit;cursor:pointer}.bk-option:hover{background:#edf6f1}.bk small{line-height:1.55}.bk a{text-decoration:none}.bk-pop{border:none;border-radius:22px;padding:24px;width:min(410px,90vw);color:#194c40}.bk-pop::backdrop{background:#123d3659}.bk-pop p{line-height:1.5}.bk-pop button{margin:4px}
 </style><main class="bk"><section class="card">
 <div class="bk-tools">${bkBtn('story','‹ Volver a la historia')}</div>

 <p class="bk-tools">${s.mode==='quiz'?'':`<a class="btn btn-sm btn-soft" href="https://pasvenska123.se/pa-svenska-1/ljud/larobokens-texter/avsnitt-${bkNum}${[1,6,9,12].includes(bkNum)?"-del-1":""}/" target="_blank" rel="noopener">♫ Escuchar · pista ${tr} ↗</a>`}${s.mode==='quiz'||review?bkBtn('read','Leer'):''}${s.mode==='quiz'?'<small>Ejercicios · '+i+'/'+qs.length+'</small>':bkBtn('quiz','Ejercicios · '+i+'/'+qs.length)}${s.words.length?bkBtn('review','Repasar palabras · '+s.words.length):''}</p>
 ${review&&w?`<div class="eyebrow">MI VOCABULARIO · ${(s.card||0)+1} / ${s.words.length}</div><h2>${bkE(w.key||w.t)}</h2><details><summary>Ver significado</summary><p>${bkE(w.sense)} · <b>${bkE(w.base)}</b></p></details><br>${bkBtn('again','Otra vez')}${bkBtn('known','Me la sé','btn-primary')}`:
 s.mode==='quiz'?`<progress value="${i}" max="${qs.length}"></progress>${i?'<p><b>'+(last?'✓ Rätt!':'Repasa este punto')+'</b>'+(last?'':' · '+qs[i-1][3])+'</p>':''}
 ${q?`<h2>${q[0]}</h2>${i===qs.length-1?'<p>'+[...s.order].map((x,z)=>(z+1)+'. '+q[1][x]).join('<br>')+'</p>'+bkBtn('reset','Deshacer orden'):''}${q[1].map((o,j)=>i===qs.length-1&&s.order.includes(j)?'':'<button class="bk-option" data-bk="answer'+j+'">'+o+'</button>').join('')}`:'<h2>'+s.answers.filter(Boolean).length+' / '+qs.length+' correctas</h2>'+bkBtn('retry','Repetir ejercicios')}`:
 raw?`${s.at&&s.at<ps.length?'<p>'+bkBtn('resume','Continuar en el párrafo '+(s.at+1))+'</p>':''}<small>Toca una palabra para consultar su significado.</small><progress max="${ps.length}" value="${s.at}"></progress>
 ${ps.map((p,j)=>'<p lang="sv" id="bk-p'+j+'">'+p+'</p>'+bkBtn('mark'+j,j<s.at?'✓ Leído':'Marcar hasta aquí')).join('')}<p>${bkBtn('quiz','Practicar comprensión →','btn-primary')}</p>`:
 storyWait(false)}
 </section></main>`
}
document.addEventListener('change',async ev=>{

 if(ev.target.id==='story-page'){if(classics[bookScreen])db.settings[bookScreen+'Page']=Number(ev.target.value);else if(bookScreen==='emma')db.settings.emmaPage=ev.target.value;else db.settings.danielPage=Number(ev.target.value);bkSave();window.scrollTo(0,0)}
});
document.addEventListener('click',ev=>{
 if(page!=='books')return;
 const dn=ev.target.closest('[data-dn]');
 if(dn){if(!window.getSelection()?.toString()){const t=dn.dataset.dn.toLowerCase();window.bkLookup(t,t,dnHints[dn.dataset.note],dn.dataset.phrase?JSON.parse(dn.dataset.phrase):null)}return}
 const b=ev.target.closest('[data-bk],[data-bk-word]');if(!b)return;
 const action=b.dataset.bk,prefs=db.settings;
 if(typeof ps2Action==='function'&&ps2Action(action))return;
 if(medAction(action))return;
 if(sfiReadingAction(action))return;
 if(Object.prototype.hasOwnProperty.call(classics,action)){bookScreen=action;render();window.scrollTo(0,0);return}
 if(classics[bookScreen]&&['forward','previous','finish'].includes(action)){
 if(action==='finish')prefs[bookScreen+'Done']=true;
 else prefs[bookScreen+'Page']+=action==='forward'?1:-1;
 bkSave();window.scrollTo(0,0);return
 }
 if(action==='emma'){bookScreen='emma';render();window.scrollTo(0,0);return}
 if(bookScreen==='emma'&&['forward','previous','finish'].includes(action)){
 if(action==='finish')prefs.emmaDone=true;
 else prefs.emmaPage=emmaPages[emmaPages.indexOf(prefs.emmaPage)+(action==='forward'?1:-1)];
 bkSave();window.scrollTo(0,0);return
 }
 if(action?.startsWith('test-')||action?.startsWith('pick-')){dnAnswer(action,prefs);return}
 if(['levels','level','openbook'].includes(action)){
 bookScreen=action==='levels'?'levels':action==='level'?'a2':'reader';
 if(action==='openbook')prefs.danielPractice=false;
 render();window.scrollTo(0,0);return
 }
 if(['larger','smaller'].includes(action)){prefs.danielFont=Math.min(31,Math.max(17,(prefs.danielFont||21)+(action==='larger'?2:-2)));bkSave();return}
 if(action==='reload'){storySession=null;render();return}
 if(['forward','previous','finish','practice','story'].includes(action)){
 const p=prefs.danielPage||16;
 if(action==='practice'){bkNum=1+storyChapters.findIndex(a=>a.includes(p));prefs.readLast=bkNum;prefs.danielPractice=true;bkState().mode='read'}
 else if(action==='story')prefs.danielPractice=false;
 else if(action==='finish')prefs.danielDone=true;
 else prefs.danielPage=storyNums[storyNums.indexOf(p)+(action==='forward'?1:-1)];
 bkSave();window.scrollTo(0,0);return
 }
 const s=bkState(),a=b.dataset.bk;
 if(b.dataset.bkWord){
 const w=JSON.parse(b.dataset.bkWord),d=document.createElement('dialog'),target=w.phrase?{...w,base:w.phrase.base,sense:w.phrase.meaning,t:w.phrase.surface}:w,exists=s.words.some(x=>x.base===target.base&&x.sense===target.sense);
 d.className='bk-pop';d.innerHTML='<form method="dialog"><button class="btn btn-sm" style="float:right">Cerrar</button></form><div class="eyebrow">EN ESTE PASAJE</div><h2>'+bkE(target.t)+'</h2><p>'+bkE(w.phrase?target.sense:w.key?w.key+' · '+w.sense:w.sense)+'</p>'+(w.key?'<small>'+bkE(w.lemma+' · '+w.es)+'</small><br>':'')+'<button class="btn btn-soft" id="bk-lookup">Ficha de Sveko ↗</button><button class="btn btn-primary" id="bk-add" '+(exists?'disabled':'')+'>'+(exists?'✓ En repaso':'+ Añadir a repasos')+'</button><p><small>Si hay una ficha coincidente, también se marcará como favorita.</small></p>';
 document.body.append(d);d.onclose=()=>d.remove();d.showModal();
 d.querySelector('#bk-lookup').onclick=()=>{d.close();window.bkLookup(w.base,w.t,null,w.phrase)};
 d.querySelector('#bk-add').onclick=()=>{window.bkSaveFavorite(target.base);s.words.push(target);d.close();bkSave();toast('Guardada en Libros · Repasar palabras')};return
 }
 if(a==='resume'){document.getElementById('bk-p'+s.at)?.scrollIntoView({block:'center'});return}
 if(a.startsWith('mark')){s.at=Math.max(s.at,1+Number(a.slice(4)))}
 else if(a.startsWith('answer')){
 const qs=bkQuestions(),i=s.answers.length,j=Number(a.slice(6));if(i===qs.length-1){s.order+=j;if(s.order.length===4)s.answers.push(s.order===qs[i][2])}
 else if(i<bkQuestions().length-1)s.answers.push(j===qs[i][2])
 }else if(a==='reset')s.order='';
 else if(a==='retry'){s.order='';s.answers=[]}
 else if(a==='known'){s.words.splice(s.card||0,1);s.card=0;if(!s.words.length)s.mode='read'}
 else if(a==='again')s.card=((s.card||0)+1)%s.words.length;
 else s.mode=a;
 bkSave();if(['quiz','read','review'].includes(a))window.scrollTo(0,0)
})
