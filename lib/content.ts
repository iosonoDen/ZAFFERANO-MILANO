export type Lang = "it" | "en";

export const content = {
  it: {
    langSwitch: "Eng",
    address: "Via Monte Napoleone, Milano",
    intro:
      "Una sala scura su Via Monte Napoleone, una cucina che lavora lo zafferano in pistilli e un servizio che non alza la voce. Zafferano Milano tiene insieme la tradizione meneghina e una misura più raccolta: pochi coperti, quattro tempi, il mercato del giorno.",
    book: "Prenota un tavolo",
    nav: [
      { href: "#sala", label: "La Sala" },
      { href: "#cucina", label: "La Cucina" },
      { href: "#menu", label: "Il Menù" },
      { href: "#cantina", label: "La Cantina" },
      { href: "#privata", label: "Sala Privata" },
      { href: "#contatti", label: "Contatti" },
    ],
    sala: {
      title: "La Sala",
      paragraphs: [
        "Boiserie scura, tavoli bassi di luce e una vista raccolta sulla strada. La sala di Zafferano Milano sta al piano della città, senza vetrine rumorose: il coperto è poco, il servizio resta vicino.",
        "Si entra per la cena, e la domenica per il pranzo. Il percorso è quello della casa, oppure quattro tempi scelti dalla carta.",
      ],
    },
    cucina: {
      title: "La Cucina",
      paragraphs: [
        "Lo zafferano entra in pistilli, mai come colore aggiunto. Il risotto resta milanese: Carnaroli, tostatura lenta, brodo chiaro, midollo quando il mercato lo consente.",
        "Accanto, il vitello in doppia panatura, il tartufo sul burro, un crudo quando il pesce arriva al mattino. Pochi gesti, cotture esatte.",
      ],
    },
    menuTitle: "Il Menù",
    menuLead: "Quattro tempi. Il mercato decide il resto. I prezzi sono in sala, servizio escluso.",
    download: "Scarica il menù (PDF)",
    downloading: "Preparazione…",
    downloadError: "Non è stato possibile scaricare il menù. Riprova tra un momento.",
    cantina: {
      title: "La Cantina",
      paragraphs: [
        "La carta segue le regioni italiane e una selezione francese, costruita per il risotto, il vitello e il finale di cena. I vini al calice cambiano con la settimana.",
        "Dopo il dolce, la sala tiene una breve lista di distillati. Si resta al tavolo: non c’è un altro ambiente da attraversare.",
      ],
    },
    privata: {
      title: "Sala Privata",
      paragraphs: [
        "Per cene chiuse e occasioni riservate. La sala si prepara su richiesta, con il menù della casa o un percorso concordato in anticipo.",
        "Scrivete data, numero di ospiti e il tono della serata. Rispondiamo dallo stesso indirizzo delle prenotazioni.",
      ],
    },
    contacts: "Contatti",
    hoursTitle: "Orari",
    hours: [
      { label: "Martedì — Sabato", value: "19:00 – 23:30" },
      { label: "Domenica", value: "12:30 – 15:00" },
      { label: "Lunedì", value: "Chiuso" },
    ],
    reserveTitle: "Prenota un tavolo",
    reserveLead: "La sala è piccola. Indicate data, ora e numero di ospiti: apriamo la vostra email con la richiesta pronta.",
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
      submit: "Prenota un tavolo",
      sent: "La richiesta è pronta nella vostra email.",
    },
    mailSubject: "Richiesta tavolo — Zafferano Milano",
  },
  en: {
    langSwitch: "Ita",
    address: "Via Monte Napoleone, Milan",
    intro:
      "A dark dining room on Via Monte Napoleone, a kitchen that uses saffron in threads, and a service that never raises its voice. Zafferano Milano holds Milanese tradition to a smaller measure: few seats, four courses, the market of the day.",
    book: "Book a table",
    nav: [
      { href: "#sala", label: "The Room" },
      { href: "#cucina", label: "The Kitchen" },
      { href: "#menu", label: "Menu" },
      { href: "#cantina", label: "The Cellar" },
      { href: "#privata", label: "Private Room" },
      { href: "#contatti", label: "Contacts" },
    ],
    sala: {
      title: "The Room",
      paragraphs: [
        "Dark boiserie, low light on the tables, and a quiet view of the street. The dining room of Zafferano Milano sits at street level, without a loud window: few covers, service kept close.",
        "Dinner through the week, and lunch on Sunday. The kitchen’s sequence, or four courses chosen from the carte.",
      ],
    },
    cucina: {
      title: "The Kitchen",
      paragraphs: [
        "Saffron goes in as threads, never as a colour added at the end. The risotto stays Milanese: Carnaroli, a slow toast, a clear broth, bone marrow when the market allows it.",
        "Beside it, veal in a double crust, truffle on butter, a crudo when the fish arrives in the morning. Few gestures, exact cooking.",
      ],
    },
    menuTitle: "The Menu",
    menuLead: "Four courses. The market decides the rest. Prices are as in the dining room, service excluded.",
    download: "Download the menu (PDF)",
    downloading: "Preparing…",
    downloadError: "The menu could not be downloaded. Please try again in a moment.",
    cantina: {
      title: "The Cellar",
      paragraphs: [
        "The list follows the Italian regions and a French selection, built for the risotto, the veal, and the end of dinner. Wines by the glass change with the week.",
        "After dessert, a short list of spirits. Guests stay at the table: there is no second room to move into.",
      ],
    },
    privata: {
      title: "Private Room",
      paragraphs: [
        "For closed dinners and reserved occasions. The room is prepared on request, with the house menu or a sequence agreed in advance.",
        "Write with a date, the number of guests, and the tone of the evening. We reply from the same address used for reservations.",
      ],
    },
    contacts: "Contacts",
    hoursTitle: "Hours",
    hours: [
      { label: "Tuesday — Saturday", value: "19:00 – 23:30" },
      { label: "Sunday", value: "12:30 – 15:00" },
      { label: "Monday", value: "Closed" },
    ],
    reserveTitle: "Book a table",
    reserveLead: "The room is small. Share a date, a time, and the number of guests: we open your email with the request ready to send.",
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
      submit: "Book a table",
      sent: "The request is ready in your email.",
    },
    mailSubject: "Table request — Zafferano Milano",
  },
} as const;
