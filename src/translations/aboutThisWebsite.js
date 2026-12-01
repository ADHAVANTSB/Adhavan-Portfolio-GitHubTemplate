const about = {
  en: {
    goBack: "Go Back",
    about: "About this website",
    code: "Original source",
    altBaseString: "Adhavan T S B - About this website -",
    navLabel: "Contents",
    mobileButton: "Navigation Menu",
    intro: {
      title: "A developer profile that behaves like a small product.",
      lead: "This site is a GitHub-inspired portfolio for Adhavan T S B. It borrows the familiar shape of a developer profile: a README, pinned projects, contribution activity, case studies, notes, a quiz and a place to talk. The implementation is based on Emanuele Sgroi's open-source portfolio under the Custom Portfolio License v1.0; the content, branding and project data are Adhavan's.",
    },
    rightBar: {
      title: "About this build",
      paragraph:
        "A Next.js App Router portfolio with a local content layer, optional CMS and database integrations, and honest states when credentials are missing.",
      viewGitHub: "Adhavan on GitHub",
      top: "Back to top",
      bottom: "Go to bottom",
    },
    sections: [
      {
        id: "why-built",
        group: "Introduction",
        title: "Why this shape",
        paragraphs: [
          "Most portfolios are a hero, a grid of cards and a contact form. That works, but it does not show how a developer reads, documents and maintains their own work. A GitHub profile does. It has a README, pinned repositories, a contribution graph and a clear separation between public and private work.",
          "This site keeps that vocabulary. Each project says whether its source is public, private or internal. Writing is separated from project documentation. The quiz and discussions exist because a portfolio can be useful, not only readable.",
        ],
      },
      {
        id: "technologies-used",
        group: "Introduction",
        title: "Key technologies",
        paragraphs: [
          "The application uses Next.js App Router with React, Tailwind CSS and Radix primitives. Content is local by default and can come from Contentful when a space is configured. Comments and AI quota can use Prisma with a PostgreSQL database, with in-memory fallbacks for local review.",
          "The most important technical choice is restraint: static content is server-rendered, and client JavaScript is reserved for controls that need state. The contribution graph, quiz, comment composer, theme switch and AI chat are the main interactive islands.",
        ],
      },
      {
        id: "github-style",
        group: "Design & UI",
        title: "GitHub-style interface",
        paragraphs: [
          "The shell uses a two-row navigation bar, a compact profile sidebar, a README card and pinned project cards. Borders are thin, spacing is deliberate and hover states are quiet. Contribution cells keep the familiar five-level green scale, but the site does not claim to be GitHub or to be endorsed by it.",
          "The visual language is implemented from scratch: colour tokens, layout classes and components are original code. The design direction is credited to Emanuele Sgroi's portfolio; no personal screenshots or branding from the original author are shipped.",
        ],
      },
      {
        id: "dark-mode",
        group: "Design & UI",
        title: "Dark and light themes",
        paragraphs: [
          "Both themes use the same semantic tokens: canvas, surface, border, text, accent and contribution levels. The theme is applied before paint so there is no flash, and the choice is stored in localStorage. When no choice exists, the site follows the operating system preference.",
        ],
      },
      {
        id: "responsiveness",
        group: "Design & UI",
        title: "Responsive behaviour",
        paragraphs: [
          "The desktop profile sidebar becomes a horizontal identity card on small screens. The two-row navigation collapses into a mobile menu while keeping the same destinations. Project pages move their metadata below the case study, and the contribution graph scrolls inside its own card rather than forcing the page sideways.",
          "Layouts are checked at 1440, 1280, 1024, 768, 390 and 360 pixels wide, including text zoom and keyboard focus states.",
        ],
      },
      {
        id: "nextjs",
        group: "Tech stack",
        title: "Next.js App Router",
        paragraphs: [
          "Routes are split between server wrappers and client views where interaction is required. Project and writing detail pages render their content on the server. Metadata, sitemap and robots are generated from the same content data, so a new project or note does not need a second SEO entry.",
        ],
      },
      {
        id: "contentful",
        group: "Tech stack",
        title: "Content layer",
        paragraphs: [
          "The original site used Contentful for every content type. This build keeps that adapter: when CONTENTFUL_SPACE_ID and CONTENTFUL_ACCESS_TOKEN are present, the same field shapes are fetched from Contentful. Without them, the site reads the local Adhavan content files, so it runs without a CMS account.",
          "Project write-ups and articles are stored as structured rich text. Images are local where possible, and project screenshots are omitted rather than invented when no verified screenshot exists.",
        ],
      },
      {
        id: "prisma",
        group: "Tech stack",
        title: "Comments and storage",
        paragraphs: [
          "The comments API supports Prisma with PostgreSQL when DATABASE_URL is configured. Without a database it uses a process-local store, which is enough to review the interface but is not durable across restarts. Writes are validated and rate-limited; administrative flags require an admin token.",
          "AI quota follows the same pattern: database-backed when available, in-memory otherwise. The app never presents a fallback as production persistence.",
        ],
      },
      {
        id: "ai-integration",
        group: "Tech stack",
        title: "ATSB AI",
        paragraphs: [
          "ATSB AI is the site assistant, built around an OpenAI-compatible chat endpoint. The full page supports project context, attachments and streaming. The floating quick-chat widget keeps a shorter conversation available everywhere.",
          "When OPENAI_API_KEY is absent, the assistant returns a clear configuration message instead of pretending to answer. Quota and rate limits are enforced server-side.",
        ],
      },
      {
        id: "welcome-page",
        group: "Features",
        title: "Welcome and activity",
        paragraphs: [
          "The home page is a profile README. It introduces Adhavan, lists the primary stack and shows pinned projects. The contribution card defaults to the real 364-day snapshot: 86 contributions across 25 active days, fetched on 1 December 2026. A word-art mode remains available as a clearly labelled visual toy.",
        ],
      },
      {
        id: "portfolio",
        group: "Features",
        title: "Portfolio",
        paragraphs: [
          "The portfolio has list and grid layouts, tag filtering, random project navigation and a link into ATSB AI. Every project states its visibility. Private and internal projects show a source-unavailable state rather than a fake repository or demo link.",
          "Project pages include an overview, problem and approach, features, architecture, responsibilities, the technology stack and an honest note about what cannot be shared. The screenshots tab stays empty when no verified screenshots exist.",
        ],
      },
      {
        id: "writings",
        group: "Features",
        title: "Writings",
        paragraphs: [
          "Three original technical notes cover a GitHub-style portfolio, a JWT checklist and reading a SQL Server execution plan. Articles have a table of contents, code blocks, share actions and related reading. The academic section is an honest empty state until verified papers exist.",
        ],
      },
      {
        id: "dev-quiz",
        group: "Features",
        title: "Dev quiz",
        paragraphs: [
          "The quiz contains 54 multiple-choice questions across C#, .NET, ASP.NET Core, Angular, TypeScript, SQL, Azure, Microservices and Data Engineering. A session picks a topic and a number of questions, then shows immediate feedback, an explanation, a score and a review of missed questions.",
        ],
      },
      {
        id: "discussion",
        group: "Features",
        title: "Discussions",
        paragraphs: [
          "Discussions are GitHub-style threads with pinned posts, labels, markdown preview, replies and reactions. The API persists comments when a database is configured; otherwise it uses a local fallback. Identity is a display name and avatar style, not an account system.",
        ],
      },
      {
        id: "contacts",
        group: "Features",
        title: "Contact",
        paragraphs: [
          "The contact page lists verified email, GitHub and LinkedIn links. The form validates input and uses EmailJS and reCAPTCHA when public keys are configured. If email is not configured, the form says so and points to the verified email address; it never reports a delivery that did not happen.",
        ],
      },
      {
        id: "languages",
        group: "Features",
        title: "Language switching",
        paragraphs: [
          "The interface supports English and Italian. The choice is stored in localStorage and a cookie so the server can render the correct language on the next request. Navigation, metadata and page copy use the same translation layer.",
        ],
      },
      {
        id: "hosting",
        group: "Deployment",
        title: "Build and deployment",
        paragraphs: [
          "The production build runs the Prisma client generation step and then next build. The start script serves the built app. Optional integrations are controlled by environment variables; no secret is exposed to the browser.",
          "The sitemap and robots routes use NEXT_PUBLIC_BASE_URL or NEXT_PUBLIC_SITE_URL, falling back to localhost during development.",
        ],
      },
      {
        id: "future-plans",
        group: "Deployment",
        title: "What comes next",
        paragraphs: [
          "Next steps are practical: add verified screenshots when they can be shared, connect a durable database for discussions, and keep the content current as projects change. Features are added only when they make the work easier to understand or use.",
        ],
      },
    ],
    docFooter: {
      contact: "Questions or corrections?",
      star: "Based on code by Emanuele Sgroi",
      made: "Built and maintained by Adhavan T S B.",
    },
  },

  it: {
    goBack: "Indietro",
    about: "Informazioni sul sito",
    code: "Sorgente originale",
    altBaseString: "Adhavan T S B - Informazioni sul sito -",
    navLabel: "Contenuti",
    mobileButton: "Menu di navigazione",
    intro: {
      title: "Un profilo da sviluppatore che funziona come un piccolo prodotto.",
      lead: "Questo sito è un portfolio ispirato a GitHub per Adhavan T S B. Riprende la struttura familiare di un profilo: README, progetti fissati, attività, casi studio, note, quiz e uno spazio per parlare. L'implementazione deriva dal portfolio open source di Emanuele Sgroi con licenza Custom Portfolio License v1.0; contenuti, marchio e dati dei progetti sono di Adhavan.",
    },
    rightBar: {
      title: "Informazioni tecniche",
      paragraph:
        "Un portfolio Next.js App Router con contenuti locali, CMS e database opzionali, e stati chiari quando le credenziali mancano.",
      viewGitHub: "Adhavan su GitHub",
      top: "Torna su",
      bottom: "Vai in fondo",
    },
    sections: [
      {
        id: "why-built",
        group: "Introduzione",
        title: "Perché questa forma",
        paragraphs: [
          "La maggior parte dei portfolio è composta da una hero, una griglia e un modulo di contatto. Funziona, ma non mostra come uno sviluppatore legge, documenta e mantiene il proprio lavoro. Un profilo GitHub sì: README, repository fissati, grafico delle contribuzioni e separazione tra lavoro pubblico e privato.",
          "Questo sito mantiene quel linguaggio. Ogni progetto indica se il codice è pubblico, privato o interno. La scrittura è separata dalla documentazione dei progetti. Quiz e discussioni esistono perché un portfolio può essere utile, non solo da leggere.",
        ],
      },
      {
        id: "technologies-used",
        group: "Introduzione",
        title: "Tecnologie principali",
        paragraphs: [
          "L'applicazione usa Next.js App Router con React, Tailwind CSS e primitive Radix. I contenuti sono locali per impostazione predefinita e possono arrivare da Contentful quando lo spazio è configurato. Commenti e quota AI possono usare Prisma con PostgreSQL, con fallback in memoria per la revisione locale.",
          "La scelta tecnica più importante è la misura: i contenuti statici sono renderizzati sul server e il JavaScript client è riservato ai controlli che richiedono stato.",
        ],
      },
      {
        id: "github-style",
        group: "Design e interfaccia",
        title: "Interfaccia ispirata a GitHub",
        paragraphs: [
          "La struttura usa una barra di navigazione a due righe, una sidebar compatta, una scheda README e progetti fissati. I bordi sono sottili e gli stati hover discreti. Le celle delle contribuzioni mantengono la scala verde a cinque livelli, senza dichiarare affiliazione con GitHub.",
          "Il linguaggio visivo è implementato da zero: token di colore, classi di layout e componenti sono codice originale. La direzione è attribuita al portfolio di Emanuele Sgroi; non vengono distribuite sue immagini o marche personali.",
        ],
      },
      {
        id: "dark-mode",
        group: "Design e interfaccia",
        title: "Tema scuro e chiaro",
        paragraphs: [
          "Entrambi i temi usano gli stessi token semantici. Il tema viene applicato prima del primo paint, senza flash, e la scelta è salvata in localStorage. Se non esiste una scelta, il sito segue la preferenza del sistema.",
        ],
      },
      {
        id: "responsiveness",
        group: "Design e interfaccia",
        title: "Comportamento responsive",
        paragraphs: [
          "La sidebar desktop diventa una scheda orizzontale sugli schermi piccoli. La navigazione a due righe si riduce a un menu mobile con le stesse destinazioni. Le pagine progetto spostano i metadati sotto il caso studio e il grafico delle contribuzioni scorre dentro la propria scheda.",
          "I layout sono verificati a 1440, 1280, 1024, 768, 390 e 360 pixel, inclusi zoom del testo e focus da tastiera.",
        ],
      },
      {
        id: "nextjs",
        group: "Stack tecnico",
        title: "Next.js App Router",
        paragraphs: [
          "Le rotte separano wrapper server e viste client dove serve interazione. Le pagine progetto e articoli renderizzano il contenuto sul server. Metadati, sitemap e robots nascono dagli stessi dati, quindi un nuovo progetto non richiede una seconda configurazione SEO.",
        ],
      },
      {
        id: "contentful",
        group: "Stack tecnico",
        title: "Livello contenuti",
        paragraphs: [
          "Il sito originale usava Contentful per ogni tipo di contenuto. Questa build mantiene l'adattatore: con CONTENTFUL_SPACE_ID e CONTENTFUL_ACCESS_TOKEN i dati arrivano da Contentful con le stesse forme. Senza queste variabili legge i file locali di Adhavan, quindi funziona senza account CMS.",
          "I casi studio e gli articoli sono testo strutturato. Le immagini sono locali dove possibile e gli screenshot dei progetti vengono omessi invece di essere inventati.",
        ],
      },
      {
        id: "prisma",
        group: "Stack tecnico",
        title: "Commenti e archiviazione",
        paragraphs: [
          "L'API dei commenti supporta Prisma con PostgreSQL quando DATABASE_URL è configurato. Senza database usa un archivio locale al processo, utile per provare l'interfaccia ma non persistente. Le scritture sono validate e limitate; i flag amministrativi richiedono un token.",
          "La quota AI segue lo stesso schema: database quando disponibile, memoria altrimenti. L'app non presenta mai il fallback come persistenza di produzione.",
        ],
      },
      {
        id: "ai-integration",
        group: "Stack tecnico",
        title: "ATSB AI",
        paragraphs: [
          "ATSB AI è l'assistente del sito, basato su un endpoint compatibile OpenAI. La pagina completa supporta contesto progetto, allegati e streaming. Il widget rapido mantiene una conversazione breve ovunque.",
          "Senza OPENAI_API_KEY l'assistente restituisce un messaggio chiaro di configurazione invece di fingere di rispondere. Quota e limiti sono applicati sul server.",
        ],
      },
      {
        id: "welcome-page",
        group: "Funzionalità",
        title: "Benvenuto e attività",
        paragraphs: [
          "La home è un README. Presenta Adhavan, lo stack principale e i progetti fissati. La scheda contribuzioni mostra per impostazione predefinita lo snapshot reale di 364 giorni: 86 contribuzioni in 25 giorni attivi, rilevate il 1 dicembre 2026. La modalità word art resta un gioco visivo chiaramente etichettato.",
        ],
      },
      {
        id: "portfolio",
        group: "Funzionalità",
        title: "Portfolio",
        paragraphs: [
          "Il portfolio ha viste elenco e griglia, filtro per tag, progetto casuale e accesso ad ATSB AI. Ogni progetto indica la visibilità. I progetti privati e interni mostrano che il codice non è disponibile, senza link finti.",
          "Le pagine progetto includono panoramica, problema e approccio, funzionalità, architettura, responsabilità, stack e una nota onesta su ciò che non può essere condiviso. La scheda screenshot resta vuota quando non esistono screenshot verificati.",
        ],
      },
      {
        id: "writings",
        group: "Funzionalità",
        title: "Scritti",
        paragraphs: [
          "Tre note tecniche originali trattano portfolio in stile GitHub, una checklist JWT e il piano di esecuzione SQL Server. Gli articoli hanno indice, blocchi di codice, condivisione e letture correlate. La sezione accademica resta vuota finché non ci sono documenti verificati.",
        ],
      },
      {
        id: "dev-quiz",
        group: "Funzionalità",
        title: "Quiz per sviluppatori",
        paragraphs: [
          "Il quiz contiene 54 domande a scelta multipla su C#, .NET, ASP.NET Core, Angular, TypeScript, SQL, Azure, Microservizi e Data Engineering. Si scelgono tema e numero di domande, poi si vedono feedback immediato, spiegazione, punteggio e revisione degli errori.",
        ],
      },
      {
        id: "discussion",
        group: "Funzionalità",
        title: "Discussioni",
        paragraphs: [
          "Le discussioni sono thread in stile GitHub con post fissati, etichette, anteprima markdown, risposte e reazioni. L'API salva i commenti con un database configurato; altrimenti usa il fallback locale. L'identità è un nome visualizzato e uno stile avatar, non un account.",
        ],
      },
      {
        id: "contacts",
        group: "Funzionalità",
        title: "Contatti",
        paragraphs: [
          "La pagina contatti elenca email, GitHub e LinkedIn verificati. Il modulo valida i dati e usa EmailJS e reCAPTCHA quando le chiavi pubbliche sono configurate. Se l'email non è configurata, il modulo lo dice e rimanda all'indirizzo verificato; non segnala mai un invio non avvenuto.",
        ],
      },
      {
        id: "languages",
        group: "Funzionalità",
        title: "Cambio lingua",
        paragraphs: [
          "L'interfaccia supporta inglese e italiano. La scelta è salvata in localStorage e in un cookie, così il server può renderizzare la lingua corretta alla richiesta successiva. Navigazione, metadati e contenuti usano lo stesso livello di traduzione.",
        ],
      },
      {
        id: "hosting",
        group: "Distribuzione",
        title: "Build e distribuzione",
        paragraphs: [
          "La build di produzione genera il client Prisma e poi esegue next build. Lo script start serve l'app compilata. Le integrazioni opzionali sono controllate da variabili d'ambiente; nessun segreto è esposto al browser.",
          "Sitemap e robots usano NEXT_PUBLIC_BASE_URL o NEXT_PUBLIC_SITE_URL, con localhost come fallback in sviluppo.",
        ],
      },
      {
        id: "future-plans",
        group: "Distribuzione",
        title: "Prossimi passi",
        paragraphs: [
          "I prossimi passi sono concreti: aggiungere screenshot verificati quando sarà possibile condividerli, collegare un database duraturo per le discussioni e mantenere i contenuti aggiornati. Le funzionalità si aggiungono solo quando rendono il lavoro più chiaro o più utile.",
        ],
      },
    ],
    docFooter: {
      contact: "Domande o correzioni?",
      star: "Basato sul codice di Emanuele Sgroi",
      made: "Creato e mantenuto da Adhavan T S B.",
    },
  },
};

export default about;
