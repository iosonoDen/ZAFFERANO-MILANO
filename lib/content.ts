export type Lang = "it" | "en";

export const content = {
  it: {
    langSwitch: "EN",
    langSwitchLabel: "Switch to English",
    skipLink: "Vai al contenuto",
    navLabel: "Sezioni",
    book: "Prenota un tavolo",
    call: "Chiama",
    nav: [
      { href: "#menu", label: "Menù" },
      { href: "#wine", label: "Cantina" },
      { href: "#private-room", label: "Sala privata" },
      { href: "#contact", label: "Orari e indirizzo" },
    ],
    hero: {
      eyebrow: "Ristorante · Milano",
      title: "Risotto alla milanese con i pistilli, in Via Monte Napoleone.",
      lead: "Carnaroli tostato piano, brodo chiaro, midollo quando c’è. Cena dal martedì al sabato, pranzo la domenica.",
      imageAlt: "Tagliolino al tartufo nero su piatto scuro",
      caption: "Tagliolino, burro nocciola, tartufo nero · € 48",
    },
    facts: [
      { label: "Martedì–sabato", value: "19:00–23:30" },
      { label: "Domenica", value: "12:30–15:00" },
      { label: "Lunedì", value: "Chiuso" },
      { label: "Coperti", value: "28 posti, una sala" },
    ],
    sala: {
      title: "La sala",
      paragraphs: [
        "Ventotto coperti in una sala sola, al piano strada. Boiserie scura, luce bassa sui tavoli, tovaglie bianche.",
      ],
    },
    cucina: {
      title: "La cucina",
      paragraphs: [
        "Lo chef Marco Ferri mette lo zafferano in pistilli nel brodo dalla mattina. Il risotto è quello milanese: Carnaroli, tostatura lenta, midollo quando il mercato lo consente.",
        "Poi la cotoletta di vitello in doppia panatura, il tagliolino con il tartufo nero, un crudo quando il pesce arriva al mattino.",
      ],
    },
    menu: {
      title: "Il menù",
      lead: "Si ordina alla carta, in quattro portate. Il crudo e il pesce cambiano con quello che arriva al mattino.",
      note: "Prezzi in euro, servizio escluso.",
      signature: "Piatto della casa",
      download: "Scarica il menù in PDF",
      downloading: "Preparazione…",
      downloadError: "Non è stato possibile scaricare il menù. Riprova tra un momento.",
    },
    cantina: {
      title: "La cantina",
      paragraphs: [
        "420 etichette tra regioni italiane e Francia, scelte per il risotto e per la carne. I vini al calice cambiano ogni settimana.",
        "Dopo cena, una breve lista di distillati.",
      ],
      imageAlt: "La sala di Zafferano Milano con i tavoli apparecchiati",
    },
    privata: {
      title: "Sala privata",
      paragraphs: [
        "Una saletta per un massimo di 12 ospiti, per cene di lavoro o feste di famiglia. Menù della casa o percorso concordato prima.",
        "Scrivete data, numero di ospiti e occasione: rispondiamo entro 24 ore.",
      ],
      cta: "Richiedi la sala privata",
      mailSubject: "Sala privata — Zafferano Milano",
    },
    reserve: {
      title: "Prenota un tavolo",
      lead: "Scegliete data, ora e numero di ospiti. Il modulo apre il vostro programma di posta con la richiesta già scritta: vi confermiamo il tavolo per email. Per oggi o domani è meglio telefonare.",
      fields: {
        name: "Nome",
        email: "Email",
        date: "Data",
        time: "Ora",
        guests: "Ospiti",
        notes: "Note",
        notesPlaceholder: "Allergie, occasione, preferenze",
        dinner: "Cena",
        lunch: "Pranzo della domenica",
        submit: "Prepara la richiesta",
      },
      sent: "La richiesta è pronta nel vostro programma di posta. Se non si è aperto nulla, scriveteci o chiamateci.",
      mailSubject: "Richiesta tavolo — Zafferano Milano",
    },
    contacts: {
      title: "Orari e indirizzo",
      hoursTitle: "Orari",
      hours: [
        { label: "Martedì–sabato", value: "19:00–23:30" },
        { label: "Domenica", value: "12:30–15:00" },
        { label: "Lunedì", value: "Chiuso" },
      ],
      directions: "MM3 Montenapoleone, 3 minuti a piedi",
      maps: "Apri in Maps",
    },
  },
  en: {
    langSwitch: "IT",
    langSwitchLabel: "Passa all’italiano",
    skipLink: "Skip to content",
    navLabel: "Sections",
    book: "Book a table",
    call: "Call",
    nav: [
      { href: "#menu", label: "Menu" },
      { href: "#wine", label: "Wine" },
      { href: "#private-room", label: "Private room" },
      { href: "#contact", label: "Hours and address" },
    ],
    hero: {
      eyebrow: "Restaurant · Milan",
      title: "Saffron risotto, made with whole threads, on Via Monte Napoleone.",
      lead: "Carnaroli toasted slowly, a clear broth, bone marrow when we have it. Dinner Tuesday to Saturday, lunch on Sunday.",
      imageAlt: "Tagliolino with black truffle on a dark plate",
      caption: "Tagliolino, brown butter, black truffle · € 48",
    },
    facts: [
      { label: "Tuesday–Saturday", value: "19:00–23:30" },
      { label: "Sunday", value: "12:30–15:00" },
      { label: "Monday", value: "Closed" },
      { label: "Seats", value: "28 seats, one room" },
    ],
    sala: {
      title: "The room",
      paragraphs: [
        "Twenty-eight seats in a single room at street level. Dark wood panelling, low light on the tables, white tablecloths.",
      ],
    },
    cucina: {
      title: "The kitchen",
      paragraphs: [
        "Chef Marco Ferri steeps whole saffron threads in the broth from the morning. The risotto is the Milanese one: Carnaroli, a slow toast, bone marrow when the market has it.",
        "Then the veal cutlet in a double crumb, tagliolino with black truffle, and a crudo when the fish comes in that morning.",
      ],
    },
    menu: {
      title: "The menu",
      lead: "À la carte, in four courses. The crudo and the fish change with what arrives in the morning.",
      note: "Prices in euro, service not included.",
      signature: "House dish",
      download: "Download the menu (PDF)",
      downloading: "Preparing…",
      downloadError: "The menu could not be downloaded. Please try again in a moment.",
    },
    cantina: {
      title: "The wine list",
      paragraphs: [
        "420 labels from the Italian regions and France, chosen for the risotto and the meat. Wines by the glass change every week.",
        "After dinner, a short list of spirits.",
      ],
      imageAlt: "The dining room of Zafferano Milano with laid tables",
    },
    privata: {
      title: "Private room",
      paragraphs: [
        "A small room for up to 12 guests, for business dinners or family celebrations. The house menu, or a menu agreed in advance.",
        "Send us the date, the number of guests and the occasion: we reply within 24 hours.",
      ],
      cta: "Ask about the private room",
      mailSubject: "Private room — Zafferano Milano",
    },
    reserve: {
      title: "Book a table",
      lead: "Choose a date, a time and the number of guests. The form opens your email app with the request written out, and we confirm the table by email. For today or tomorrow, please call.",
      fields: {
        name: "Name",
        email: "Email",
        date: "Date",
        time: "Time",
        guests: "Guests",
        notes: "Notes",
        notesPlaceholder: "Allergies, occasion, preferences",
        dinner: "Dinner",
        lunch: "Sunday lunch",
        submit: "Prepare the request",
      },
      sent: "The request is ready in your email app. If nothing opened, write to us or call.",
      mailSubject: "Table request — Zafferano Milano",
    },
    contacts: {
      title: "Hours and address",
      hoursTitle: "Hours",
      hours: [
        { label: "Tuesday–Saturday", value: "19:00–23:30" },
        { label: "Sunday", value: "12:30–15:00" },
        { label: "Monday", value: "Closed" },
      ],
      directions: "MM3 Montenapoleone, a 3-minute walk",
      maps: "Open in Maps",
    },
  },
} as const;
