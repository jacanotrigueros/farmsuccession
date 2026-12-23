/** The same founder-approved facts in each supported language; locale variants use their primary language. */
import type { Language } from "./language.ts";

type FounderStory = {
  link: string;
  personalTitle: string;
  title: string;
  originTitle: string;
  freeTitle: string;
  costsTitle: string;
  personal: readonly string[];
  paragraphs: readonly string[];
  origin: readonly string[];
  free: readonly string[];
  costs: readonly string[];
};

export const founderStory = {
  en: {
    link: "Why FarmSuccession exists",
    personalTitle: "The person behind the project",
    title: "Why farm succession matters",
    originTitle: "How the idea changed",
    freeTitle: "Why access is free",
    personal: [
      "I am José Antonio Cano Trigueros, a software developer. My professional work is in technology, including an environment that connects farmers’ products with consumers. FarmSuccession is a personal project.",
      "Outside work, I tend fruit trees on a small plot and try to encourage biodiversity, for example with insect shelters. I am not a professional farmer: this experience brings me closer to some aspects of the countryside, but it is very different from running a farm.",
    ],
    paragraphs: [
      "I care about whether new generations have a realistic opportunity to produce food and continue farming. Access to land is part of that path, alongside finance, training and advice. When a farm has no successor, its future and the knowledge built up around it concern me.",
      "I want farming to be a viable choice that also allows people to care for their surroundings and improve their practices. That concern led me to investigate farm succession and gave this project its name. A directory cannot resolve those difficulties, but it can make existing support easier to find.",
    ],
    origin: [
      "The initial idea was commercial: I explored a platform or land bank connecting farm owners with people interested in taking over. Research revealed specialist intermediaries already working in this field, and human, legal and economic difficulties that are not resolved simply by introducing two people.",
      "It also revealed useful resources scattered across European administrations, associations and other organisations. Rather than reproduce their work, I chose to organise descriptions and links so people could find those providers. That became FarmSuccession, an independent documentary directory. It does not broker transfers, process applications or replace official sources or specialist advice.",
      "I have since applied the same method to professional fishing and to aquaculture in a sister directory, FisheriesSuccession.",
    ],
    costsTitle: "What it costs to maintain",
    costs: [
      "The expensive part of this directory is not the website but the data: discovering each resource, checking it against its source and, where its terms require it, obtaining permission before publishing it. Without that permission, it is not published.",
      "The directory has more than 700 records from at least 12 countries, supported by more than a thousand sources and thousands of verbatim quotes.",
      "Once that work is done, the infrastructure is simple: a static website generated from the data and hosted on GitHub Pages, at no cost while the repository is public. The farmsuccession.eu domain and its DNS are with OVH, and renewing the domain is a recurring expense.",
      "Publishing is a manual decision. What still takes time is checking that sources have not changed or disappeared and adding new resources, always by the same criterion: they help someone start, continue or transfer a farm. I paid for the OVH contact mailbox once. There’s no further charge for it as long as I keep the domain. I use Formspree’s free tier for the report form and GoatCounter’s free tier to count pageviews.",
    ],
    free: [
      "Building and maintaining the directory also has professional value for me. It is a real public portfolio where I can apply and demonstrate software skills, experiment, learn and show initiative. In my own career, I have found that a willingness to learn and take initiative is valued. This project gives that effort a practical purpose.",
      "Free access does not mean there are no costs: I put in unpaid personal time. I use some paid tools, including AI, to make better use of my spare time. Some subscriptions are optional or shared with other projects; I do not intend to keep all of them indefinitely. The published static site can keep working without those development subscriptions. I use software and AI tools to assist research and maintenance. Their output is not evidence by itself and does not replace original sources, human review or specialist judgement.",
      "The personal and professional value I get from the project allows me to offer the directory free of charge, and it will stay free. Giving permission to publish never costs an organisation anything. Future maintenance is not guaranteed.",
    ],
  },
  es: {
    link: "Por qué existe FarmSuccession",
    personalTitle: "Quién está detrás",
    title: "Por qué importa el relevo generacional",
    originTitle: "Cómo cambió la idea",
    freeTitle: "Por qué el acceso es gratuito",
    personal: [
      "Soy José Antonio Cano Trigueros, informático y desarrollador de software. Trabajo profesionalmente en tecnología, también en un entorno que conecta los productos de los agricultores con los consumidores. FarmSuccession es un proyecto personal.",
      "Fuera del trabajo cuido árboles frutales en una pequeña parcela e intento favorecer la biodiversidad, por ejemplo con refugios para insectos. No soy agricultor profesional: esta experiencia me acerca a algunos aspectos del campo, pero es muy distinta de gestionar una explotación.",
    ],
    paragraphs: [
      "Me preocupa que las nuevas generaciones tengan oportunidades reales para producir alimentos y continuar la actividad agraria. Acceder a la tierra es parte de ese camino, junto con la financiación, la formación y el asesoramiento. Cuando una explotación no encuentra relevo, me preocupan su futuro y los conocimientos acumulados a su alrededor.",
      "Quiero que dedicarse al campo sea una opción viable que también permita cuidar el entorno y mejorar las prácticas. Esa inquietud me llevó a investigar el relevo generacional y dio nombre al proyecto. Un directorio no puede resolver esas dificultades, pero sí facilitar que se encuentren los apoyos existentes.",
    ],
    origin: [
      "La idea inicial era comercial: exploré una plataforma o banco de tierras que conectara a titulares de explotaciones con personas interesadas en continuarlas. La investigación mostró intermediarios especializados que ya trabajaban en este ámbito y dificultades humanas, jurídicas y económicas que no se resuelven simplemente poniendo en contacto a dos personas.",
      "También encontré recursos útiles dispersos entre administraciones, asociaciones y otras organizaciones europeas. En lugar de reproducir su trabajo, decidí organizar descripciones y enlaces para facilitar que se encontrara a quienes prestan esos servicios. Así nació FarmSuccession, un directorio documental independiente. No intermedia en transmisiones, no tramita solicitudes ni sustituye a las fuentes oficiales o al asesoramiento especializado.",
      "Desde entonces he aplicado el mismo método a la pesca profesional y a la acuicultura en un directorio hermano, FisheriesSuccession.",
    ],
    costsTitle: "Qué cuesta mantenerlo",
    costs: [
      "Lo caro de este directorio no es la web, sino el dato: descubrir cada recurso, comprobarlo en su fuente y, cuando sus condiciones lo exigen, obtener autorización antes de publicarlo. Si no la tengo, no se publica.",
      "El directorio supera las 700 fichas de al menos 12 países, apoyadas en más de mil fuentes y miles de citas textuales.",
      "Hecho ese trabajo, la infraestructura es sencilla: una web estática generada a partir de los datos y alojada en GitHub Pages, sin coste mientras el repositorio sea público. El dominio farmsuccession.eu y su DNS están en OVH, y la renovación del dominio es un gasto recurrente.",
      "Publicar es una decisión manual. Lo que sigue exigiendo tiempo es revisar que las fuentes no hayan cambiado o desaparecido e incorporar recursos nuevos, siempre con el mismo criterio: que ayuden a empezar, continuar o traspasar una explotación. Pagué una sola vez por el buzón de contacto en OVH. No hay más cargos por el buzón mientras mantenga el dominio. Uso el plan gratuito de Formspree para el formulario de avisos y el de GoatCounter para contar las páginas vistas.",
    ],
    free: [
      "Crear y mantener el directorio también tiene valor profesional para mí. Es un portfolio público y real donde puedo aplicar y demostrar conocimientos de software, experimentar, aprender y mostrar iniciativa. A lo largo de mi carrera he comprobado personalmente que las ganas de aprender y la iniciativa se valoran. Este proyecto da una utilidad concreta a ese esfuerzo.",
      "La gratuidad no significa ausencia de costes: dedico horas de trabajo personal no remunerado. Utilizo algunas herramientas de pago, incluida inteligencia artificial, para aprovechar mejor mi tiempo libre. Algunas suscripciones son opcionales o compartidas con otros proyectos; no pretendo mantenerlas todas indefinidamente. La web estática publicada puede seguir funcionando sin esas suscripciones de desarrollo. Utilizo software e inteligencia artificial para apoyar la investigación y el mantenimiento. Sus resultados no son evidencia por sí solos ni sustituyen a las fuentes originales, la revisión humana o el criterio especializado.",
      "El valor personal y profesional que obtengo del proyecto me permite ofrecer gratuitamente el directorio, y seguirá siendo gratuito. Dar permiso para publicar nunca cuesta nada a una organización. El mantenimiento futuro no está garantizado.",
    ],
  },
  fr: {
    link: "Pourquoi FarmSuccession existe",
    personalTitle: "Qui porte ce projet",
    title: "Pourquoi la transmission compte",
    originTitle: "Comment l’idée a évolué",
    freeTitle: "Pourquoi l’accès est gratuit",
    personal: [
      "Je m’appelle José Antonio Cano Trigueros et je suis développeur logiciel. Je travaille dans la technologie, notamment dans un environnement qui rapproche les produits des agriculteurs des consommateurs. FarmSuccession est un projet personnel.",
      "En dehors du travail, je m’occupe d’arbres fruitiers sur une petite parcelle et j’essaie d’y favoriser la biodiversité, par exemple avec des abris pour insectes. Je ne suis pas agriculteur professionnel. Cette expérience me rapproche de certains aspects de la vie rurale, mais elle est très différente de la gestion d’une exploitation.",
    ],
    paragraphs: [
      "Je souhaite que les nouvelles générations aient de réelles possibilités de produire notre alimentation et de poursuivre l’activité agricole. L’accès au foncier fait partie de ce parcours, tout comme le financement, la formation et le conseil. Lorsqu’une exploitation ne trouve pas de repreneur, son avenir et les savoirs qui s’y sont construits me préoccupent.",
      "Je souhaite que l’agriculture soit un choix viable, permettant aussi de prendre soin de l’environnement et d’améliorer les pratiques. Cette préoccupation m’a conduit à étudier la transmission et a donné son nom au projet. Un annuaire ne peut pas résoudre ces difficultés, mais il peut faciliter la découverte des soutiens existants.",
    ],
    origin: [
      "L’idée de départ était commerciale. J’ai exploré une plateforme ou une banque de terres qui mettrait en relation des propriétaires d’exploitations et des personnes souhaitant reprendre l’activité. J’ai découvert des intermédiaires spécialisés déjà présents, ainsi que des difficultés humaines, juridiques et économiques qu’une simple mise en relation ne résout pas.",
      "J’ai également trouvé des ressources utiles dispersées entre administrations, associations et autres organismes européens. Plutôt que de reproduire leur travail, j’ai choisi d’organiser des descriptions et des liens pour aider à trouver ces prestataires. C’est ainsi qu’est né FarmSuccession, un annuaire documentaire indépendant. Il n’intervient pas dans les transmissions, ne traite pas de demandes et ne remplace ni les sources officielles ni les conseils spécialisés.",
      "J’ai ensuite appliqué la même méthode à la pêche professionnelle et à l’aquaculture dans un annuaire jumeau, FisheriesSuccession.",
    ],
    costsTitle: "Ce que coûte sa maintenance",
    costs: [
      "La partie coûteuse de cet annuaire n’est pas le site, mais la donnée : découvrir chaque ressource, la vérifier à la source et, lorsque ses conditions l’exigent, obtenir une autorisation avant de la publier. Sans cette autorisation, elle n’est pas publiée.",
      "L’annuaire compte plus de 700 fiches d’au moins 12 pays, appuyées sur plus d’un millier de sources et des milliers de citations textuelles.",
      "Une fois ce travail fait, l’infrastructure est simple : un site statique généré à partir des données et hébergé sur GitHub Pages, sans frais tant que le dépôt est public. Le domaine farmsuccession.eu et son DNS sont chez OVH, et le renouvellement du domaine est une dépense récurrente.",
      "La publication est une décision manuelle. Ce qui demande encore du temps, c’est de vérifier que les sources n’ont ni changé ni disparu et d’ajouter de nouvelles ressources, toujours selon le même critère : aider à commencer, poursuivre ou transmettre une exploitation. J’ai payé une seule fois la boîte mail de contact chez OVH. Il n’y a pas de frais supplémentaires pour cette boîte tant que je conserve le nom de domaine. J’utilise l’offre gratuite de Formspree pour le formulaire de signalement et celle de GoatCounter pour compter les pages vues.",
    ],
    free: [
      "Créer et maintenir cet annuaire a aussi une valeur professionnelle pour moi. C’est un portfolio public et concret où je peux appliquer et montrer mes compétences en développement, expérimenter, apprendre et faire preuve d’initiative. Dans mon parcours, j’ai personnellement constaté que l’envie d’apprendre et l’initiative étaient appréciées. Ce projet donne une utilité concrète à cet effort.",
      "La gratuité ne signifie pas l’absence de coûts : j’y consacre du temps personnel non rémunéré. J’utilise certains outils payants, dont l’IA, pour mieux employer mon temps libre. Certains abonnements sont facultatifs ou partagés avec d’autres projets et je ne compte pas tous les conserver indéfiniment. Le site statique publié peut continuer à fonctionner sans ces abonnements de développement. J’utilise des logiciels et l’IA pour soutenir la recherche et la maintenance. Leurs résultats ne constituent pas des preuves à eux seuls et ne remplacent ni les sources originales, ni la relecture humaine, ni le jugement spécialisé.",
      "Ce que le projet m’apporte sur les plans personnel et professionnel me permet de proposer l’annuaire gratuitement. Il restera gratuit. Autoriser la publication ne coûte jamais rien à un organisme. La maintenance future n’est pas garantie.",
    ],
  },
  de: {
    link: "Warum es FarmSuccession gibt",
    personalTitle: "Wer hinter dem Projekt steht",
    title: "Warum Hofnachfolge wichtig ist",
    originTitle: "Wie sich die Idee verändert hat",
    freeTitle: "Warum der Zugang kostenlos ist",
    personal: [
      "Ich bin José Antonio Cano Trigueros und arbeite als Softwareentwickler. Beruflich bin ich in der Technologie tätig, auch in einem Umfeld, das landwirtschaftliche Erzeugnisse mit Verbrauchern zusammenbringt. FarmSuccession ist mein persönliches Projekt.",
      "Privat pflege ich Obstbäume auf einem kleinen Grundstück und versuche, die Artenvielfalt zu fördern, etwa mit Insektenunterkünften. Ich bin kein professioneller Landwirt. Diese Erfahrung bringt mir einige Aspekte des Landlebens näher, ist aber etwas ganz anderes als die Bewirtschaftung eines Hofes.",
    ],
    paragraphs: [
      "Mir ist wichtig, dass neue Generationen eine realistische Chance haben, Lebensmittel zu erzeugen und landwirtschaftliche Betriebe weiterzuführen. Dazu gehören der Zugang zu Land ebenso wie Finanzierung, Ausbildung und Beratung. Wenn ein Hof keine Nachfolge findet, beschäftigen mich seine Zukunft und das dort gewachsene Wissen.",
      "Landwirtschaft soll eine wirtschaftlich tragfähige Perspektive bieten, die auch Raum lässt, die Umwelt zu schützen und Arbeitsweisen zu verbessern. Dieses Anliegen führte mich zur Recherche über Hofnachfolge und gab dem Projekt seinen Namen. Ein Verzeichnis kann diese Schwierigkeiten nicht lösen, aber vorhandene Unterstützung leichter auffindbar machen.",
    ],
    origin: [
      "Die ursprüngliche Idee war kommerziell. Ich untersuchte eine Plattform oder Bodenbörse, die Hofeigentümer mit Menschen zusammenbringen sollte, die den Betrieb weiterführen möchten. Dabei fand ich bereits tätige Fachvermittler und erkannte menschliche, rechtliche und wirtschaftliche Schwierigkeiten, die ein bloßer Kontakt zwischen zwei Personen nicht löst.",
      "Zugleich fand ich hilfreiche Angebote verstreut bei europäischen Behörden, Verbänden und anderen Organisationen. Statt deren Arbeit nachzubilden, entschied ich mich, Beschreibungen und Links zu ordnen, damit Menschen diese Anbieter finden. Daraus entstand FarmSuccession als unabhängiges dokumentarisches Verzeichnis. Es vermittelt keine Hofübergaben, bearbeitet keine Anträge und ersetzt weder amtliche Quellen noch Fachberatung.",
      "Inzwischen habe ich dieselbe Methode im verwandten Verzeichnis FisheriesSuccession auf die Berufsfischerei und die Aquakultur angewendet.",
    ],
    costsTitle: "Was die Pflege kostet",
    costs: [
      "Teuer an diesem Verzeichnis ist nicht die Website, sondern die Daten: jedes Angebot finden, an der Quelle prüfen und, wo deren Bedingungen es verlangen, vor der Veröffentlichung eine Genehmigung einholen. Ohne diese Genehmigung wird nichts veröffentlicht.",
      "Das Verzeichnis umfasst mehr als 700 Einträge aus mindestens 12 Ländern, belegt durch mehr als tausend Quellen und Tausende wörtliche Zitate.",
      "Ist diese Arbeit getan, ist die Infrastruktur einfach: eine aus den Daten erzeugte statische Website auf GitHub Pages, kostenlos, solange das Repository öffentlich ist. Die Domain farmsuccession.eu und ihr DNS liegen bei OVH; die Verlängerung der Domain ist eine wiederkehrende Ausgabe.",
      "Die Veröffentlichung erfolgt durch eine manuelle Entscheidung. Zeit kostet weiterhin, zu prüfen, ob sich Quellen geändert haben oder verschwunden sind, und neue Angebote aufzunehmen, immer nach demselben Kriterium: Sie helfen, einen Betrieb zu beginnen, fortzuführen oder zu übergeben. Das Kontaktpostfach bei OVH habe ich einmalig bezahlt. Solange ich die Domain behalte, fallen für das Postfach keine weiteren Gebühren an. Für das Meldeformular nutze ich den kostenlosen Tarif von Formspree und für die Zählung der Seitenaufrufe den von GoatCounter.",
    ],
    free: [
      "Das Verzeichnis aufzubauen und zu pflegen hat für mich auch beruflichen Wert. Es ist ein reales, öffentliches Portfolio, an dem ich Softwarekenntnisse anwenden und zeigen, Neues ausprobieren, lernen und Eigeninitiative beweisen kann. In meinem Berufsleben habe ich persönlich erlebt, dass Lernbereitschaft und Initiative geschätzt werden. Dieses Projekt gibt dem Aufwand einen praktischen Nutzen.",
      "Kostenloser Zugang bedeutet nicht, dass keine Kosten entstehen: Ich investiere unbezahlte persönliche Arbeitszeit. Ich nutze auch kostenpflichtige Werkzeuge, darunter KI, um meine Freizeit besser einzusetzen. Manche Abonnements sind optional oder werden für mehrere Projekte genutzt; ich möchte sie nicht alle dauerhaft behalten. Die veröffentlichte statische Website kann ohne diese Entwicklungsabonnements weiterlaufen. Ich nutze Software und KI zur Unterstützung von Recherche und Pflege. Ihre Ergebnisse sind für sich genommen keine Belege und ersetzen weder Originalquellen noch menschliche Durchsicht oder fachliches Urteil.",
      "Der persönliche und berufliche Nutzen, den ich aus dem Projekt ziehe, ermöglicht es mir, das Verzeichnis kostenlos anzubieten. Es bleibt kostenlos. Wenn eine Organisation die Veröffentlichung erlaubt, entstehen ihr dadurch keine Kosten. Die künftige Pflege ist nicht garantiert.",
    ],
  },
  it: {
    link: "Perché esiste FarmSuccession",
    personalTitle: "Chi c’è dietro al progetto",
    title: "Perché conta il ricambio generazionale",
    originTitle: "Come è cambiata l’idea",
    freeTitle: "Perché l’accesso è gratuito",
    personal: [
      "Sono José Antonio Cano Trigueros, sviluppatore software. Lavoro professionalmente nella tecnologia, anche in un contesto che avvicina i prodotti degli agricoltori ai consumatori. FarmSuccession è un progetto personale.",
      "Nel tempo libero curo alberi da frutto su un piccolo terreno e cerco di favorire la biodiversità, per esempio con rifugi per insetti. Non sono un agricoltore professionista. Questa esperienza mi avvicina ad alcuni aspetti della campagna, ma è molto diversa dalla gestione di un’azienda agricola.",
    ],
    paragraphs: [
      "Mi sta a cuore che le nuove generazioni abbiano opportunità concrete di produrre alimenti e continuare l’attività agricola. L’accesso alla terra fa parte di questo percorso, insieme a finanziamenti, formazione e consulenza. Quando un’azienda non trova un successore, mi preoccupano il suo futuro e le conoscenze che vi si sono accumulate.",
      "Vorrei che l’agricoltura fosse una scelta economicamente sostenibile, che permetta anche di prendersi cura dell’ambiente e migliorare le pratiche. Questo interesse mi ha portato a studiare il ricambio generazionale e ha dato il nome al progetto. Un repertorio non può risolvere queste difficoltà, ma può rendere più facile trovare il sostegno già disponibile.",
    ],
    origin: [
      "L’idea iniziale era commerciale. Ho esplorato una piattaforma o banca della terra che mettesse in contatto titolari di aziende e persone interessate a proseguirne l’attività. Ho trovato intermediari specializzati già attivi e difficoltà umane, giuridiche ed economiche che non si risolvono semplicemente presentando due persone.",
      "Ho anche trovato risorse utili sparse tra amministrazioni, associazioni e altre organizzazioni europee. Anziché riprodurre il loro lavoro, ho scelto di organizzare descrizioni e collegamenti per aiutare a trovare chi offre quei servizi. È nato così FarmSuccession, un repertorio documentale indipendente. Non media trasferimenti, non gestisce domande e non sostituisce le fonti ufficiali o la consulenza specialistica.",
      "In seguito ho applicato lo stesso metodo alla pesca professionale e all’acquacoltura in un repertorio gemello, FisheriesSuccession.",
    ],
    costsTitle: "Quanto costa mantenerlo",
    costs: [
      "La parte costosa di questo repertorio non è il sito, ma il dato: scoprire ogni risorsa, verificarla alla fonte e, quando le sue condizioni lo richiedono, ottenere un’autorizzazione prima di pubblicarla. Senza autorizzazione, non viene pubblicata.",
      "Il repertorio supera le 700 schede di almeno 12 paesi, basate su oltre mille fonti e migliaia di citazioni testuali.",
      "Fatto questo lavoro, l’infrastruttura è semplice: un sito statico generato dai dati e ospitato su GitHub Pages, senza costi finché il repository è pubblico. Il dominio farmsuccession.eu e il suo DNS sono presso OVH, e il rinnovo del dominio è una spesa ricorrente.",
      "La pubblicazione è una decisione manuale. Ciò che richiede ancora tempo è controllare che le fonti non siano cambiate o scomparse e aggiungere nuove risorse, sempre con lo stesso criterio: che aiutino ad avviare, continuare o trasferire un’azienda agricola. Ho pagato una sola volta la casella di posta di contatto presso OVH. Non ci sono altri costi per la casella finché mantengo il dominio. Uso il piano gratuito di Formspree per il modulo di segnalazione e quello di GoatCounter per contare le visualizzazioni delle pagine.",
    ],
    free: [
      "Creare e mantenere il repertorio ha anche un valore professionale per me. È un portfolio pubblico e concreto in cui posso applicare e dimostrare competenze software, sperimentare, imparare e mostrare iniziativa. Nella mia carriera ho constatato personalmente che la voglia di imparare e l’iniziativa sono apprezzate. Questo progetto dà uno scopo pratico a quell’impegno.",
      "La gratuità non significa assenza di costi: vi dedico ore di lavoro personale non retribuito. Uso anche strumenti a pagamento, compresa l’IA, per impiegare meglio il tempo libero. Alcuni abbonamenti sono facoltativi o condivisi con altri progetti; non intendo mantenerli tutti indefinitamente. Il sito statico pubblicato può continuare a funzionare senza quegli abbonamenti di sviluppo. Uso software e IA per supportare la ricerca e la manutenzione. I loro risultati non costituiscono prove da soli e non sostituiscono fonti originali, revisione umana o giudizio specialistico.",
      "Il valore personale e professionale che ricavo dal progetto mi permette di offrire il repertorio gratuitamente. Il repertorio resterà gratuito. Autorizzare la pubblicazione non costa mai nulla a un’organizzazione. La manutenzione futura non è garantita.",
    ],
  },
  pt: {
    link: "Porque existe o FarmSuccession",
    personalTitle: "Quem está por detrás do projeto",
    title: "Porque importa a renovação geracional",
    originTitle: "Como a ideia evoluiu",
    freeTitle: "Porque o acesso é gratuito",
    personal: [
      "Sou José Antonio Cano Trigueros, programador de software. Trabalho profissionalmente em tecnologia, também num contexto que aproxima os produtos dos agricultores dos consumidores. O FarmSuccession é um projeto pessoal.",
      "Fora do trabalho cuido de árvores de fruto num pequeno terreno e procuro favorecer a biodiversidade, por exemplo com abrigos para insetos. Não sou agricultor profissional. Esta experiência aproxima-me de alguns aspetos do campo, mas é muito diferente de gerir uma exploração agrícola.",
    ],
    paragraphs: [
      "Preocupa-me que as novas gerações tenham oportunidades reais de produzir alimentos e dar continuidade à atividade agrícola. O acesso à terra faz parte desse percurso, juntamente com o financiamento, a formação e o aconselhamento. Quando uma exploração não encontra sucessor, preocupam-me o seu futuro e os conhecimentos acumulados à sua volta.",
      "Quero que a agricultura seja uma opção viável, que também permita cuidar do ambiente e melhorar as práticas. Essa preocupação levou-me a investigar a renovação geracional e deu nome ao projeto. Um diretório não resolve estas dificuldades, mas pode facilitar a descoberta dos apoios existentes.",
    ],
    origin: [
      "A ideia inicial era comercial. Explorei uma plataforma ou banco de terras que aproximasse titulares de explorações e pessoas interessadas em continuar a atividade. Encontrei intermediários especializados já ativos e dificuldades humanas, jurídicas e económicas que não se resolvem simplesmente pondo duas pessoas em contacto.",
      "Também encontrei recursos úteis dispersos entre administrações, associações e outras organizações europeias. Em vez de reproduzir o trabalho dessas entidades, decidi organizar descrições e ligações para ajudar a encontrá-las. Assim nasceu o FarmSuccession, um diretório documental independente. Não faz intermediação de transmissões, não trata candidaturas e não substitui fontes oficiais ou aconselhamento especializado.",
      "Entretanto, apliquei o mesmo método à pesca profissional e à aquicultura num diretório irmão, o FisheriesSuccession.",
    ],
    costsTitle: "Quanto custa mantê-lo",
    costs: [
      "A parte cara deste diretório não é o site, mas os dados: descobrir cada recurso, verificá-lo na fonte e, quando as suas condições o exigem, obter autorização antes de o publicar. Sem essa autorização, não é publicado.",
      "O diretório ultrapassa as 700 fichas de pelo menos 12 países, apoiadas em mais de mil fontes e milhares de citações textuais.",
      "Feito esse trabalho, a infraestrutura é simples: um site estático gerado a partir dos dados e alojado no GitHub Pages, sem custos enquanto o repositório for público. O domínio farmsuccession.eu e o respetivo DNS estão na OVH, e a renovação do domínio é uma despesa recorrente.",
      "Publicar é uma decisão manual. O que continua a exigir tempo é verificar que as fontes não mudaram nem desapareceram e acrescentar novos recursos, sempre com o mesmo critério: que ajudem a começar, continuar ou transmitir uma exploração agrícola. Paguei uma única vez pela caixa de correio de contacto na OVH. Não haverá mais encargos pela caixa de correio enquanto eu mantiver o domínio. Uso o plano gratuito da Formspree para o formulário de comunicação de problemas e o da GoatCounter para contar as visualizações de páginas.",
    ],
    free: [
      "Criar e manter o diretório também tem valor profissional para mim. É um portefólio público e real onde posso aplicar e demonstrar conhecimentos de software, experimentar, aprender e mostrar iniciativa. Ao longo da minha carreira constatei pessoalmente que a vontade de aprender e a iniciativa são valorizadas. Este projeto dá uma utilidade concreta a esse esforço.",
      "A gratuitidade não significa ausência de custos: dedico horas de trabalho pessoal não remunerado. Utilizo algumas ferramentas pagas, incluindo IA, para aproveitar melhor o tempo livre. Algumas subscrições são opcionais ou partilhadas com outros projetos; não pretendo mantê-las todas indefinidamente. O site estático publicado pode continuar a funcionar sem essas subscrições de desenvolvimento. Utilizo software e IA para apoiar a pesquisa e a manutenção. Os seus resultados não são provas por si só e não substituem fontes originais, revisão humana ou avaliação especializada.",
      "O valor pessoal e profissional que retiro do projeto permite-me disponibilizar o diretório gratuitamente. O diretório continuará a ser gratuito. Dar autorização para publicar nunca custa nada a uma organização. A manutenção futura não está garantida.",
    ],
  },
  nl: {
    link: "Waarom FarmSuccession bestaat",
    personalTitle: "Wie achter het project staat",
    title: "Waarom bedrijfsopvolging belangrijk is",
    originTitle: "Hoe het idee veranderde",
    freeTitle: "Waarom de toegang gratis is",
    personal: [
      "Ik ben José Antonio Cano Trigueros, softwareontwikkelaar. Ik werk beroepsmatig in de technologie, ook in een omgeving die landbouwproducten dichter bij consumenten brengt. FarmSuccession is een persoonlijk project.",
      "Buiten mijn werk verzorg ik fruitbomen op een klein stuk grond en probeer ik de biodiversiteit te bevorderen, bijvoorbeeld met insectenverblijven. Ik ben geen professionele boer. Deze ervaring brengt mij dichter bij sommige aspecten van het buitenleven, maar is heel anders dan het runnen van een landbouwbedrijf.",
    ],
    paragraphs: [
      "Ik vind het belangrijk dat nieuwe generaties een reële kans krijgen om voedsel te produceren en landbouwbedrijven voort te zetten. Toegang tot grond hoort daarbij, naast financiering, opleiding en advies. Wanneer een bedrijf geen opvolger vindt, houden de toekomst ervan en de opgebouwde kennis mij bezig.",
      "Ik wil dat landbouw een haalbare keuze is die ook ruimte biedt om voor de omgeving te zorgen en werkwijzen te verbeteren. Die betrokkenheid bracht mij ertoe bedrijfsopvolging te onderzoeken en gaf het project zijn naam. Een gids kan deze moeilijkheden niet oplossen, maar wel helpen om bestaande ondersteuning te vinden.",
    ],
    origin: [
      "Het oorspronkelijke idee was commercieel. Ik onderzocht een platform of grondbank om eigenaren van landbouwbedrijven in contact te brengen met mensen die het bedrijf wilden voortzetten. Daarbij vond ik gespecialiseerde bemiddelaars die al actief waren, en menselijke, juridische en economische moeilijkheden die een kennismaking tussen twee mensen niet oplost.",
      "Ik vond ook nuttige informatie, verspreid over Europese overheden, verenigingen en andere organisaties. In plaats van hun werk over te doen, koos ik ervoor beschrijvingen en links te ordenen, zodat mensen deze aanbieders kunnen vinden. Zo ontstond FarmSuccession, een onafhankelijke documentatiegids. De gids bemiddelt niet bij overdrachten, behandelt geen aanvragen en vervangt geen officiële bronnen of deskundig advies.",
      "Inmiddels heb ik dezelfde methode in een verwante gids, FisheriesSuccession, toegepast op de beroepsvisserij en de aquacultuur.",
    ],
    costsTitle: "Wat het onderhoud kost",
    costs: [
      "Het dure deel van deze gids is niet de website maar de data: elke bron vinden, controleren bij de oorsprong en, wanneer de voorwaarden dat vereisen, toestemming krijgen vóór publicatie. Zonder die toestemming wordt er niet gepubliceerd.",
      "De gids telt meer dan 700 vermeldingen uit ten minste 12 landen, onderbouwd met meer dan duizend bronnen en duizenden letterlijke citaten.",
      "Als dat werk gedaan is, is de infrastructuur eenvoudig: een statische website die uit de data wordt opgebouwd en op GitHub Pages staat, zonder kosten zolang de repository openbaar is. Het domein farmsuccession.eu en de DNS ervan staan bij OVH, en de verlenging van het domein is een terugkerende uitgave.",
      "Publiceren is een handmatige beslissing. Wat tijd blijft kosten, is nagaan of bronnen niet veranderd of verdwenen zijn en nieuwe bronnen toevoegen, steeds volgens hetzelfde criterium: ze helpen om een landbouwbedrijf te starten, voort te zetten of over te dragen. Ik heb de contactmailbox bij OVH eenmalig betaald. Zolang ik het domein aanhoud, komen er voor de mailbox geen kosten bij. Ik gebruik het gratis abonnement van Formspree voor het meldformulier en dat van GoatCounter om paginaweergaven te tellen.",
    ],
    free: [
      "De gids bouwen en onderhouden heeft voor mij ook professionele waarde. Het is een echt, openbaar portfolio waarin ik softwarekennis kan toepassen en laten zien, kan experimenteren, leren en initiatief tonen. In mijn loopbaan heb ik zelf ervaren dat leergierigheid en initiatief worden gewaardeerd. Dit project geeft die inspanning een praktisch doel.",
      "Gratis toegang betekent niet dat er geen kosten zijn: ik steek er onbetaalde eigen tijd in. Ik gebruik ook betaalde hulpmiddelen, waaronder AI, om mijn vrije tijd beter te benutten. Sommige abonnementen zijn optioneel of worden voor meerdere projecten gebruikt; ik wil ze niet allemaal onbeperkt aanhouden. De gepubliceerde statische website kan zonder die ontwikkelabonnementen blijven werken. Ik gebruik software en AI om onderzoek en onderhoud te ondersteunen. De resultaten zijn op zichzelf geen bewijs en vervangen geen oorspronkelijke bronnen, menselijke beoordeling of deskundig oordeel.",
      "De persoonlijke en professionele waarde die het project voor mij heeft, stelt me in staat de gids gratis aan te bieden. De gids blijft gratis. Toestemming geven voor publicatie kost een organisatie nooit iets. Toekomstig onderhoud is niet gegarandeerd.",
    ],
  },
  ro: {
    link: "De ce există FarmSuccession",
    personalTitle: "Cine se află în spatele proiectului",
    title: "De ce contează preluarea fermelor",
    originTitle: "Cum s-a schimbat ideea",
    freeTitle: "De ce accesul este gratuit",
    personal: [
      "Sunt José Antonio Cano Trigueros și lucrez ca dezvoltator de software. Activitatea mea în tehnologie include un mediu care leagă produsele agricultorilor de consumatori. FarmSuccession este proiectul meu personal.",
      "În timpul liber îngrijesc pomi fructiferi pe o parcelă mică și încerc să sprijin biodiversitatea, de exemplu cu adăposturi pentru insecte. Nu sunt fermier profesionist. Experiența aceasta mă apropie de anumite aspecte ale vieții la țară, dar este foarte diferită de administrarea unei ferme.",
    ],
    paragraphs: [
      "Îmi doresc ca noile generații să aibă șanse reale să producă hrană și să continue activitatea agricolă. Accesul la teren face parte din acest drum, alături de finanțare, formare și consiliere. Când o fermă nu are succesor, mă preocupă viitorul ei și cunoștințele acumulate acolo.",
      "Îmi doresc ca agricultura să fie o alegere viabilă, care să permită și protejarea mediului și îmbunătățirea practicilor. Această preocupare m-a făcut să studiez transmiterea fermelor și a dat numele proiectului. Un director poate ajuta oamenii să găsească sprijinul disponibil.",
    ],
    origin: [
      "Ideea inițială era comercială. Am analizat o platformă sau o bancă de terenuri care să îi pună în legătură pe proprietarii de ferme cu persoanele interesate să le preia. Am găsit intermediari specializați și dificultăți umane, juridice și economice pe care o simplă punere în contact nu le rezolvă.",
      "Am găsit și informații utile răspândite între administrații, asociații și alte organizații europene. Am ales să organizez descrierile și linkurile pentru a-i face mai ușor de găsit pe cei care oferă serviciile. Așa a apărut FarmSuccession, un director documentar independent. Nu intermediază transferuri, nu procesează cereri și nu înlocuiește sursele oficiale sau consilierea specializată.",
      "Ulterior, am aplicat aceeași metodă pentru pescuitul comercial și pentru acvacultură într-un director înrudit, FisheriesSuccession.",
    ],
    costsTitle: "Cât costă întreținerea",
    costs: [
      "Partea costisitoare a acestui director nu este site-ul, ci datele: descoperirea fiecărei resurse, verificarea ei la sursă și, când condițiile sursei o cer, obținerea unei autorizații înainte de publicare. Fără această autorizație, resursa nu se publică.",
      "Directorul are peste 700 de fișe din cel puțin 12 țări, susținute de peste o mie de surse și mii de citate textuale.",
      "Odată făcută această muncă, infrastructura este simplă: un site static generat din date și găzduit pe GitHub Pages, fără costuri cât timp depozitul este public. Domeniul farmsuccession.eu și DNS-ul său sunt la OVH, iar reînnoirea domeniului este o cheltuială recurentă.",
      "Publicarea este o decizie manuală. Ceea ce cere în continuare timp este verificarea faptului că sursele nu s-au schimbat și nu au dispărut și adăugarea de resurse noi, mereu după același criteriu: să ajute la începerea, continuarea sau transmiterea unei ferme. Am plătit o singură dată pentru căsuța de e-mail de contact de la OVH. Nu mai plătesc nimic pentru ea cât timp păstrez domeniul. Folosesc planul gratuit de la Formspree pentru formularul de sesizări și pe cel de la GoatCounter pentru a număra afișările paginilor.",
    ],
    free: [
      "Realizarea și întreținerea directorului au și valoare profesională pentru mine. Este un portofoliu public în care îmi pot aplica și arăta competențele de dezvoltare software, pot experimenta, învăța și lua inițiativa. Experiența profesională mi-a arătat că disponibilitatea de a învăța și inițiativa sunt apreciate.",
      "Accesul este gratuit, dar proiectul cere timp personal neplătit. Folosesc și instrumente cu plată, inclusiv inteligență artificială. Unele abonamente sunt opționale sau folosite pentru mai multe proiecte. Site-ul static publicat poate funcționa fără ele. Rezultatele instrumentelor nu constituie singure dovezi și nu înlocuiesc sursele, verificarea umană sau opinia unui specialist.",
      "Valoarea personală și profesională pe care o obțin din proiect îmi permite să ofer gratuit directorul, iar acesta va rămâne gratuit. Organizațiile nu plătesc niciodată nimic pentru a autoriza publicarea. Întreținerea viitoare nu este garantată.",
    ],
  },
  pl: {
    link: "Dlaczego powstał FarmSuccession",
    personalTitle: "Kto stoi za projektem",
    title: "Dlaczego przejmowanie gospodarstw ma znaczenie",
    originTitle: "Jak zmieniał się pomysł",
    freeTitle: "Dlaczego dostęp jest bezpłatny",
    personal: [
      "Nazywam się José Antonio Cano Trigueros i pracuję jako programista. W ramach pracy w branży technologicznej mam do czynienia z rozwiązaniami, dzięki którym produkty rolników trafiają do konsumentów. FarmSuccession to mój osobisty projekt.",
      "W wolnym czasie dbam o drzewa owocowe na niewielkiej działce i staram się wspierać różnorodność biologiczną, na przykład zapewniając owadom schronienie. Nie jestem zawodowym rolnikiem. Dzięki temu poznaję niektóre strony życia na wsi, choć to zupełnie inne doświadczenie niż prowadzenie gospodarstwa.",
    ],
    paragraphs: [
      "Chcę, żeby kolejne pokolenia miały realną szansę produkować żywność i kontynuować działalność rolniczą. Dostęp do ziemi jest częścią tej drogi, podobnie jak finansowanie, szkolenia i doradztwo. Gdy gospodarstwo nie ma następcy, martwi mnie jego przyszłość i los zgromadzonej w nim wiedzy.",
      "Chcę, żeby rolnictwo było wyborem, z którego da się utrzymać i który pozwala zarazem chronić środowisko i ulepszać praktyki rolnicze. Z tego powodu zacząłem zgłębiać temat przekazywania gospodarstw, który dał projektowi nazwę. Katalog może pomóc ludziom znaleźć dostępne wsparcie.",
    ],
    origin: [
      "Pierwotny pomysł miał charakter komercyjny. Rozważałem stworzenie platformy lub banku ziemi, które pomagałyby właścicielom gospodarstw nawiązać kontakt z osobami zainteresowanymi ich przejęciem. Znalazłem wyspecjalizowanych pośredników i zobaczyłem trudności w sprawach międzyludzkich, prawnych i finansowych, których samo nawiązanie kontaktu nie rozwiązuje.",
      "Znalazłem też przydatne informacje rozproszone po urzędach, stowarzyszeniach i innych organizacjach europejskich. Postanowiłem uporządkować opisy i linki, żeby łatwiej było znaleźć podmioty oferujące te usługi. Tak powstał FarmSuccession, niezależny katalog informacji i źródeł. Nie pośredniczy w przekazywaniu gospodarstw, nie rozpatruje wniosków i nie zastępuje oficjalnych źródeł ani specjalistycznego doradztwa.",
      "Później zastosowałem tę samą metodę do zawodowego rybołówstwa i akwakultury w bliźniaczym katalogu FisheriesSuccession.",
    ],
    costsTitle: "Ile kosztuje utrzymanie",
    costs: [
      "Kosztowną częścią tego katalogu nie jest strona, lecz dane: odnalezienie każdego zasobu, sprawdzenie go u źródła i, gdy wymagają tego jego warunki, uzyskanie zgody przed publikacją. Bez tej zgody zasób nie jest publikowany.",
      "Katalog liczy ponad 700 wpisów z co najmniej 12 krajów, opartych na ponad tysiącu źródeł i tysiącach dosłownych cytatów.",
      "Po wykonaniu tej pracy infrastruktura jest prosta: statyczna strona generowana z danych i utrzymywana na GitHub Pages, bez opłat, dopóki repozytorium jest publiczne. Domena farmsuccession.eu i jej DNS są w OVH, a odnowienie domeny to powtarzający się wydatek.",
      "Publikacja jest ręczną decyzją. Czasu nadal wymaga sprawdzanie, czy źródła się nie zmieniły i nie zniknęły, oraz dodawanie nowych zasobów, zawsze według tego samego kryterium: mają pomagać rozpocząć, kontynuować lub przekazać gospodarstwo. Za skrzynkę kontaktową w OVH zapłaciłem raz. Dopóki utrzymuję domenę, nie ponoszę dodatkowych opłat za skrzynkę. Korzystam z bezpłatnego planu Formspree do obsługi formularza zgłoszeń i z bezpłatnego planu GoatCounter do zliczania odsłon.",
    ],
    free: [
      "Tworzenie i prowadzenie katalogu ma dla mnie również wartość zawodową. To publiczne portfolio, w którym mogę wykorzystywać i pokazywać swoje umiejętności programistyczne, eksperymentować, uczyć się i wychodzić z inicjatywą. Doświadczenie zawodowe pokazało mi, że chęć do nauki i inicjatywa są cenione.",
      "Dostęp jest bezpłatny, ale projekt wymaga mojego własnego, nieopłaconego czasu. Korzystam również z płatnych narzędzi, w tym ze sztucznej inteligencji. Część abonamentów jest opcjonalna lub służy kilku projektom. Opublikowana statyczna strona może działać bez nich. Wyniki narzędzi same w sobie nie stanowią dowodów i nie zastępują źródeł, sprawdzenia przez człowieka ani opinii specjalisty.",
      "Projekt daje mi korzyści osobiste i zawodowe, dzięki czemu mogę udostępniać katalog bezpłatnie. Katalog pozostanie bezpłatny. Zgoda na publikację nigdy nic nie kosztuje organizacji. Nie gwarantuję dalszego utrzymania katalogu.",
    ],
  },
  el: {
    link: "Γιατί υπάρχει το FarmSuccession",
    personalTitle: "Ποιος είναι πίσω από το έργο",
    title: "Γιατί έχει σημασία η διαδοχή στις αγροτικές εκμεταλλεύσεις",
    originTitle: "Πώς άλλαξε η αρχική ιδέα",
    freeTitle: "Γιατί η πρόσβαση είναι δωρεάν",
    personal: [
      "Είμαι ο José Antonio Cano Trigueros και εργάζομαι ως προγραμματιστής λογισμικού. Στο πλαίσιο της δουλειάς μου στην τεχνολογία, εργάζομαι και σε ένα περιβάλλον που συνδέει τα προϊόντα των αγροτών με τους καταναλωτές. Το FarmSuccession είναι προσωπικό μου έργο.",
      "Στον ελεύθερο χρόνο μου φροντίζω οπωροφόρα δέντρα σε ένα μικρό κτήμα και προσπαθώ να στηρίζω τη βιοποικιλότητα, για παράδειγμα με καταφύγια για έντομα. Δεν είμαι επαγγελματίας αγρότης. Η εμπειρία αυτή με φέρνει πιο κοντά σε ορισμένες πλευρές της ζωής στην ύπαιθρο, αλλά απέχει πολύ από τη διαχείριση μιας αγροτικής εκμετάλλευσης.",
    ],
    paragraphs: [
      "Θέλω οι νεότερες γενιές να έχουν πραγματικές ευκαιρίες να παράγουν τρόφιμα και να συνεχίσουν την αγροτική δραστηριότητα. Η πρόσβαση στη γη είναι μέρος αυτής της διαδρομής, μαζί με τη χρηματοδότηση, την κατάρτιση και τη συμβουλευτική. Όταν μια αγροτική εκμετάλλευση δεν έχει διάδοχο, με απασχολεί το μέλλον της και η τύχη της γνώσης που έχει συσσωρευτεί εκεί.",
      "Θέλω η γεωργία να είναι μια βιώσιμη επιλογή που να επιτρέπει και την προστασία του περιβάλλοντος και τη βελτίωση των καλλιεργητικών και άλλων αγροτικών πρακτικών. Αυτός ο προβληματισμός με οδήγησε να μελετήσω τη μεταβίβαση αγροτικών εκμεταλλεύσεων και έδωσε στο έργο το όνομά του. Ένας κατάλογος μπορεί να βοηθήσει τον κόσμο να βρει τη στήριξη που είναι διαθέσιμη.",
    ],
    origin: [
      "Η αρχική ιδέα ήταν εμπορική. Εξέτασα τη δημιουργία μιας πλατφόρμας ή τράπεζας γης που θα έφερνε σε επαφή ιδιοκτήτες αγροτικών εκμεταλλεύσεων με όσους ενδιαφέρονταν να τις αναλάβουν. Βρήκα εξειδικευμένους διαμεσολαβητές, αλλά και δυσκολίες ανθρώπινες, νομικές και οικονομικές που δεν λύνονται απλώς φέρνοντας τις δύο πλευρές σε επαφή.",
      "Βρήκα επίσης χρήσιμες πληροφορίες διάσπαρτες σε δημόσιες υπηρεσίες, συλλόγους και άλλους ευρωπαϊκούς φορείς. Επέλεξα να οργανώσω τις περιγραφές και τους συνδέσμους ώστε να βρίσκει κανείς πιο εύκολα τους φορείς που προσφέρουν τις υπηρεσίες. Έτσι προέκυψε το FarmSuccession, ένας ανεξάρτητος κατάλογος τεκμηριωμένων πληροφοριών. Δεν μεσολαβεί σε μεταβιβάσεις, δεν επεξεργάζεται αιτήσεις και δεν υποκαθιστά τις επίσημες πηγές ή τις συμβουλές ειδικών.",
      "Στη συνέχεια εφάρμοσα την ίδια μέθοδο στην επαγγελματική αλιεία και στην υδατοκαλλιέργεια, σε έναν συναφή κατάλογο με την ονομασία FisheriesSuccession.",
    ],
    costsTitle: "Τι κοστίζει η συντήρησή του",
    costs: [
      "Το ακριβό μέρος αυτού του καταλόγου δεν είναι ο ιστότοπος, αλλά τα δεδομένα: να εντοπιστεί κάθε πόρος, να ελεγχθεί στην πηγή του και, όταν το απαιτούν οι όροι της, να ληφθεί άδεια πριν από τη δημοσίευση. Χωρίς την άδεια, δεν δημοσιεύεται.",
      "Ο κατάλογος έχει περισσότερες από 700 καταχωρίσεις από τουλάχιστον 12 χώρες, που στηρίζονται σε περισσότερες από χίλιες πηγές και χιλιάδες αυτολεξεί αποσπάσματα.",
      "Αφού γίνει αυτή η δουλειά, η υποδομή είναι απλή: ένας στατικός ιστότοπος που παράγεται από τα δεδομένα και φιλοξενείται στο GitHub Pages, χωρίς κόστος όσο το αποθετήριο είναι δημόσιο. Το όνομα χώρου farmsuccession.eu και το DNS του βρίσκονται στην OVH, και η ανανέωσή του είναι επαναλαμβανόμενη δαπάνη.",
      "Η δημοσίευση είναι χειροκίνητη απόφαση. Χρόνο εξακολουθεί να απαιτεί ο έλεγχος ότι οι πηγές δεν άλλαξαν ούτε εξαφανίστηκαν και η προσθήκη νέων πόρων, πάντα με το ίδιο κριτήριο: να βοηθούν κάποιον να ξεκινήσει, να συνεχίσει ή να μεταβιβάσει μια γεωργική εκμετάλλευση. Πλήρωσα μία φορά για το γραμματοκιβώτιο επικοινωνίας στην OVH. Δεν υπάρχει άλλη χρέωση για το γραμματοκιβώτιο όσο διατηρώ το όνομα χώρου. Χρησιμοποιώ το δωρεάν πακέτο της Formspree για τη φόρμα αναφοράς προβλημάτων και το αντίστοιχο πακέτο του GoatCounter για την καταμέτρηση των προβολών σελίδων.",
    ],
    free: [
      "Η δημιουργία και η συντήρηση του καταλόγου έχουν και επαγγελματική αξία για μένα. Είναι ένα δημόσιο δείγμα της δουλειάς μου, όπου μπορώ να εφαρμόζω και να δείχνω τις δεξιότητές μου στην ανάπτυξη λογισμικού, να πειραματίζομαι, να μαθαίνω και να παίρνω πρωτοβουλίες. Η επαγγελματική μου εμπειρία μού έχει δείξει ότι η διάθεση για μάθηση και η πρωτοβουλία εκτιμώνται.",
      "Η πρόσβαση είναι δωρεάν, αλλά το έργο απαιτεί προσωπικό χρόνο για τον οποίο δεν αμείβομαι. Χρησιμοποιώ και εργαλεία επί πληρωμή, ανάμεσά τους εργαλεία τεχνητής νοημοσύνης. Κάποιες συνδρομές είναι προαιρετικές ή χρησιμοποιούνται σε περισσότερα έργα. Ο στατικός ιστότοπος, όπως έχει δημοσιευτεί, μπορεί να λειτουργεί χωρίς αυτές. Τα αποτελέσματα των εργαλείων δεν αποτελούν από μόνα τους τεκμήρια και δεν υποκαθιστούν τις πηγές, τον έλεγχο από άνθρωπο ή τη γνώμη ενός ειδικού.",
      "Τα προσωπικά και επαγγελματικά οφέλη που μου προσφέρει το εγχείρημα μού επιτρέπουν να διαθέτω τον κατάλογο δωρεάν. Ο κατάλογος θα παραμείνει δωρεάν. Η άδεια δημοσίευσης δεν κοστίζει ποτέ τίποτα σε έναν φορέα. Η μελλοντική συντήρηση δεν είναι εγγυημένη.",
    ],
  },
  hu: {
    link: "Miért jött létre a FarmSuccession?",
    personalTitle: "Ki áll a projekt mögött?",
    title: "Miért fontos a gazdaságátvétel?",
    originTitle: "Hogyan változott az ötlet?",
    freeTitle: "Miért ingyenes a hozzáférés?",
    personal: [
      "José Antonio Cano Trigueros vagyok, szoftverfejlesztőként dolgozom. A technológiai munkám része egy olyan felület, amelyen a gazdák termékei eljutnak a fogyasztókhoz. A FarmSuccession a saját projektem.",
      "Szabadidőmben egy kis telken gyümölcsfákat gondozok, és igyekszem tenni a biológiai sokféleségért, például rovarbúvóhelyekkel. Nem vagyok hivatásos gazdálkodó. Így megismerem a vidéki élet néhány oldalát, de ez nagyon különbözik egy gazdaság működtetésétől.",
    ],
    paragraphs: [
      "Szeretném, ha az új nemzedékeknek valódi esélyük lenne élelmiszert termelni és folytatni a gazdálkodást. Ehhez a termőföldhöz jutás mellett finanszírozásra, képzésre és szaktanácsadásra is szükség van. Ha egy gazdaságnak nincs utódja, foglalkoztat, hogy mi lesz a gazdasággal és az ott felhalmozott tudással.",
      "Szeretném, ha a gazdálkodás életképes választás lenne, amely a környezet védelmére és a gazdálkodási gyakorlat javítására is lehetőséget ad. Ezért kezdtem el foglalkozni a gazdaságátadással, és innen kapta a nevét a projekt. Egy ilyen gyűjtemény segíthet megtalálni az elérhető támogatást és segítséget.",
    ],
    origin: [
      "Az eredeti ötlet üzleti jellegű volt. Megvizsgáltam egy olyan platform vagy földbank lehetőségét, amely összekötné a gazdaságok tulajdonosait azokkal, akik szívesen átvennék a gazdaságukat. Találtam szakosodott közvetítőket, és olyan emberi, jogi és gazdasági nehézségeket is láttam, amelyeket a kapcsolat létrehozása önmagában nem old meg.",
      "Hasznos információkat is találtam, elszórva a közigazgatási szervek, egyesületek és más európai szervezetek oldalain. Úgy döntöttem, rendszerezem a leírásokat és a hivatkozásokat, hogy könnyebb legyen megtalálni a szolgáltatókat. Így született meg a FarmSuccession, a forrásokat bemutató független gyűjtemény. Nem közvetít gazdaságátadásokat, nem dolgoz fel kérelmeket, és nem helyettesíti a hivatalos forrásokat vagy a szaktanácsadást.",
      "Később ugyanezt a módszert alkalmaztam a kereskedelmi halászatra és az akvakultúrára is a kapcsolódó FisheriesSuccession gyűjteményben.",
    ],
    costsTitle: "Mibe kerül a fenntartása",
    costs: [
      "Ennek a gyűjteménynek nem a webhely a drága része, hanem az adat: minden forrásanyag felkutatása, ellenőrzése az eredeti helyén, és ha a feltételek megkövetelik, engedély beszerzése a közzététel előtt. Engedély nélkül nem jelenik meg.",
      "A gyűjtemény több mint 700 adatlapot tartalmaz legalább 12 országból, több mint ezer forrásra és több ezer szó szerinti idézetre támaszkodva.",
      "Ha ez a munka elkészült, az infrastruktúra egyszerű: az adatokból előállított statikus webhely a GitHub Pages szolgáltatáson, díjmentesen, amíg a tároló nyilvános. A farmsuccession.eu domain és a DNS-e az OVH-nál van, a domain megújítása pedig visszatérő kiadás.",
      "A közzététel kézi döntés. Továbbra is időt igényel annak ellenőrzése, hogy a források nem változtak-e meg vagy nem tűntek-e el, valamint az új anyagok felvétele, mindig ugyanazon szempont szerint: segítsenek egy gazdaság elindításában, folytatásában vagy átadásában. Az OVH-nál lévő, kapcsolattartásra szolgáló e-mail-fiókért egyszer fizettem. Amíg megtartom a domaint, a fiókért nem kell további díjat fizetnem. A bejelentőűrlaphoz a Formspree, az oldalmegtekintések számlálásához a GoatCounter ingyenes csomagját használom.",
    ],
    free: [
      "A gyűjtemény létrehozása és gondozása szakmailag is értékes számomra. Nyilvános portfólióként lehetőséget ad arra, hogy használjam és bemutassam a szoftverfejlesztői tudásomat, kísérletezzek, tanuljak és kezdeményezzek. A munkám során azt tapasztaltam, hogy a tanulási hajlandóságot és a kezdeményezőkészséget értékelik.",
      "A hozzáférés ingyenes, de a projekt saját, fizetetlen munkát igényel. Fizetős eszközöket is használok, köztük mesterséges intelligenciát. Egyes előfizetések választhatók, vagy több projekthez is használom őket. A közzétett statikus webhely nélkülük is működhet. Az eszközök eredményei önmagukban nem számítanak bizonyítéknak, és nem helyettesítik a forrásokat, az emberi ellenőrzést vagy a szakember véleményét.",
      "A projekt számomra személyes és szakmai értéket is képvisel, így díjmentesen tudom elérhetővé tenni a jegyzéket. A jegyzék ingyenes marad. A közzétételi engedély megadása soha nem kerül semmibe egy szervezetnek. A jövőbeli karbantartás nem garantált.",
    ],
  },
  hr: {
    link: "Zašto postoji FarmSuccession",
    personalTitle: "Tko stoji iza projekta",
    title: "Zašto je važno preuzimanje gospodarstava",
    originTitle: "Kako se ideja razvijala",
    freeTitle: "Zašto je pristup besplatan",
    personal: [
      "Zovem se José Antonio Cano Trigueros i radim kao programer. Dio mojeg rada u tehnologiji odvija se u okruženju koje povezuje poljoprivrednike i njihove proizvode s potrošačima. FarmSuccession je moj osobni projekt.",
      "U slobodno vrijeme brinem se o voćkama na maloj parceli i nastojim poduprijeti bioraznolikost, primjerice postavljanjem skloništa za kukce. Nisam profesionalni poljoprivrednik. To mi je iskustvo približilo neke strane života na selu, ali se uvelike razlikuje od vođenja poljoprivrednog gospodarstva.",
    ],
    paragraphs: [
      "Želim da nove generacije imaju stvarnu priliku proizvoditi hranu i nastaviti se baviti poljoprivredom. Na tom su putu važni pristup zemljištu, financiranje, osposobljavanje i savjetovanje. Kad gospodarstvo nema nasljednika, brine me njegova budućnost i što će biti sa znanjem koje se ondje godinama stjecalo.",
      "Želim da poljoprivreda bude održiv odabir koji ljudima omogućuje i da štite okoliš i unapređuju način rada. To me potaknulo da proučim prijenos gospodarstava i dalo projektu ime. Imenik može ljudima pomoći da pronađu dostupnu podršku.",
    ],
    origin: [
      "Početna ideja bila je komercijalna. Razmatrao sam platformu ili banku zemljišta koja bi povezivala vlasnike gospodarstava s osobama zainteresiranima za njihovo preuzimanje. Naišao sam na specijalizirane posrednike te na osobne, pravne i gospodarske poteškoće koje se ne mogu riješiti samim povezivanjem ljudi.",
      "Pronašao sam i korisne informacije raspršene među javnim tijelima, udrugama i drugim europskim organizacijama. Odlučio sam prikupiti i urediti opise i poveznice kako bi ljudi lakše pronašli pružatelje usluga. Tako je nastao FarmSuccession, neovisni imenik dokumentiranih resursa. Ne posreduje pri prijenosu gospodarstava, ne obrađuje zahtjeve i ne zamjenjuje službene izvore ni stručno savjetovanje.",
      "Poslije sam istu metodu primijenio na gospodarski ribolov i akvakulturu u srodnom imeniku FisheriesSuccession.",
    ],
    costsTitle: "Koliko košta održavanje",
    costs: [
      "Skupi dio ovog imenika nije web-mjesto, nego podaci: pronaći svaki resurs, provjeriti ga na izvoru i, kad to uvjeti izvora zahtijevaju, dobiti dopuštenje prije objave. Bez dopuštenja se ne objavljuje.",
      "Imenik ima više od 700 zapisa iz najmanje 12 zemalja, potkrijepljenih s više od tisuću izvora i tisućama doslovnih navoda.",
      "Kad je taj posao obavljen, infrastruktura je jednostavna: statičko web-mjesto izrađeno iz podataka i smješteno na GitHub Pages, bez troška dok je repozitorij javan. Domena farmsuccession.eu i njezin DNS su kod OVH-a, a obnova domene ponavljajući je trošak.",
      "Objava je ručna odluka. Vrijeme i dalje zahtijevaju provjera da se izvori nisu promijenili ili nestali i dodavanje novih resursa, uvijek prema istom mjerilu: da pomažu pokrenuti, nastaviti ili prenijeti poljoprivredno gospodarstvo. Pretinac e-pošte za kontakt kod OVH-a platio sam jednokratno. Za njega nema dodatnih troškova dok zadržavam domenu. Za obrazac za prijavu problema koristim besplatni paket Formspreeja, a za brojanje pregleda stranica besplatni paket GoatCountera.",
    ],
    free: [
      "Izrada i održavanje imenika imaju i profesionalnu vrijednost za mene. To je javni portfelj u kojem mogu primijeniti i pokazati svoje programerske vještine, isprobavati ideje, učiti i preuzimati inicijativu. Radno iskustvo pokazalo mi je da se spremnost na učenje i inicijativa cijene.",
      "Pristup je besplatan, ali projekt zahtijeva neplaćeni rad u slobodno vrijeme. Koristim i alate koji se plaćaju, uključujući umjetnu inteligenciju. Neke pretplate nisu nužne ili ih koristim za više projekata. Objavljeno statičko web-mjesto može raditi i bez njih. Rezultati koje daju alati sami po sebi nisu dokaz i ne zamjenjuju izvore, ljudsku provjeru ni mišljenje stručnjaka.",
      "Osobna i profesionalna korist koju imam od projekta omogućuje mi da imenik nudim besplatno. Imenik će ostati besplatan. Davanje dopuštenja za objavu organizaciju nikad ništa ne košta. Buduće održavanje nije zajamčeno.",
    ],
  },
  et: {
    link: "Miks FarmSuccession loodi",
    personalTitle: "Inimene projekti taga",
    title: "Miks põlvkonnavahetus põllumajanduses on oluline",
    originTitle: "Kuidas idee muutus",
    freeTitle: "Miks kataloogi kasutamine on tasuta",
    personal: [
      "Olen José Antonio Cano Trigueros, tarkvaraarendaja. Töötan tehnoloogiavaldkonnas, muu hulgas keskkonnas, mis viib põllumajandustootjate toodangu tarbijateni. FarmSuccession on minu isiklik projekt.",
      "Väljaspool tööaega hoolitsen väikesel maatükil viljapuude eest ja püüan elurikkust toetada, näiteks rajades putukatele varjepaiku. Ma ei ole kutseline põllumajandustootja. See kogemus aitab mul mõista mõningaid maaeluga seotud aspekte, kuid erineb oluliselt põllumajandusettevõtte juhtimisest.",
    ],
    paragraphs: [
      "Mulle läheb korda, kas järgmistel põlvkondadel on tegelik võimalus toitu toota ja põllumajandusega jätkata. Juurdepääs maale on osa sellest teekonnast, nagu ka rahastamine, koolitus ja nõustamine. Kui põllumajandusettevõttel pole ülevõtjat, teeb mulle muret selle tulevik ja ettevõttes aja jooksul kogunenud teadmiste säilimine.",
      "Soovin, et põllumajandusega tegelemine oleks elujõuline valik, mis võimaldaks inimestel ühtlasi hoolitseda ümbritseva keskkonna eest ja täiustada oma töövõtteid. See mure ajendas mind uurima põllumajandusettevõtete põlvkonnavahetust ja andis projektile nime. Kataloog ei suuda neid raskusi lahendada, kuid aitab olemasolevat abi hõlpsamini leida.",
    ],
    origin: [
      "Esialgne idee oli äriline: uurisin võimalust luua platvorm või maapank, mis viiks põllumajandusettevõtete omanikud kokku nende ülevõtmisest huvitatud inimestega. Uurimise käigus selgus, et selles valdkonnas tegutsevad juba spetsialiseerunud vahendajad. Samuti ilmnesid inimlikud, õiguslikud ja majanduslikud raskused, mida ei saa lahendada pelgalt kahe inimese kokkuviimisega.",
      "Samuti leidsin kasulikke ressursse, mis olid hajutatud Euroopa eri ametiasutuste, ühenduste ja muude organisatsioonide vahel. Nende töö kordamise asemel otsustasin koondada kirjeldused ja lingid, et inimesed leiaksid vastavad teenusepakkujad üles. Nii sündis FarmSuccession, sõltumatu dokumenteeritud kataloog. See ei vahenda ettevõtete üleandmist, ei menetle taotlusi ega asenda ametlikke allikaid või erialast nõustamist.",
      "Hiljem rakendasin sama meetodit kutselise kalapüügi ja vesiviljeluse puhul sõsarkataloogis FisheriesSuccession.",
    ],
    costsTitle: "Mida kataloogi haldamine maksab",
    costs: [
      "Selle kataloogi kulukaim osa ei ole veebisait, vaid andmed: iga ressursi leidmine, selle kontrollimine algallika põhjal ning avaldamisloa hankimine enne avaldamist, kui allika kasutustingimused seda nõuavad. Ilma sellise loata ressurssi ei avaldata.",
      "Kataloogis on üle 700 kirje vähemalt 12 riigist. Need tuginevad enam kui tuhandele allikale ja tuhandetele sõnasõnalistele tsitaatidele.",
      "Kui see töö on tehtud, on tehniline lahendus lihtne: andmete põhjal loodud staatiline veebisait, mida majutab GitHub Pages tasuta seni, kuni koodihoidla on avalik. Domeen farmsuccession.eu ja selle DNS-teenus on OVH juures ning domeeni registreeringu pikendamine on korduv kulu.",
      "Avaldamise üle otsustan käsitsi. Endiselt võtab aega kontrollimine, kas allikad on muutunud või kadunud, ning uute ressursside lisamine. Lähtun alati samast kriteeriumist: need peavad aitama kellelgi põllumajandusega alustada, seda jätkata või põllumajandusettevõtet üle anda. OVH kontaktpostkasti eest maksin ühe korra. Seni, kuni domeen on minu valduses, selle eest lisatasu ei ole. Teavitusvormi jaoks kasutan Formspree tasuta paketti ja lehevaatamiste loendamiseks GoatCounteri tasuta paketti.",
    ],
    free: [
      "Kataloogi loomine ja haldamine on mulle väärtuslik ka tööalaselt. See on tegelik avalik tööde portfell, kus saan rakendada ja näidata oma tarkvaraarenduse oskusi, katsetada, õppida ning olla algatusvõimeline. Olen oma tööelus kogenud, et õppimisvalmidust ja algatusvõimet hinnatakse. See projekt annab neile pingutustele praktilise eesmärgi.",
      "Tasuta juurdepääs ei tähenda kulude puudumist: panustan oma isiklikku aega tasu saamata. Kasutan vaba aja paremaks kasutamiseks mõningaid tasulisi töövahendeid, sealhulgas tehisintellekti. Mõned tellimused on valikulised või teiste projektidega ühised. Ma ei kavatse neid kõiki tähtajatult säilitada. Avaldatud staatiline veebisait saab toimida ka ilma nende arendustöövahendite tellimusteta. Kasutan tarkvara ja tehisintellekti töövahendeid uurimis- ja hooldustöö abistamiseks. Nende tulemused ei ole iseenesest tõendid ega asenda algallikaid, inimese tehtavat kontrolli või asjatundja hinnangut.",
      "Projektist saadav isiklik ja tööalane väärtus võimaldab mul pakkuda kataloogi tasuta ning selle kasutamine jääb tasuta. Avaldamisloa andmine ei maksa organisatsioonile kunagi midagi. Kataloogi edasine haldamine ei ole tagatud.",
    ],
  },
  fi: {
    link: "Miksi FarmSuccession on olemassa",
    personalTitle: "Henkilö projektin takana",
    title: "Miksi maatilojen sukupolvenvaihdokset ovat tärkeitä",
    originTitle: "Miten idea muuttui",
    freeTitle: "Miksi hakemiston käyttö on maksutonta",
    personal: [
      "Olen José Antonio Cano Trigueros, ohjelmistokehittäjä. Työskentelen teknologia-alalla, muun muassa ympäristössä, jossa viljelijöiden tuotteita tuodaan kuluttajien saataville. FarmSuccession on henkilökohtainen projektini.",
      "Vapaa-ajallani hoidan hedelmäpuita pienellä maatilkulla ja pyrin edistämään luonnon monimuotoisuutta esimerkiksi hyönteishotellien avulla. En ole ammattiviljelijä. Tämä kokemus auttaa minua ymmärtämään joitakin maaseutuelämän puolia, mutta se eroaa suuresti maatilan toiminnan johtamisesta.",
    ],
    paragraphs: [
      "Minulle on tärkeää, että uusilla sukupolvilla on todellinen mahdollisuus tuottaa ruokaa ja jatkaa maatalouden harjoittamista. Maatalousmaan saatavuus on osa tätä polkua rahoituksen, koulutuksen ja neuvonnan rinnalla. Kun maatilalle ei löydy jatkajaa, minua huolestuttavat sen tulevaisuus ja vuosien mittaan kertynyt osaaminen.",
      "Haluan, että maatalouden harjoittaminen on varteenotettava vaihtoehto, joka mahdollistaa myös ympäristöstä huolehtimisen ja omien toimintatapojen kehittämisen. Tämä huoli sai minut selvittämään maatilojen sukupolvenvaihdoksia ja antoi projektille sen nimen. Hakemisto ei voi ratkaista näitä vaikeuksia, mutta se voi helpottaa olemassa olevan tuen löytämistä.",
    ],
    origin: [
      "Alkuperäinen idea oli kaupallinen: selvitin mahdollisuutta luoda alusta tai maapankki, joka yhdistäisi maatilojen omistajat ja maatilan toiminnan jatkamisesta kiinnostuneet henkilöt. Selvitystyössä kävi ilmi, että alalla toimii jo erikoistuneita välittäjiä ja että maatilojen luovutukseen liittyy inhimillisiä, oikeudellisia ja taloudellisia vaikeuksia, joita ei ratkaista pelkästään saattamalla kaksi ihmistä yhteen.",
      "Selvitystyössä löytyi myös hyödyllisiä resursseja eri puolilta Eurooppaa viranomaisten, yhdistysten ja muiden organisaatioiden sivuilta. Sen sijaan, että olisin ryhtynyt tekemään samaa työtä kuin ne, päätin järjestää kuvaukset ja linkit niin, että ihmiset löytäisivät nämä toimijat. Näin syntyi FarmSuccession, riippumaton, lähteisiin perustuva hakemisto. Se ei välitä maatilojen luovutuksia, käsittele hakemuksia eikä korvaa virallisia lähteitä tai asiantuntijaneuvontaa.",
      "Olen sittemmin soveltanut samaa menetelmää ammattikalastukseen ja vesiviljelyyn rinnakkaisessa FisheriesSuccession-hakemistossa.",
    ],
    costsTitle: "Mitä ylläpito maksaa",
    costs: [
      "Hakemiston kallein osa ei ole verkkosivusto vaan tiedot: kunkin resurssin löytäminen, sen tietojen tarkistaminen lähteestä ja luvan hankkiminen ennen julkaisemista silloin, kun lähteen ehdot sitä edellyttävät. Ilman vaadittua lupaa resurssia ei julkaista.",
      "Hakemistossa on yli 700 resurssia vähintään 12 maasta. Niiden tiedot perustuvat yli tuhanteen lähteeseen ja tuhansiin suoriin lainauksiin.",
      "Kun tämä työ on tehty, tekninen toteutus on yksinkertainen: tiedoista muodostetaan staattinen verkkosivusto, jota ylläpidetään GitHub Pages -palvelussa maksutta niin kauan kuin ohjelmistovarasto on julkinen. farmsuccession.eu-verkkotunnus ja sen DNS-palvelu ovat OVH:lla. Verkkotunnuksen uusiminen on toistuva kulu.",
      "Teen julkaisupäätökset manuaalisesti. Aikaa kuluu edelleen sen tarkistamiseen, etteivät lähteet ole muuttuneet tai kadonneet, sekä uusien resurssien lisäämiseen. Käytän aina samaa kriteeriä: resurssit auttavat jotakuta aloittamaan maatalouden harjoittamisen, jatkamaan maatilan toimintaa tai luovuttamaan maatilan. Maksoin OVH:n yhteydenottoihin tarkoitetusta sähköpostilaatikosta kertamaksun. Siitä ei aiheudu lisäkuluja niin kauan kuin pidän verkkotunnuksen. Käytän yhteydenottolomakkeeseen Formspreen maksutonta palvelutasoa ja sivunäyttöjen laskemiseen GoatCounterin maksutonta palvelutasoa.",
    ],
    free: [
      "Hakemiston rakentamisella ja ylläpitämisellä on minulle myös ammatillista arvoa. Se on todellinen, julkinen työnäyte, jossa voin hyödyntää ja osoittaa ohjelmistokehityksen taitojani, kokeilla, oppia ja osoittaa oma-aloitteisuutta. Olen työurallani huomannut, että oppimishalua ja oma-aloitteisuutta arvostetaan. Tämä projekti antaa sille työlle käytännön tarkoituksen.",
      "Maksuton käyttö ei tarkoita, ettei kustannuksia olisi: käytän projektiin omaa vapaa-aikaani ilman korvausta. Käytän joitakin maksullisia työkaluja, myös tekoälyä, hyödyntääkseni vapaa-aikani paremmin. Osa tilauksista on valinnaisia tai yhteisiä muiden projektien kanssa. En aio pitää niitä kaikkia voimassa loputtomasti. Julkaistu staattinen verkkosivusto voi jatkaa toimintaansa ilman näitä kehitystyöhön tarkoitettuja tilauksia. Käytän ohjelmistoja ja tekoälytyökaluja selvitys- ja ylläpitotyön apuna. Niiden tuottama sisältö ei itsessään ole näyttöä eikä korvaa alkuperäisiä lähteitä, ihmisen tekemää tarkistusta tai asiantuntijan arviota.",
      "Projektista saamani henkilökohtainen ja ammatillinen hyöty mahdollistaa hakemiston tarjoamisen maksutta, ja hakemisto pysyy maksuttomana. Julkaisuluvan antamisesta ei koskaan aiheudu organisaatiolle kustannuksia. Hakemiston ylläpidosta tulevaisuudessa ei ole takeita.",
    ],
  },
  da: {
    link: "Hvorfor FarmSuccession findes",
    personalTitle: "Personen bag projektet",
    title: "Hvorfor generationsskifte i landbruget er vigtigt",
    originTitle: "Hvordan idéen ændrede sig",
    freeTitle: "Hvorfor adgangen er gratis",
    personal: [
      "Jeg hedder José Antonio Cano Trigueros og er softwareudvikler. Jeg arbejder professionelt med teknologi, blandt andet i et miljø, der skaber forbindelse mellem landbrugernes produkter og forbrugerne. FarmSuccession er mit personlige projekt.",
      "I min fritid passer jeg frugttræer på et lille jordstykke og forsøger at fremme biodiversiteten, for eksempel med insekthoteller. Jeg er ikke erhvervslandbruger. Erfaringen bringer mig tættere på nogle sider af livet på landet, men den er noget helt andet end at drive en landbrugsbedrift.",
    ],
    paragraphs: [
      "Det betyder meget for mig, at nye generationer har en reel mulighed for at producere fødevarer og videreføre landbruget. Adgang til jord er en del af vejen dertil, sammen med finansiering, uddannelse og rådgivning. Når en landbrugsbedrift står uden en efterfølger, bekymrer jeg mig om bedriftens fremtid og den viden, der er opbygget omkring den.",
      "Jeg ønsker, at landbrug skal være et bæredygtigt erhvervsvalg, som også giver mulighed for at tage vare på omgivelserne og forbedre sin praksis. Det førte mig til at undersøge generationsskifte i landbruget og gav projektet dets navn. En oversigt kan ikke løse disse udfordringer, men den kan gøre det lettere at finde den hjælp, der allerede findes.",
    ],
    origin: [
      "Den oprindelige idé var kommerciel. Jeg undersøgte mulighederne for en platform eller jordbank, der kunne sætte ejere af landbrugsbedrifter i kontakt med personer, som var interesserede i at overtage dem. Undersøgelsen viste, at der allerede fandtes specialiserede formidlere på området, og at der var menneskelige, juridiske og økonomiske udfordringer, som ikke kan løses blot ved at sætte to mennesker i kontakt med hinanden.",
      "Undersøgelsen viste også, at der fandtes nyttige ressourcer spredt blandt europæiske myndigheder, foreninger og andre organisationer. I stedet for at gentage deres arbejde valgte jeg at organisere beskrivelser og links, så folk lettere kunne finde disse organisationer. Det blev til FarmSuccession, en uafhængig, dokumenteret oversigt. Den formidler ikke overdragelser, behandler ikke ansøgninger og erstatter hverken officielle kilder eller specialiseret rådgivning.",
      "Jeg har siden anvendt den samme metode på erhvervsfiskeri og akvakultur i søsterprojektet FisheriesSuccession.",
    ],
    costsTitle: "Hvad det koster at vedligeholde oversigten",
    costs: [
      "Det dyreste ved denne oversigt er ikke webstedet, men oplysningerne: at finde hver enkelt ressource, kontrollere den mod kilden og, når kildens vilkår kræver det, indhente tilladelse før offentliggørelse. Uden den nødvendige tilladelse bliver ressourcen ikke offentliggjort.",
      "Oversigten indeholder mere end 700 ressourcer fra mindst 12 lande, dokumenteret med mere end tusind kilder og tusindvis af ordrette citater.",
      "Når det arbejde er gjort, er infrastrukturen enkel: et statisk websted, der genereres ud fra oplysningerne og hostes på GitHub Pages uden omkostninger, så længe kodearkivet er offentligt. Domænet farmsuccession.eu og dets DNS administreres hos OVH, og fornyelse af domænet er en tilbagevendende udgift.",
      "Beslutningen om offentliggørelse træffes manuelt. Det, der fortsat tager tid, er at kontrollere, at kilderne ikke er blevet ændret eller er forsvundet, og at tilføje nye ressourcer, altid ud fra samme kriterium: at de hjælper nogen med at starte, videreføre eller overdrage en landbrugsbedrift. Jeg har betalt en engangspris for kontaktmailboksen hos OVH. Der er ingen yderligere betaling for den, så længe jeg beholder domænet. Jeg bruger Formsprees gratis abonnement til kontaktformularen og GoatCounters gratis abonnement til at tælle sidevisninger.",
    ],
    free: [
      "At udvikle og vedligeholde oversigten har også faglig værdi for mig. Det er en konkret, offentligt tilgængelig portefølje, hvor jeg kan anvende og vise mine kompetencer inden for softwareudvikling, eksperimentere, lære og vise initiativ. Gennem min egen karriere har jeg oplevet, at viljen til at lære og tage initiativ bliver værdsat. Dette projekt giver den indsats et praktisk formål.",
      "Gratis adgang betyder ikke, at der ikke er omkostninger. Jeg bruger min egen fritid uden at få betaling for den. Jeg anvender nogle betalte værktøjer, herunder kunstig intelligens (AI), for at udnytte min fritid bedre. Nogle abonnementer er valgfrie eller deles med andre projekter. Jeg har ikke tænkt mig at beholde dem alle på ubestemt tid. Det offentliggjorte statiske websted kan fortsat fungere uden disse udviklingsabonnementer. Jeg bruger software og AI-værktøjer som hjælp til research og vedligeholdelse. Deres resultater udgør ikke i sig selv dokumentation og erstatter hverken oprindelige kilder, menneskelig gennemgang eller faglige vurderinger.",
      "Den personlige og faglige værdi, jeg får ud af projektet, gør det muligt for mig at tilbyde oversigten gratis, og den vil forblive gratis. Det koster aldrig en organisation noget at give tilladelse til offentliggørelse. Fremtidig vedligeholdelse er ikke garanteret.",
    ],
  },
  lv: {
    link: "Kāpēc pastāv FarmSuccession",
    personalTitle: "Cilvēks, kurš izveidojis projektu",
    title: "Kāpēc saimniecību pārņemšana un nodošana ir svarīga",
    originTitle: "Kā mainījās sākotnējā iecere",
    freeTitle: "Kāpēc piekļuve ir bezmaksas",
    personal: [
      "Esmu José Antonio Cano Trigueros, programmatūras izstrādātājs. Profesionāli strādāju tehnoloģiju jomā, tostarp vidē, kas palīdz lauksaimnieku produkcijai nonākt pie patērētājiem. FarmSuccession ir mans personīgais projekts.",
      "Ārpus darba kopju augļu kokus nelielā zemes gabalā un cenšos veicināt bioloģisko daudzveidību, piemēram, ierīkojot kukaiņu mājvietas. Neesmu profesionāls lauksaimnieks. Šī pieredze man palīdz labāk iepazīt dažus lauku dzīves aspektus, taču tā būtiski atšķiras no saimniecības vadīšanas.",
    ],
    paragraphs: [
      "Man ir svarīgi, lai jaunajām paaudzēm būtu reāla iespēja ražot pārtiku un turpināt saimniekot. Piekļuve zemei ir daļa no šī ceļa līdzās finansējumam, mācībām un konsultācijām. Ja saimniecībai nav pārņēmēja, mani satrauc tās nākotne un tajā uzkrāto zināšanu liktenis.",
      "Es vēlos, lai lauksaimniecība būtu dzīvotspējīga izvēle, kas cilvēkiem ļauj arī rūpēties par apkārtējo vidi un uzlabot saimniekošanas metodes. Šīs rūpes mani pamudināja izpētīt saimniecību pārņemšanu un nodošanu, un no tām radās arī projekta nosaukums. Katalogs nevar atrisināt šīs grūtības, taču tas var palīdzēt vieglāk atrast jau pieejamo atbalstu.",
    ],
    origin: [
      "Sākotnēji iecere bija komerciāla: es pētīju iespēju izveidot platformu vai zemes fondu, kas savestu kopā saimniecību īpašniekus ar cilvēkiem, kuri vēlas tās pārņemt. Izpētes gaitā atklāju, ka šajā jomā jau darbojas specializēti starpnieki un ka pastāv cilvēciskas, juridiskas un ekonomiskas grūtības, kuras nevar atrisināt, vienkārši iepazīstinot divus cilvēkus.",
      "Es atklāju arī daudz noderīgu resursu, kas izkaisīti pa Eiropas valstu iestāžu, biedrību un citu organizāciju vietnēm. Tā vietā, lai atkārtotu šo organizāciju darbu, es izvēlējos sakārtot aprakstus un saites, lai cilvēki varētu atrast attiecīgos pakalpojumu sniedzējus. Tā radās FarmSuccession — neatkarīgs dokumentētas informācijas katalogs. Tas nepilda starpnieka funkcijas saimniecību nodošanā, neizskata pieteikumus un neaizstāj oficiālos avotus vai speciālistu konsultācijas.",
      "Kopš tā laika esmu izmantojis to pašu metodi arī profesionālās zvejniecības un akvakultūras jomā, izveidojot saistītu katalogu FisheriesSuccession.",
    ],
    costsTitle: "Ar kādām izmaksām saistīta uzturēšana",
    costs: [
      "Vislielākās šī kataloga izmaksas ir saistītas nevis ar pašu vietni, bet gan ar datiem: katra resursa atrašanu, pārbaudi tā avotā un, ja avota izmantošanas nosacījumi to prasa, atļaujas saņemšanu pirms publicēšanas. Bez šādas atļaujas resurss netiek publicēts.",
      "Katalogā ir vairāk nekā 700 resursu aprakstu no vismaz 12 valstīm, kas pamatoti ar vairāk nekā tūkstoti avotu un vairākiem tūkstošiem precīzu citātu.",
      "Kad šis darbs ir paveikts, tehniskā infrastruktūra ir vienkārša: no datiem tiek ģenerēta statiska tīmekļa vietne, kas tiek mitināta GitHub Pages bez maksas, kamēr repozitorijs ir publiski pieejams. Domēns farmsuccession.eu un tā DNS tiek uzturēti pie OVH, un domēna reģistrācijas atjaunošana ir regulāri izdevumi.",
      "Lēmumu par publicēšanu pieņemu manuāli. Laiku joprojām prasa pārbaudes, vai avoti nav mainījušies vai pazuduši, kā arī jaunu resursu pievienošana, vienmēr ievērojot vienu un to pašu kritēriju — tiem jāpalīdz kādam uzsākt saimniekošanu, turpināt saimniekot vai nodot saimniecību. Par OVH saziņai paredzēto e-pasta pastkastīti samaksāju vienu reizi. Kamēr saglabāju domēnu, par to nav jāmaksā papildus. Ziņojumu veidlapai izmantoju Formspree bezmaksas plānu, bet lapu skatījumu uzskaitei — GoatCounter bezmaksas plānu.",
    ],
    free: [
      "Kataloga veidošanai un uzturēšanai man ir arī profesionāla vērtība. Tas ir reāls, publiski pieejams manu darbu portfolio, kurā varu izmantot un parādīt savas programmatūras izstrādes prasmes, izmēģināt jaunas pieejas, mācīties un izrādīt iniciatīvu. Savā profesionālajā pieredzē esmu pārliecinājies, ka vēlme mācīties un uzņemties iniciatīvu tiek novērtēta. Šis projekts piešķir šiem centieniem praktisku mērķi.",
      "Bezmaksas piekļuve nenozīmē, ka izmaksu nav: es projektā ieguldu savu brīvo laiku, nesaņemot par to samaksu. Lai labāk izmantotu brīvo laiku, lietoju arī dažus maksas rīkus, tostarp mākslīgo intelektu. Daži abonementi nav obligāti vai tiek izmantoti arī citos projektos. Es neplānoju tos visus uzturēt bezgalīgi. Publicētā statiskā vietne var turpināt darboties arī bez šiem izstrādes rīku abonementiem. Izpētē un uzturēšanā izmantoju programmatūru un mākslīgā intelekta rīkus. To sniegtie rezultāti paši par sevi nav pierādījumi un neaizstāj pirmavotus, cilvēka veiktu pārbaudi vai speciālistu vērtējumu.",
      "Personīgais un profesionālais ieguvums, ko man sniedz šis projekts, ļauj piedāvāt katalogu bez maksas, un tas arī turpmāk būs bezmaksas. Publicēšanas atļaujas piešķiršana organizācijai nekad neko nemaksā. Projekta uzturēšana nākotnē nav garantēta.",
    ],
  },
  sv: {
    link: "Varför FarmSuccession finns",
    personalTitle: "Personen bakom projektet",
    title: "Varför generationsskifte inom jordbruket är viktigt",
    originTitle: "Hur idén förändrades",
    freeTitle: "Varför tillgången är kostnadsfri",
    personal: [
      "Jag heter José Antonio Cano Trigueros och arbetar som mjukvaruutvecklare. Jag arbetar professionellt med teknik, bland annat i en verksamhet som för samman jordbrukarnas produkter med konsumenterna. FarmSuccession är ett personligt projekt.",
      "På fritiden sköter jag fruktträd på ett litet markområde och försöker främja den biologiska mångfalden, till exempel med insektshotell. Jag är inte yrkesverksam jordbrukare. Erfarenheten ger mig en närmare kontakt med vissa delar av livet på landsbygden, men det är något helt annat än att driva ett jordbruksföretag.",
    ],
    paragraphs: [
      "Det är viktigt för mig att nya generationer har en verklig möjlighet att producera livsmedel och fortsätta bedriva jordbruk. Tillgång till mark är en del av den vägen, tillsammans med finansiering, utbildning och rådgivning. När ett jordbruksföretag saknar en efterträdare oroar jag mig för dess framtid och för den kunskap som har byggts upp kring verksamheten.",
      "Jag vill att jordbruk ska vara ett livskraftigt yrkesval som också ger människor möjlighet att ta hand om sin omgivning och förbättra sina arbetsmetoder. Det engagemanget fick mig att undersöka generationsskiften inom jordbruket och gav projektet dess namn. En resursförteckning kan inte lösa dessa svårigheter, men den kan göra befintligt stöd lättare att hitta.",
    ],
    origin: [
      "Den ursprungliga idén var kommersiell. Jag undersökte möjligheten att skapa en plattform eller markbank som skulle föra samman gårdsägare med personer som ville ta över deras jordbruksföretag. När jag undersökte frågan upptäckte jag att det redan fanns specialiserade förmedlare inom området och att det finns mänskliga, juridiska och ekonomiska svårigheter som inte löses bara genom att två personer får kontakt med varandra.",
      "Jag upptäckte också användbara resurser som var spridda bland europeiska myndigheter, föreningar och andra organisationer. I stället för att göra om deras arbete valde jag att ordna beskrivningar och länkar så att människor lättare skulle kunna hitta dem som erbjuder resurserna. Det blev FarmSuccession, en oberoende, dokumenterad resursförteckning. Den förmedlar inte överlåtelser, handlägger inte ansökningar och ersätter inte officiella källor eller kvalificerad rådgivning.",
      "Sedan dess har jag använt samma metod för yrkesfiske och vattenbruk i en systerförteckning, FisheriesSuccession.",
    ],
    costsTitle: "Vad det kostar att underhålla förteckningen",
    costs: [
      "Det kostsamma med den här förteckningen är inte webbplatsen utan uppgifterna: att hitta varje resurs, kontrollera den mot dess källa och, när källans villkor kräver det, få tillstånd innan den publiceras. Utan det tillståndet publiceras den inte.",
      "Förteckningen innehåller fler än 700 dokumenterade resurser från minst 12 länder, med stöd av fler än tusen källor och tusentals ordagranna citat.",
      "När det arbetet är gjort är den tekniska infrastrukturen enkel: en statisk webbplats som skapas utifrån uppgifterna och ligger hos GitHub Pages, utan kostnad så länge kodförrådet är offentligt. Domänen farmsuccession.eu och dess DNS hanteras av OVH. Förnyelsen av domänregistreringen är en återkommande kostnad.",
      "Beslut om publicering fattas manuellt. Det som fortfarande tar tid är att kontrollera att källorna inte har ändrats eller försvunnit och att lägga till nya resurser, alltid enligt samma kriterium: de ska hjälpa någon att starta, driva vidare eller överlåta ett jordbruksföretag. Jag betalade en engångsavgift för kontaktadressens e-postlåda hos OVH. Den medför inga ytterligare kostnader så länge jag behåller domänen. Jag använder Formsprees kostnadsfria tjänstenivå för kontaktformuläret och GoatCounters kostnadsfria tjänstenivå för att räkna sidvisningar.",
    ],
    free: [
      "Att bygga och underhålla förteckningen har också ett yrkesmässigt värde för mig. Det är en verklig, offentlig portfolio där jag kan använda och visa mina kunskaper inom mjukvaruutveckling, prova nya saker, lära mig och visa initiativförmåga. Under mitt yrkesliv har jag märkt att viljan att lära sig och ta initiativ uppskattas. Det här projektet ger det arbetet ett praktiskt syfte.",
      "Kostnadsfri tillgång betyder inte att verksamheten saknar kostnader. Jag lägger ner obetald tid på min fritid. Jag använder vissa verktyg som kostar pengar, bland annat AI, för att bättre utnyttja min fritid. Vissa prenumerationer är valfria eller delas med andra projekt. Jag har inte för avsikt att behålla alla på obestämd tid. Den publicerade statiska webbplatsen kan fortsätta fungera utan dessa prenumerationer på utvecklingsverktyg. Jag använder programvara och AI-verktyg som stöd vid informationssökning och underhåll. Deras resultat utgör inte i sig belägg och ersätter inte originalkällor, mänsklig granskning eller sakkunniga bedömningar.",
      "Det personliga och yrkesmässiga värde som projektet ger mig gör att jag kan erbjuda förteckningen kostnadsfritt, och den kommer att förbli kostnadsfri. Det kostar aldrig en organisation något att ge tillstånd till publicering. Framtida underhåll kan inte garanteras.",
    ],
  },
  cs: {
    link: "Proč vznikl FarmSuccession",
    personalTitle: "Kdo za projektem stojí",
    title: "Proč je předávání zemědělských podniků důležité",
    originTitle: "Jak se původní myšlenka změnila",
    freeTitle: "Proč je přístup zdarma",
    personal: [
      "Jmenuji se José Antonio Cano Trigueros a jsem softwarový vývojář. Profesně se věnuji technologiím, mimo jiné v prostředí, které propojuje zemědělce nabízející své produkty se spotřebiteli. FarmSuccession je můj osobní projekt.",
      "Mimo práci se starám o ovocné stromy na malém pozemku a snažím se podporovat biologickou rozmanitost, například pomocí úkrytů pro hmyz. Nejsem profesionální zemědělec. Tato zkušenost mi přibližuje některé stránky života na venkově, ale od vedení zemědělského podniku se výrazně liší.",
    ],
    paragraphs: [
      "Záleží mi na tom, aby nové generace měly skutečnou možnost vyrábět potraviny a pokračovat v zemědělství. Přístup k půdě je součástí této cesty, stejně jako financování, vzdělávání a poradenství. Když zemědělský podnik nemá nástupce, mám obavy o jeho budoucnost i o znalosti, které se v něm za léta hospodaření nashromáždily.",
      "Chtěl bych, aby zemědělství bylo životaschopnou volbou, která lidem zároveň umožní pečovat o své okolí a zlepšovat způsoby hospodaření. Zájem o tuto problematiku mě přivedl ke zkoumání předávání zemědělských podniků a dal tomuto projektu jeho název. Samotný přehled tyto obtíže nevyřeší, ale může usnadnit hledání existující podpory.",
    ],
    origin: [
      "Původní myšlenka byla komerční. Zvažoval jsem vytvoření platformy nebo pozemkové banky, která by propojovala vlastníky zemědělských podniků se zájemci o jejich převzetí. Při průzkumu jsem zjistil, že v této oblasti již působí specializovaní zprostředkovatelé a že existují lidské, právní a ekonomické obtíže, které pouhé seznámení dvou lidí nevyřeší.",
      "Objevil jsem také užitečné zdroje rozptýlené mezi evropskými úřady, sdruženími a dalšími organizacemi. Místo toho, abych jejich práci opakoval, rozhodl jsem se uspořádat popisy a odkazy tak, aby lidé mohli tyto poskytovatele najít. Tak vznikl FarmSuccession, nezávislý dokumentační přehled. Nezprostředkovává převody podniků, nevyřizuje žádosti a nenahrazuje oficiální zdroje ani odborné poradenství.",
      "Stejný postup jsem následně použil také v oblasti profesionálního rybolovu a akvakultury v sesterském projektu FisheriesSuccession.",
    ],
    costsTitle: "Kolik stojí správa přehledu",
    costs: [
      "Nejnákladnější částí tohoto přehledu není samotný web, ale údaje: vyhledání každého zdroje, jeho ověření podle původních informací a v případech, kdy to podmínky vyžadují, získání svolení před zveřejněním. Bez takového svolení se zdroj nezveřejní.",
      "Přehled obsahuje více než 700 položek z nejméně 12 zemí, doložených více než tisícem zdrojů informací a tisíci doslovných citací.",
      "Po dokončení této práce je technické zázemí jednoduché: statický web vytvořený z údajů a provozovaný na GitHub Pages bez poplatků, dokud je repozitář veřejný. Doménu farmsuccession.eu a její DNS spravuje OVH. Prodlužování registrace domény představuje pravidelný výdaj.",
      "O zveřejnění rozhoduji osobně. Čas mi nadále zabírá kontrola, zda se zdroje nezměnily nebo nezmizely, a přidávání nových zdrojů, vždy podle stejného kritéria: mají někomu pomoci začít hospodařit, pokračovat v hospodaření nebo předat zemědělský podnik. Za kontaktní e-mailovou schránku u OVH jsem zaplatil jednorázově. Dokud si doménu ponechám, neplatím za schránku žádný další poplatek. Pro kontaktní formulář využívám bezplatnou variantu Formspree a pro počítání zobrazení stránek bezplatnou variantu GoatCounter.",
    ],
    free: [
      "Vytváření a správa přehledu mají pro mě také profesní hodnotu. Je to skutečné veřejné portfolio, ve kterém mohu uplatňovat a předvádět své dovednosti v oblasti vývoje softwaru, experimentovat, učit se a projevovat iniciativu. Během své profesní dráhy jsem zjistil, že ochota učit se a přicházet s vlastní iniciativou je ceněná. Tento projekt dává takovému úsilí praktický smysl.",
      "Bezplatný přístup neznamená, že projekt nemá žádné náklady. Věnuji mu svůj volný čas bez nároku na odměnu. Používám některé placené nástroje, včetně umělé inteligence, abych svůj volný čas využil lépe. Některá předplatná jsou nepovinná nebo je využívám i v jiných projektech. Nemám v úmyslu ponechat si všechna natrvalo. Zveřejněný statický web může fungovat i bez těchto předplatných vývojových nástrojů. K průzkumu a správě využívám software a nástroje umělé inteligence. Jejich výstupy samy o sobě nejsou důkazem a nenahrazují původní zdroje, lidskou kontrolu ani odborný úsudek.",
      "Osobní a profesní přínos tohoto projektu mi umožňuje nabízet přehled zdarma a přístup k němu zůstane bezplatný. Udělení svolení ke zveřejnění nestojí organizaci nikdy nic. Budoucí správa přehledu není zaručena.",
    ],
  },
  sk: {
    link: "Prečo FarmSuccession vznikol",
    personalTitle: "Kto stojí za projektom",
    title: "Prečo je generačná výmena v poľnohospodárstve dôležitá",
    originTitle: "Ako sa pôvodná myšlienka zmenila",
    freeTitle: "Prečo je prístup bezplatný",
    personal: [
      "Volám sa José Antonio Cano Trigueros a som softvérový vývojár. Profesijne sa venujem technológiám, okrem iného v prostredí, ktoré spája produkty poľnohospodárov so spotrebiteľmi. FarmSuccession je môj osobný projekt.",
      "Mimo práce sa na malom pozemku starám o ovocné stromy a snažím sa podporovať biodiverzitu, napríklad vytváraním úkrytov pre hmyz. Nie som profesionálny poľnohospodár. Táto skúsenosť mi približuje niektoré stránky života na vidieku, ale veľmi sa líši od vedenia poľnohospodárskeho podniku.",
    ],
    paragraphs: [
      "Záleží mi na tom, aby nové generácie mali reálnu možnosť produkovať potraviny a pokračovať v poľnohospodárskej činnosti. Súčasťou tejto cesty je prístup k pôde, ako aj financovanie, vzdelávanie a poradenstvo. Keď poľnohospodársky podnik nemá nástupcu, robí mi starosti jeho budúcnosť aj osud poznatkov, ktoré sa v ňom postupne nahromadili.",
      "Chcel by som, aby poľnohospodárstvo bolo životaschopnou voľbou, ktorá ľuďom zároveň umožní starať sa o svoje okolie a zlepšovať spôsoby hospodárenia. Tento záujem ma priviedol k skúmaniu generačnej výmeny v poľnohospodárstve a dal tomuto projektu jeho názov. Katalóg tieto ťažkosti nedokáže vyriešiť, ale môže uľahčiť hľadanie existujúcej podpory.",
    ],
    origin: [
      "Pôvodná myšlienka bola komerčná. Uvažoval som o platforme alebo pozemkovej banke, ktorá by prepájala vlastníkov poľnohospodárskych podnikov so záujemcami o ich prevzatie. Pri prieskume som zistil, že v tejto oblasti už pôsobia špecializovaní sprostredkovatelia a že existujú ľudské, právne a ekonomické ťažkosti, ktoré nemožno vyriešiť len vzájomným zoznámením dvoch ľudí.",
      "Objavil som aj užitočné zdroje roztrúsené medzi európskymi orgánmi verejnej správy, združeniami a ďalšími organizáciami. Namiesto opakovania ich práce som sa rozhodol usporiadať opisy a odkazy, aby ľudia mohli týchto poskytovateľov nájsť. Tak vznikol FarmSuccession, nezávislý zdokumentovaný katalóg. Nesprostredkúva prevody, nespracúva žiadosti a nenahrádza oficiálne zdroje ani odborné poradenstvo.",
      "Rovnakú metodiku som odvtedy použil aj v oblasti komerčného rybolovu a akvakultúry v sesterskom katalógu FisheriesSuccession.",
    ],
    costsTitle: "Koľko stojí údržba katalógu",
    costs: [
      "Nákladnou súčasťou tohto katalógu nie je webová stránka, ale údaje: vyhľadanie každého zdroja, jeho overenie na základe pôvodného zdroja a získanie povolenia pred zverejnením tam, kde to vyžadujú podmienky použitia. Bez takéhoto povolenia sa zdroj nezverejní.",
      "Katalóg obsahuje viac ako 700 záznamov z najmenej 12 krajín, ktoré sú podložené viac ako tisíckou zdrojov a tisíckami doslovných citácií.",
      "Po dokončení tejto práce je technická infraštruktúra jednoduchá: statická webová stránka generovaná z údajov a umiestnená v službe GitHub Pages, bez poplatkov, pokiaľ je repozitár verejný. Doména farmsuccession.eu a jej DNS sú spravované prostredníctvom OVH a predlžovanie registrácie domény je pravidelným výdavkom.",
      "O zverejnení rozhodujem individuálne. Čas si naďalej vyžaduje overovanie, či sa zdroje nezmenili alebo nezanikli, a pridávanie nových zdrojov, vždy podľa rovnakého kritéria: musia niekomu pomáhať začať poľnohospodársku činnosť, pokračovať v nej alebo previesť poľnohospodársky podnik. Za kontaktnú e-mailovú schránku v OVH som zaplatil jednorazovo. Kým si ponechám doménu, za schránku už neplatím ďalšie poplatky. Na kontaktný formulár používam bezplatnú verziu služby Formspree a na počítanie zobrazení stránok bezplatnú verziu služby GoatCounter.",
    ],
    free: [
      "Tvorba a údržba katalógu majú pre mňa aj profesijnú hodnotu. Je to skutočné verejné portfólio, v ktorom môžem uplatňovať a preukazovať svoje zručnosti v oblasti vývoja softvéru, experimentovať, učiť sa a prejavovať iniciatívu. Vo svojej profesijnej kariére som zistil, že ochota učiť sa a prejavovať iniciatívu sa cení. Tento projekt dáva môjmu úsiliu praktický zmysel.",
      "Bezplatný prístup neznamená, že neexistujú náklady. Venujem projektu svoj voľný čas bez finančnej odmeny. Používam aj niektoré platené nástroje vrátane umelej inteligencie, aby som lepšie využil svoj voľný čas. Niektoré predplatné služby sú voliteľné alebo ich využívam aj pri iných projektoch. Nemám v úmysle platiť za všetky neobmedzene dlho. Zverejnená statická stránka môže fungovať aj bez týchto predplatných služieb určených na vývoj. Softvérové nástroje a umelú inteligenciu používam ako pomôcku pri prieskume a údržbe. Ich výstupy samy osebe nie sú dôkazom a nenahrádzajú pôvodné zdroje, kontrolu človekom ani odborný úsudok.",
      "Osobná a profesijná hodnota, ktorú mi projekt prináša, mi umožňuje poskytovať katalóg bezplatne a bezplatný aj zostane. Udelenie povolenia na zverejnenie organizáciu nikdy nič nestojí. Budúca údržba katalógu nie je zaručená.",
    ],
  },
  lt: {
    link: "Kodėl sukurtas FarmSuccession",
    personalTitle: "Kas sukūrė šį projektą",
    title: "Kodėl svarbus ūkių perėmimas ir perdavimas",
    originTitle: "Kaip keitėsi idėja",
    freeTitle: "Kodėl katalogas nemokamas",
    personal: [
      "Esu José Antonio Cano Trigueros, programuotojas. Mano profesinė veikla susijusi su technologijomis, taip pat dirbu aplinkoje, padedančioje ūkininkų produktams pasiekti vartotojus. FarmSuccession yra mano asmeninis projektas.",
      "Laisvalaikiu nedideliame žemės sklype prižiūriu vaismedžius ir stengiuosi skatinti biologinę įvairovę, pavyzdžiui, įrengdamas prieglobsčius vabzdžiams. Nesu profesionalus ūkininkas. Ši patirtis padeda geriau pažinti kai kuriuos kaimo gyvenimo aspektus, tačiau labai skiriasi nuo ūkio valdymo.",
    ],
    paragraphs: [
      "Man rūpi, ar naujos kartos turi realią galimybę gaminti maistą ir tęsti ūkininkavimą. Galimybė naudotis žeme yra svarbi šio kelio dalis, kaip ir finansavimas, mokymai bei konsultacijos. Kai ūkis neturi perėmėjo, man rūpi ir jo ateitis, ir per daugelį metų jame sukauptos žinios.",
      "Noriu, kad ūkininkavimas būtų perspektyvus pasirinkimas, kuris taip pat leistų žmonėms rūpintis savo aplinka ir tobulinti ūkininkavimo praktiką. Šis rūpestis paskatino mane domėtis ūkių perėmimu ir perdavimu bei davė projektui pavadinimą. Katalogas negali išspręsti šių sunkumų, tačiau gali padėti lengviau rasti jau teikiamą pagalbą.",
    ],
    origin: [
      "Pradinė idėja buvo komercinė: nagrinėjau galimybę sukurti platformą arba žemės banką, kuris sujungtų ūkių savininkus su norinčiais jų ūkius perimti. Tyrinėdamas sužinojau, kad šioje srityje jau dirba specializuoti tarpininkai, taip pat susiduriama su žmogiškaisiais, teisiniais ir ekonominiais sunkumais, kurių neįmanoma išspręsti vien supažindinus du žmones.",
      "Taip pat radau naudingų išteklių, išsibarsčiusių po įvairių Europos valdžios institucijų, asociacijų ir kitų organizacijų informacijos šaltinius. Užuot kartojęs jų darbą, nusprendžiau sutvarkyti aprašymus ir nuorodas, kad žmonės galėtų rasti tuos paslaugų teikėjus. Taip atsirado FarmSuccession – nepriklausomas, dokumentais pagrįstas katalogas. Jis netarpininkauja perduodant ūkius, nenagrinėja paraiškų ir nepakeičia oficialių šaltinių ar specialistų konsultacijų.",
      "Vėliau tą patį metodą pritaikiau verslinei žvejybai ir akvakultūrai giminingame kataloge FisheriesSuccession.",
    ],
    costsTitle: "Kiek kainuoja katalogo priežiūra",
    costs: [
      "Daugiausia šiame kataloge kainuoja ne pati svetainė, o duomenys: kiekvieno ištekliaus paieška, tikrinimas pagal šaltinį ir, jei to reikalauja šaltinio sąlygos, leidimo gavimas prieš skelbiant. Negavus tokio leidimo, išteklius neskelbiamas.",
      "Kataloge yra daugiau kaip 700 įrašų iš bent 12 šalių, pagrįstų daugiau nei tūkstančiu šaltinių ir tūkstančiais pažodinių citatų.",
      "Atlikus šį darbą, infrastruktūra yra paprasta: iš duomenų sugeneruojama statinė svetainė, kuri nemokamai talpinama GitHub Pages platformoje, kol saugykla išlieka vieša. Domenas farmsuccession.eu ir jo DNS tvarkomi per OVH, o domeno registracijos pratęsimas yra pasikartojanti išlaida.",
      "Sprendimą skelbti informaciją priimu pats. Laiko vis dar reikia tikrinant, ar šaltiniai nepasikeitė arba nedingo, ir įtraukiant naujus išteklius pagal tą patį kriterijų: jie padeda žmogui pradėti ūkininkauti, tęsti ūkio veiklą arba ūkį perduoti. Už OVH kontaktinę el. pašto dėžutę sumokėjau vieną kartą. Kol išlaikau domeną, papildomai už ją mokėti nereikia. Pranešimų formai naudoju nemokamą Formspree planą, o puslapių peržiūroms skaičiuoti – nemokamą GoatCounter planą.",
    ],
    free: [
      "Katalogo kūrimas ir priežiūra man naudingi ir profesiniu požiūriu. Tai realus, viešas mano darbų aplankas, kuriame galiu pritaikyti ir parodyti programinės įrangos kūrimo įgūdžius, eksperimentuoti, mokytis ir rodyti iniciatyvą. Savo profesinėje veikloje pastebėjau, kad noras mokytis ir imtis iniciatyvos yra vertinamas. Šis projektas suteikia šioms pastangoms praktinį tikslą.",
      "Nemokama prieiga nereiškia, kad nėra išlaidų: skiriu savo asmeninį laiką, už kurį negaunu atlygio. Naudoju kai kurias mokamas priemones, įskaitant dirbtinį intelektą, kad geriau išnaudočiau laisvalaikį. Kai kurios prenumeratos neprivalomos arba naudojamos ir kituose projektuose. Neketinu jų visų išlaikyti neribotą laiką. Paskelbta statinė svetainė gali toliau veikti be šių kūrimui skirtų prenumeratų. Programinės įrangos ir dirbtinio intelekto priemones naudoju informacijai tirti ir katalogui prižiūrėti. Jų rezultatai patys savaime nėra įrodymai ir nepakeičia originalių šaltinių, žmogaus atliekamos peržiūros ar specialistų vertinimo.",
      "Asmeninė ir profesinė projekto nauda leidžia man suteikti nemokamą prieigą prie katalogo. Ji ir toliau bus nemokama. Leidimo skelbti informaciją suteikimas organizacijai niekada nieko nekainuoja. Tolesnė katalogo priežiūra nėra garantuojama.",
    ],
  },
  sl: {
    link: "Zakaj obstaja FarmSuccession",
    personalTitle: "O ustanovitelju projekta",
    title: "Zakaj je prenos kmetij pomemben",
    originTitle: "Kako se je zamisel spreminjala",
    freeTitle: "Zakaj je dostop brezplačen",
    personal: [
      "Sem José Antonio Cano Trigueros, razvijalec programske opreme. Poklicno delujem na področju tehnologije, tudi v okolju, ki povezuje kmetijske pridelke s potrošniki. FarmSuccession je moj osebni projekt.",
      "Zunaj delovnega časa skrbim za sadno drevje na manjši parceli in poskušam spodbujati biotsko raznovrstnost, na primer z zavetišči za žuželke. Nisem poklicni kmet. Ta izkušnja mi približa nekatere vidike podeželja, vendar se zelo razlikuje od vodenja kmetijskega gospodarstva.",
    ],
    paragraphs: [
      "Pomembno mi je, da imajo nove generacije resnično možnost pridelovati hrano in nadaljevati kmetovanje. Dostop do zemljišč je del te poti, skupaj s financiranjem, usposabljanjem in svetovanjem. Kadar kmetija nima naslednika, me skrbi za njeno prihodnost in za znanje, ki se je na njej nabiralo.",
      "Želim si, da bi bilo kmetovanje izvedljiva poklicna izbira, ki ljudem omogoča tudi skrb za okolico in izboljševanje načinov dela. Ta skrb me je spodbudila k raziskovanju prenosa kmetij in dala projektu njegovo ime. Imenik teh težav ne more rešiti, lahko pa olajša iskanje obstoječe podpore.",
    ],
    origin: [
      "Prvotna zamisel je bila komercialna. Raziskoval sem možnost platforme ali zemljiške banke, ki bi povezovala lastnike kmetij z osebami, zainteresiranimi za prevzem. Raziskovanje je pokazalo, da na tem področju že delujejo specializirani posredniki in da obstajajo medosebne, pravne in gospodarske težave, ki jih ni mogoče rešiti zgolj s povezovanjem dveh oseb.",
      "Odkril sem tudi koristne vire, razpršene med evropskimi upravnimi organi, združenji in drugimi organizacijami. Namesto da bi ponavljal njihovo delo, sem se odločil urediti opise in povezave, da bi ljudje lažje našli te ponudnike. Tako je nastal FarmSuccession, neodvisen dokumentarni imenik. Ne posreduje pri prenosih, ne obravnava vlog in ne nadomešča uradnih virov ali strokovnega svetovanja.",
      "Od takrat sem enak način dela uporabil tudi za gospodarski ribolov in akvakulturo v sorodnem imeniku FisheriesSuccession.",
    ],
    costsTitle: "Stroški vzdrževanja",
    costs: [
      "Najdražji del tega imenika ni spletišče, temveč podatki: iskanje posameznih virov, preverjanje informacij v teh virih in pridobivanje dovoljenja pred objavo, kadar ga zahtevajo pogoji uporabe. V takem primeru brez dovoljenja vsebine ne objavim.",
      "Imenik vsebuje več kot 700 zapisov iz najmanj 12 držav, podprtih z več kot tisoč viri in več tisoč dobesednimi navedki.",
      "Ko je to delo opravljeno, je infrastruktura preprosta. Gre za statično spletišče, ustvarjeno iz podatkov, ki brezplačno gostuje na GitHub Pages, dokler je repozitorij javen. Domena farmsuccession.eu in njeni zapisi DNS so pri ponudniku OVH. Podaljševanje registracije domene je ponavljajoč se strošek.",
      "O objavi se odločam sam, brez avtomatizacije. Čas mi še vedno vzameta preverjanje, ali so se viri spremenili ali izginili, in dodajanje novih virov, vedno po istem merilu: pomagati morajo nekomu pri začetku ali nadaljevanju kmetovanja oziroma pri prenosu kmetije. Za kontaktni e-poštni predal pri OVH sem plačal enkrat. Dokler obdržim domeno, zanj ni dodatnih stroškov. Za obrazec za obvestila uporabljam brezplačni paket storitve Formspree, za štetje ogledov strani pa brezplačni paket storitve GoatCounter.",
    ],
    free: [
      "Izdelava in vzdrževanje imenika imata zame tudi poklicno vrednost. Gre za resničen, javno dostopen prikaz mojega dela, pri katerem lahko uporabljam in pokažem svoje znanje razvoja programske opreme, preizkušam nove stvari, se učim in izkazujem samoiniciativnost. Na svoji poklicni poti sem ugotovil, da sta pripravljenost na učenje in samoiniciativnost cenjeni. Ta projekt daje temu trudu praktičen namen.",
      "Brezplačen dostop ne pomeni, da ni stroškov. Projektu namenjam svoj prosti čas brez plačila. Uporabljam nekatera plačljiva orodja, vključno z umetno inteligenco, da lahko bolje izkoristim prosti čas. Nekatere naročnine so neobvezne ali jih uporabljam tudi pri drugih projektih. Ne nameravam jih vseh ohraniti za nedoločen čas. Objavljeno statično spletišče lahko deluje tudi brez teh naročnin na razvojna orodja. Programska orodja in orodja umetne inteligence uporabljam kot pomoč pri raziskovanju in vzdrževanju. Njihovi rezultati sami po sebi niso dokaz in ne nadomeščajo izvirnih virov, človeškega pregleda ali strokovne presoje.",
      "Osebna in poklicna vrednost, ki mi jo prinaša projekt, mi omogoča, da je imenik brezplačno dostopen in bo tak tudi ostal. Organizacija za izdajo dovoljenja za objavo nikoli ničesar ne plača. Vzdrževanje v prihodnosti ni zagotovljeno.",
    ],
  },
  bg: {
    link: "Защо съществува FarmSuccession",
    personalTitle: "Човекът зад проекта",
    title: "Защо приемствеността в земеделието е важна",
    originTitle: "Как се промени идеята",
    freeTitle: "Защо достъпът е безплатен",
    personal: [
      "Казвам се José Antonio Cano Trigueros и съм софтуерен разработчик. Работя в областта на технологиите, включително в среда, която свързва продукцията на земеделските стопани с потребителите. FarmSuccession е мой личен проект.",
      "Извън работата си се грижа за овощни дървета в малък парцел и се опитвам да насърчавам биологичното разнообразие, например чрез укрития за насекоми. Не съм професионален земеделски стопанин. Този опит ме доближава до някои страни на живота в селските райони, но е много различен от управлението на земеделско стопанство.",
    ],
    paragraphs: [
      "За мен е важно дали новите поколения имат реална възможност да произвеждат храна и да продължат да се занимават със земеделие. Достъпът до земя е част от този път, наред с финансирането, обучението и консултациите. Когато едно земеделско стопанство няма приемник, ме тревожи както неговото бъдеще, така и съдбата на натрупаните през годините знания.",
      "Искам земеделието да бъде реалистичен избор на професия, който същевременно позволява на хората да се грижат за околната среда и да подобряват практиките си. Тази загриженост ме накара да проуча приемствеността в земеделието и даде името на проекта. Един справочник не може да реши тези трудности, но може да улесни намирането на вече съществуваща подкрепа.",
    ],
    origin: [
      "Първоначалната идея беше търговска: проучвах възможността за създаване на платформа или поземлена банка, която да свързва собственици на земеделски стопанства с хора, заинтересовани да ги поемат. Проучването показа, че в тази област вече работят специализирани посредници и че има човешки, правни и икономически трудности, които не могат да бъдат решени само чрез свързването на двама души.",
      "Открих също полезни ресурси, разпръснати сред различни европейски администрации, сдружения и други организации. Вместо да повтарям тяхната работа, избрах да подредя описанията и връзките, за да могат хората да намерят организациите, които предоставят тези ресурси. Така се появи FarmSuccession — независим справочник с документирана информация. Той не посредничи при прехвърляне на стопанства, не обработва заявления и не замества официалните източници или специализираните консултации.",
      "Оттогава приложих същия метод и в областта на професионалния риболов и аквакултурите чрез сродния справочник FisheriesSuccession.",
    ],
    costsTitle: "Какво струва поддръжката",
    costs: [
      "Най-скъпата част от този справочник не е самият уебсайт, а данните: откриването на всеки ресурс, проверката му спрямо източника и получаването на разрешение преди публикуване, когато условията на източника го изискват. Без такова разрешение ресурсът не се публикува.",
      "Справочникът съдържа над 700 ресурса от поне 12 държави, подкрепени от над хиляда източника и хиляди дословни цитати.",
      "След като тази работа е свършена, инфраструктурата е проста: статичен уебсайт, генериран от данните и хостван безплатно в GitHub Pages, докато хранилището е публично. Домейнът farmsuccession.eu и неговата DNS услуга са в OVH, а подновяването на регистрацията на домейна е периодичен разход.",
      "Решението за публикуване се взема ръчно. Това, което продължава да отнема време, е проверката дали източниците са се променили или изчезнали, както и добавянето на нови ресурси, винаги по един и същ критерий: те помагат на някого да създаде, продължи дейността на или прехвърли земеделско стопанство. Платих еднократно за електронната поща за контакт в OVH. За нея няма допълнителна такса, докато запазвам домейна. Използвам безплатния план на Formspree за формуляра за съобщения и безплатния план на GoatCounter за отчитане на преглежданията на страниците.",
    ],
    free: [
      "Създаването и поддържането на справочника има и професионална стойност за мен. Това е реално публично портфолио, в което мога да прилагам и демонстрирам уменията си в разработването на софтуер, да експериментирам, да се уча и да проявявам инициативност. В професионалното си развитие съм установил, че желанието за учене и проявата на инициативност се ценят. Този проект дава практическа цел на тези усилия.",
      "Безплатният достъп не означава, че няма разходи: влагам лично време, за което не получавам заплащане. Използвам някои платени инструменти, включително изкуствен интелект, за да оползотворявам по-добре свободното си време. Някои абонаменти не са задължителни или се използват и за други проекти. Не възнамерявам да поддържам всички тях безсрочно. Публикуваният статичен сайт може да продължи да работи и без тези абонаменти за разработка. Използвам софтуерни инструменти и инструменти с изкуствен интелект за подпомагане на проучването и поддръжката. Получените от тях резултати сами по себе си не са доказателство и не заместват оригиналните източници, човешката проверка или експертната преценка.",
      "Личната и професионалната стойност, която получавам от проекта, ми позволява да предоставям справочника безплатно и той ще остане безплатен. Предоставянето на разрешение за публикуване никога не струва нищо на съответната организация. Бъдещата поддръжка не е гарантирана.",
    ],
  },
} as const satisfies Record<Language, FounderStory>;
