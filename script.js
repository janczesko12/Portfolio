const portfolio = {
  email: "janczesko12@gmail.com",
  github: "https://github.com/janczesko12",
  projects: [
    {
      icon: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 6 37.7 24.3 56 30l-18.3 5.7L32 54l-5.7-18.3L8 30l18.3-5.7L32 6Z" fill="currentColor"/><path d="M50 6 52 12l6 2-6 2-2 6-2-6-6-2 6-2 2-6Z" fill="currentColor" opacity=".75"/></svg>`,
      title: { pl:"AI Agent", en:"AI Agent" },
      year:2025,
      status:{pl:"Eksperymentalny",en:"Experimental"},
      description: { pl:"Agent z GUI, integracją modeli AI i lokalnym fallbackiem. Projekt skupia się na uruchamianiu poleceń, komunikacji z modelami oraz płynnym przełączaniu się między usługą online i modelem lokalnym.", en:"An agent with a GUI, AI model integrations and a local fallback. The project focuses on running commands, communicating with models and smoothly switching between online services and a local model." },
      features: { pl:["Graficzny interfejs do pracy z agentem","Obsługa modeli online i lokalnych","Fallback do Ollama przy ograniczeniach API","Eksperymenty z automatyzacją zadań"], en:["Graphical interface for working with the agent","Support for online and local models","Ollama fallback when API limits are reached","Experiments with task automation"] },
      tags:["Python","AI","Gemini","Ollama"],
      link:"https://github.com/janczesko12/mythoria"
    },
    {
      icon: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M16 21h32l-2.2 34H18.2L16 21Z" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/><path d="M24 23v-3a8 8 0 0 1 16 0v3" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M25 34h14" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M31 28v12" stroke="currentColor" stroke-width="5" stroke-linecap="round" opacity=".7"/></svg>`,
      title:{pl:"ListaZakupów",en:"Shopping List"},
      year:2025,
      status:{pl:"W rozwoju",en:"In development"},
      description:{pl:"Mobilna aplikacja do tworzenia i synchronizowania list zakupów. Projekt łączy nowoczesny interfejs Compose z kontami użytkowników i chmurą Firebase.",en:"A mobile app for creating and syncing shopping lists. It combines a modern Compose UI with user accounts and Firebase cloud services."},
      features:{pl:["Lista produktów z oznaczaniem kupionych pozycji","Logowanie i osobne dane użytkowników","Synchronizacja przez Firestore","Zakupy pogrupowane według sklepów","Integracja Android + backend Firebase"],en:["Product list with purchased-item tracking","Login and separate user data","Synchronization through Firestore","Shopping grouped by stores","Android + Firebase backend integration"]},
      tags:["Kotlin","Compose","Firebase","Firestore"],
      link:"https://github.com/janczesko12/ListaZakupow"
    },
    {
      icon: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M18 19h28c5.5 0 10 4.5 10 10v9c0 10-8 18-18 18H26C16 56 8 48 8 38v-9c0-5.5 4.5-10 10-10Z" fill="currentColor"/><circle cx="24" cy="34" r="4" fill="#0b0d0a"/><circle cx="40" cy="34" r="4" fill="#0b0d0a"/><path d="M25 44c4 2.5 10 2.5 14 0" fill="none" stroke="#0b0d0a" stroke-width="3.5" stroke-linecap="round"/><path d="M32 19v-7" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="9" r="3" fill="currentColor"/></svg>`,
      title:{pl:"JanBot",en:"JanBot"},
      year:2025,
      status:{pl:"Gotowy",en:"Ready"},
      description:{pl:"Modułowy bot Discord z systemem ekonomii, XP, moderacją i bazą danych. Poszczególne funkcje są rozdzielone na cogi, dzięki czemu projekt można łatwo rozwijać.",en:"A modular Discord bot with economy, XP, moderation and a database. Features are split into cogs, making the project easy to extend."},
      features:{pl:["Komendy użytkowe i pomoc","System XP i poziomów","Ekonomia serwera","Moderacja i narzędzia administracyjne","Baza danych SQLite / aiosqlite","Architektura oparta o cogi"],en:["Utility and help commands","XP and leveling system","Server economy","Moderation and admin tools","SQLite / aiosqlite database","Cog-based architecture"]},
      tags:["Python","discord.py","SQLite","Bot"],
      link:"https://github.com/janczesko12/JanBot"
    },
    {
      icon:`<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="7" y="17" width="50" height="33" rx="7" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="32" cy="33.5" r="10" fill="none" stroke="currentColor" stroke-width="5"/><path d="M23 17l4-6h10l4 6" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/><path d="M14 45h36" stroke="currentColor" stroke-width="3" opacity=".65"/></svg>`,
      title:{pl:"Computer Vision / ALPR",en:"Computer Vision / ALPR"},
      year:2025,
      status:{pl:"Eksperymentalny",en:"Experimental"},
      description:{pl:"Eksperymenty z rozpoznawaniem tablic rejestracyjnych z wykorzystaniem obrazu z kamery. Projekt łączy OpenCV, OCR i własny serwer Flask.",en:"Experiments with automatic license plate recognition from camera footage. The project combines OpenCV, OCR and a custom Flask server."},
      features:{pl:["Pobieranie obrazu z kamery IP / ESP32-CAM","Przetwarzanie klatek przez OpenCV","Rozpoznawanie tekstu z użyciem OCR","Testy automatycznego odczytu tablic","Własne endpointy serwera Flask"],en:["Image capture from IP camera / ESP32-CAM","Frame processing with OpenCV","Text recognition with OCR","Automatic plate reading tests","Custom Flask server endpoints"]},
      tags:["Python","OpenCV","OCR","Flask"],
      link:"https://github.com/janczesko12/roblox-friends-api"
    },
    {
      icon:`<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="10" y="10" width="44" height="44" rx="4" transform="rotate(14 32 32)" fill="currentColor"/><rect x="25" y="25" width="14" height="14" rx="1.5" transform="rotate(14 32 32)" fill="#0b0d0a"/></svg>`,
      title:{pl:"Roblox Projects",en:"Roblox Projects"},
      year:2026,
      status:{pl:"W rozwoju",en:"In development"},
      description:{pl:"Zestaw projektów Roblox Studio obejmujący mechaniki gier, ekonomię, farming, GUI, DataStore i narzędzia budowane z myślą o rozgrywce multiplayer.",en:"A collection of Roblox Studio projects covering game mechanics, economy, farming, GUI, DataStore and multiplayer-focused tools."},
      features:{pl:["Systemy działek i przypisywania gracza","Farming i wzrost upraw","Ekonomia oraz sprzedaż przedmiotów","GUI i RemoteEvents","Zapisywanie postępów przez DataStore","Mechaniki gier tworzonych w Roblox Studio"],en:["Plot and player assignment systems","Farming and crop growth","Economy and item selling","GUI and RemoteEvents","Progress saving with DataStore","Gameplay mechanics built in Roblox Studio"]},
      tags:["Roblox","Lua","Game Dev","DataStore"],
      link:"https://github.com/janczesko12/roblox-game"
    },
    {
      icon:`<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="10" y="8" width="44" height="48" rx="9" fill="none" stroke="currentColor" stroke-width="5"/><path d="M22 23h20M22 32h20M22 41h12" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><circle cx="45" cy="42" r="5" fill="currentColor"/></svg>`,
      title:{pl:"Wydatki",en:"Expenses"},
      year:2026,
      description:{pl:"Aplikacja do zarządzania wydatkami z logowaniem użytkownika i synchronizacją danych przez Firebase Firestore. Projekt powstaje z myślą o wygodnym prowadzeniu finansów na telefonie i współpracy między Androidem a iPhonem.",en:"An expense-management app with user accounts and data synchronization through Firebase Firestore. It is being built for convenient mobile expense tracking and cooperation between Android and iPhone."},
      features:{pl:["Dodawanie i przeglądanie wydatków","Konta użytkowników i osobne dane","Synchronizacja danych przez Firestore","Współpraca wersji Android i iPhone","Eksport i import danych"],en:["Adding and browsing expenses","User accounts and separate data","Data synchronization through Firestore","Android and iPhone versions working together","Data export and import"]},
      tags:["iOS","Swift","Firebase","Firestore"],
      status:{pl:"W rozwoju",en:"In development"},
      link:"https://github.com/janczesko12/Wydatki"
    },
    {
      icon:`<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="13" y="7" width="38" height="50" rx="5" fill="none" stroke="currentColor" stroke-width="4"/><path d="M21 7V4h22v3" fill="none" stroke="currentColor" stroke-width="4"/><path d="m25 22 15 10-15 10V22Z" fill="currentColor"/></svg>`,
      title:{pl:"KinoStream",en:"KinoStream"},
      year:2026,
      status:{pl:"W rozwoju",en:"In development"},
      description:{pl:"Aplikacja do odkrywania filmów z nowoczesnym katalogiem, wyszukiwaniem i filtrowaniem. Projekt wykorzystuje bazę Firebase do przechowywania danych o filmach. Aplikacja i panel administratora umożliwiają wygodne przechodzenie między sobą — z panelu można otworzyć aplikację, a z aplikacji wrócić do panelu admina.",en:"A movie discovery app with a modern catalog, search and filtering. It uses Firebase to store movie data. The app and admin panel provide convenient two-way navigation: open the app from the admin panel and return to the admin panel from the app."},
      features:{pl:["Katalog filmów z wyszukiwarką","Filtrowanie i sortowanie według gatunków","Oceny Filmweb — preferowane tytuły od 6,5/10","Lista ulubionych filmów","Dane filmów pobierane z Firebase Firestore","Dwukierunkowa nawigacja między aplikacją a panelem administratora"],en:["Movie catalog with search","Genre filtering and sorting","Filmweb ratings — prioritizing titles rated 6.5/10 or higher","Favorites list","Movie data loaded from Firebase Firestore","Two-way navigation between the app and the admin panel"]},
      tags:["Android","Kotlin","Firebase","Firestore","Movies"],
      link:"https://github.com/janczesko12/KinoStream"
    },
    {
      icon:`<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M20 31a20 20 0 0 1 24 0" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M14 23a29 29 0 0 1 36 0" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" opacity=".65"/><circle cx="32" cy="43" r="6" fill="currentColor"/><path d="M32 49v7" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>`,
      title:{pl:"Smart Gaming Setup",en:"Smart Gaming Setup"},
      year:2026,
      status:{pl:"Działający",en:"Operational"},
      description:{pl:"Automatyzacje łączące komputer, gry i inteligentne oświetlenie. Skrypty wykrywają uruchomioną aplikację i zmieniają stan oświetlenia zależnie od aktywnego trybu.",en:"Automations connecting the PC, games and smart lighting. Scripts detect the active app and change lighting based on the current mode."},
      features:{pl:["Wykrywanie uruchomionych gier","Automatyczne przełączanie scen LED","Integracja z urządzeniami Tuya / CozyLife","Skrypty PowerShell do automatyzacji","Osobne profile kolorów dla różnych gier"],en:["Detecting running games","Automatic LED scene switching","Tuya / CozyLife device integration","PowerShell automation scripts","Separate color profiles for different games"]},
      tags:["PowerShell","IoT","Tuya","Automation"],
      link:"https://github.com/janczesko12/mythoria"
    }
  ]
};

const translations = {
  pl:{
    navAbout:"O mnie",navProjects:"Projekty",navTracking:"Śledzenie paczek",navStack:"Stack",navContact:"Kontakt",navNewsletter:"Newsletter",
    heroEyebrow:"portfolio / 2026",heroTitle:"Buduję <em>cyfrowe rzeczy</em>, które mają sens.",
    heroLead:"Aplikacje, automatyzacje, projekty AI i małe narzędzia rozwiązujące konkretne problemy.<br>Od pomysłu do działającego produktu.",
    heroProjects:"Zobacz projekty <span>↗</span>",heroContact:"Kontakt",
    heroMetaAi:"integracje i eksperymenty",heroMetaDev:"web • mobile • Python",heroMetaAuto:"skrypty i automatyzacje",
    aboutKicker:"O MNIE",aboutTitle:"Technologia jako narzędzie, nie cel.",
    aboutCopy1:"Lubię brać problem, rozłożyć go na części i zbudować rozwiązanie, które po prostu działa. Interesują mnie szczególnie aplikacje, AI, automatyzacja i projekty, w których software łączy się ze światem fizycznym.",
    aboutCopy2:"W portfolio pokazuję projekty od szybkich eksperymentów po większe aplikacje. Koduję, testuję, poprawiam i uczę się w praktyce — od backendu i baz danych po UI i integracje z urządzeniami.",
    currently:"AKTUALNIE",currentlyTitle:"Buduję. Testuję. Usprawniam.",currentlyAvailability:"otwarty na ciekawe projekty",
    featuredBadge:"⭐ WYRÓŻNIONY PROJEKT",featuredKicker:"NAJWAŻNIEJSZY PROJEKT",featuredTitle:"Roblox — Kradnij Przekąski przed CaseOh",
    featuredDescription:"Multiplayerowa gra Roblox z systemem spawnowania przekąsek, kradzieży, ucieczki i rozgrywki opartej na własnych mechanikach.",
    featuredGithub:"GitHub ↗",featuredMore:"Więcej projektów",
    statProjects:"PROJEKTÓW",statRepos:"REPOZYTORIÓW GITHUB",statFollowers:"OBSERWUJĄCYCH",statVisits:"ODWIEDZIN",statIdeas:"POMYSŁÓW",
    projectsKicker:"PROJEKTY",projectsTitle:"Rzeczy, które faktycznie zbudowałem.",
    projectsFilterLabel:"FILTRUJ",filterAll:"Wszystkie",filterAI:"AI",filterPython:"Python",filterMobile:"Mobile",filterRoblox:"Roblox",filterIoT:"IoT",filterFirebase:"Firebase",
    timelineKicker:"OŚ CZASU",timelineTitle:"Jak rozwijały się moje projekty.",
    stackKicker:"STACK",stackTitle:"Narzędzia, których używam.",stackLanguages:"JĘZYKI",stackTools:"NARZĘDZIA I PLATFORMY",stackInterests:"ZAINTERESOWANIA",
    contactKicker:"05 / KONTAKT",contactTitle:"Masz pomysł?<br><em>Napisz.</em>",contactDescription:"Zamiast długiego formularza — konkretnie. Link do GitHuba, e-mail albo wiadomość.",statusLabel:"STATUS",
    email:"E-mail",modalKicker:"SZCZEGÓŁY PROJEKTU",modalFeatures:"CO ZAWIERA",modalTech:"TECHNOLOGIE",modalOpen:"Otwórz projekt",modalBack:"Wróć",
    modalPreparing:"Link w przygotowaniu",newsletterKicker:"07 / NEWSLETTER",newsletterTitle:"Nowe projekty.<br><em>Prosto na maila.</em>",newsletterDescription:"Od czasu do czasu wyślę krótką aktualizację o nowych projektach, aplikacjach i eksperymentach. Bez spamu.",newsletterEmailLabel:"Twój adres e-mail",newsletterConsent:"Zgadzam się na zapis mojego adresu e-mail i otrzymywanie informacji o nowych projektach NovyDev.",newsletterPrivacy:"Adres będzie przechowywany w bazie newslettera. Wypisanie lub prośbę o usunięcie danych możesz wysłać na e-mail kontaktowy.",newsletterSubmit:"Dołącz do newslettera",ratingsKicker:"06 / OCENA",ratingsTitle:"Jak oceniasz moje portfolio?",ratingsDescription:"Zostaw ocenę i krótką opinię. Każda ocena trafia do mojego podglądu.",ratingsVotes:"ocen",ratingsDashboard:"Podgląd wszystkich ocen ↗",ratingsChoose:"Wybierz ocenę 1–5",ratingsOpinion:"Opinia (opcjonalnie)",ratingsSubmit:"Wyślij ocenę",easterHint:"* sprawdź easter egg <kbd>↑ ↑ ↓ ↓ ← → ← → B A</kbd>",footerMade:"zrobione z kodu ✦"
  },
  en:{
    navAbout:"About",navProjects:"Projects",navTracking:"Track a package",navStack:"Stack",navContact:"Contact",navNewsletter:"Newsletter",
    heroEyebrow:"portfolio / 2026",heroTitle:"I build <em>digital things</em> that make sense.",
    heroLead:"Apps, automations, AI projects and small tools that solve concrete problems.<br>From idea to working product.",
    heroProjects:"See projects <span>↗</span>",heroContact:"Contact",
    heroMetaAi:"integrations and experiments",heroMetaDev:"web • mobile • Python",heroMetaAuto:"scripts and automation",
    aboutKicker:"ABOUT ME",aboutTitle:"Technology as a tool, not a goal.",
    aboutCopy1:"I like taking a problem apart and building a solution that simply works. I am especially interested in apps, AI, automation and projects where software connects with the physical world.",
    aboutCopy2:"This portfolio shows everything from quick experiments to larger applications. I code, test, improve and learn by doing — from backends and databases to UI and device integrations.",
    currently:"CURRENTLY",currentlyTitle:"Building. Testing. Improving.",currentlyAvailability:"open to interesting projects",
    featuredBadge:"⭐ FEATURED PROJECT",featuredKicker:"MAIN PROJECT",featuredTitle:"Roblox — Steal Snacks Before CaseOh",
    featuredDescription:"A multiplayer Roblox game with snack spawning, stealing, escaping and custom gameplay mechanics.",
    featuredGithub:"GitHub ↗",featuredMore:"More projects",
    statProjects:"PROJECTS",statRepos:"GITHUB REPOSITORIES",statFollowers:"FOLLOWERS",statVisits:"VISITS",statIdeas:"IDEAS",
    projectsKicker:"PROJECTS",projectsTitle:"Things I actually built.",
    projectsFilterLabel:"FILTER",filterAll:"All",filterAI:"AI",filterPython:"Python",filterMobile:"Mobile",filterRoblox:"Roblox",filterIoT:"IoT",filterFirebase:"Firebase",
    timelineKicker:"TIMELINE",timelineTitle:"How my projects evolved.",
    stackKicker:"STACK",stackTitle:"Tools I use.",stackLanguages:"LANGUAGES",stackTools:"TOOLS & PLATFORMS",stackInterests:"INTERESTS",
    contactKicker:"05 / CONTACT",contactTitle:"Got an idea?<br><em>Let's talk.</em>",contactDescription:"No long form — just be specific. GitHub link, email or a message.",statusLabel:"STATUS",
    email:"Email",modalKicker:"PROJECT DETAILS",modalFeatures:"INCLUDES",modalTech:"TECHNOLOGIES",modalOpen:"Open project",modalBack:"Back",
    modalPreparing:"Link coming soon",newsletterKicker:"07 / NEWSLETTER",newsletterTitle:"New projects.<br><em>Sent to your inbox.</em>",newsletterDescription:"Occasional, short updates about new projects, apps and experiments. No spam.",newsletterEmailLabel:"Your email address",newsletterConsent:"I agree to save my email address and receive updates about new NovyDev projects.",newsletterPrivacy:"Your address will be stored for the newsletter. To unsubscribe or request deletion, contact me by email.",newsletterSubmit:"Join the newsletter",ratingsKicker:"06 / RATE",ratingsTitle:"How would you rate my portfolio?",ratingsDescription:"Leave a rating and a short review. Every rating appears in my dashboard.",ratingsVotes:"ratings",ratingsDashboard:"View all ratings ↗",ratingsChoose:"Choose a rating 1–5",ratingsOpinion:"Review (optional)",ratingsSubmit:"Send rating",easterHint:"* check the easter egg <kbd>↑ ↑ ↓ ↓ ← → ← → B A</kbd>",footerMade:"made with code ✦"
  }
};

const escapeHtml = (value) => String(value)
  .replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;")
  .replaceAll('"',"&quot;").replaceAll("'","&#039;");

const projectsGrid=document.querySelector("#projects-grid");
const projectModal=document.querySelector("#project-modal");
const modalIcon=document.querySelector("#modal-project-icon");
const modalTitle=document.querySelector("#modal-project-title");
const modalDescription=document.querySelector("#modal-project-description");
const modalStatus=document.querySelector("#modal-project-status");
const modalFeatures=document.querySelector("#modal-project-features");
const modalTags=document.querySelector("#modal-project-tags");
const modalProjectLink=document.querySelector("#modal-project-link");
const emailLink=document.querySelector("#email-link");
const githubLink=document.querySelector("#github-link");
const menuToggle=document.querySelector(".menu-toggle");
const nav=document.querySelector("#nav");
const languageToggle=document.querySelector("#language-toggle");
const languageCode=document.querySelector("#language-code");
let currentLanguage=localStorage.getItem("novydev-language")||"pl";

let currentProjectFilter="all";

function projectMatchesFilter(project){
  if(currentProjectFilter==="all") return true;
  const tags=project.tags.map(tag=>String(tag).toLowerCase());
  const aliases={AI:["ai","opencv","ocr","gemini","ollama"],Python:["python"],Mobile:["kotlin","compose","ios","swift"],Roblox:["roblox","lua","game dev"],IoT:["iot","tuya","automation","powershell"],Firebase:["firebase","firestore"]};
  return (aliases[currentProjectFilter]||[]).some(value=>tags.includes(value));
}

function renderProjects(){
  const visible=portfolio.projects.map((project,index)=>({project,index})).filter(item=>projectMatchesFilter(item.project));
  projectsGrid.innerHTML=visible.map((item,visibleIndex)=>{
    const {project,index}=item;
    const title=project.title[currentLanguage];
    const description=project.description[currentLanguage];
    return `
      <article class="project-card reveal" style="animation-delay:${0.05*visibleIndex}s">
        <div class="project-card-top"><span class="project-index">0${index+1}</span><span class="project-status"><span class="project-status-dot"></span>${escapeHtml(project.status[currentLanguage])}</span></div>
        <div class="project-icon">${project.icon}</div>
        <h3>${escapeHtml(title)}</h3>
        <p>${escapeHtml(description)}</p>
        <div class="project-tags">${project.tags.map(tag=>`<span>${escapeHtml(tag)}</span>`).join("")}</div>
        <button class="project-link" type="button" data-project-index="${index}">${currentLanguage==="pl"?"Opis projektu":"Project details"} ↗</button>
      </article>`;
  }).join("");
  document.querySelectorAll(".project-filter").forEach(button=>{
    button.classList.toggle("active",button.dataset.projectFilter===currentProjectFilter);
    button.setAttribute("aria-pressed",String(button.dataset.projectFilter===currentProjectFilter));
  });
}

function renderTimeline(){
  const timeline=document.querySelector("#project-timeline");
  if(!timeline) return;
  const groups=new Map();
  [...portfolio.projects].sort((a,b)=>(a.year||0)-(b.year||0)).forEach(project=>{
    const year=String(project.year||"—");
    if(!groups.has(year)) groups.set(year,[]);
    groups.get(year).push(project);
  });
  timeline.innerHTML=[...groups.entries()].map(([year,items])=>`
    <div class="timeline-group">
      <span class="timeline-year">${escapeHtml(year)}</span>
      <div class="timeline-projects">
        ${items.map((project,index)=>`
          <article class="timeline-item">
            <div class="timeline-item-top"><span class="timeline-index">${String(index+1).padStart(2,"0")}</span><span class="timeline-status">${escapeHtml(project.status[currentLanguage])}</span></div>
            <h3>${escapeHtml(project.title[currentLanguage])}</h3>
          </article>`).join("")}
      </div>
    </div>`).join("");
}

function updateEasterHint(){
  const combo=document.querySelector(".easter-hint kbd");
  if(!combo) return;

  combo.id="easter-combo";

  const touchDevice = navigator.maxTouchPoints > 0 ||
    ("ontouchstart" in window) ||
    /Android|iPhone|iPad|iPod|Windows Phone/i.test(navigator.userAgent);

  const compactTouchLayout = window.matchMedia("(max-width: 800px)").matches &&
    window.matchMedia("(pointer: coarse)").matches;

  const isPhone = /Android|iPhone|iPod|Windows Phone/i.test(navigator.userAgent) ||
    (touchDevice && compactTouchLayout);

  combo.textContent = isPhone
    ? "Kliknij 5× N"
    : "↑ ↑ ↓ ↓ ← → ← → B A";
}

function applyLanguage(){
  const t=translations[currentLanguage];
  document.documentElement.lang=currentLanguage;
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    if(t[el.dataset.i18n]!==undefined) el.innerHTML=t[el.dataset.i18n];
  });
  languageCode.textContent=currentLanguage==="pl"?"EN":"PL";
  languageToggle.setAttribute("aria-label",currentLanguage==="pl"?"Switch to English":"Przełącz na polski");
  renderProjects();
  renderTimeline();
  updateEasterHint();
  if(projectModal.classList.contains("open") && projectModal.dataset.projectIndex!==undefined){
    openProjectModal(Number(projectModal.dataset.projectIndex));
  }
}

function openProjectModal(index){
  const project=portfolio.projects[index];
  if(!project) return;
  projectModal.dataset.projectIndex=String(index);
  modalIcon.innerHTML=project.icon;
  modalTitle.textContent=project.title[currentLanguage];
  modalStatus.innerHTML=`<span class="project-status-dot"></span><span>${escapeHtml(translations[currentLanguage].statusLabel)}: ${escapeHtml(project.status[currentLanguage])}</span>`;
  modalDescription.textContent=project.description[currentLanguage];
  modalFeatures.innerHTML=project.features[currentLanguage].map(item=>`<li>${escapeHtml(item)}</li>`).join("");
  modalTags.innerHTML=project.tags.map(tag=>`<span>${escapeHtml(tag)}</span>`).join("");
  if(project.link==="#"){
    modalProjectLink.classList.add("is-disabled");
    modalProjectLink.removeAttribute("href");
    modalProjectLink.innerHTML=translations[currentLanguage].modalPreparing;
  }else{
    modalProjectLink.classList.remove("is-disabled");
    modalProjectLink.href=project.link;
    modalProjectLink.innerHTML=`<span data-i18n="modalOpen">${translations[currentLanguage].modalOpen}</span> <span>↗</span>`;
  }
  projectModal.classList.add("open");
  projectModal.setAttribute("aria-hidden","false");
  document.body.classList.add("modal-open");
  document.querySelector(".modal-close").focus();
}

function closeProjectModal(){
  projectModal.classList.remove("open");
  projectModal.setAttribute("aria-hidden","true");
  document.body.classList.remove("modal-open");
  delete projectModal.dataset.projectIndex;
}

emailLink.href=`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(portfolio.email)}`;
emailLink.target="_blank";
emailLink.rel="noopener noreferrer";
githubLink.href=portfolio.github;
document.querySelector("#year").textContent=new Date().getFullYear();

menuToggle.addEventListener("click",()=>{
  const open=nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",String(open));
});
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded","false");
}));

document.querySelectorAll(".project-filter").forEach(button=>{
  button.addEventListener("click",()=>{
    currentProjectFilter=button.dataset.projectFilter||"all";
    renderProjects();
    document.querySelector("#projects")?.scrollIntoView({behavior:"smooth",block:"start"});
  });
});

document.addEventListener("click",(event)=>{
  const projectButton=event.target.closest("[data-project-index]");
  if(projectButton) openProjectModal(Number(projectButton.dataset.projectIndex));
  if(event.target.closest("[data-close-modal]")) closeProjectModal();
});
document.addEventListener("keydown",(event)=>{
  if(event.key==="Escape" && projectModal.classList.contains("open")) closeProjectModal();
});

languageToggle.addEventListener("click",()=>{
  currentLanguage=currentLanguage==="pl"?"en":"pl";
  localStorage.setItem("novydev-language",currentLanguage);
  applyLanguage();
});

fetch("https://api.github.com/users/janczesko12").then(r=>r.json()).then(data=>{
  if(typeof data.public_repos==="number") document.querySelector("#stat-repos").textContent=data.public_repos;
  if(typeof data.followers==="number") document.querySelector("#stat-followers").textContent=data.followers;
}).catch(()=>{});

const konami=["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];
let konamiIndex=0;

function launchEasterEgg(){
  document.body.classList.add("novydev-easter");

  const oldOverlay=document.querySelector(".easter-overlay");
  if(oldOverlay) return; // Nie uruchamiaj drugiej instancji gier w tle.

  const overlay=document.createElement("div");
  overlay.className="easter-overlay";
  overlay.innerHTML=`
    <div class="easter-scanlines"></div>
    <div class="easter-window easter-game-window">
      <div class="easter-window-top">
        <span class="easter-lights"><i></i><i></i><i></i></span>
        <span>novydev://secret-mode</span>
        <b>ACCESS GRANTED</b>
        <button type="button" class="easter-exit" id="secret-mode-exit" aria-label="Wyjdź z Secret Mode" title="Wyjdź z Secret Mode (Esc)">WYJDŹ ✕</button>
      </div>
      <section class="arcade-library" aria-label="Biblioteka gier">
        <div class="arcade-library-heading">
          <div><span class="arcade-library-kicker">NOVYDEV ARCADE</span><strong>Wybierz swoją grę</strong><small>15 gier • zapisz rekord • graj na telefonie lub PC</small></div>
          <span class="arcade-library-count">15 <i>GIER</i></span>
        </div>
        <div class="arcade-categories" role="group" aria-label="Kategorie gier">
          <button type="button" class="arcade-category active" data-game-filter="all">✦ Wszystkie</button>
          <button type="button" class="arcade-category" data-game-filter="action">⚡ Akcja</button>
          <button type="button" class="arcade-category" data-game-filter="arcade">🕹️ Arcade</button>
          <button type="button" class="arcade-category" data-game-filter="relax">🌊 Na luzie</button>
          <button type="button" class="arcade-category" data-game-filter="logic">🧠 Logiczne</button>
        </div>
        <div class="easter-game-select" role="tablist" aria-label="Wybierz grę">
          <button type="button" class="easter-game-tab active" data-arcade-game="snake" data-category="arcade" role="tab" aria-selected="true" aria-controls="snake-game-panel"><span class="game-card-icon">🐍</span><span class="game-card-copy"><strong>SNAKE</strong><small>Klasyczny wąż</small></span><span class="game-card-arrow">↗</span></button>
          <button type="button" class="easter-game-tab" data-arcade-game="breakout" data-category="arcade" role="tab" aria-selected="false" aria-controls="breakout-game-panel"><span class="game-card-icon">🧱</span><span class="game-card-copy"><strong>BLOCK BREAKER</strong><small>Rozbijaj bloki</small></span><span class="game-card-arrow">↗</span></button>
          <button type="button" class="easter-game-tab" data-arcade-game="mario" data-category="action" role="tab" aria-selected="false" aria-controls="arcade-games-panel"><span class="game-card-icon">🍄</span><span class="game-card-copy"><strong>MARIO RUN</strong><small>Skacz i zbieraj monety</small></span><span class="game-card-arrow">↗</span></button>
          <button type="button" class="easter-game-tab" data-arcade-game="fishing" data-category="relax" role="tab" aria-selected="false" aria-controls="arcade-games-panel"><span class="game-card-icon">🎣</span><span class="game-card-copy"><strong>FISHING SIMULATOR</strong><small>Łów ryby i ulepszaj sprzęt</small></span><span class="game-card-arrow">↗</span></button>
          <button type="button" class="easter-game-tab" data-arcade-game="racer" data-category="action" role="tab" aria-selected="false" aria-controls="arcade-games-panel"><span class="game-card-icon">🏎️</span><span class="game-card-copy"><strong>NEON RACER</strong><small>Neonowy wyścig</small></span><span class="game-card-arrow">↗</span></button>
          <button type="button" class="easter-game-tab" data-arcade-game="tactical" data-category="action" role="tab" aria-selected="false" aria-controls="arcade-games-panel"><span class="game-card-icon">🎯</span><span class="game-card-copy"><strong>TACTICAL STRIKE</strong><small>Strzelanka z botami (PC)</small></span><span class="game-card-arrow">↗</span></button>
          <button type="button" class="easter-game-tab" data-arcade-game="invaders" data-category="action" role="tab" aria-selected="false" aria-controls="arcade-games-panel"><span class="game-card-icon">👾</span><span class="game-card-copy"><strong>SPACE INVADERS</strong><small>Obroń Ziemię</small></span><span class="game-card-arrow">↗</span></button>
          <button type="button" class="easter-game-tab" data-arcade-game="2048" data-category="logic" role="tab" aria-selected="false" aria-controls="arcade-games-panel"><span class="game-card-icon">🔢</span><span class="game-card-copy"><strong>2048</strong><small>Łącz liczby</small></span><span class="game-card-arrow">↗</span></button>
          <button type="button" class="easter-game-tab" data-arcade-game="memory" data-category="logic" role="tab" aria-selected="false" aria-controls="arcade-games-panel"><span class="game-card-icon">🃏</span><span class="game-card-copy"><strong>MEMORY</strong><small>Znajdź pary</small></span><span class="game-card-arrow">↗</span></button>
          <button type="button" class="easter-game-tab" data-arcade-game="mines" data-category="logic" role="tab" aria-selected="false" aria-controls="arcade-games-panel"><span class="game-card-icon">💣</span><span class="game-card-copy"><strong>SAPER</strong><small>Unikaj min</small></span><span class="game-card-arrow">↗</span></button>
          <button type="button" class="easter-game-tab" data-arcade-game="pong" data-category="arcade" role="tab" aria-selected="false" aria-controls="arcade-games-panel"><span class="game-card-icon">🏓</span><span class="game-card-copy"><strong>PONG</strong><small>Odbij piłkę</small></span><span class="game-card-arrow">↗</span></button>
          <button type="button" class="easter-game-tab" data-arcade-game="flappy" data-category="arcade" role="tab" aria-selected="false" aria-controls="arcade-games-panel"><span class="game-card-icon">🐤</span><span class="game-card-copy"><strong>FLAPPY</strong><small>Leć między rurami</small></span><span class="game-card-arrow">↗</span></button>
          <button type="button" class="easter-game-tab" data-arcade-game="tictactoe" data-category="logic" role="tab" aria-selected="false" aria-controls="arcade-games-panel"><span class="game-card-icon">⭕</span><span class="game-card-copy"><strong>KÓŁKO I KRZYŻYK</strong><small>Gra dla dwóch osób</small></span><span class="game-card-arrow">↗</span></button>
          <button type="button" class="easter-game-tab" data-arcade-game="reaction" data-category="arcade" role="tab" aria-selected="false" aria-controls="arcade-games-panel"><span class="game-card-icon">⚡</span><span class="game-card-copy"><strong>TEST REFLEKSU</strong><small>Sprawdź swój czas</small></span><span class="game-card-arrow">↗</span></button>
          <button type="button" class="easter-game-tab" data-arcade-game="simon" data-category="logic" role="tab" aria-selected="false" aria-controls="arcade-games-panel"><span class="game-card-icon">🎨</span><span class="game-card-copy"><strong>SIMON SAYS</strong><small>Zapamiętaj sekwencję</small></span><span class="game-card-arrow">↗</span></button>
          <button type="button" class="easter-game-tab" data-arcade-game="whack" data-category="arcade" role="tab" aria-selected="false" aria-controls="arcade-games-panel"><span class="game-card-icon">🐹</span><span class="game-card-copy"><strong>WHACK-A-MOLE</strong><small>Trafiaj w cele</small></span><span class="game-card-arrow">↗</span></button>
        </div>
      </section>
      <div id="snake-game-panel" class="easter-game-panel" role="tabpanel" aria-labelledby="snake-game-tab">
        <div class="snake-header">
          <div>
            <div class="snake-title">NOVYDEV SNAKE</div>
            <small>Wąż odblokowany ✦</small>
          </div>
          <div class="snake-score">SCORE <strong id="snake-score">0</strong></div>
        </div>
        <div class="snake-stage">
          <canvas id="snake-canvas" width="420" height="420" aria-label="Gra Snake"></canvas>
          <p class="snake-swipe-hint">Przesuń palcem po planszy, aby sterować wężem</p>
          <div class="snake-message" id="snake-message">
            <strong>START</strong>
            <span>Strzałki / WASD</span>
            <button type="button" id="snake-start" class="snake-btn">GRAJ</button>
          </div>
        </div>
        <div class="snake-controls">
          <span>↑ ↓ ← → / WASD</span>
          <div><button type="button" id="snake-pause" class="snake-btn snake-small">PAUZA</button><button type="button" id="snake-restart" class="snake-btn snake-small">RESET</button></div>
        </div>
      </div>
      <div id="breakout-game-panel" class="easter-game-panel" role="tabpanel" aria-labelledby="breakout-game-tab" hidden>
        <div class="breakout-header">
          <div>
            <div class="snake-title">NOVYDEV BLOCK BREAKER</div>
            <small>Nieskończone stage • coraz trudniejsze poziomy</small>
          </div>
          <div class="breakout-stats">
            <span>STAGE <strong id="breakout-level">1</strong></span>
            <span>WYNIK <strong id="breakout-score">0</strong></span>
            <span>ŻYCIA <strong id="breakout-lives">3</strong></span>
          </div>
        </div>
        <div class="breakout-stage">
          <canvas id="breakout-canvas" width="900" height="540" aria-label="Gra Block Breaker"></canvas>
          <div class="breakout-message" id="breakout-message">
            <strong id="breakout-message-title">BLOCK BREAKER</strong>
            <span id="breakout-message-text">Zbij wszystkie bloki. Kolejne stage są generowane bez końca, a trudność rośnie.</span>
            <button type="button" id="breakout-start" class="snake-btn">GRAJ</button>
          </div>
        </div>
        <p class="breakout-swipe-hint">Przesuwaj palcem po planszy, aby sterować platformą. Na komputerze użyj ← → lub A / D.</p>
        <div class="breakout-controls">
          <span>KULKA • PLATFORMA • BLOKI</span>
          <div><button type="button" id="breakout-pause" class="snake-btn snake-small">PAUZA</button><button type="button" id="breakout-reset" class="snake-btn snake-small">RESET</button></div>
        </div>
      </div>
      <div id="arcade-games-panel" class="easter-game-panel" role="tabpanel" aria-label="Dodatkowe minigry" hidden></div>
    </div>
    <div class="easter-particles" aria-hidden="true"></div>`;

  const particles=overlay.querySelector(".easter-particles");
  for(let i=0;i<28;i++){
    const p=document.createElement("span");
    p.style.left=`${Math.random()*100}%`;
    p.style.animationDelay=`${Math.random()*1.4}s`;
    p.style.animationDuration=`${1.6+Math.random()*0.4}s`;
    p.style.setProperty("--drift",`${(Math.random()-.5)*180}px`);
    particles.appendChild(p);
  }

  document.body.appendChild(overlay);
  setTimeout(()=>overlay.classList.add("visible"),20);

  const canvas=overlay.querySelector("#snake-canvas");
  const ctx=canvas.getContext("2d");
  const scoreEl=overlay.querySelector("#snake-score");
  const message=overlay.querySelector("#snake-message");
  const startBtn=overlay.querySelector("#snake-start");
  const pauseBtn=overlay.querySelector("#snake-pause");
  const restartBtn=overlay.querySelector("#snake-restart");
  const snakePanel=overlay.querySelector("#snake-game-panel");
  const breakoutPanel=overlay.querySelector("#breakout-game-panel");
  const snakeTab=overlay.querySelector('[data-arcade-game="snake"]');
  const breakoutTab=overlay.querySelector('[data-arcade-game="breakout"]');
  const arcadePanel=overlay.querySelector("#arcade-games-panel");
  const arcadeTabs=[...overlay.querySelectorAll("[data-arcade-game]")];
  const gameFilters=[...overlay.querySelectorAll("[data-game-filter]")];
  const gameCards=[...overlay.querySelectorAll("[data-arcade-game]")];
  gameFilters.forEach(filter=>filter.addEventListener("click",()=>{
    const category=filter.dataset.gameFilter;
    gameFilters.forEach(item=>item.classList.toggle("active",item===filter));
    gameCards.forEach(card=>{card.hidden=category!=="all"&&card.dataset.category!==category;});
  }));
  let breakoutInstance=null;
  let arcadeInstance=null;

  const size=21;
  const cell=canvas.width/size;
  let snake=[];
  let food={x:10,y:10};
  let direction={x:1,y:0};
  let nextDirection={x:1,y:0};
  let score=0;
  let running=false;
  let paused=false;
  let gameFrame=null;
  let lastFrameTime=0;
  let moveAccumulator=0;
  let forceMoveOnNextFrame=false;
  const stepMs=105;
  let previousSnake=[];

  function randomFood(){
    let next;
    do{
      next={x:Math.floor(Math.random()*size),y:Math.floor(Math.random()*size)};
    }while(snake.some(part=>part.x===next.x && part.y===next.y));
    return next;
  }

  function resetGame(showStart=true){
    if(gameFrame!==null) cancelAnimationFrame(gameFrame);
    gameFrame=null;
    lastFrameTime=0;
    moveAccumulator=0;
    forceMoveOnNextFrame=false;
    snake=[
      {x:10,y:11},{x:9,y:11},{x:8,y:11},{x:7,y:11}
    ];
    previousSnake=snake.map(part=>({...part}));
    direction={x:1,y:0};
    nextDirection={x:1,y:0};
    score=0;
    scoreEl.textContent="0";
    food=randomFood();
    running=false;
    paused=false;
    pauseBtn.textContent="PAUZA";
    draw();
    if(showStart){
      message.classList.remove("hidden");
      message.querySelector("strong").textContent="START";
      message.querySelector("span").textContent="Przesuń palcem lub użyj strzałek";
      startBtn.textContent="GRAJ";
    }else{
      message.classList.add("hidden");
    }
  }

  function draw(progress=1){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle="#071008";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    ctx.strokeStyle="rgba(183,255,74,.055)";
    ctx.lineWidth=1;
    for(let i=0;i<=size;i++){
      const p=i*cell;
      ctx.beginPath();ctx.moveTo(p,0);ctx.lineTo(p,canvas.height);ctx.stroke();
      ctx.beginPath();ctx.moveTo(0,p);ctx.lineTo(canvas.width,p);ctx.stroke();
    }

    ctx.fillStyle="#b7ff4a";
    ctx.shadowColor="#b7ff4a";
    ctx.shadowBlur=18;
    ctx.beginPath();
    ctx.arc((food.x+.5)*cell,(food.y+.5)*cell,cell*.28,0,Math.PI*2);
    ctx.fill();
    ctx.shadowBlur=0;

    snake.forEach((part,index)=>{
      const prev=previousSnake[index] || part;
      let dx=part.x-prev.x;
      let dy=part.y-prev.y;
      // Interpoluj po najkrótszej drodze, także przy przechodzeniu przez ściany.
      if(dx>size/2) dx-=size;
      if(dx< -size/2) dx+=size;
      if(dy>size/2) dy-=size;
      if(dy< -size/2) dy+=size;
      const px=((prev.x+dx*progress)%size+size)%size;
      const py=((prev.y+dy*progress)%size+size)%size;
      const pad=index===0?2.5:3.5;
      const x=px*cell+pad;
      const y=py*cell+pad;
      ctx.fillStyle=index===0?"#d7ff91":"#7fd52f";
      ctx.shadowColor=index===0?"rgba(215,255,145,.9)":"rgba(127,213,47,.45)";
      ctx.shadowBlur=index===0?12:5;
      ctx.fillRect(x,y,cell-pad*2,cell-pad*2);
      ctx.shadowBlur=0;
      if(index===0){
        ctx.fillStyle="#0b0d0a";
        const eye=cell*.13;
        const ox=direction.x===0?cell*.3:(direction.x>0?cell*.63:cell*.25);
        const oy=direction.y===0?cell*.3:(direction.y>0?cell*.63:cell*.25);
        ctx.beginPath();ctx.arc(x+ox-pad,y+oy-pad,eye,0,Math.PI*2);ctx.fill();
      }
    });
  }

  function gameOver(){
    running=false;
    if(gameFrame!==null) cancelAnimationFrame(gameFrame);
    gameFrame=null;
    message.classList.remove("hidden");
    message.querySelector("strong").textContent="GAME OVER";
    message.querySelector("span").textContent=`Wynik: ${score}`;
    startBtn.textContent="ZAGRAJ PONOWNIE";
    draw();
  }

  function tick(){
    if(!running || paused) return;
    direction=nextDirection;
    // Przechodzenie przez ściany: po wyjściu z jednej strony
    // wąż pojawia się po przeciwnej stronie planszy.
    const head={
      x:(snake[0].x+direction.x+size)%size,
      y:(snake[0].y+direction.y+size)%size
    };

    // Kolizja z własnym ciałem nadal kończy grę.
    if(snake.some((part,index)=>index>0 && part.x===head.x && part.y===head.y)){
      gameOver();
      return;
    }

    snake.unshift(head);
    if(head.x===food.x && head.y===food.y){
      score++;
      scoreEl.textContent=String(score);
      food=randomFood();
    }else{
      snake.pop();
    }
  }

  function gameLoop(timestamp){
    if(!running) return;
    if(paused){
      lastFrameTime=timestamp;
      draw(1);
      gameFrame=requestAnimationFrame(gameLoop);
      return;
    }
    if(!lastFrameTime) lastFrameTime=timestamp;
    const elapsed=Math.min(timestamp-lastFrameTime,50);
    lastFrameTime=timestamp;
    moveAccumulator+=elapsed;

    // Sterowanie tylko zapisuje intencję. Pętla symulacji wykonuje
    // wymuszony krok na najbliższej klatce, niezależnie od animacji.
    if(forceMoveOnNextFrame && running && !paused){
      previousSnake=snake.map(part=>({...part}));
      tick();
      forceMoveOnNextFrame=false;
      moveAccumulator=0;
    }else{
      while(moveAccumulator>=stepMs && running && !paused){
        previousSnake=snake.map(part=>({...part}));
        tick();
        moveAccumulator-=stepMs;
      }
    }
    if(running){
      draw(Math.min(moveAccumulator/stepMs,1));
      gameFrame=requestAnimationFrame(gameLoop);
    }
  }

  function startGame(){
    resetGame(false);
    running=true;
    paused=false;
    lastFrameTime=0;
    moveAccumulator=0;
    previousSnake=snake.map(part=>({...part}));
    message.classList.add("hidden");
    gameFrame=requestAnimationFrame(gameLoop);
  }

  function togglePause(){
    if(!running) return;
    paused=!paused;
    moveAccumulator=0;
    lastFrameTime=0;
    pauseBtn.textContent=paused?"WZNÓW":"PAUZA";
    if(paused){
      message.classList.remove("hidden");
      message.querySelector("strong").textContent="PAUZA";
      message.querySelector("span").textContent="Kliknij WZNÓW";
      startBtn.textContent="WZNÓW";
    }else{
      message.classList.add("hidden");
    }
  }

  function setDirection(x,y){
    if(!running || paused) return;

    // Oceniaj skręt względem ostatniego zaplanowanego kierunku,
    // dzięki czemu szybkie gesty nie są blokowane przez poprzedni ruch.
    if(x===-nextDirection.x && y===-nextDirection.y) return;

    if(x===nextDirection.x && y===nextDirection.y) return;
    nextDirection={x,y};

    // Nie czekaj na koniec cyklu ruchu. Handler klawiatury/gestu tylko
    // zapisuje kierunek i zleca krok na najbliższej klatce animacji.
    forceMoveOnNextFrame=true;
  }

  function closeSecretMode(){
    if(!overlay.isConnected) return;
    if(gameFrame!==null) cancelAnimationFrame(gameFrame);
    gameFrame=null;
    running=false;
    paused=false;
    breakoutInstance?.destroy();
    breakoutInstance=null;
    arcadeInstance?.destroy();
    arcadeInstance=null;
    window.removeEventListener("keydown",onSnakeKey,true);
    window.clearTimeout(window.novydevEasterTimer);
    window.novydevEasterTimer=null;
    document.body.classList.remove("novydev-easter");
    overlay.classList.remove("visible");
    window.setTimeout(()=>overlay.remove(),250);
  }

  const exitButton=overlay.querySelector("#secret-mode-exit");
  exitButton.addEventListener("click",closeSecretMode);

  function onSnakeKey(e){
    if(e.code==="Escape"){
      e.preventDefault();
      e.stopImmediatePropagation();
      closeSecretMode();
      return;
    }
    const gameVisible=document.querySelector(".easter-game-window");
    if(!gameVisible || !document.body.classList.contains("novydev-easter")) return;
    if(snakePanel.hidden || !snakeTab.classList.contains("active")) return;

    const map={
      ArrowUp:{x:0,y:-1},KeyW:{x:0,y:-1},
      ArrowDown:{x:0,y:1},KeyS:{x:0,y:1},
      ArrowLeft:{x:-1,y:0},KeyA:{x:-1,y:0},
      ArrowRight:{x:1,y:0},KeyD:{x:1,y:0}
    };

    if(map[e.code]){
      e.preventDefault();
      e.stopImmediatePropagation();
      setDirection(map[e.code].x,map[e.code].y);
      return;
    }

    if(e.code==="Space"){
      e.preventDefault();
      e.stopImmediatePropagation();
      togglePause();
    }
  }

  window.addEventListener("keydown",onSnakeKey,true);

  // Sterowanie gestem: przesuń palcem po planszy w wybranym kierunku.
  // touch-action:none zapobiega przewijaniu strony podczas gry.
  canvas.style.touchAction="none";
  let swipeStart=null;
  canvas.addEventListener("pointerdown",event=>{
    if(event.pointerType==="mouse" && event.button!==0) return;
    event.preventDefault();
    swipeStart={x:event.clientX,y:event.clientY};
    try{canvas.setPointerCapture(event.pointerId);}catch{}
  });
  canvas.addEventListener("pointerup",event=>{
    if(!swipeStart) return;
    event.preventDefault();
    const dx=event.clientX-swipeStart.x;
    const dy=event.clientY-swipeStart.y;
    swipeStart=null;
    const threshold=18;
    if(Math.max(Math.abs(dx),Math.abs(dy))<threshold) return;
    if(Math.abs(dx)>Math.abs(dy)){
      setDirection(dx>0?1:-1,0);
    }else{
      setDirection(0,dy>0?1:-1);
    }
    canvas.focus();
  });
  canvas.addEventListener("pointercancel",()=>{swipeStart=null;});
  overlay.addEventListener("pointerdown",()=>{if(!snakePanel.hidden)canvas.focus();});
  startBtn.addEventListener("click",()=>{
    if(!running || message.querySelector("strong").textContent==="GAME OVER") startGame();
    else togglePause();
    canvas.focus();
  });
  pauseBtn.addEventListener("click",togglePause);
  restartBtn.addEventListener("click",()=>resetGame(true));

  function selectGame(game){
    const isSnake=game==="snake";
    const isBreakout=game==="breakout";
    const arcadeKey=!isSnake&&!isBreakout?game:null;
    snakePanel.hidden=!isSnake;
    breakoutPanel.hidden=!isBreakout;
    arcadePanel.hidden=!arcadeKey;

    snakeTab.classList.toggle("active",isSnake);
    breakoutTab.classList.toggle("active",isBreakout);
    snakeTab.setAttribute("aria-selected",String(isSnake));
    breakoutTab.setAttribute("aria-selected",String(isBreakout));
    arcadeTabs.forEach(tab=>{
      const active=tab.dataset.arcadeGame===game;
      tab.classList.toggle("active",active);
      tab.setAttribute("aria-selected",String(active));
    });

    // Zatrzymaj poprzednią grę, żeby nie działała w tle.
    if(gameFrame!==null) cancelAnimationFrame(gameFrame);
    gameFrame=null;
    running=false;
    paused=false;
    breakoutInstance?.destroy();
    breakoutInstance=null;
    arcadeInstance?.destroy();
    arcadeInstance=null;

    if(isSnake){
      resetGame(true);
      canvas.focus();
    }else if(isBreakout){
      if(typeof window.createBreakoutGame==="function"){
        breakoutInstance=window.createBreakoutGame(breakoutPanel);
      }
      breakoutPanel.querySelector("#breakout-canvas")?.focus();
    }else if(arcadeKey){
      if(typeof window.createArcadeGame==="function"){
        arcadeInstance=window.createArcadeGame(arcadePanel,arcadeKey);
      }else{
        arcadePanel.textContent="Nie udało się załadować gier. Odśwież stronę.";
      }
    }
  }

  arcadeTabs.forEach(tab=>tab.addEventListener("click",()=>selectGame(tab.dataset.arcadeGame)));

  canvas.tabIndex=0;
  resetGame(true);
  overlay.tabIndex=-1;
  canvas.focus();

  window.setTimeout(()=>particles.remove(),2300);

  // Secret Mode nie zamyka się automatycznie — wyjdź przyciskiem WYJDŹ lub klawiszem Escape.
  window.clearTimeout(window.novydevEasterTimer);
  window.novydevEasterTimer=null;
}


/* Mobile Easter Egg: tap the N logo 5x */
const mobileEasterTarget=document.querySelector(".brand-mark");
let mobileTapCount=0;
let mobileTapTimer=null;

function resetMobileEaster(){
  mobileTapCount=0;
  clearTimeout(mobileTapTimer);
}

mobileEasterTarget?.addEventListener("click",(event)=>{
  if(!((navigator.maxTouchPoints > 0 || ("ontouchstart" in window)) && window.matchMedia("(pointer: coarse)").matches)) return;

  mobileTapCount++;

  if(mobileTapCount>=5){
    mobileTapCount=0;
    clearTimeout(mobileTapTimer);
    launchEasterEgg();
    return;
  }

  clearTimeout(mobileTapTimer);
  mobileTapTimer=window.setTimeout(resetMobileEaster,900);
});

mobileEasterTarget?.addEventListener("pointercancel",()=>{
  resetMobileEaster();
});

mobileEasterTarget?.addEventListener("contextmenu",event=>event.preventDefault());


document.addEventListener("keydown",e=>{
  const key=e.key.length===1?e.key.toLowerCase():e.key;
  if(key===konami[konamiIndex]){
    konamiIndex++;
    if(konamiIndex===konami.length){
      konamiIndex=0;
      launchEasterEgg();
    }
  }else{
    konamiIndex=key===konami[0]?1:0;
  }
});

applyLanguage();

if("serviceWorker" in navigator) window.addEventListener("load",()=>navigator.serviceWorker.register("/sw.js").catch(()=>{}));
