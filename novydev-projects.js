// Dodatkowe projekty dodane do portfolio NovyDev.
const recentNovyDevProjects = [
  {
    icon: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="10" y="12" width="44" height="40" rx="8" fill="none" stroke="currentColor" stroke-width="4"/><path d="M19 23h26M19 32h17M19 41h22" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><circle cx="47" cy="42" r="5" fill="currentColor"/></svg>`,
    title: { pl: "NOVY HOME", en: "NOVY HOME" },
    year: 2026,
    status: { pl: "W rozwoju", en: "In development" },
    description: { pl: "Mobilny panel inteligentnego domu. Łączy sterowanie oświetleniem i roletami z integracją urządzeń Tuya oraz pomysłem na jeden, wygodny pulpit domowy.", en: "A smart-home control panel connecting lights and blinds with Tuya devices, built around one convenient home dashboard." },
    features: {
      pl: ["Sterowanie światłem, jasnością i temperaturą barwową", "Rolety z regulacją pozycji", "Integracja z urządzeniami Tuya", "Panel przygotowany również na starsze tablety", "Planowane widżety i dodatkowe integracje"],
      en: ["Light, brightness and color-temperature controls", "Blinds with position adjustment", "Tuya device integration", "Dashboard designed to work on older tablets", "Planned widgets and additional integrations"]
    },
    tags: ["Android", "Kotlin", "IoT", "Tuya"],
    link: "https://github.com/janczesko12/novy_home"
  },
  {
    icon: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="9" y="9" width="46" height="46" rx="9" fill="none" stroke="currentColor" stroke-width="4"/><path d="M19 22h26M19 32h18M19 42h23" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="m41 29 5 5-5 5" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    title: { pl: "LibrusSync", en: "LibrusSync" },
    year: 2026,
    status: { pl: "W rozwoju", en: "In development" },
    description: { pl: "Projekt synchronizacji szkolnych zadań i terminów z Librusa. Zbiera prace domowe, kartkówki i sprawdziany, a następnie udostępnia je w czytelnej formie w widżetach.", en: "A project for synchronizing school tasks and deadlines from Librus, then presenting homework, quizzes and tests in clear widgets." },
    features: {
      pl: ["Odczyt prac i terminów z Librusa", "Wykrywanie zadań z wyprzedzeniem", "Widżet z listą nadchodzących prac", "Synchronizacja danych z serwerem", "Kolory i terminy dopasowane do daty"],
      en: ["Reads assignments and deadlines from Librus", "Detects upcoming work in advance", "Widget with upcoming assignments", "Server-side synchronization", "Date-aware colors and reminders"]
    },
    tags: ["Android", "Kotlin", "Widgets", "API"],
    link: "https://github.com/janczesko12/LibrusSync"
  },
  {
    icon: `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="22" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="32" cy="32" r="5" fill="currentColor"/><path d="M32 10v10M54 32H44M32 54V44M10 32h10" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="m32 32 13-13" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>`,
    title: { pl: "Huntly", en: "Huntly" },
    year: 2026,
    status: { pl: "W rozwoju", en: "In development" },
    description: { pl: "Wieloosobowa gra terenowa w formie PWA. Gracze dołączają do pokoju, otrzymują role i śledzą pozycje uczestników na mapie podczas dynamicznej rozgrywki na zewnątrz.", en: "A multiplayer outdoor chase game built as a PWA. Players join rooms, receive roles and share their positions on a live map during an outdoor match." },
    features: {
      pl: ["Pokoje dla 4–12 graczy", "Role szukającego i uciekających", "Pozycja GPS i mapa OpenStreetMap", "Synchronizacja pokoju przez Firebase", "Instalacja jako PWA na telefonie"],
      en: ["Rooms for 4–12 players", "Seeker and runner roles", "GPS positions and OpenStreetMap", "Firebase room synchronization", "Installable PWA for phones"]
    },
    tags: ["PWA", "JavaScript", "Firebase", "GPS"],
    link: "https://github.com/janczesko12/Huntly"
  },
  {
    icon: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M13 46h38M18 46V23h28v23M24 23v-7h16v7M24 34h16" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M32 29v10M27 34h10" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`,
    title: { pl: "NOVY HEAT", en: "NOVY HEAT" },
    year: 2026,
    status: { pl: "Koncepcja", en: "Concept" },
    description: { pl: "Koncepcja własnego sterownika ogrzewania opartego na ESP32. Celem jest zdalny podgląd temperatury i bezpieczne połączenie z istniejącą instalacją grzewczą.", en: "A concept for an ESP32-based heating controller. The goal is remote temperature monitoring and a safe connection to an existing heating system." },
    features: {
      pl: ["Projekt sterownika na ESP32", "Zdalny podgląd temperatury", "Analiza sposobu integracji z kotłem", "Plan prototypu w ograniczonym budżecie"],
      en: ["ESP32 controller concept", "Remote temperature monitoring", "Research into boiler integration", "Prototype plan within a limited budget"]
    },
    tags: ["ESP32", "IoT", "Electronics", "Automation"],
    link: "#"
  },
  {
    icon: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M9 18h46v29H9z" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><path d="M17 25h30M17 33h18M17 40h23" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="m43 33 4 4 7-9" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    title: { pl: "NovyDev Parcel Tracker", en: "NovyDev Parcel Tracker" },
    year: 2026,
    status: { pl: "Nowy projekt", en: "New project" },
    description: { pl: "Własna wyszukiwarka przesyłek z automatycznym wykrywaniem przewoźnika przez 17TRACK. Pokazuje status, dane przewoźnika i historię zdarzeń w jednym miejscu.", en: "A custom shipment tracker with automatic carrier detection through 17TRACK, showing shipment status, carrier details and event history in one place." },
    features: {
      pl: ["Automatyczne wykrywanie przewoźnika", "Obsługa numerów z chińskich kanałów wysyłki", "Historia zdarzeń przesyłki", "Backend Vercel Functions — klucz API poza przeglądarką", "Responsywny interfejs z animacjami"],
      en: ["Automatic carrier detection", "Support for Chinese shipping channels", "Shipment event history", "Vercel Functions backend keeps the API key out of the browser", "Responsive interface with smooth animations"]
    },
    tags: ["JavaScript", "API", "Vercel", "Logistics"],
    link: "https://novydev.pl/tracking"
  }
];

if (typeof portfolio !== "undefined" && Array.isArray(portfolio.projects)) {
  const existingTitles = new Set(portfolio.projects.map(project => project.title?.pl));
  recentNovyDevProjects.forEach(project => {
    if (!existingTitles.has(project.title.pl)) portfolio.projects.push(project);
  });
  if (typeof renderProjects === "function") renderProjects();
  if (typeof renderTimeline === "function") renderTimeline();
}
