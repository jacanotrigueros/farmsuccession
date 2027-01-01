/** The words of the published deadlines view (decisions/019: dated statements about a page, never a verdict). */
import type { Language } from "./language.ts";

type DeadlineWords = Record<"title" | "open" | "upcoming" | "lastDay" | "between" | "checked" | "official" | "notice" | "empty", string>;

export const DEADLINE_WORDS: Record<Language, DeadlineWords> = {
  en: {
    title: "Deadlines for aid and calls",
    open: "Calls open on the date we checked",
    upcoming: "Upcoming deadlines announced",
    lastDay: "Last day to apply: {date}",
    between: "Applications from {from} to {to}",
    checked: "Information checked on {date}",
    official: "See the official call",
    notice:
      "This list may not include every existing call. Deadlines may have changed since we last checked. Check the official information before you apply.",
    empty: "We have not found calls with open or announced deadlines in this country. There may be others we have not found yet.",
  },
  es: {
    title: "Plazos de ayudas y convocatorias",
    open: "Convocatorias abiertas en su fecha de consulta",
    upcoming: "Próximos plazos anunciados",
    lastDay: "Último día para solicitar: {date}",
    between: "Solicitudes del {from} al {to}",
    checked: "Información consultada el {date}",
    official: "Ver convocatoria oficial",
    notice:
      "Este listado puede no incluir todas las convocatorias existentes. Los plazos pueden haber cambiado desde la última consulta. Comprueba la información oficial antes de presentar tu solicitud.",
    empty:
      "No hemos localizado convocatorias con plazos abiertos o anunciados en este país. Es posible que existan otras que todavía no hayamos encontrado.",
  },
  de: {
    title: "Fristen für Förderungen und Aufrufe",
    open: "Am Prüftag offene Aufrufe",
    upcoming: "Angekündigte nächste Fristen",
    lastDay: "Letzter Tag für den Antrag: {date}",
    between: "Anträge vom {from} bis {to}",
    checked: "Angaben geprüft am {date}",
    official: "Offiziellen Aufruf ansehen",
    notice:
      "Diese Liste enthält möglicherweise nicht alle bestehenden Aufrufe. Fristen können sich seit der letzten Prüfung geändert haben. Prüfen Sie vor dem Antrag die amtlichen Angaben.",
    empty:
      "Wir haben in diesem Land keine Aufrufe mit offenen oder angekündigten Fristen gefunden. Es kann andere geben, die wir noch nicht gefunden haben.",
  },
  fr: {
    title: "Échéances des aides et appels",
    open: "Appels ouverts à la date de consultation",
    upcoming: "Prochaines échéances annoncées",
    lastDay: "Dernier jour pour déposer la demande : {date}",
    between: "Demandes du {from} au {to}",
    checked: "Informations consultées le {date}",
    official: "Voir l’appel officiel",
    notice:
      "Cette liste peut ne pas contenir tous les appels existants. Les échéances ont pu changer depuis notre dernière consultation. Vérifiez l’information officielle avant de déposer votre demande.",
    empty:
      "Nous n’avons pas trouvé dans ce pays d’appels avec des échéances ouvertes ou annoncées. Il peut en exister d’autres que nous n’avons pas encore trouvés.",
  },
  it: {
    title: "Scadenze di aiuti e bandi",
    open: "Bandi aperti alla data di consultazione",
    upcoming: "Prossime scadenze annunciate",
    lastDay: "Ultimo giorno per presentare domanda: {date}",
    between: "Domande dal {from} al {to}",
    checked: "Informazioni consultate il {date}",
    official: "Vedi il bando ufficiale",
    notice:
      "Questo elenco può non comprendere tutti i bandi esistenti. Le scadenze possono essere cambiate dall’ultima consultazione. Controlla le informazioni ufficiali prima di presentare domanda.",
    empty:
      "Non abbiamo trovato in questo Paese bandi con scadenze aperte o annunciate. Potrebbero esisterne altri che non abbiamo ancora trovato.",
  },
  pt: {
    title: "Prazos de apoios e concursos",
    open: "Concursos abertos na data da consulta",
    upcoming: "Próximos prazos anunciados",
    lastDay: "Último dia para se candidatar: {date}",
    between: "Candidaturas de {from} a {to}",
    checked: "Informação consultada em {date}",
    official: "Ver o aviso oficial",
    notice:
      "Esta lista pode não incluir todos os concursos existentes. Os prazos podem ter mudado desde a última consulta. Confirme a informação oficial antes de apresentar a candidatura.",
    empty: "Não encontrámos neste país concursos com prazos abertos ou anunciados. Podem existir outros que ainda não encontrámos.",
  },
  nl: {
    title: "Termijnen van steun en openstellingen",
    open: "Openstellingen die open waren op de controledatum",
    upcoming: "Aangekondigde volgende termijnen",
    lastDay: "Laatste dag om aan te vragen: {date}",
    between: "Aanvragen van {from} tot en met {to}",
    checked: "Informatie gecontroleerd op {date}",
    official: "Bekijk de officiële openstelling",
    notice:
      "Deze lijst bevat mogelijk niet alle bestaande openstellingen. Termijnen kunnen sinds de laatste controle zijn gewijzigd. Controleer de officiële informatie voordat u aanvraagt.",
    empty:
      "Wij hebben in dit land geen openstellingen met open of aangekondigde termijnen gevonden. Er kunnen andere zijn die wij nog niet hebben gevonden.",
  },
  ro: {
    title: "Termene pentru sprijin și apeluri",
    open: "Apeluri deschise la data consultării",
    upcoming: "Următoarele termene anunțate",
    lastDay: "Ultima zi pentru depunerea cererii: {date}",
    between: "Cereri de la {from} până la {to}",
    checked: "Informații consultate la {date}",
    official: "Vezi apelul oficial",
    notice:
      "Această listă poate să nu cuprindă toate apelurile existente. Termenele se pot fi schimbat de la ultima consultare. Verificați informațiile oficiale înainte de a depune cererea.",
    empty: "Nu am găsit în această țară apeluri cu termene deschise sau anunțate. Pot exista altele pe care nu le-am găsit încă.",
  },
  el: {
    title: "Προθεσμίες ενισχύσεων και προσκλήσεων",
    open: "Προσκλήσεις ανοιχτές κατά την ημερομηνία ελέγχου",
    upcoming: "Επόμενες προθεσμίες που ανακοινώθηκαν",
    lastDay: "Τελευταία ημέρα υποβολής αίτησης: {date}",
    between: "Αιτήσεις από {from} έως {to}",
    checked: "Πληροφορίες που ελέγχθηκαν στις {date}",
    official: "Δείτε την επίσημη πρόσκληση",
    notice:
      "Ο κατάλογος μπορεί να μην περιλαμβάνει όλες τις προσκλήσεις. Οι προθεσμίες μπορεί να έχουν αλλάξει από τον τελευταίο έλεγχο. Ελέγξτε τις επίσημες πληροφορίες πριν υποβάλετε αίτηση.",
    empty:
      "Δεν έχουμε βρει σε αυτή τη χώρα προσκλήσεις με ανοιχτές ή ανακοινωμένες προθεσμίες. Μπορεί να υπάρχουν άλλες που δεν έχουμε βρει ακόμη.",
  },
  pl: {
    title: "Terminy dotacji i naborów",
    open: "Nabory otwarte w dniu sprawdzenia",
    upcoming: "Zapowiedziane kolejne terminy",
    lastDay: "Ostatni dzień składania wniosków: {date}",
    between: "Wnioski od {from} do {to}",
    checked: "Informacje sprawdzone {date}",
    official: "Zobacz oficjalne ogłoszenie",
    notice:
      "Ta lista może nie obejmować wszystkich istniejących naborów. Terminy mogły się zmienić od ostatniego sprawdzenia. Przed złożeniem wniosku sprawdź informacje urzędowe.",
    empty:
      "Nie znaleźliśmy w tym kraju naborów z otwartymi ani zapowiedzianymi terminami. Mogą istnieć inne, których jeszcze nie znaleźliśmy.",
  },
  hu: {
    title: "Támogatások és felhívások határidői",
    open: "Az ellenőrzés napján nyitott felhívások",
    upcoming: "Meghirdetett következő határidők",
    lastDay: "A kérelem beadásának utolsó napja: {date}",
    between: "Kérelmek: {from} – {to}",
    checked: "Az adatok ellenőrzésének napja: {date}",
    official: "A hivatalos felhívás megtekintése",
    notice:
      "Ez a lista nem feltétlenül tartalmaz minden létező felhívást. A határidők az utolsó ellenőrzés óta változhattak. Benyújtás előtt ellenőrizze a hivatalos tájékoztatást.",
    empty:
      "Ebben az országban nem találtunk nyitott vagy meghirdetett határidejű felhívást. Lehetnek mások, amelyeket még nem találtunk meg.",
  },
  hr: {
    title: "Rokovi za potpore i pozive",
    open: "Pozivi otvoreni na dan provjere",
    upcoming: "Najavljeni sljedeći rokovi",
    lastDay: "Posljednji dan za prijavu: {date}",
    between: "Prijave od {from} do {to}",
    checked: "Podaci provjereni {date}",
    official: "Pogledajte službeni poziv",
    notice:
      "Ovaj popis možda ne sadrži sve postojeće pozive. Rokovi su se mogli promijeniti od posljednje provjere. Prije prijave provjerite službene informacije.",
    empty: "U ovoj zemlji nismo pronašli pozive s otvorenim ili najavljenim rokovima. Možda postoje drugi koje još nismo pronašli.",
  },
  et: {
    title: "Toetuste ja taotlusvoorude tähtajad",
    open: "Kontrollimise päeval avatud voorud",
    upcoming: "Väljakuulutatud järgmised tähtajad",
    lastDay: "Taotlemise viimane päev: {date}",
    between: "Taotlused {from} kuni {to}",
    checked: "Teave kontrollitud {date}",
    official: "Vaata ametlikku teadet",
    notice:
      "Selles loendis ei pruugi olla kõik olemasolevad voorud. Tähtajad võivad olla pärast viimast kontrolli muutunud. Enne taotlemist kontrollige ametlikku teavet.",
    empty: "Me ei ole sellest riigist leidnud avatud ega välja kuulutatud tähtajaga voore. Võib olla teisi, mida me pole veel leidnud.",
  },
  fi: {
    title: "Tukien ja hakujen määräajat",
    open: "Tarkistuspäivänä avoinna olleet haut",
    upcoming: "Ilmoitetut seuraavat määräajat",
    lastDay: "Viimeinen hakupäivä: {date}",
    between: "Hakemukset {from} – {to}",
    checked: "Tiedot tarkistettu {date}",
    official: "Katso virallinen hakuilmoitus",
    notice:
      "Luettelossa ei välttämättä ole kaikkia olemassa olevia hakuja. Määräajat ovat voineet muuttua viimeisimmän tarkistuksen jälkeen. Tarkista viralliset tiedot ennen hakemista.",
    empty:
      "Emme ole löytäneet tästä maasta hakuja, joilla olisi avoin tai ilmoitettu määräaika. Muitakin voi olla, joita emme ole vielä löytäneet.",
  },
  da: {
    title: "Frister for støtte og ansøgningsrunder",
    open: "Runder, der var åbne på kontroldatoen",
    upcoming: "Annoncerede næste frister",
    lastDay: "Sidste dag for ansøgning: {date}",
    between: "Ansøgninger fra {from} til {to}",
    checked: "Oplysninger kontrolleret {date}",
    official: "Se det officielle opslag",
    notice:
      "Listen indeholder måske ikke alle eksisterende runder. Fristerne kan være ændret siden sidste kontrol. Tjek de officielle oplysninger, før du søger.",
    empty: "Vi har ikke fundet runder med åbne eller annoncerede frister i dette land. Der kan være andre, som vi endnu ikke har fundet.",
  },
  lv: {
    title: "Atbalsta un uzsaukumu termiņi",
    open: "Pārbaudes dienā atvērtie uzsaukumi",
    upcoming: "Izsludinātie nākamie termiņi",
    lastDay: "Pēdējā pieteikšanās diena: {date}",
    between: "Pieteikumi no {from} līdz {to}",
    checked: "Informācija pārbaudīta {date}",
    official: "Skatīt oficiālo paziņojumu",
    notice:
      "Šajā sarakstā var nebūt visi esošie uzsaukumi. Kopš pēdējās pārbaudes termiņi var būt mainījušies. Pirms pieteikšanās pārbaudiet oficiālo informāciju.",
    empty: "Šajā valstī neesam atraduši uzsaukumus ar atvērtiem vai izsludinātiem termiņiem. Var būt citi, ko vēl neesam atraduši.",
  },
  sv: {
    title: "Sista dagar för stöd och utlysningar",
    open: "Utlysningar som var öppna kontrolldagen",
    upcoming: "Kommande ansökningsperioder",
    lastDay: "Sista dag att ansöka: {date}",
    between: "Ansökningar från {from} till {to}",
    checked: "Uppgifterna kontrollerade {date}",
    official: "Se den officiella utlysningen",
    notice:
      "Listan innehåller kanske inte alla utlysningar som finns. Tiderna kan ha ändrats sedan senaste kontrollen. Kontrollera den officiella informationen innan du ansöker.",
    empty:
      "Vi har inte hittat några utlysningar med öppna eller aviserade ansökningstider i det här landet. Det kan finnas andra som vi inte har hittat än.",
  },
  cs: {
    title: "Termíny podpor a výzev",
    open: "Výzvy otevřené v den ověření",
    upcoming: "Ohlášené další termíny",
    lastDay: "Poslední den pro podání žádosti: {date}",
    between: "Žádosti od {from} do {to}",
    checked: "Informace ověřeny {date}",
    official: "Zobrazit oficiální výzvu",
    notice:
      "Tento seznam nemusí obsahovat všechny existující výzvy. Termíny se od posledního ověření mohly změnit. Před podáním žádosti si ověřte úřední informace.",
    empty: "V této zemi jsme nenašli výzvy s otevřenými ani ohlášenými termíny. Mohou existovat jiné, které jsme zatím nenašli.",
  },
  sk: {
    title: "Termíny podpôr a výziev",
    open: "Výzvy otvorené v deň overenia",
    upcoming: "Ohlásené ďalšie termíny",
    lastDay: "Posledný deň na podanie žiadosti: {date}",
    between: "Žiadosti od {from} do {to}",
    checked: "Informácie overené {date}",
    official: "Zobraziť oficiálnu výzvu",
    notice:
      "Tento zoznam nemusí obsahovať všetky existujúce výzvy. Termíny sa od posledného overenia mohli zmeniť. Pred podaním žiadosti si overte úradné informácie.",
    empty: "V tejto krajine sme nenašli výzvy s otvorenými ani ohlásenými termínmi. Môžu existovať iné, ktoré sme zatiaľ nenašli.",
  },
  lt: {
    title: "Paramos ir kvietimų terminai",
    open: "Tikrinimo dieną atviri kvietimai",
    upcoming: "Paskelbti kiti terminai",
    lastDay: "Paskutinė paraiškų teikimo diena: {date}",
    between: "Paraiškos nuo {from} iki {to}",
    checked: "Informacija patikrinta {date}",
    official: "Žiūrėti oficialų kvietimą",
    notice:
      "Šiame sąraše gali būti ne visi esami kvietimai. Nuo paskutinio patikrinimo terminai galėjo pasikeisti. Prieš teikdami paraišką patikrinkite oficialią informaciją.",
    empty: "Šioje šalyje neradome kvietimų su atvirais ar paskelbtais terminais. Gali būti kitų, kurių dar neradome.",
  },
  sl: {
    title: "Roki za podpore in razpise",
    open: "Razpisi, odprti na dan preverjanja",
    upcoming: "Napovedani naslednji roki",
    lastDay: "Zadnji dan za oddajo vloge: {date}",
    between: "Vloge od {from} do {to}",
    checked: "Informacije preverjene {date}",
    official: "Oglejte si uradni razpis",
    notice:
      "Na tem seznamu morda niso vsi obstoječi razpisi. Roki so se od zadnjega preverjanja lahko spremenili. Pred oddajo vloge preverite uradne informacije.",
    empty: "V tej državi nismo našli razpisov z odprtimi ali napovedanimi roki. Morda obstajajo drugi, ki jih še nismo našli.",
  },
  bg: {
    title: "Срокове за помощи и приеми",
    open: "Приеми, отворени в деня на проверката",
    upcoming: "Обявени следващи срокове",
    lastDay: "Последен ден за кандидатстване: {date}",
    between: "Кандидатстване от {from} до {to}",
    checked: "Информацията е проверена на {date}",
    official: "Вижте официалната покана",
    notice:
      "Този списък може да не включва всички съществуващи приеми. Сроковете може да са се променили след последната проверка. Проверете официалната информация, преди да кандидатствате.",
    empty: "Не сме открили в тази държава приеми с отворени или обявени срокове. Може да има други, които още не сме открили.",
  },
};
