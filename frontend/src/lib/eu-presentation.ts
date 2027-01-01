/**
 * How a European record is presented on a page written in another language.
 *
 * A European record is written once, in English, on Europe's page, and every country page lists it among
 * what applies there. A Spanish reader on `/es/` met six cards in English in a page in Spanish, which reads
 * as a page that stopped half way. These are translations of the card — a name a
 * reader of that language would search for, and what the record offers — and nothing else: the record
 * page, its quotes and its official name stay as the source wrote them, and the card still names the
 * original under the translation.
 *
 * Each entry pins the English text it translates. When the record's English changes, the translation no
 * longer matches what it claims to translate and a test fails until somebody translates it again; a stale
 * translation is a second, unsourced version of the record, which is the one thing this project must not
 * publish.
 */
import type { Language } from "./language.ts";

type Card = { name: string; offers: string };
type Presentation = { translates: string } & Partial<Record<Exclude<Language, "en">, Card>>;

export const EU_PRESENTATION: Readonly<Record<string, Presentation>> = {
  "eu-generational-renewal-strategy": {
    translates:
      "EU policy framework to make farming more accessible: support for starting, fairer and more transparent land markets, earlier farm succession and pension security, training and rural services. It proposes a Starter Pack for Young Farmers as a single national entry point to funding, training and advice, and aims to double the share of young and new farmers by 2040.",
    es: {
      name: "Estrategia de la UE para el relevo generacional en la agricultura",
      offers:
        "Marco político de la UE para hacer más accesible la agricultura: apoyo para empezar, mercados de tierras más justos y transparentes, sucesión de explotaciones más temprana y seguridad en la jubilación, formación y servicios rurales. Propone un «Starter Pack» para jóvenes agricultores como punto de entrada nacional único a financiación, formación y asesoramiento, y aspira a duplicar la proporción de jóvenes y nuevos agricultores de aquí a 2040.",
    },
    de: {
      name: "EU-Strategie für den Generationswechsel in der Landwirtschaft",
      offers:
        "Politischer Rahmen der EU, der den Einstieg in die Landwirtschaft erleichtern soll: Unterstützung beim Start, fairere und transparentere Bodenmärkte, frühere Hofübergabe und Absicherung im Alter, Weiterbildung und ländliche Dienstleistungen. Sie schlägt ein „Starter Pack“ für Junglandwirte als einheitliche nationale Anlaufstelle für Finanzierung, Weiterbildung und Beratung vor und will den Anteil junger und neuer Landwirte bis 2040 verdoppeln.",
    },
    fr: {
      name: "Stratégie de l’UE pour le renouvellement des générations en agriculture",
      offers:
        "Cadre politique de l’UE pour rendre l’agriculture plus accessible : soutien à l’installation, marchés fonciers plus équitables et transparents, transmission des exploitations plus précoce et sécurité de la retraite, formation et services en milieu rural. Elle propose un « Starter Pack » pour les jeunes agriculteurs, guichet national unique vers le financement, la formation et le conseil, et vise à doubler la part des jeunes et nouveaux agriculteurs d’ici 2040.",
    },
    it: {
      name: "Strategia dell’UE per il ricambio generazionale in agricoltura",
      offers:
        "Quadro politico dell’UE per rendere l’agricoltura più accessibile: sostegno all’avvio, mercati fondiari più equi e trasparenti, passaggio dell’azienda anticipato e sicurezza previdenziale, formazione e servizi rurali. Propone uno «Starter Pack» per i giovani agricoltori come punto di accesso nazionale unico a finanziamenti, formazione e consulenza, e punta a raddoppiare la quota di giovani e nuovi agricoltori entro il 2040.",
    },
    pt: {
      name: "Estratégia da UE para a renovação geracional na agricultura",
      offers:
        "Quadro político da UE para tornar a agricultura mais acessível: apoio ao arranque, mercados fundiários mais justos e transparentes, sucessão das explorações mais cedo e segurança na reforma, formação e serviços rurais. Propõe um «Starter Pack» para jovens agricultores como ponto de entrada nacional único para financiamento, formação e aconselhamento, e pretende duplicar a proporção de jovens e novos agricultores até 2040.",
    },
    nl: {
      name: "EU-strategie voor generatievernieuwing in de landbouw",
      offers:
        "Beleidskader van de EU om de landbouw toegankelijker te maken: steun bij de start, eerlijkere en transparantere grondmarkten, eerdere bedrijfsopvolging en pensioenzekerheid, opleiding en voorzieningen op het platteland. Het stelt een ‘Starter Pack’ voor jonge boeren voor als één nationaal loket voor financiering, opleiding en advies, en wil het aandeel jonge en nieuwe boeren tegen 2040 verdubbelen.",
    },
    ro: {
      name: "Strategia UE pentru reînnoirea generațiilor în agricultură",
      offers:
        "Cadrul de politici al UE pentru acces mai ușor la agricultură: sprijin la instalare, piețe funciare mai transparente și echitabile, transmiterea fermelor mai devreme, siguranță la pensie, formare și servicii rurale. Propune un punct național unic de acces la finanțare, formare și consiliere pentru tinerii fermieri și urmărește dublarea ponderii tinerilor și noilor fermieri până în 2040.",
    },
    pl: {
      name: "Strategia UE na rzecz wymiany pokoleń w rolnictwie",
      offers:
        "Strategia UE ma ułatwić rozpoczęcie działalności rolniczej. Obejmuje wsparcie na start, większą przejrzystość i sprawiedliwsze zasady na rynku ziemi, wcześniejsze przekazywanie gospodarstw, zabezpieczenie emerytalne, szkolenia i usługi na obszarach wiejskich. Zakłada utworzenie w każdym kraju jednego punktu dostępu do finansowania, szkoleń i doradztwa dla młodych rolników. Jej celem jest podwojenie udziału młodych rolników i osób rozpoczynających działalność rolniczą do 2040 r.",
    },
    el: {
      name: "Στρατηγική της ΕΕ για την ανανέωση των γενεών στη γεωργία",
      offers:
        "Το πλαίσιο πολιτικής της ΕΕ για να γίνει ευκολότερη η είσοδος στη γεωργία. Καλύπτει τη στήριξη της πρώτης εγκατάστασης, τη διαφάνεια και τη δικαιοσύνη στην αγορά αγροτικής γης, την έγκαιρη μεταβίβαση εκμεταλλεύσεων, την ασφάλεια στη συνταξιοδότηση, την κατάρτιση και τις υπηρεσίες στην ύπαιθρο. Προτείνει ένα ενιαίο σημείο πρόσβασης σε κάθε χώρα, όπου οι νέοι αγρότες θα βρίσκουν χρηματοδότηση, κατάρτιση και συμβουλευτική. Στόχος είναι να διπλασιαστεί έως το 2040 το ποσοστό των νέων και των νεοεισερχόμενων αγροτών.",
    },
    hu: {
      name: "Az EU stratégiája a mezőgazdasági generációváltásért",
      offers:
        "Az uniós szakpolitikai keret megkönnyítené a mezőgazdaságban való elindulást. Ehhez indulási támogatást, átláthatóbb és méltányosabb földpiacot, korábbi gazdaságátadást, biztosabb nyugdíjas megélhetést, képzést és vidéki szolgáltatásokat irányoz elő. Országonként egy helyen tenné elérhetővé a fiatal gazdáknak szóló finanszírozást, képzést és szaktanácsadást. Célja, hogy 2040-re megduplázódjon a fiatal és új gazdálkodók aránya.",
    },
    hr: {
      name: "Strategija EU-a za generacijsku obnovu u poljoprivredi",
      offers:
        "Okvir politika EU-a za lakši ulazak u poljoprivredu obuhvaća potpore za pokretanje djelatnosti, transparentnije i pravednije tržište zemljišta, raniji prijenos gospodarstava, sigurnost u mirovini, osposobljavanje i usluge u ruralnim područjima. Predlaže jedinstvenu nacionalnu kontaktnu točku preko koje bi mladi poljoprivrednici mogli pristupiti financiranju, osposobljavanju i savjetovanju. Cilj je do 2040. udvostručiti udio mladih i novih poljoprivrednika.",
    },
    et: {
      name: "Põllumajanduse põlvkonnavahetuse strateegia",
      offers:
        "ELi poliitikaraamistik põllumajandusega tegelemise kättesaadavamaks muutmiseks: toetus alustajatele, õiglasemad ja läbipaistvamad maaturud, põllumajandusettevõtete varasem üleandmine ja pensionikindlus, koolitus ning maapiirkondade teenused. Strateegias tehakse ettepanek luua noortele põllumajandustootjatele stardipakett, mis oleks igas riigis ühtne juurdepääsupunkt rahastamisele, koolitusele ja nõustamisele. Eesmärk on 2040. aastaks kahekordistada noorte ja alustavate põllumajandustootjate osakaalu.",
    },
    fi: {
      name: "Maatalouden sukupolvenvaihdosstrategia",
      offers:
        "EU:n toimintakehys, jonka tavoitteena on helpottaa maatalousalalle pääsyä: tukea maatalouden aloittamiseen, oikeudenmukaisemmat ja avoimemmat maatalousmaan markkinat, maatilojen sukupolvenvaihdosten aikaistaminen ja eläketurva sekä koulutus ja maaseudun palvelut. Strategiassa ehdotetaan nuorten viljelijöiden aloituspakettia, jonka avulla rahoitus, koulutus ja neuvonta olisivat saatavilla yhdestä kansallisesta palvelupisteestä. Tavoitteena on kaksinkertaistaa nuorten ja uusien viljelijöiden osuus vuoteen 2040 mennessä.",
    },
    da: {
      name: "Strategi for generationsskifte i landbruget",
      offers:
        "EU's politiske rammer for at gøre landbruget mere tilgængeligt: støtte til etablering, mere retfærdige og gennemsigtige jordmarkeder, tidligere generationsskifte og økonomisk tryghed ved pensionering samt uddannelse og tjenester i landdistrikterne. Strategien foreslår en startpakke for unge landbrugere som én samlet national indgang til finansiering, uddannelse og rådgivning. Målet er at fordoble andelen af unge og nye landbrugere inden 2040.",
    },
    lv: {
      name: "Paaudžu nomaiņas stratēģija lauksaimniecībā",
      offers:
        "ES politikas satvars, kura mērķis ir padarīt lauksaimniecību pieejamāku: atbalsts saimniekošanas uzsākšanai, taisnīgāks un pārredzamāks zemes tirgus, savlaicīgāka saimniecību nodošana un pensiju nodrošinājums, mācības un pakalpojumi lauku apvidos. Stratēģijā ierosināts izveidot sākuma atbalsta paketi jaunajiem lauksaimniekiem, kas katrā valstī nodrošinātu vienotu piekļuves punktu finansējumam, mācībām un konsultācijām, un izvirzīts mērķis līdz 2040. gadam divkāršot jauno lauksaimnieku un lauksaimniecībā ienākošo personu īpatsvaru.",
    },
    sv: {
      name: "Strategi för generationsskifte inom jordbruket",
      offers:
        "EU:s politiska ramverk för att göra det lättare att etablera sig inom jordbruket: stöd till nyetablering, rättvisare och öppnare marknader för jordbruksmark, tidigare generationsskiften och trygghet vid pensionering, utbildning och service på landsbygden. Strategin föreslår ett startpaket för unga jordbrukare som ska fungera som en gemensam nationell ingång till finansiering, utbildning och rådgivning. Målet är att fördubbla andelen unga och nya jordbrukare till 2040.",
    },
    cs: {
      name: "Strategie pro generační obměnu v zemědělství",
      offers:
        "Rámec politiky EU pro usnadnění vstupu do zemědělství: podpora při zahájení činnosti, spravedlivější a transparentnější trhy se zemědělskou půdou, včasnější předávání zemědělských podniků a zabezpečení ve stáří, vzdělávání a služby na venkově. Strategie navrhuje startovací balíček pro mladé zemědělce jako jednotné místo v každé zemi pro přístup k financování, vzdělávání a poradenství. Jejím cílem je do roku 2040 zdvojnásobit podíl mladých a nových zemědělců.",
    },
    sk: {
      name: "Stratégia generačnej výmeny v poľnohospodárstve",
      offers:
        "Politický rámec EÚ na uľahčenie prístupu k poľnohospodárstvu: podpora pri začatí činnosti, spravodlivejšie a transparentnejšie trhy s pôdou, skoršie odovzdávanie poľnohospodárskych podnikov a dôchodkové zabezpečenie, vzdelávanie a služby na vidieku. Navrhuje balík opatrení na začatie činnosti pre mladých poľnohospodárov ako jednotné kontaktné miesto na vnútroštátnej úrovni pre financovanie, vzdelávanie a poradenstvo. Jeho cieľom je do roku 2040 zdvojnásobiť podiel mladých a začínajúcich poľnohospodárov.",
    },
    lt: {
      name: "Kartų kaitos žemės ūkyje strategija",
      offers:
        "ES politikos sistema, skirta palengvinti ūkininkavimo pradžią: parama įsikūrimui, sąžiningesnės ir skaidresnės žemės rinkos, ankstesnis ūkių perdavimas ir pensinio aprūpinimo užtikrinimas, mokymai bei paslaugos kaimo vietovėse. Siūloma sukurti jaunųjų ūkininkų įsikūrimo priemonių rinkinį, kuris taptų vienu nacionaliniu prieigos prie finansavimo, mokymų ir konsultacijų punktu. Siekiama iki 2040 m. padvigubinti jaunųjų ir naujųjų ūkininkų dalį.",
    },
    sl: {
      name: "Strategija za generacijsko prenovo v kmetijstvu",
      offers:
        "Okvir politike EU za lažji vstop v kmetijstvo: podpora pri začetku kmetovanja, pravičnejši in preglednejši trgi zemljišč, zgodnejši prenos kmetij in pokojninska varnost, usposabljanje ter storitve na podeželju. Strategija predlaga začetni paket za mlade kmete kot enotno nacionalno vstopno točko za financiranje, usposabljanje in svetovanje. Njen cilj je do leta 2040 podvojiti delež mladih in novih kmetov.",
    },
    bg: {
      name: "Стратегия за приемственост между поколенията в селското стопанство",
      offers:
        "Политическа рамка на ЕС за улесняване на достъпа до земеделска дейност: подкрепа за започване на дейност, по-справедливи и по-прозрачни пазари на земеделска земя, по-ранно предаване на стопанствата и пенсионна сигурност, обучение и услуги в селските райони. Стратегията предлага стартов пакет за млади земеделски стопани като единна национална точка за достъп до финансиране, обучение и консултации и има за цел да удвои дела на младите и новите земеделски стопани до 2040 г.",
    },
  },
  "eu-cap-young-farmers": {
    translates:
      "Explains the CAP 2023-27 support for young farmers that every country tailors in its CAP Strategic Plan: the Complementary Income Support for Young Farmers (CISYF), an annual payment per eligible hectare or lump sum for young farmers newly set up for the first time, plus installation aid, investment support and cooperation for farm succession.",
    es: {
      name: "Ayudas de la PAC 2023-2027 para jóvenes agricultores",
      offers:
        "Explica las ayudas de la PAC 2023-2027 para jóvenes agricultores que cada país adapta en su plan estratégico: la ayuda complementaria a la renta para jóvenes agricultores (CISYF), un pago anual por hectárea admisible o a tanto alzado para quienes se instalan por primera vez, además de ayudas a la instalación, a la inversión y a la cooperación para la sucesión de explotaciones.",
    },
    de: {
      name: "GAP-Förderung 2023–2027 für Junglandwirte",
      offers:
        "Erklärt die GAP-Förderung 2023–2027 für Junglandwirte, die jedes Land in seinem GAP-Strategieplan ausgestaltet: die ergänzende Einkommensstützung für Junglandwirte (CISYF), eine jährliche Zahlung je beihilfefähigem Hektar oder als Pauschale für Junglandwirte, die sich erstmals niedergelassen haben, dazu Niederlassungsbeihilfen, Investitionsförderung und Zusammenarbeit bei der Hofübergabe.",
    },
    fr: {
      name: "Aides de la PAC 2023-2027 aux jeunes agriculteurs",
      offers:
        "Présente les aides de la PAC 2023-2027 aux jeunes agriculteurs, que chaque pays adapte dans son plan stratégique : l’aide complémentaire au revenu pour les jeunes agriculteurs (CISYF), un paiement annuel par hectare admissible ou forfaitaire pour les jeunes installés pour la première fois, ainsi que des aides à l’installation, à l’investissement et à la coopération pour la transmission des exploitations.",
    },
    it: {
      name: "Sostegno della PAC 2023-2027 ai giovani agricoltori",
      offers:
        "Illustra il sostegno della PAC 2023-2027 ai giovani agricoltori che ogni paese adatta nel proprio piano strategico: il sostegno complementare al reddito per i giovani agricoltori (CISYF), un pagamento annuale per ettaro ammissibile o forfettario per chi si è insediato per la prima volta, oltre ad aiuti all’insediamento, agli investimenti e alla cooperazione per il passaggio dell’azienda.",
    },
    pt: {
      name: "Apoios da PAC 2023-2027 aos jovens agricultores",
      offers:
        "Explica os apoios da PAC 2023-2027 aos jovens agricultores que cada país adapta no seu plano estratégico: o apoio complementar ao rendimento dos jovens agricultores (CISYF), um pagamento anual por hectare elegível ou montante fixo para quem se instala pela primeira vez, além de apoios à instalação, ao investimento e à cooperação para a sucessão das explorações.",
    },
    nl: {
      name: "GLB-steun 2023-2027 voor jonge boeren",
      offers:
        "Legt de GLB-steun 2023-2027 voor jonge boeren uit die elk land in zijn strategisch GLB-plan invult: de aanvullende inkomenssteun voor jonge landbouwers (CISYF), een jaarlijkse betaling per subsidiabele hectare of een vast bedrag voor wie zich voor het eerst heeft gevestigd, plus vestigingssteun, investeringssteun en samenwerking bij bedrijfsopvolging.",
    },
    ro: {
      name: "Sprijinul PAC 2023–2027 pentru tinerii fermieri",
      offers:
        "Explică sprijinul pe care fiecare țară îl adaptează în planul său strategic PAC: plata complementară anuală pe hectar eligibil sau forfetară pentru tinerii fermieri instalați pentru prima dată, sprijinul pentru instalare și investiții și cooperarea pentru transmiterea fermelor.",
    },
    pl: {
      name: "Wsparcie dla młodych rolników w ramach WPR 2023–2027",
      offers:
        "Wyjaśnia, jakie formy wsparcia poszczególne kraje dostosowują w swoich planach strategicznych WPR. Są to coroczne płatności uzupełniające dla młodych rolników rozpoczynających działalność po raz pierwszy, naliczane za kwalifikujący się hektar lub wypłacane ryczałtowo, a także wsparcie na rozpoczęcie działalności, inwestycje i współpracę przy przekazywaniu gospodarstw.",
    },
    el: {
      name: "Στήριξη νέων αγροτών μέσω της ΚΑΠ 2023–2027",
      offers:
        "Εξηγεί πώς προσαρμόζει κάθε χώρα τη στήριξη στο Στρατηγικό Σχέδιο της ΚΑΠ: ετήσια συμπληρωματική ενίσχυση ανά επιλέξιμο εκτάριο ή κατ’ αποκοπή για νέους αγρότες που εγκαθίστανται για πρώτη φορά, στήριξη για εγκατάσταση και επενδύσεις, καθώς και συνεργασία για τη μεταβίβαση εκμεταλλεύσεων.",
    },
    hu: {
      name: "A fiatal gazdák támogatása a 2023–2027-es KAP keretében",
      offers:
        "Bemutatja azokat a támogatásokat, amelyeket minden ország a saját KAP Stratégiai Tervében alakít ki. Ide tartozik az első alkalommal gazdaságot indító fiatal gazdák éves kiegészítő támogatása jogosult hektáronként vagy átalányösszegben, az indulási és beruházási támogatás, valamint a gazdaságátadást segítő együttműködés.",
    },
    hr: {
      name: "Potpore mladim poljoprivrednicima u okviru ZPP-a 2023. – 2027.",
      offers:
        "Objašnjava potpore koje svaka zemlja prilagođava u svojem strateškom planu ZPP-a: godišnje dodatno plaćanje po prihvatljivom hektaru ili u paušalnom iznosu za mlade poljoprivrednike koji prvi put uspostavljaju gospodarstvo, potpore za pokretanje djelatnosti i ulaganja te suradnju pri prijenosu gospodarstava.",
    },
    et: {
      name: "ÜPP 2023–2027 toetused noortele põllumajandustootjatele",
      offers:
        "Selgitab ÜPP 2023–2027 toetusi noortele põllumajandustootjatele, mida iga riik kohandab oma ÜPP strateegiakavas: täiendav sissetulekutoetus noortele põllumajandustootjatele (CISYF), mida antakse hiljuti esimest korda tegevust alustanud noortele põllumajandustootjatele iga-aastase maksena toetuskõlbliku hektari kohta või kindlasummalise maksena, samuti tegevuse alustamise toetused, investeeringutoetused ja koostöö põllumajandusettevõtete põlvkonnavahetuse toetamiseks.",
    },
    fi: {
      name: "CAP 2023–2027: nuorten viljelijöiden tuet",
      offers:
        "Kuvaa yhteisen maatalouspolitiikan (CAP) kauden 2023–2027 nuorten viljelijöiden tukia, jotka kukin maa mukauttaa omassa CAP-suunnitelmassaan. Näihin kuuluvat nuorten viljelijöiden täydentävä tulotuki (CISYF), joka on ensimmäistä kertaa maatalouden harjoittamisen aloittaneille nuorille viljelijöille vuosittain tukikelpoista hehtaaria kohden tai kertakorvauksena maksettava tuki, sekä aloitustuki, investointituet ja maatilojen sukupolvenvaihdoksia edistävä yhteistyö.",
    },
    da: {
      name: "CAP-støtte til unge landbrugere 2023-2027",
      offers:
        "Forklarer støtten til unge landbrugere under den fælles landbrugspolitik (CAP) for 2023-2027, som hvert land tilpasser i sin strategiske CAP-plan: supplerende indkomststøtte til unge landbrugere (CISYF), en årlig betaling pr. støtteberettiget hektar eller som et fast beløb til unge landbrugere, der for nylig har etableret sig for første gang, samt etableringsstøtte, investeringsstøtte og samarbejde om generationsskifte i landbruget.",
    },
    lv: {
      name: "KLP atbalsts jaunajiem lauksaimniekiem 2023.–2027. gadā",
      offers:
        "Skaidro KLP atbalstu jaunajiem lauksaimniekiem 2023.–2027. gadā, ko katra valsts pielāgo savā KLP stratēģiskajā plānā: ienākumu papildatbalstu gados jauniem lauksaimniekiem (CISYF) — ikgadēju maksājumu par katru atbalsttiesīgo hektāru vai fiksētas summas maksājumu gados jauniem lauksaimniekiem, kuri nesen pirmo reizi izveidojuši saimniecību, kā arī atbalstu saimniekošanas uzsākšanai, ieguldījumiem un sadarbībai saimniecību pārņemšanā un nodošanā.",
    },
    sv: {
      name: "Stöd till unga jordbrukare inom CAP 2023–2027",
      offers:
        "Beskriver stöden till unga jordbrukare inom CAP 2023–2027 som varje land anpassar i sin strategiska CAP-plan: kompletterande inkomststöd till unga jordbrukare (CISYF), en årlig utbetalning per stödberättigande hektar eller ett engångsbelopp till unga jordbrukare som nyligen har etablerat sig för första gången, samt startstöd, investeringsstöd och samarbete kring generationsskifte inom jordbruket.",
    },
    cs: {
      name: "Podpora mladých zemědělců v rámci SZP 2023–2027",
      offers:
        "Vysvětluje podporu mladých zemědělců v rámci SZP 2023–2027, kterou si každá země přizpůsobuje ve svém strategickém plánu SZP: doplňkovou podporu příjmu pro mladé zemědělce (CISYF), tedy roční platbu na způsobilý hektar nebo paušální částku pro mladé zemědělce, kteří poprvé zahájili zemědělskou činnost, a dále podporu při zahájení činnosti, podporu investic a spolupráce při předávání zemědělských podniků.",
    },
    sk: {
      name: "Podpora mladých poľnohospodárov v rámci SPP na roky 2023 – 2027",
      offers:
        "Vysvetľuje podporu mladých poľnohospodárov v rámci spoločnej poľnohospodárskej politiky (SPP) na roky 2023 – 2027, ktorú každá krajina prispôsobuje vo svojom strategickom pláne SPP: komplementárnu podporu príjmu pre mladých poľnohospodárov (CISYF), každoročnú platbu na oprávnený hektár alebo paušálnu platbu pre mladých poľnohospodárov, ktorí prvýkrát zakladajú poľnohospodársky podnik, ako aj podporu na začatie činnosti, investičnú podporu a spoluprácu pri generačnej výmene.",
    },
    lt: {
      name: "2023–2027 m. BŽŪP parama jauniesiems ūkininkams",
      offers:
        "Paaiškinama 2023–2027 m. BŽŪP parama jauniesiems ūkininkams, kurią kiekviena šalis pritaiko savo BŽŪP strateginiame plane: papildoma pajamų parama jauniesiems ūkininkams (CISYF) – metinė išmoka už reikalavimus atitinkantį hektarą arba fiksuoto dydžio išmoka pirmą kartą įsikūrusiems jauniesiems ūkininkams, taip pat įsikūrimo parama, parama investicijoms ir bendradarbiavimui ūkių perėmimo bei perdavimo srityje.",
    },
    sl: {
      name: "Podpora mladim kmetom v okviru SKP 2023–2027",
      offers:
        "Pojasnjuje podpore mladim kmetom v okviru SKP 2023–2027, ki jih posamezna država prilagodi v svojem strateškem načrtu SKP: dopolnilno dohodkovno podporo za mlade kmete (CISYF), ki se mladim kmetom, ki so prvič vzpostavili kmetijsko gospodarstvo, izplačuje letno na upravičeni hektar ali v pavšalnem znesku, ter podporo za vzpostavitev kmetijskega gospodarstva, naložbeno podporo in sodelovanje pri prenosu kmetij.",
    },
    bg: {
      name: "Подпомагане на млади земеделски стопани по ОСП за 2023–2027 г.",
      offers:
        "Обяснява подпомагането на младите земеделски стопани по ОСП за 2023–2027 г., което всяка държава определя в своя стратегически план по ОСП: допълнително подпомагане на доходите за млади земеделски стопани (CISYF) — годишно плащане за всеки допустим хектар или еднократна сума за млади земеделски стопани, които се установяват за първи път, както и помощ за първоначално установяване, подкрепа за инвестиции и сътрудничество за приемственост в земеделските стопанства.",
    },
  },
  "eu-cap-strategic-plans": {
    translates:
      "The Commission's gateway to the CAP Strategic Plan of each EU country for 2023-2027: the interventions and CAP instruments each country uses, how its plan was approved and its annual performance reports.",
    es: {
      name: "Planes estratégicos de la PAC por país",
      offers:
        "Portal de la Comisión con el plan estratégico de la PAC 2023-2027 de cada país de la UE: las intervenciones e instrumentos de la PAC que aplica cada país, cómo se aprobó su plan y sus informes anuales de rendimiento.",
    },
    de: {
      name: "GAP-Strategiepläne nach Land",
      offers:
        "Portal der Kommission zum GAP-Strategieplan 2023–2027 jedes EU-Landes: die Interventionen und GAP-Instrumente, die jedes Land nutzt, wie sein Plan genehmigt wurde, und seine jährlichen Leistungsberichte.",
    },
    fr: {
      name: "Plans stratégiques de la PAC par pays",
      offers:
        "Portail de la Commission vers le plan stratégique PAC 2023-2027 de chaque pays de l’UE : les interventions et instruments de la PAC utilisés par chaque pays, la manière dont son plan a été approuvé et ses rapports annuels de performance.",
    },
    it: {
      name: "Piani strategici della PAC per paese",
      offers:
        "Portale della Commissione con il piano strategico della PAC 2023-2027 di ogni paese dell’UE: gli interventi e gli strumenti della PAC usati da ciascun paese, come è stato approvato il suo piano e le relazioni annuali di performance.",
    },
    pt: {
      name: "Planos estratégicos da PAC por país",
      offers:
        "Portal da Comissão com o plano estratégico da PAC 2023-2027 de cada país da UE: as intervenções e os instrumentos da PAC que cada país utiliza, como o seu plano foi aprovado e os relatórios anuais de desempenho.",
    },
    nl: {
      name: "Strategische GLB-plannen per land",
      offers:
        "Toegangspagina van de Commissie tot het strategisch GLB-plan 2023-2027 van elk EU-land: de interventies en GLB-instrumenten die elk land gebruikt, hoe het plan is goedgekeurd en de jaarlijkse prestatieverslagen.",
    },
    ro: {
      name: "Planurile strategice PAC pe țări",
      offers:
        "Portalul Comisiei către planul strategic PAC 2023–2027 al fiecărei țări din UE. Arată intervențiile și instrumentele folosite, cum a fost aprobat planul și rapoartele anuale de performanță.",
    },
    pl: {
      name: "Plany strategiczne WPR według krajów",
      offers:
        "Portal Komisji Europejskiej z planami strategicznymi WPR na lata 2023–2027 dla wszystkich państw UE. Pokazuje, jakie interwencje i instrumenty stosuje dany kraj, jak zatwierdzono jego plan, i udostępnia roczne sprawozdania z realizacji.",
    },
    el: {
      name: "Στρατηγικά Σχέδια της ΚΑΠ ανά χώρα",
      offers:
        "Η πύλη της Ευρωπαϊκής Επιτροπής για το Στρατηγικό Σχέδιο της ΚΑΠ 2023–2027 κάθε χώρας της ΕΕ. Παρουσιάζει τις παρεμβάσεις και τα εργαλεία που χρησιμοποιούνται, τη διαδικασία έγκρισης του σχεδίου και τις ετήσιες εκθέσεις επιδόσεων.",
    },
    hu: {
      name: "KAP stratégiai tervek országonként",
      offers:
        "Az Európai Bizottság portálján minden uniós ország 2023–2027-es KAP stratégiai terve megtalálható. Az oldalon megismerheted az egyes beavatkozásokat és eszközöket, a terv jóváhagyásának menetét és az éves teljesítményjelentéseket.",
    },
    hr: {
      name: "Strateški planovi ZPP-a po zemljama",
      offers:
        "Portal Europske komisije s poveznicama na strateške planove ZPP-a za razdoblje 2023. – 2027. za svaku zemlju EU-a. Prikazuje intervencije i instrumente, način na koji je plan odobren te godišnja izvješća o uspješnosti.",
    },
    et: {
      name: "ÜPP strateegiakavad riigiti",
      offers:
        "Euroopa Komisjoni portaal, mille kaudu pääseb ligi iga ELi liikmesriigi ÜPP strateegiakavale aastateks 2023–2027: riigis kasutatavad sekkumised ja ÜPP meetmed, teave strateegiakava heakskiitmise kohta ning iga-aastased tulemusaruanded.",
    },
    fi: {
      name: "CAP-suunnitelmat maittain",
      offers:
        "Euroopan komission verkkopalvelu, josta löytyvät kunkin EU-maan CAP-suunnitelma kaudelle 2023–2027, maan käyttämät yhteisen maatalouspolitiikan toimenpiteet ja välineet, tiedot suunnitelman hyväksymisestä sekä vuosittaiset tuloksellisuuskertomukset.",
    },
    da: {
      name: "Strategiske CAP-planer fordelt på lande",
      offers:
        "Europa-Kommissionens indgang til hvert EU-lands strategiske CAP-plan for 2023-2027: de interventioner og CAP-instrumenter, det enkelte land anvender, hvordan planen blev godkendt, og landets årlige præstationsrapporter.",
    },
    lv: {
      name: "KLP stratēģiskie plāni pa valstīm",
      offers:
        "Eiropas Komisijas portāls, kurā atrodams katras ES valsts KLP stratēģiskais plāns 2023.–2027. gadam: katras valsts izmantotās intervences un KLP instrumenti, informācija par tās plāna apstiprināšanu un ikgadējie snieguma ziņojumi.",
    },
    sv: {
      name: "Strategiska CAP-planer per land",
      offers:
        "Europeiska kommissionens samlingssida för varje EU-lands strategiska CAP-plan för 2023–2027: de åtgärder och CAP-instrument som varje land använder, hur landets plan godkändes och dess årliga resultatrapporter.",
    },
    cs: {
      name: "Strategické plány SZP jednotlivých zemí",
      offers:
        "Rozcestník Evropské komise ke strategickým plánům SZP jednotlivých zemí EU na období 2023–2027. Uvádí intervence a nástroje SZP využívané v jednotlivých zemích, informace o schválení jejich plánů a výroční zprávy o výkonnosti.",
    },
    sk: {
      name: "Strategické plány SPP podľa krajín",
      offers:
        "Portál Európskej komisie s prístupom k strategickému plánu SPP každej krajiny EÚ na roky 2023 – 2027: intervencie a nástroje SPP využívané jednotlivými krajinami, spôsob schválenia ich plánov a výročné správy o výkonnosti.",
    },
    lt: {
      name: "BŽŪP strateginiai planai pagal šalis",
      offers:
        "Europos Komisijos portalas, kuriame galima susipažinti su kiekvienos ES šalies 2023–2027 m. BŽŪP strateginiu planu: šalies taikomomis intervencinėmis priemonėmis ir kitomis BŽŪP priemonėmis, plano patvirtinimu bei metinėmis veiklos rezultatų ataskaitomis.",
    },
    sl: {
      name: "Strateški načrti SKP po državah",
      offers:
        "Portal Evropske komisije za dostop do strateškega načrta SKP vsake države EU za obdobje 2023–2027: intervencije in instrumenti SKP, ki jih uporablja posamezna država, način odobritve njenega načrta in letna poročila o smotrnosti.",
    },
    bg: {
      name: "Стратегически планове по ОСП по държави",
      offers:
        "Портал на Европейската комисия за достъп до стратегическия план по ОСП на всяка държава от ЕС за периода 2023–2027 г.: интервенциите и инструментите на ОСП, които всяка държава използва, как е одобрен планът ѝ и годишните ѝ доклади за качеството на изпълнението.",
    },
  },
  "eu-newbie-practice-abstracts": {
    translates:
      "Short case studies on business and entry models used by new farm entrants in European countries. The browser lets readers explore practical approaches to barriers to entry.",
    es: {
      name: "Buscador de fichas prácticas de NEWBIE",
      offers:
        "Casos breves sobre los modelos de negocio y de entrada que usan las personas que se incorporan a la agricultura en distintos países europeos. El buscador permite explorar soluciones prácticas a los obstáculos de entrada.",
    },
    de: {
      name: "NEWBIE-Datenbank mit Praxisbeispielen",
      offers:
        "Kurze Fallbeispiele zu Geschäfts- und Einstiegsmodellen von Neueinsteigerinnen und Neueinsteigern in die Landwirtschaft in europäischen Ländern. Die Datenbank zeigt praktische Wege über die Hürden beim Einstieg.",
    },
    fr: {
      name: "Moteur de fiches pratiques NEWBIE",
      offers:
        "Courtes études de cas sur les modèles économiques et d’entrée utilisés par les nouveaux installés agricoles dans des pays européens. Le moteur permet d’explorer des réponses pratiques aux obstacles à l’installation.",
    },
    it: {
      name: "Raccolta di schede pratiche NEWBIE",
      offers:
        "Brevi casi studio sui modelli di impresa e di ingresso adottati dai nuovi agricoltori in diversi paesi europei. La raccolta permette di esplorare soluzioni pratiche agli ostacoli all’ingresso.",
    },
    pt: {
      name: "Pesquisa de fichas práticas NEWBIE",
      offers:
        "Casos breves sobre os modelos de negócio e de entrada usados por novos agricultores em países europeus. A pesquisa permite explorar respostas práticas aos obstáculos à entrada na agricultura.",
    },
    nl: {
      name: "NEWBIE-zoeker voor praktijkvoorbeelden",
      offers:
        "Korte praktijkvoorbeelden van bedrijfs- en instapmodellen die nieuwe boeren in Europese landen gebruiken. Met de zoeker kunt u praktische oplossingen voor drempels bij de start verkennen.",
    },
    ro: {
      name: "NEWBIE: exemple practice pentru intrarea în agricultură",
      offers:
        "Studii de caz scurte despre modele de afaceri și de intrare în agricultură folosite în țări europene. Poți explora soluții practice la obstacolele întâlnite la început.",
    },
    pl: {
      name: "NEWBIE: praktyczne przykłady rozpoczęcia działalności rolniczej",
      offers:
        "Krótkie studia przypadków przedstawiają modele prowadzenia gospodarstw i sposoby wejścia do rolnictwa w krajach europejskich. Możesz poznać praktyczne rozwiązania trudności, które pojawiają się na początku.",
    },
    el: {
      name: "NEWBIE: παραδείγματα για όσους ξεκινούν αγροτική δραστηριότητα",
      offers:
        "Σύντομες μελέτες περιπτώσεων από ευρωπαϊκές χώρες για επιχειρηματικά μοντέλα και τρόπους εισόδου στη γεωργία. Μπορείς να δεις πρακτικές λύσεις για τις δυσκολίες που συναντά κανείς στο ξεκίνημα.",
    },
    hu: {
      name: "NEWBIE: gyakorlati példák a gazdálkodás megkezdéséhez",
      offers:
        "Rövid esettanulmányok az európai országokban alkalmazott üzleti modellekről és a mezőgazdaságban való elindulás módjairól. Gyakorlati megoldásokat találsz a kezdeti akadályokra.",
    },
    hr: {
      name: "NEWBIE: praktični primjeri ulaska u poljoprivredu",
      offers:
        "Kratki primjeri poslovnih modela i načina ulaska u poljoprivredu u europskim zemljama. Možeš pogledati praktična rješenja za prepreke koje se javljaju na početku.",
    },
    et: {
      name: "NEWBIE praktiliste näidete sirvija",
      offers:
        "Lühikesed juhtumiuuringud Euroopa riikides alustavate põllumajandustootjate kasutatud ärimudelite ja tegevuse alustamise mudelite kohta. Sirvija võimaldab tutvuda praktiliste viisidega, kuidas ületada põllumajandusega alustamise takistusi.",
    },
    fi: {
      name: "NEWBIE-hankkeen käytännön esimerkkien hakupalvelu",
      offers:
        "Lyhyitä tapauskuvauksia uusien viljelijöiden käyttämistä liiketoimintamalleista ja maatalousalalle tulon tavoista Euroopan eri maissa. Hakupalvelussa voi tutustua käytännön keinoihin, joilla maatalousalalle pääsyn esteitä voidaan käsitellä.",
    },
    da: {
      name: "NEWBIE – oversigt over eksempler fra praksis",
      offers:
        "Korte beskrivelser af eksempler på forretnings- og etableringsmodeller, som nye landbrugere har anvendt i europæiske lande. I oversigten kan du finde praktiske tilgange til at håndtere hindringer for etablering i landbruget.",
    },
    lv: {
      name: "NEWBIE praktiskās pieredzes aprakstu pārlūks",
      offers:
        "Īsi piemēri par uzņēmējdarbības un saimniekošanas uzsākšanas modeļiem, kurus izmantojuši cilvēki, kas sākuši lauksaimniecisko darbību dažādās Eiropas valstīs. Pārlūkā var iepazīties ar praktiskām pieejām saimniekošanas uzsākšanas šķēršļu pārvarēšanai.",
    },
    sv: {
      name: "NEWBIE Practice Abstracts Browser",
      offers:
        "Korta fallstudier om affärsmodeller och etableringsmodeller som nya jordbrukare använder i europeiska länder. Med sökverktyget kan du utforska praktiska sätt att hantera hinder för att etablera sig inom jordbruket.",
    },
    cs: {
      name: "Přehled příkladů z praxe projektu NEWBIE",
      offers:
        "Krátké případové studie o podnikatelských modelech a způsobech vstupu do zemědělství, které využívají noví zemědělci v evropských zemích. Přehled umožňuje seznámit se s praktickými způsoby překonávání překážek při vstupu do zemědělství.",
    },
    sk: {
      name: "NEWBIE – prehľad praktických príkladov",
      offers:
        "Krátke prípadové štúdie o podnikateľských modeloch a spôsoboch začatia činnosti, ktoré využívajú začínajúci poľnohospodári v európskych krajinách. Prehľad umožňuje oboznámiť sa s praktickými postupmi pri prekonávaní prekážok vstupu do poľnohospodárstva.",
    },
    lt: {
      name: "NEWBIE praktinių pavyzdžių paieškos sistema",
      offers:
        "Trumpi atvejų aprašymai apie verslo ir ūkininkavimo pradžios modelius, kuriuos naudoja pradedantieji ūkininkai Europos šalyse. Paieškos sistema leidžia susipažinti su praktiniais būdais, kaip įveikti kliūtis pradedant ūkininkauti.",
    },
    sl: {
      name: "NEWBIE – pregled praktičnih primerov",
      offers:
        "Kratke študije primerov poslovnih modelov in načinov vstopa v kmetijstvo, ki jih uporabljajo novi kmetje v evropskih državah. Pregledovalnik omogoča raziskovanje praktičnih pristopov k premagovanju ovir za vstop v kmetijstvo.",
    },
    bg: {
      name: "NEWBIE — справочник с кратки описания на практически примери",
      offers:
        "Кратки примери от практиката за бизнес модели и начини за започване на земеделска дейност, използвани от нови земеделски стопани в европейски държави. Справочникът позволява да се разгледат практически подходи за преодоляване на пречките пред започването на дейност.",
    },
  },
  "eu-newbie-toolkits": {
    translates:
      "Online toolkits with practical guides, lessons and tips for entering farming and succession, based on network discussions and practical experiences.",
    es: {
      name: "Guías prácticas de NEWBIE",
      offers:
        "Guías en línea con pautas prácticas, lecciones y consejos para incorporarse a la agricultura y para el relevo, basados en debates entre redes y en experiencias reales.",
    },
    de: {
      name: "NEWBIE-Praxisleitfäden",
      offers:
        "Online-Leitfäden mit praktischen Anleitungen, Lektionen und Tipps für den Einstieg in die Landwirtschaft und die Hofnachfolge, entstanden aus Diskussionen in Netzwerken und praktischen Erfahrungen.",
    },
    fr: {
      name: "Boîtes à outils NEWBIE",
      offers:
        "Boîtes à outils en ligne avec des guides pratiques, des leçons et des conseils pour s’installer en agriculture et pour la transmission, issus d’échanges entre réseaux et d’expériences de terrain.",
    },
    it: {
      name: "Strumenti pratici NEWBIE",
      offers:
        "Strumenti online con guide pratiche, lezioni e consigli per entrare in agricoltura e per il ricambio generazionale, nati dal confronto tra reti e da esperienze concrete.",
    },
    pt: {
      name: "Guias práticos NEWBIE",
      offers:
        "Guias em linha com orientações práticas, lições e conselhos para entrar na agricultura e para a sucessão, baseados em debates entre redes e em experiências práticas.",
    },
    nl: {
      name: "NEWBIE-toolkits",
      offers:
        "Online toolkits met praktische handleidingen, lessen en tips om in de landbouw te starten en voor bedrijfsopvolging, gebaseerd op discussies in netwerken en praktijkervaringen.",
    },
    ro: {
      name: "NEWBIE: ghiduri practice pentru instalare și preluare",
      offers:
        "Ghiduri online, lecții și sfaturi pentru intrarea în agricultură și preluarea fermelor, bazate pe discuțiile rețelei și pe experiențe practice.",
    },
    pl: {
      name: "NEWBIE: poradniki o zakładaniu i przejmowaniu gospodarstw",
      offers:
        "Poradniki online, lekcje i wskazówki dotyczące rozpoczęcia działalności rolniczej i przejmowania gospodarstw, oparte na rozmowach w ramach sieci i na doświadczeniach z praktyki.",
    },
    el: {
      name: "NEWBIE: πρακτικοί οδηγοί για πρώτη εγκατάσταση και ανάληψη εκμετάλλευσης",
      offers:
        "Διαδικτυακοί οδηγοί, μαθήματα και συμβουλές για όσους ξεκινούν αγροτική δραστηριότητα ή αναλαμβάνουν εκμετάλλευση. Βασίζονται στις συζητήσεις του δικτύου και στην πρακτική εμπειρία.",
    },
    hu: {
      name: "NEWBIE: gyakorlati útmutatók gazdaságindításhoz és gazdaságátvételhez",
      offers:
        "Online útmutatók, leckék és tanácsok a gazdálkodás megkezdéséhez és a gazdaságátvételhez, a hálózat szakmai egyeztetései és gyakorlati tapasztalatai alapján.",
    },
    hr: {
      name: "NEWBIE: praktični vodiči za osnivanje i preuzimanje gospodarstva",
      offers:
        "Internetski vodiči, lekcije i savjeti za ulazak u poljoprivredu i preuzimanje gospodarstava, nastali na temelju razgovora u mreži i iskustava iz prakse.",
    },
    et: {
      name: "Newbie juhendmaterjalid",
      offers:
        "Veebis kättesaadavad praktilised juhendid, kogemustest saadud õppetunnid ja soovitused põllumajandusega alustamiseks ning põllumajandusettevõtete põlvkonnavahetuseks. Materjalid põhinevad võrgustiku aruteludel ja praktilistel kogemustel.",
    },
    fi: {
      name: "NEWBIE-hankkeen työkalupakit",
      offers:
        "Verkossa saatavilla olevia työkalupakkeja, joissa on käytännön oppaita, oppeja ja vinkkejä maatalouden aloittamiseen ja maatilojen sukupolvenvaihdokseen. Aineisto perustuu verkoston keskusteluihin ja käytännön kokemuksiin.",
    },
    da: {
      name: "NEWBIE – værktøjskasser",
      offers:
        "Digitale værktøjskasser med praktiske vejledninger, erfaringer og råd om etablering og generationsskifte i landbruget, baseret på drøftelser i netværket og praktiske erfaringer.",
    },
    lv: {
      name: "NEWBIE praktisko materiālu kopumi",
      offers:
        "Tiešsaistē pieejami praktisko materiālu kopumi ar ceļvežiem, gūtajām atziņām un padomiem saimniekošanas uzsākšanai, saimniecību pārņemšanai un nodošanai, kuru pamatā ir sadarbības tīkla diskusijas un praktiskā pieredze.",
    },
    sv: {
      name: "Newbie Toolkits",
      offers:
        "Digitala verktygslådor med praktiska vägledningar, lärdomar och tips för etablering inom jordbruket och generationsskiften, baserade på diskussioner i nätverket och praktiska erfarenheter.",
    },
    cs: {
      name: "Praktické příručky projektu Newbie",
      offers:
        "Online soubory nástrojů s praktickými návody, poznatky a tipy pro vstup do zemědělství a předávání zemědělských podniků, založené na diskusích v rámci sítě a praktických zkušenostech.",
    },
    sk: {
      name: "Súbory praktických nástrojov NEWBIE",
      offers:
        "Online súbory nástrojov s praktickými príručkami, poznatkami a tipmi na začatie poľnohospodárskej činnosti a generačnú výmenu, založené na diskusiách v rámci siete a praktických skúsenostiach.",
    },
    lt: {
      name: "NEWBIE praktinių priemonių rinkiniai",
      offers:
        "Internete prieinami praktinių priemonių rinkiniai su vadovais, pamokomis ir patarimais apie ūkininkavimo pradžią bei ūkių perėmimą ir perdavimą, parengti remiantis tinklo diskusijomis ir praktine patirtimi.",
    },
    sl: {
      name: "Priročniki Newbie",
      offers:
        "Spletni priročniki s praktičnimi napotki, spoznanji in nasveti za vstop v kmetijstvo in prenos kmetij, ki temeljijo na razpravah v mreži in praktičnih izkušnjah.",
    },
    bg: {
      name: "Практически ръководства Newbie",
      offers:
        "Онлайн ръководства с практически насоки, уроци и съвети за започване на земеделска дейност и приемственост в стопанствата, основани на обсъждания в мрежата и практически опит.",
    },
  },
  "eu-fi-compass-young-farmer-business-plans": {
    translates:
      "Toolkit for young and new farmers preparing a business plan to apply for a bank loan or other external financing: what banks look for, the most common reasons for rejection and how to prepare a finance-ready plan, for example by considering good and bad years and possible delays in grants or payments.",
    es: {
      name: "Planes de empresa y solicitudes de préstamo de jóvenes agricultores en la UE",
      offers:
        "Material para jóvenes y nuevos agricultores que preparan un plan de empresa para pedir un préstamo bancario u otra financiación externa: qué buscan los bancos, los motivos de rechazo más habituales y cómo preparar un plan listo para financiarse, por ejemplo teniendo en cuenta años buenos y malos y posibles retrasos en ayudas o pagos.",
    },
    de: {
      name: "Businesspläne und Kreditanträge von Junglandwirten in der EU",
      offers:
        "Arbeitshilfe für junge und neue Landwirte, die einen Businessplan für einen Bankkredit oder eine andere externe Finanzierung vorbereiten: worauf Banken achten, die häufigsten Ablehnungsgründe und wie man einen finanzierungsreifen Plan erstellt, etwa mit guten und schlechten Jahren und möglichen Verzögerungen bei Beihilfen oder Zahlungen.",
    },
    fr: {
      name: "Plans d’entreprise et demandes de prêt des jeunes agriculteurs dans l’UE",
      offers:
        "Boîte à outils pour les jeunes et nouveaux agriculteurs qui préparent un plan d’entreprise afin de demander un prêt bancaire ou un autre financement externe : ce que recherchent les banques, les motifs de refus les plus fréquents et comment préparer un plan finançable, par exemple en prévoyant bonnes et mauvaises années et d’éventuels retards d’aides ou de paiements.",
    },
    it: {
      name: "Piani aziendali e domande di prestito dei giovani agricoltori nell’UE",
      offers:
        "Strumenti per giovani e nuovi agricoltori che preparano un piano aziendale per chiedere un prestito bancario o un altro finanziamento esterno: cosa cercano le banche, i motivi di rifiuto più comuni e come preparare un piano finanziabile, ad esempio considerando annate buone e cattive e possibili ritardi di aiuti o pagamenti.",
    },
    pt: {
      name: "Planos de negócio e pedidos de empréstimo de jovens agricultores na UE",
      offers:
        "Conjunto de ferramentas para jovens e novos agricultores que preparam um plano de negócio para pedir um empréstimo bancário ou outro financiamento externo: o que os bancos procuram, os motivos de recusa mais comuns e como preparar um plano pronto a financiar, por exemplo considerando anos bons e maus e possíveis atrasos em apoios ou pagamentos.",
    },
    nl: {
      name: "Bedrijfsplannen en leningaanvragen van jonge boeren in de EU",
      offers:
        "Hulpmiddelen voor jonge en nieuwe boeren die een bedrijfsplan opstellen om een banklening of andere externe financiering aan te vragen: waar banken op letten, de meest voorkomende redenen voor afwijzing en hoe je een financierbaar plan maakt, bijvoorbeeld door rekening te houden met goede en slechte jaren en mogelijke vertraging van steun of betalingen.",
    },
    ro: {
      name: "fi-compass: planuri de afaceri pentru tinerii fermieri",
      offers:
        "Ghid pentru tinerii și noii fermieri care pregătesc un plan de afaceri pentru un credit sau altă finanțare externă. Explică ce caută băncile, de ce resping unele cereri și cum să iei în calcul anii buni și slabi sau întârzierile la plăți.",
    },
    pl: {
      name: "fi-compass: biznesplany dla młodych rolników",
      offers:
        "Poradnik dla młodych rolników i osób rozpoczynających działalność rolniczą, które przygotowują biznesplan na potrzeby kredytu lub innego finansowania zewnętrznego. Wyjaśnia, na co zwracają uwagę banki, dlaczego odrzucają niektóre wnioski i jak uwzględnić lepsze i gorsze lata oraz opóźnienia w płatnościach.",
    },
    el: {
      name: "fi-compass: επιχειρηματικά σχέδια για νέους αγρότες",
      offers:
        "Οδηγός για νέους και νεοεισερχόμενους αγρότες που ετοιμάζουν επιχειρηματικό σχέδιο για δάνειο ή άλλη εξωτερική χρηματοδότηση. Εξηγεί τι εξετάζουν οι τράπεζες, γιατί απορρίπτουν ορισμένες αιτήσεις και πώς να υπολογίσεις τις καλές και τις δύσκολες χρονιές ή τυχόν καθυστερήσεις στις πληρωμές.",
    },
    hu: {
      name: "fi-compass: üzleti tervek fiatal gazdáknak",
      offers:
        "Útmutató azoknak a fiatal és új gazdálkodóknak, akik hitelhez vagy más külső finanszírozáshoz készítenek üzleti tervet. Elmagyarázza, mit néznek a bankok, miért utasítanak el egyes kérelmeket, és hogyan számolj a jobb és gyengébb évekkel vagy a kifizetések késésével.",
    },
    hr: {
      name: "fi-compass: poslovni planovi za mlade poljoprivrednike",
      offers:
        "Vodič za mlade i nove poljoprivrednike koji pripremaju poslovni plan za kredit ili drugi oblik vanjskog financiranja. Objašnjava što banke traže, zašto odbijaju neke zahtjeve i kako u plan uračunati dobre i loše godine te kašnjenja plaćanja.",
    },
    et: {
      name: "Noorte põllumajandustootjate äriplaanid ja laenutaotlused ELis",
      offers:
        "Juhendmaterjal noortele ja alustavatele põllumajandustootjatele, kes koostavad äriplaani pangalaenu või muu välise rahastamise taotlemiseks: millele pangad tähelepanu pööravad, millised on taotluste tagasilükkamise sagedasemad põhjused ning kuidas koostada rahastamise taotlemiseks sobiv äriplaan, arvestades näiteks heade ja halbade aastatega ning toetuste või maksete võimaliku hilinemisega.",
    },
    fi: {
      name: "Nuorten viljelijöiden liiketoimintasuunnitelmat ja lainahakemukset EU:ssa",
      offers:
        "Työkalupakki nuorille ja uusille viljelijöille, jotka laativat liiketoimintasuunnitelmaa pankkilainan tai muun ulkopuolisen rahoituksen hakemista varten. Siinä kerrotaan, mitä pankit arvioivat, mitkä ovat yleisimmät hylkäyksen syyt ja miten laaditaan rahoitushakemukseen soveltuva suunnitelma esimerkiksi ottamalla huomioon hyvät ja huonot vuodet sekä tukien tai muiden maksujen mahdolliset viivästykset.",
    },
    da: {
      name: "Forretningsplaner og låneansøgninger for unge landbrugere i EU",
      offers:
        "Værktøjskasse til unge og nye landbrugere, der udarbejder en forretningsplan for at søge om banklån eller anden ekstern finansiering: hvad bankerne lægger vægt på, de mest almindelige grunde til afslag, og hvordan man udarbejder en plan til brug ved finansieringsansøgninger, for eksempel ved at tage højde for gode og dårlige år samt mulige forsinkelser af tilskud eller udbetalinger.",
    },
    lv: {
      name: "Jauno lauksaimnieku uzņēmējdarbības plāni un aizdevumu pieteikumi ES",
      offers:
        "Praktisks materiālu kopums jaunajiem lauksaimniekiem un cilvēkiem, kas uzsāk saimniekošanu un gatavo uzņēmējdarbības plānu bankas aizdevuma vai cita ārējā finansējuma saņemšanai. Tajā skaidrots, ko vērtē bankas, kādi ir biežākie atteikuma iemesli un kā sagatavot finansējuma piesaistei piemērotu plānu, piemēram, ņemot vērā veiksmīgus un neveiksmīgus gadus, kā arī iespējamu atbalsta vai maksājumu kavēšanos.",
    },
    sv: {
      name: "Affärsplaner och låneansökningar för unga jordbrukare i EU",
      offers:
        "Verktygslåda för unga och nya jordbrukare som tar fram en affärsplan för att ansöka om banklån eller annan extern finansiering. Den beskriver vad bankerna tittar på, de vanligaste skälen till avslag och hur du kan förbereda en affärsplan som underlag för finansiering, till exempel genom att ta hänsyn till bra och dåliga år och eventuella förseningar av stöd eller utbetalningar.",
    },
    cs: {
      name: "Podnikatelské plány a žádosti mladých zemědělců o úvěr v EU",
      offers:
        "Praktická příručka pro mladé a nové zemědělce, kteří připravují podnikatelský plán pro žádost o bankovní úvěr nebo jiné externí financování. Vysvětluje, co banky posuzují, jaké jsou nejčastější důvody zamítnutí žádosti a jak připravit plán vhodný pro získání financování, například zohledněním příznivých i nepříznivých let a možného zpoždění dotací nebo plateb.",
    },
    sk: {
      name: "Podnikateľské plány a žiadosti mladých poľnohospodárov o úvery v EÚ",
      offers:
        "Praktická príručka pre mladých a začínajúcich poľnohospodárov, ktorí pripravujú podnikateľský plán na získanie bankového úveru alebo iného externého financovania: čo banky posudzujú, aké sú najčastejšie dôvody zamietnutia a ako pripraviť plán vhodný na predloženie poskytovateľom financovania, napríklad zohľadnením priaznivých a nepriaznivých rokov a možných oneskorení dotácií alebo platieb.",
    },
    lt: {
      name: "ES jaunųjų ūkininkų verslo planai ir paraiškos paskoloms gauti",
      offers:
        "Praktinių priemonių rinkinys jauniesiems ir pradedantiesiems ūkininkams, rengiantiems verslo planą banko paskolai ar kitam išoriniam finansavimui gauti. Jame paaiškinama, į ką atsižvelgia bankai, dėl ko dažniausiai atmetamos paraiškos ir kaip parengti finansuotojų reikalavimus atitinkantį planą, pavyzdžiui, įvertinant sėkmingus ir nesėkmingus metus bei galimą paramos ar kitų išmokų vėlavimą.",
    },
    sl: {
      name: "Poslovni načrti in vloge mladih kmetov za posojila v EU",
      offers:
        "Priročnik za mlade in nove kmete, ki pripravljajo poslovni načrt za pridobitev bančnega posojila ali drugega zunanjega financiranja. Pojasnjuje, kaj banke preverjajo, kateri so najpogostejši razlogi za zavrnitev in kako pripraviti poslovni načrt za pridobitev financiranja, na primer z upoštevanjem dobrih in slabih let ter morebitnih zamud pri prejemanju nepovratnih sredstev ali drugih plačil.",
    },
    bg: {
      name: "Бизнес планове и заявления за заеми на млади земеделски стопани в ЕС",
      offers:
        "Практическо ръководство за млади и нови земеделски стопани, които подготвят бизнес план за кандидатстване за банков заем или друго външно финансиране: какво очакват банките, кои са най-честите причини за отказ и как да се подготви план, подходящ за кандидатстване за финансиране, например като се вземат предвид добрите и лошите години и възможните забавяния на помощите или плащанията.",
    },
  },
  "eu-cap-network-generational-renewal": {
    translates:
      "EU CAP Network topic page on generational renewal: news, upcoming events, publications and good-practice projects from across the EU that support young farmers and new entrants in setting up a farm business.",
    es: {
      name: "Red de la PAC de la UE: relevo generacional",
      offers:
        "Página temática de la Red de la PAC de la UE sobre relevo generacional: noticias, próximos eventos, publicaciones y proyectos de buenas prácticas de toda la UE que ayudan a jóvenes y nuevos agricultores a poner en marcha una explotación.",
    },
    de: {
      name: "EU-GAP-Netzwerk: Generationswechsel",
      offers:
        "Themenseite des EU-GAP-Netzwerks zum Generationswechsel: Nachrichten, kommende Veranstaltungen, Veröffentlichungen und Praxisbeispiele aus der ganzen EU, die Junglandwirte und Neueinsteiger beim Aufbau eines landwirtschaftlichen Betriebs unterstützen.",
    },
    fr: {
      name: "Réseau PAC de l’UE : renouvellement des générations",
      offers:
        "Page thématique du réseau PAC de l’UE sur le renouvellement des générations : actualités, événements à venir, publications et projets de bonnes pratiques de toute l’UE qui aident les jeunes agriculteurs et les nouveaux entrants à créer une exploitation.",
    },
    it: {
      name: "Rete PAC dell’UE: ricambio generazionale",
      offers:
        "Pagina tematica della Rete PAC dell’UE sul ricambio generazionale: notizie, prossimi eventi, pubblicazioni e progetti di buone pratiche da tutta l’UE che sostengono giovani agricoltori e nuovi entranti nell’avvio di un’azienda agricola.",
    },
    pt: {
      name: "Rede PAC da UE: renovação geracional",
      offers:
        "Página temática da Rede PAC da UE sobre renovação geracional: notícias, próximos eventos, publicações e projetos de boas práticas de toda a UE que apoiam jovens e novos agricultores a criar uma exploração.",
    },
    nl: {
      name: "EU-GLB-netwerk: generatievernieuwing",
      offers:
        "Themapagina van het EU-GLB-netwerk over generatievernieuwing: nieuws, komende evenementen, publicaties en voorbeeldprojecten uit de hele EU die jonge boeren en nieuwkomers helpen een landbouwbedrijf op te zetten.",
    },
    ro: {
      name: "Rețeaua PAC a UE: reînnoirea generațiilor",
      offers:
        "Pagină a Rețelei PAC a UE cu știri, evenimente, publicații și proiecte de bune practici care îi sprijină pe tinerii și noii fermieri să înființeze o exploatație.",
    },
    pl: {
      name: "Europejska Sieć WPR: wymiana pokoleń",
      offers:
        "Strona Europejskiej Sieci WPR z aktualnościami, wydarzeniami, publikacjami i przykładami dobrych praktyk z projektów, które pomagają młodym rolnikom i osobom wchodzącym do rolnictwa założyć gospodarstwo.",
    },
    el: {
      name: "Ευρωπαϊκό Δίκτυο της ΚΑΠ: ανανέωση των γενεών",
      offers:
        "Σελίδα του Ευρωπαϊκού Δικτύου της ΚΑΠ με νέα, εκδηλώσεις, δημοσιεύσεις και παραδείγματα καλής πρακτικής από έργα που βοηθούν νέους και νεοεισερχόμενους αγρότες να ξεκινήσουν μια αγροτική εκμετάλλευση.",
    },
    hu: {
      name: "Az uniós KAP-hálózat: generációváltás",
      offers:
        "Az uniós KAP-hálózat oldala hírekkel, eseményekkel, kiadványokkal és bevált gyakorlatokat bemutató projektekkel, amelyek a fiatal és az új gazdálkodókat segítik a gazdaságindításban.",
    },
    hr: {
      name: "Mreža ZPP-a EU-a: generacijska obnova",
      offers:
        "Stranica Mreže ZPP-a EU-a s novostima, događanjima, publikacijama i primjerima dobre prakse iz projekata koji mladim i novim poljoprivrednicima pomažu osnovati gospodarstvo.",
    },
    et: {
      name: "ELi ÜPP võrgustik — põlvkonnavahetus",
      offers:
        "ELi ÜPP võrgustiku põlvkonnavahetuse teemaleht: uudised, eelseisvad üritused, väljaanded ja heade tavade projektid kogu EList, mis toetavad noori ja alustavaid põllumajandustootjaid põllumajandusettevõtte loomisel.",
    },
    fi: {
      name: "EU:n CAP-verkosto — sukupolvenvaihdokset",
      offers:
        "EU:n CAP-verkoston sukupolvenvaihdoksia käsittelevä teemasivu. Se sisältää uutisia, tulevia tapahtumia, julkaisuja ja hyvien käytäntöjen hankkeita eri puolilta EU:ta, jotka tukevat nuoria ja uusia viljelijöitä maatalousyrityksen perustamisessa.",
    },
    da: {
      name: "EU CAP Network – generationsskifte",
      offers:
        "EU CAP Networks temaside om generationsskifte: nyheder, kommende arrangementer, publikationer og projekter med eksempler på god praksis fra hele EU, som støtter unge og nye landbrugere i at etablere en landbrugsvirksomhed.",
    },
    lv: {
      name: "ES KLP tīkls — paaudžu nomaiņa",
      offers:
        "ES KLP tīkla tematiskā lapa par paaudžu nomaiņu: jaunumi, gaidāmie pasākumi, publikācijas un labas prakses projekti no visas ES, kas atbalsta jaunos lauksaimniekus un cilvēkus, kuri uzsāk lauksaimniecisko uzņēmējdarbību.",
    },
    sv: {
      name: "EU:s CAP-nätverk – Generationsskifte",
      offers:
        "EU:s CAP-nätverks temasida om generationsskifte: nyheter, kommande evenemang, publikationer och projekt som visar goda exempel från hela EU och som hjälper unga och nya jordbrukare att etablera jordbruksföretag.",
    },
    cs: {
      name: "Evropská síť SZP – generační obměna",
      offers:
        "Tematická stránka Evropské sítě SZP věnovaná generační obměně: aktuality, připravované akce, publikace a příklady projektů dobré praxe z celé EU, které pomáhají mladým a novým zemědělcům založit zemědělský podnik.",
    },
    sk: {
      name: "Sieť SPP EÚ – generačná výmena",
      offers:
        "Tematická stránka siete SPP EÚ venovaná generačnej výmene: aktuality, pripravované podujatia, publikácie a projekty predstavujúce príklady dobrej praxe z celej EÚ, ktoré podporujú mladých a začínajúcich poľnohospodárov pri zakladaní poľnohospodárskych podnikov.",
    },
    lt: {
      name: "ES BŽŪP tinklas – kartų kaita",
      offers:
        "ES BŽŪP tinklo puslapis apie kartų kaitą: naujienos, būsimi renginiai, leidiniai ir gerosios praktikos projektai iš visos ES, padedantys jauniesiems ūkininkams ir kitiems pradedantiesiems ūkininkauti kurti žemės ūkio verslą.",
    },
    sl: {
      name: "Mreža EU za SKP – generacijska prenova",
      offers:
        "Tematska stran mreže EU za SKP o generacijski prenovi: novice, prihajajoči dogodki, publikacije in projekti dobrih praks iz vse EU, ki mladim in novim kmetom pomagajo pri vzpostavitvi kmetijskega podjetja.",
    },
    bg: {
      name: "Мрежа на ЕС по ОСП — приемственост между поколенията",
      offers:
        "Тематична страница на Мрежата на ЕС по ОСП за приемственост между поколенията: новини, предстоящи събития, публикации и проекти с добри практики от целия ЕС, които подпомагат младите и новите земеделски стопани при създаването на земеделско стопанство.",
    },
  },
  "eu-observatory-on-farmland": {
    translates:
      "Planned EU observatory to improve transparency on farmland markets and access to land. In 2026 the Commission launched a call for an Expert Group on Farmland that prepares it, alongside a pilot project.",
    es: {
      name: "Observatorio Europeo de Tierras Agrícolas",
      offers:
        "Observatorio de la UE previsto para mejorar la transparencia de los mercados de tierras agrícolas y del acceso a la tierra. En 2026 la Comisión abrió una convocatoria para un grupo de expertos sobre tierras agrícolas que lo prepara, junto con un proyecto piloto.",
    },
    de: {
      name: "Europäische Beobachtungsstelle für landwirtschaftliche Flächen",
      offers:
        "Geplante EU-Beobachtungsstelle für mehr Transparenz auf den Märkten für landwirtschaftliche Flächen und beim Zugang zu Land. 2026 hat die Kommission einen Aufruf für eine Expertengruppe zu landwirtschaftlichen Flächen gestartet, die sie vorbereitet, zusammen mit einem Pilotprojekt.",
    },
    fr: {
      name: "Observatoire européen des terres agricoles",
      offers:
        "Observatoire de l’UE prévu pour améliorer la transparence des marchés fonciers agricoles et de l’accès à la terre. En 2026, la Commission a lancé un appel pour un groupe d’experts sur les terres agricoles chargé de le préparer, aux côtés d’un projet pilote.",
    },
    it: {
      name: "Osservatorio europeo sui terreni agricoli",
      offers:
        "Osservatorio dell’UE previsto per migliorare la trasparenza dei mercati dei terreni agricoli e dell’accesso alla terra. Nel 2026 la Commissione ha aperto un invito per un gruppo di esperti sui terreni agricoli che lo prepara, insieme a un progetto pilota.",
    },
    pt: {
      name: "Observatório Europeu das Terras Agrícolas",
      offers:
        "Observatório da UE previsto para melhorar a transparência dos mercados de terras agrícolas e do acesso à terra. Em 2026 a Comissão abriu um convite para um grupo de peritos sobre terras agrícolas que o prepara, a par de um projeto-piloto.",
    },
    nl: {
      name: "Europees Observatorium voor landbouwgrond",
      offers:
        "Gepland EU-observatorium om de grondmarkt en de toegang tot landbouwgrond transparanter te maken. In 2026 opende de Commissie een oproep voor een deskundigengroep over landbouwgrond die het voorbereidt, naast een proefproject.",
    },
    ro: {
      name: "Observatorul UE pentru terenurile agricole",
      offers:
        "Observator planificat pentru a îmbunătăți transparența piețelor funciare și a accesului la teren. În 2026 Comisia a lansat un apel pentru grupul de experți care îl pregătește, alături de un proiect-pilot.",
    },
    pl: {
      name: "Unijne obserwatorium gruntów rolnych",
      offers:
        "Planowane obserwatorium ma zwiększyć przejrzystość rynku gruntów rolnych i zasad dostępu do ziemi. W 2026 r. Komisja ogłosiła nabór do grupy ekspertów przygotowującej obserwatorium oraz uruchomiła projekt pilotażowy.",
    },
    el: {
      name: "Παρατηρητήριο της ΕΕ για τη γεωργική γη",
      offers:
        "Σχεδιαζόμενο παρατηρητήριο για μεγαλύτερη διαφάνεια στην αγορά γεωργικής γης και στην πρόσβαση σε αυτή. Το 2026 η Ευρωπαϊκή Επιτροπή δημοσίευσε πρόσκληση για την ομάδα εμπειρογνωμόνων που θα το προετοιμάσει, παράλληλα με ένα πιλοτικό έργο.",
    },
    hu: {
      name: "A mezőgazdasági földterületek uniós megfigyelőközpontja",
      offers:
        "Tervezett megfigyelőközpont a földpiac és a termőföldhöz jutás átláthatóságának javítására. A Bizottság 2026-ban felhívást tett közzé a központot előkészítő szakértői csoport létrehozására, és ezzel párhuzamosan kísérleti projektet indított.",
    },
    hr: {
      name: "Opservatorij EU-a za poljoprivredno zemljište",
      offers:
        "Planirani opservatorij koji bi trebao povećati transparentnost tržišta zemljišta i pristupa zemljištu. Komisija je 2026. objavila poziv za stručnu skupinu koja priprema opservatorij, uz pilot-projekt.",
    },
    et: {
      name: "Euroopa põllumajandusmaa vaatluskeskus",
      offers:
        "Kavandatav ELi vaatluskeskus põllumajandusmaa turgude ja maale juurdepääsu läbipaistvuse parandamiseks. 2026. aastal kuulutas Euroopa Komisjon välja konkursi vaatluskeskuse ettevalmistamisega tegeleva põllumajandusmaa eksperdirühma moodustamiseks. Samal ajal toimub katseprojekt.",
    },
    fi: {
      name: "Eurooppalainen maatalousmaan seurantakeskus",
      offers:
        "Suunnitteilla oleva EU:n seurantakeskus, jonka tavoitteena on lisätä maatalousmaan markkinoiden ja maatalousmaan saatavuuden avoimuutta. Vuonna 2026 komissio avasi haun maatalousmaan asiantuntijaryhmään, jonka tehtävänä on valmistella seurantakeskusta pilottihankkeen rinnalla.",
    },
    da: {
      name: "Det Europæiske Observatorium for Landbrugsjord",
      offers:
        "Planlagt EU-observatorium, der skal øge gennemsigtigheden på markederne for landbrugsjord og med hensyn til adgang til jord. I 2026 indkaldte Europa-Kommissionen ansøgninger til en ekspertgruppe om landbrugsjord, der skal forberede observatoriet, sideløbende med et pilotprojekt.",
    },
    lv: {
      name: "Eiropas Lauksaimniecības zemes novērošanas centrs",
      offers:
        "Plānots ES novērošanas centrs, lai uzlabotu lauksaimniecības zemes tirgus pārredzamību un piekļuvi zemei. Lai sagatavotu tā izveidi, Komisija 2026. gadā izsludināja pieteikšanos dalībai lauksaimniecības zemes ekspertu grupā līdztekus izmēģinājuma projektam.",
    },
    sv: {
      name: "Europeiska observatoriet för jordbruksmark",
      offers:
        "Ett planerat EU-observatorium för att öka insynen i marknaderna för jordbruksmark och tillgången till mark. Under 2026 publicerade Europeiska kommissionen en inbjudan till en expertgrupp för jordbruksmark som ska förbereda observatoriet, parallellt med ett pilotprojekt.",
    },
    cs: {
      name: "Evropské středisko pro sledování zemědělské půdy",
      offers:
        "Plánované středisko EU, jehož cílem je zvýšit transparentnost trhů se zemědělskou půdou a přístupu k půdě. V roce 2026 Evropská komise vyhlásila výzvu k účasti ve skupině odborníků na zemědělskou půdu, která připravuje toto středisko, souběžně s pilotním projektem.",
    },
    sk: {
      name: "Európske stredisko pre monitorovanie poľnohospodárskej pôdy",
      offers:
        "Plánované monitorovacie stredisko EÚ na zvýšenie transparentnosti trhov s poľnohospodárskou pôdou a zlepšenie transparentnosti prístupu k pôde. V roku 2026 Komisia vyhlásila výzvu na vytvorenie expertnej skupiny pre poľnohospodársku pôdu, ktorá pripravuje vznik strediska súbežne s pilotným projektom.",
    },
    lt: {
      name: "Europos žemės ūkio paskirties žemės stebėjimo centras",
      offers:
        "Planuojamas ES stebėjimo centras, skirtas žemės ūkio paskirties žemės rinkų ir galimybių naudotis žeme skaidrumui didinti. 2026 m. Europos Komisija paskelbė kvietimą dalyvauti žemės ūkio paskirties žemės ekspertų grupėje, kuri rengia šio centro steigimą, ir pradėjo bandomąjį projektą.",
    },
    sl: {
      name: "Evropska opazovalnica za kmetijska zemljišča",
      offers:
        "Načrtovana opazovalnica EU za izboljšanje preglednosti trgov kmetijskih zemljišč in dostopa do zemljišč. Evropska komisija je leta 2026 poleg pilotnega projekta objavila poziv za oblikovanje strokovne skupine za kmetijska zemljišča, ki pripravlja vzpostavitev opazovalnice.",
    },
    bg: {
      name: "Европейска обсерватория за земеделската земя",
      offers:
        "Планирана обсерватория на ЕС за подобряване на прозрачността на пазарите на земеделска земя и достъпа до земя. През 2026 г. Европейската комисия обяви покана за сформиране на експертна група по въпросите на земеделската земя, която подготвя създаването на обсерваторията, наред с пилотен проект.",
    },
  },
  "eu-eit-food-empowering-women-in-agrifood": {
    translates:
      "Three tracks: a self-paced online course, a national cohort in the local language with mentorship, and a pan-European cohort for founders preparing to scale. It is aimed at agrifood businesses, not at taking over a farm.",
    es: {
      name: "EWA: mujeres emprendedoras en el sector agroalimentario",
      offers:
        "Tres itinerarios: un curso en línea a tu ritmo, un grupo nacional en el idioma local con mentoría y un grupo paneuropeo para fundadoras que preparan el crecimiento. Se dirige a empresas agroalimentarias, no a hacerse cargo de una explotación.",
    },
    de: {
      name: "EWA: Gründerinnen in der Agrar- und Lebensmittelwirtschaft",
      offers:
        "Drei Wege: ein Online-Kurs im eigenen Tempo, eine nationale Gruppe in der Landessprache mit Mentoring und eine europaweite Gruppe für Gründerinnen vor dem Wachstum. Es richtet sich an Unternehmen der Agrar- und Lebensmittelwirtschaft, nicht an die Hofübernahme.",
    },
    fr: {
      name: "EWA : femmes entrepreneures dans l’agroalimentaire",
      offers:
        "Trois parcours : un cours en ligne à son rythme, une promotion nationale dans la langue locale avec mentorat et une promotion paneuropéenne pour les fondatrices qui préparent leur croissance. Il vise des entreprises agroalimentaires, non la reprise d’une exploitation.",
    },
    it: {
      name: "EWA: imprenditrici nell’agroalimentare",
      offers:
        "Tre percorsi: un corso online da seguire con i propri tempi, un gruppo nazionale nella lingua locale con mentoring e un gruppo paneuropeo per fondatrici che preparano la crescita. È rivolto a imprese agroalimentari, non al subentro in un’azienda agricola.",
    },
    pt: {
      name: "EWA: mulheres empreendedoras no setor agroalimentar",
      offers:
        "Três percursos: um curso em linha ao próprio ritmo, um grupo nacional na língua local com mentoria e um grupo pan-europeu para fundadoras que preparam o crescimento. Destina-se a empresas agroalimentares, não a assumir uma exploração.",
    },
    nl: {
      name: "EWA: vrouwelijke ondernemers in de agrifood",
      offers:
        "Drie trajecten: een onlinecursus in eigen tempo, een nationale groep in de lokale taal met mentorschap en een pan-Europese groep voor oprichters die willen opschalen. Het richt zich op agrifoodbedrijven, niet op het overnemen van een boerderij.",
    },
    ro: {
      name: "EWA: femei antreprenoare în sectorul agroalimentar",
      offers:
        "Trei trasee: un curs online în ritm propriu, un grup național în limba locală cu mentorat și un grup paneuropean pentru fondatoare care pregătesc extinderea. Se adresează afacerilor agroalimentare, nu preluării unei ferme.",
    },
    pl: {
      name: "EWA: przedsiębiorczynie w sektorze rolno-spożywczym",
      offers:
        "Trzy ścieżki: kurs online we własnym tempie, krajowa grupa w lokalnym języku z mentoringiem oraz ogólnoeuropejska grupa dla założycielek przygotowujących rozwój firmy. Program dotyczy firm rolno-spożywczych, a nie przejmowania gospodarstwa.",
    },
    el: {
      name: "EWA: γυναίκες επιχειρηματίες στον αγροδιατροφικό τομέα",
      offers:
        "Τρεις διαδρομές: διαδικτυακό μάθημα με τον δικό σας ρυθμό, εθνική ομάδα στην τοπική γλώσσα με καθοδήγηση και πανευρωπαϊκή ομάδα για ιδρύτριες που ετοιμάζονται να αναπτυχθούν. Απευθύνεται σε αγροδιατροφικές επιχειρήσεις, όχι στην ανάληψη αγροκτήματος.",
    },
    hu: {
      name: "EWA: vállalkozó nők az agrár-élelmiszeriparban",
      offers:
        "Három képzési út: saját tempóban végezhető online kurzus, nemzeti csoport a helyi nyelven mentorálással, és páneurópai csoport a növekedésre készülő alapítóknak. Agrár-élelmiszeripari vállalkozásoknak szól, nem gazdaság átvételéhez.",
    },
    hr: {
      name: "EWA: poduzetnice u poljoprivredno-prehrambenom sektoru",
      offers:
        "Tri puta: internetski tečaj vlastitim tempom, nacionalna skupina na lokalnom jeziku uz mentorstvo i paneuropska skupina za osnivačice koje pripremaju rast. Namijenjen je poljoprivredno-prehrambenim poduzećima, a ne preuzimanju gospodarstva.",
    },
    et: {
      name: "EWA: naisettevõtjad põllumajandus- ja toidusektoris",
      offers:
        "Kolm suunda: omas tempos läbitav veebikursus, kohalikus keeles riiklik rühm koos mentorlusega ja üleeuroopaline rühm kasvuks valmistuvatele asutajatele. Programm on mõeldud põllumajandus- ja toidusektori ettevõtetele, mitte talu ülevõtmiseks.",
    },
    fi: {
      name: "EWA: naisyrittäjät maatalous- ja elintarvikealalla",
      offers:
        "Kolme polkua: omaan tahtiin suoritettava verkkokurssi, paikallisella kielellä toimiva kansallinen ryhmä mentoroinnilla sekä yleiseurooppalainen ryhmä kasvuun valmistautuville perustajille. Se on tarkoitettu maatalous- ja elintarvikealan yrityksille, ei maatilan haltuunottoon.",
    },
    da: {
      name: "EWA: kvindelige iværksættere i landbrugs- og fødevaresektoren",
      offers:
        "Tre spor: et onlinekursus i eget tempo, et nationalt hold på det lokale sprog med mentorordning og et paneuropæisk hold for stiftere, der forbereder vækst. Det er rettet mod landbrugs- og fødevarevirksomheder, ikke mod at overtage en gård.",
    },
    lv: {
      name: "EWA: uzņēmējas lauksaimniecības un pārtikas nozarē",
      offers:
        "Trīs virzieni: tiešsaistes kurss savā tempā, valsts grupa vietējā valodā ar mentoringu un Eiropas mēroga grupa dibinātājām, kas gatavojas izaugsmei. Programma domāta lauksaimniecības un pārtikas nozares uzņēmumiem, nevis saimniecības pārņemšanai.",
    },
    sv: {
      name: "EWA: kvinnliga företagare inom jordbruk och livsmedel",
      offers:
        "Tre spår: en onlinekurs i egen takt, en nationell grupp på det lokala språket med mentorskap och en alleuropeisk grupp för grundare som förbereder tillväxt. Programmet riktar sig till jordbruks- och livsmedelsföretag, inte till att ta över en gård.",
    },
    cs: {
      name: "EWA: podnikatelky v zemědělství a potravinářství",
      offers:
        "Tři cesty: online kurz vlastním tempem, národní skupina v místním jazyce s mentoringem a celoevropská skupina pro zakladatelky, které připravují růst. Je určen zemědělsko-potravinářským firmám, ne převzetí farmy.",
    },
    sk: {
      name: "EWA: podnikateľky v poľnohospodárstve a potravinárstve",
      offers:
        "Tri cesty: online kurz vlastným tempom, národná skupina v miestnom jazyku s mentoringom a celoeurópska skupina pre zakladateľky, ktoré pripravujú rast. Je určený poľnohospodársko-potravinárskym firmám, nie prevzatiu farmy.",
    },
    lt: {
      name: "EWA: verslininkės žemės ūkio ir maisto sektoriuje",
      offers:
        "Trys kryptys: nuotolinis kursas savo tempu, nacionalinė grupė vietos kalba su mentoryste ir visos Europos grupė augimui besiruošiančioms steigėjoms. Programa skirta žemės ūkio ir maisto sektoriaus įmonėms, o ne ūkiui perimti.",
    },
    sl: {
      name: "EWA: podjetnice v kmetijsko-živilskem sektorju",
      offers:
        "Tri poti: spletni tečaj v lastnem tempu, nacionalna skupina v lokalnem jeziku z mentorstvom in vseevropska skupina za ustanoviteljice, ki pripravljajo rast. Namenjen je kmetijsko-živilskim podjetjem, ne prevzemu kmetije.",
    },
    bg: {
      name: "EWA: жени предприемачи в агрохранителния сектор",
      offers:
        "Три направления: онлайн курс със собствено темпо, национална група на местния език с менторство и общоевропейска група за основателки, които подготвят растеж. Насочена е към агрохранителни предприятия, а не към поемане на стопанство.",
    },
  },
};

/**
 * The same, for a national record whose country writes its regions in other languages than the national
 * page: Belgium's one federal record is written in English and listed on pages in Dutch and French.
 */
export const NATIONAL_PRESENTATION: Readonly<Record<string, Presentation>> = {
  "be-agricultural-holding-inheritance": {
    translates:
      "The Civil Code gives heirs in the direct descending line a right to take over an agricultural holding at an assessed value, subject to the rights of a surviving spouse or legal cohabitant. Within six months of the takeover deed and for ten years from its date, whoever takes over must farm the immovable property, personally or through a spouse, descendants, adopted children or their spouses. For ten years from the deed it also may not be sold, given away or otherwise disposed of. The family court can lift either duty only for a serious reason it recognises, and for the sale ban it must do so in advance. In a joint takeover, each person taking over may transfer the operation of the farm, or their undivided rights, to another joint taker without prior authorisation.",
    fr: {
      name: "Code civil belge – succession des exploitations agricoles",
      offers:
        "Le Code civil accorde aux héritiers en ligne directe descendante un droit de reprise de l’exploitation agricole sur estimation, sous réserve des droits du conjoint survivant et du cohabitant légal survivant. Dans les six mois suivant l’acte de reprise et pendant dix ans à compter de sa date, le repreneur doit exploiter les biens immobiliers, lui-même ou par son conjoint, ses descendants, ses enfants adoptifs ou leurs conjoints. Pendant dix ans à compter de l’acte, ces biens ne peuvent pas non plus être vendus, donnés ou autrement aliénés. Le tribunal de la famille ne peut lever l’une ou l’autre obligation que pour un motif grave qu’il reconnaît, et, pour l’interdiction de vendre, il doit le faire au préalable. En cas de reprise conjointe, chaque repreneur peut céder l’exploitation de la ferme, ou ses droits indivis, à un autre repreneur sans autorisation préalable.",
    },
    nl: {
      name: "Belgisch Burgerlijk Wetboek – erfregeling landbouwbedrijven",
      offers:
        "Het Burgerlijk Wetboek geeft erfgenamen in de rechte neerdalende lijn het recht een landbouwbedrijf over te nemen naar schatting, onder voorbehoud van de rechten van de langstlevende echtgenoot of wettelijk samenwonende. Binnen zes maanden na de akte van overname en gedurende tien jaar vanaf de datum ervan moet de overnemer de onroerende goederen exploiteren, zelf of via zijn echtgenoot, afstammelingen, geadopteerde kinderen of hun echtgenoten. Tien jaar vanaf de akte mogen ze ook niet worden verkocht, geschonken of anderszins vervreemd. De familierechtbank kan van een van beide verplichtingen alleen ontheffen om een ernstige reden die zij erkent, en voor het vervreemdingsverbod moet dat vooraf gebeuren. Bij gezamenlijke overname kan elke overnemer de exploitatie of zijn onverdeelde rechten zonder voorafgaande machtiging aan een medeovernemer afstaan.",
    },
  },
};

/**
 * The card of a European record in a page's language, or nothing when the page is in English or the
 * translation no longer matches the record's English (the build test says which).
 */
export const euCardIn = (id: string, whatItOffers: string, language: string): Card | undefined => {
  const entry = EU_PRESENTATION[id] ?? NATIONAL_PRESENTATION[id];
  if (entry === undefined || entry.translates !== whatItOffers || language === "en") return undefined;
  return entry[language as Exclude<Language, "en">];
};
