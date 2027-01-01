/** The words of the published deadlines view (decisions/019: dated statements about a page, never a verdict). */
import type { Language } from "./language.ts";

type DeadlineWords = Record<"title" | "open" | "upcoming" | "lastDay" | "between" | "checked" | "official" | "notice" | "empty", string>;

export const DEADLINE_WORDS: Record<Language, DeadlineWords> = {
  en: {
    title: "Deadlines for aid and calls",
    open: "Calls open on the date we checked",
    upcoming: "Deadlines announced on the date we checked",
    lastDay: "Last day to apply: {date}",
    between: "Applications from {from} to {to}",
    checked: "Information checked on {date}",
    official: "See the official call",
    notice:
      "This list may not include every existing call. Deadlines may have changed since we last checked. Check the official information before you apply.",
    empty:
      "We have no application deadlines with a documented closing date to show at the moment. There may be calls with no published closing date, or others we have not found.",
  },
  es: {
    title: "Plazos de ayudas y convocatorias",
    open: "Convocatorias abiertas en su fecha de consulta",
    upcoming: "Plazos anunciados en la fecha de consulta",
    lastDay: "Último día para solicitar: {date}",
    between: "Solicitudes del {from} al {to}",
    checked: "Información consultada el {date}",
    official: "Ver convocatoria oficial",
    notice:
      "Este listado puede no incluir todas las convocatorias existentes. Los plazos pueden haber cambiado desde la última consulta. Comprueba la información oficial antes de presentar tu solicitud.",
    empty:
      "No tenemos plazos de solicitud con fecha de cierre documentada que mostrar en este momento. Puede haber convocatorias sin fecha de cierre publicada u otras que no hayamos localizado.",
  },
  de: {
    title: "Fristen für Förderungen und Aufrufe",
    open: "Am Prüftag offene Aufrufe",
    upcoming: "Am Prüftag angekündigte Fristen",
    lastDay: "Letzter Tag für den Antrag: {date}",
    between: "Anträge vom {from} bis {to}",
    checked: "Angaben geprüft am {date}",
    official: "Offiziellen Aufruf ansehen",
    notice:
      "Diese Liste enthält möglicherweise nicht alle bestehenden Aufrufe. Fristen können sich seit der letzten Prüfung geändert haben. Prüfen Sie vor dem Antrag die amtlichen Angaben.",
    empty:
      "Derzeit können wir keine Antragsfristen mit belegtem Enddatum anzeigen. Es kann Aufrufe ohne veröffentlichtes Enddatum oder weitere geben, die wir nicht gefunden haben.",
  },
  fr: {
    title: "Échéances des aides et appels",
    open: "Appels ouverts à la date de consultation",
    upcoming: "Échéances annoncées à la date de consultation",
    lastDay: "Dernier jour pour déposer la demande : {date}",
    between: "Demandes du {from} au {to}",
    checked: "Informations consultées le {date}",
    official: "Voir l’appel officiel",
    notice:
      "Cette liste peut ne pas contenir tous les appels existants. Les échéances ont pu changer depuis notre dernière consultation. Vérifiez l’information officielle avant de déposer votre demande.",
    empty:
      "Nous n’avons pour le moment aucune échéance avec une date de clôture documentée à afficher. Il peut exister des appels sans date de clôture publiée, ou d’autres que nous n’avons pas trouvés.",
  },
  it: {
    title: "Scadenze di aiuti e bandi",
    open: "Bandi aperti alla data di consultazione",
    upcoming: "Scadenze annunciate alla data di consultazione",
    lastDay: "Ultimo giorno per presentare domanda: {date}",
    between: "Domande dal {from} al {to}",
    checked: "Informazioni consultate il {date}",
    official: "Vedi il bando ufficiale",
    notice:
      "Questo elenco può non comprendere tutti i bandi esistenti. Le scadenze possono essere cambiate dall’ultima consultazione. Controlla le informazioni ufficiali prima di presentare domanda.",
    empty:
      "Al momento non abbiamo scadenze con una data di chiusura documentata da mostrare. Possono esserci bandi senza data di chiusura pubblicata, o altri che non abbiamo trovato.",
  },
  pt: {
    title: "Prazos de apoios e concursos",
    open: "Concursos abertos na data da consulta",
    upcoming: "Prazos anunciados na data da consulta",
    lastDay: "Último dia para se candidatar: {date}",
    between: "Candidaturas de {from} a {to}",
    checked: "Informação consultada em {date}",
    official: "Ver o aviso oficial",
    notice:
      "Esta lista pode não incluir todos os concursos existentes. Os prazos podem ter mudado desde a última consulta. Confirme a informação oficial antes de apresentar a candidatura.",
    empty:
      "De momento não temos prazos com data de encerramento documentada para mostrar. Pode haver concursos sem data de encerramento publicada, ou outros que não encontrámos.",
  },
  nl: {
    title: "Termijnen van steun en openstellingen",
    open: "Openstellingen die open waren op de controledatum",
    upcoming: "Termijnen die op de controledatum waren aangekondigd",
    lastDay: "Laatste dag om aan te vragen: {date}",
    between: "Aanvragen van {from} tot en met {to}",
    checked: "Informatie gecontroleerd op {date}",
    official: "Bekijk de officiële openstelling",
    notice:
      "Deze lijst bevat mogelijk niet alle bestaande openstellingen. Termijnen kunnen sinds de laatste controle zijn gewijzigd. Controleer de officiële informatie voordat u aanvraagt.",
    empty:
      "Wij hebben op dit moment geen aanvraagtermijnen met een gedocumenteerde einddatum om te tonen. Er kunnen openstellingen zonder gepubliceerde einddatum zijn, of andere die wij niet hebben gevonden.",
  },
  ro: {
    title: "Termene pentru sprijin și apeluri",
    open: "Apeluri deschise la data consultării",
    upcoming: "Termene anunțate la data consultării",
    lastDay: "Ultima zi pentru depunerea cererii: {date}",
    between: "Cereri de la {from} până la {to}",
    checked: "Informații consultate la {date}",
    official: "Vezi apelul oficial",
    notice:
      "Această listă poate să nu cuprindă toate apelurile existente. Termenele se pot fi schimbat de la ultima consultare. Verificați informațiile oficiale înainte de a depune cererea.",
    empty:
      "În prezent nu avem termene cu dată de închidere documentată de afișat. Pot exista apeluri fără dată de închidere publicată sau altele pe care nu le-am găsit.",
  },
  el: {
    title: "Προθεσμίες ενισχύσεων και προσκλήσεων",
    open: "Προσκλήσεις ανοιχτές κατά την ημερομηνία ελέγχου",
    upcoming: "Προθεσμίες που είχαν ανακοινωθεί κατά την ημερομηνία ελέγχου",
    lastDay: "Τελευταία ημέρα υποβολής αίτησης: {date}",
    between: "Αιτήσεις από {from} έως {to}",
    checked: "Πληροφορίες που ελέγχθηκαν στις {date}",
    official: "Δείτε την επίσημη πρόσκληση",
    notice:
      "Ο κατάλογος μπορεί να μην περιλαμβάνει όλες τις προσκλήσεις. Οι προθεσμίες μπορεί να έχουν αλλάξει από τον τελευταίο έλεγχο. Ελέγξτε τις επίσημες πληροφορίες πριν υποβάλετε αίτηση.",
    empty:
      "Αυτή τη στιγμή δεν έχουμε προθεσμίες με τεκμηριωμένη ημερομηνία λήξης για να δείξουμε. Μπορεί να υπάρχουν προσκλήσεις χωρίς δημοσιευμένη ημερομηνία λήξης ή άλλες που δεν έχουμε βρει.",
  },
  pl: {
    title: "Terminy dotacji i naborów",
    open: "Nabory otwarte w dniu sprawdzenia",
    upcoming: "Terminy zapowiedziane w dniu sprawdzenia",
    lastDay: "Ostatni dzień składania wniosków: {date}",
    between: "Wnioski od {from} do {to}",
    checked: "Informacje sprawdzone {date}",
    official: "Zobacz oficjalne ogłoszenie",
    notice:
      "Ta lista może nie obejmować wszystkich istniejących naborów. Terminy mogły się zmienić od ostatniego sprawdzenia. Przed złożeniem wniosku sprawdź informacje urzędowe.",
    empty:
      "Obecnie nie mamy do pokazania terminów z udokumentowaną datą zamknięcia. Mogą istnieć nabory bez opublikowanej daty zamknięcia lub inne, których nie znaleźliśmy.",
  },
  hu: {
    title: "Támogatások és felhívások határidői",
    open: "Az ellenőrzés napján nyitott felhívások",
    upcoming: "Az ellenőrzés napján meghirdetett határidők",
    lastDay: "A kérelem beadásának utolsó napja: {date}",
    between: "Kérelmek: {from} – {to}",
    checked: "Az adatok ellenőrzésének napja: {date}",
    official: "A hivatalos felhívás megtekintése",
    notice:
      "Ez a lista nem feltétlenül tartalmaz minden létező felhívást. A határidők az utolsó ellenőrzés óta változhattak. Benyújtás előtt ellenőrizze a hivatalos tájékoztatást.",
    empty:
      "Jelenleg nincs dokumentált zárónappal rendelkező, megjeleníthető határidőnk. Lehetnek közzétett zárónap nélküli vagy általunk meg nem talált felhívások.",
  },
  hr: {
    title: "Rokovi za potpore i pozive",
    open: "Pozivi otvoreni na dan provjere",
    upcoming: "Rokovi najavljeni na dan provjere",
    lastDay: "Posljednji dan za prijavu: {date}",
    between: "Prijave od {from} do {to}",
    checked: "Podaci provjereni {date}",
    official: "Pogledajte službeni poziv",
    notice:
      "Ovaj popis možda ne sadrži sve postojeće pozive. Rokovi su se mogli promijeniti od posljednje provjere. Prije prijave provjerite službene informacije.",
    empty:
      "Trenutačno nemamo rokova s dokumentiranim datumom zatvaranja za prikaz. Moguće je da postoje pozivi bez objavljenog datuma zatvaranja ili drugi koje nismo pronašli.",
  },
  et: {
    title: "Toetuste ja taotlusvoorude tähtajad",
    open: "Kontrollimise päeval avatud voorud",
    upcoming: "Kontrollimise päeval välja kuulutatud tähtajad",
    lastDay: "Taotlemise viimane päev: {date}",
    between: "Taotlused {from} kuni {to}",
    checked: "Teave kontrollitud {date}",
    official: "Vaata ametlikku teadet",
    notice:
      "Selles loendis ei pruugi olla kõik olemasolevad voorud. Tähtajad võivad olla pärast viimast kontrolli muutunud. Enne taotlemist kontrollige ametlikku teavet.",
    empty:
      "Praegu ei ole meil näidata tähtaegu, mille lõppkuupäev on dokumenteeritud. Võib olla voore, mille lõppkuupäeva pole avaldatud, või teisi, mida me pole leidnud.",
  },
  fi: {
    title: "Tukien ja hakujen määräajat",
    open: "Tarkistuspäivänä avoinna olleet haut",
    upcoming: "Tarkistuspäivänä ilmoitetut määräajat",
    lastDay: "Viimeinen hakupäivä: {date}",
    between: "Hakemukset {from} – {to}",
    checked: "Tiedot tarkistettu {date}",
    official: "Katso virallinen hakuilmoitus",
    notice:
      "Luettelossa ei välttämättä ole kaikkia olemassa olevia hakuja. Määräajat ovat voineet muuttua viimeisimmän tarkistuksen jälkeen. Tarkista viralliset tiedot ennen hakemista.",
    empty:
      "Tällä hetkellä näytettävänä ei ole määräaikoja, joiden päättymispäivä on dokumentoitu. Voi olla hakuja ilman julkaistua päättymispäivää tai muita, joita emme ole löytäneet.",
  },
  da: {
    title: "Frister for støtte og ansøgningsrunder",
    open: "Runder, der var åbne på kontroldatoen",
    upcoming: "Frister, der var annonceret på kontroldatoen",
    lastDay: "Sidste dag for ansøgning: {date}",
    between: "Ansøgninger fra {from} til {to}",
    checked: "Oplysninger kontrolleret {date}",
    official: "Se det officielle opslag",
    notice:
      "Listen indeholder måske ikke alle eksisterende runder. Fristerne kan være ændret siden sidste kontrol. Tjek de officielle oplysninger, før du søger.",
    empty:
      "Vi har lige nu ingen frister med dokumenteret slutdato at vise. Der kan være runder uden offentliggjort slutdato eller andre, som vi ikke har fundet.",
  },
  lv: {
    title: "Atbalsta un uzsaukumu termiņi",
    open: "Pārbaudes dienā atvērtie uzsaukumi",
    upcoming: "Pārbaudes dienā izsludinātie termiņi",
    lastDay: "Pēdējā pieteikšanās diena: {date}",
    between: "Pieteikumi no {from} līdz {to}",
    checked: "Informācija pārbaudīta {date}",
    official: "Skatīt oficiālo paziņojumu",
    notice:
      "Šajā sarakstā var nebūt visi esošie uzsaukumi. Kopš pēdējās pārbaudes termiņi var būt mainījušies. Pirms pieteikšanās pārbaudiet oficiālo informāciju.",
    empty:
      "Pašlaik mums nav parādāmu termiņu ar dokumentētu beigu datumu. Var būt uzsaukumi bez publicēta beigu datuma vai citi, ko neesam atraduši.",
  },
  sv: {
    title: "Sista dagar för stöd och utlysningar",
    open: "Utlysningar som var öppna kontrolldagen",
    upcoming: "Ansökningstider som var aviserade kontrolldagen",
    lastDay: "Sista dag att ansöka: {date}",
    between: "Ansökningar från {from} till {to}",
    checked: "Uppgifterna kontrollerade {date}",
    official: "Se den officiella utlysningen",
    notice:
      "Listan innehåller kanske inte alla utlysningar som finns. Tiderna kan ha ändrats sedan senaste kontrollen. Kontrollera den officiella informationen innan du ansöker.",
    empty:
      "Vi har just nu inga ansökningstider med dokumenterat slutdatum att visa. Det kan finnas utlysningar utan publicerat slutdatum eller andra som vi inte har hittat.",
  },
  cs: {
    title: "Termíny podpor a výzev",
    open: "Výzvy otevřené v den ověření",
    upcoming: "Termíny ohlášené v den ověření",
    lastDay: "Poslední den pro podání žádosti: {date}",
    between: "Žádosti od {from} do {to}",
    checked: "Informace ověřeny {date}",
    official: "Zobrazit oficiální výzvu",
    notice:
      "Tento seznam nemusí obsahovat všechny existující výzvy. Termíny se od posledního ověření mohly změnit. Před podáním žádosti si ověřte úřední informace.",
    empty:
      "V tuto chvíli nemáme k zobrazení termíny s doloženým datem uzávěrky. Mohou existovat výzvy bez zveřejněné uzávěrky nebo jiné, které jsme nenašli.",
  },
  sk: {
    title: "Termíny podpôr a výziev",
    open: "Výzvy otvorené v deň overenia",
    upcoming: "Termíny ohlásené v deň overenia",
    lastDay: "Posledný deň na podanie žiadosti: {date}",
    between: "Žiadosti od {from} do {to}",
    checked: "Informácie overené {date}",
    official: "Zobraziť oficiálnu výzvu",
    notice:
      "Tento zoznam nemusí obsahovať všetky existujúce výzvy. Termíny sa od posledného overenia mohli zmeniť. Pred podaním žiadosti si overte úradné informácie.",
    empty:
      "Momentálne nemáme na zobrazenie termíny so zdokumentovaným dátumom uzávierky. Môžu existovať výzvy bez zverejnenej uzávierky alebo iné, ktoré sme nenašli.",
  },
  lt: {
    title: "Paramos ir kvietimų terminai",
    open: "Tikrinimo dieną atviri kvietimai",
    upcoming: "Tikrinimo dieną paskelbti terminai",
    lastDay: "Paskutinė paraiškų teikimo diena: {date}",
    between: "Paraiškos nuo {from} iki {to}",
    checked: "Informacija patikrinta {date}",
    official: "Žiūrėti oficialų kvietimą",
    notice:
      "Šiame sąraše gali būti ne visi esami kvietimai. Nuo paskutinio patikrinimo terminai galėjo pasikeisti. Prieš teikdami paraišką patikrinkite oficialią informaciją.",
    empty:
      "Šiuo metu neturime rodytinų terminų su dokumentuota pabaigos data. Gali būti kvietimų be paskelbtos pabaigos datos arba kitų, kurių neradome.",
  },
  sl: {
    title: "Roki za podpore in razpise",
    open: "Razpisi, odprti na dan preverjanja",
    upcoming: "Roki, napovedani na dan preverjanja",
    lastDay: "Zadnji dan za oddajo vloge: {date}",
    between: "Vloge od {from} do {to}",
    checked: "Informacije preverjene {date}",
    official: "Oglejte si uradni razpis",
    notice:
      "Na tem seznamu morda niso vsi obstoječi razpisi. Roki so se od zadnjega preverjanja lahko spremenili. Pred oddajo vloge preverite uradne informacije.",
    empty:
      "Trenutno nimamo rokov z dokumentiranim datumom zaključka. Morda obstajajo razpisi brez objavljenega datuma zaključka ali drugi, ki jih nismo našli.",
  },
  bg: {
    title: "Срокове за помощи и приеми",
    open: "Приеми, отворени в деня на проверката",
    upcoming: "Срокове, обявени към деня на проверката",
    lastDay: "Последен ден за кандидатстване: {date}",
    between: "Кандидатстване от {from} до {to}",
    checked: "Информацията е проверена на {date}",
    official: "Вижте официалната покана",
    notice:
      "Този списък може да не включва всички съществуващи приеми. Сроковете може да са се променили след последната проверка. Проверете официалната информация, преди да кандидатствате.",
    empty:
      "В момента нямаме срокове с документирана крайна дата, които да покажем. Може да има приеми без публикувана крайна дата или други, които не сме открили.",
  },
};
