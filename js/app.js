(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const translations = {
    en: {
      'nav.about': 'About',
      'nav.experience': 'Experience',
      'nav.skills': 'Skills',
      'nav.contact': 'Contact',
      'hero.eyebrow': 'Platform Developer',
      'hero.tagline': 'Building the infrastructure your software runs on.',
      'hero.sub': 'Reliable, automated and properly documented — that is how infrastructure should run, and it is what I work on at Swisscom.',
      'hero.open': 'Looking for an IPA project · Aug 2027',
      'hero.badge': '3rd Apprenticeship Year',
      'hero.location': 'St. Gallen / Zurich, Switzerland',
      'hero.ctaProjects': 'View Experience',
      'hero.ctaContact': 'Get in Touch',
      'terminal.hint': 'press / to open a terminal',
      'about.eyebrow': '01 · About',
      'about.title': 'Who I am',
      'about.lead': 'Third-year platform development apprentice at Swisscom with a passion for everything that runs underneath modern software.',
      'about.body1': 'I make sure infrastructure runs reliably — from migrating existing platforms into Docker, through building cloud environments, to virtualization and the networks that hold it all together.',
      'about.body2': 'From Windows Server bootcamps to full-stack team projects, I enjoy taking systems apart, understanding how they work and putting them back together — better, faster and fully automated.',
      'about.portraitRole': 'Platform Development Apprentice',
      'about.roleTitle': 'Platform development apprentice',
      'about.workTitle': 'What I do',
      'about.mindsetTitle': 'Mindset',
      'about.languagesHeading': 'Languages',
      'about.hobbiesHeading': 'Interests & hobbies',
      'lang.al': 'Albanian',
      'lang.de': 'German',
      'lang.en': 'English',
      'hobby1': 'Fitness',
      'hobby2': 'Martial arts',
      'hobby3': 'Cars',
      'hobby4': 'Family',
      'stats.projects': 'Projects',
      'stats.skills': 'Skill Areas',
      'stats.languages': 'Languages',
      'exp.eyebrow': '02 · Experience',
      'exp.title': 'My journey at Swisscom',
      'exp.subtitle': 'Four completed stations, now in the beem App team — and looking for my IPA project from August 2027.',
      'e1.date': 'Aug 2024 – Feb 2025',
      'e1.title': 'ICT Bootcamp – Windows Networking',
      'e1.desc': 'Six months of hands-on infrastructure work: Active Directory, DNS and DHCP, mail services, firewall configuration and network monitoring.',
      'e2.date': 'Feb 2025 – Jul 2025',
      'e2.title': 'CodemiX – First Development Project',
      'e2.desc': 'Structured introduction to application development at Swisscom: building my own small applications with version control and task management.',
      'e2.tag1': 'App Development',
      'e2.tag3': 'Task Management',
      'e3.loc': 'Junior Center',
      'e3.date': 'Aug 2025 – Feb 2026',
      'e3.title': 'Management Support Assistant – Recruiting',
      'e3.desc': 'Supporting the recruiting process for apprentices: reviewing video applications, contributing to selection decisions and helping with onboarding and apprenticeship contracts.',
      'e3.tag1': 'Recruiting',
      'e3.tag2': 'Assessment',
      'e3.tag3': 'Onboarding',
      'e3.tag4': 'Communication',
      'e4.loc': 'Thurgau / St. Gallen',
      'e4.date': 'Mar 2026 – Jul 2026',
      'e4.title': 'cablex Fieldservices',
      'e4.desc': 'On-site with the field service team: accompanying service technicians on customer assignments and fault clearance across the region.',
      'e4.tag1': 'Field Service',
      'e4.tag2': 'Network',
      'e4.tag3': 'On-Site',
      'e5.loc': 'Swisscom · Zurich',
      'e5.date': 'Aug 2026 – Jul 2027',
      'e5.title': 'beem App – Test Automation & QA',
      'e5.desc': "One-year project in the beem App team — Swisscom's security app for business customers on iOS, macOS, Windows and Android. I test new releases before they go live, document bugs and automate recurring work, such as the release upload with Kubernetes, Helm and a GitLab CI/CD pipeline.",
      'e5.tag1': 'Test Automation',
      'e5.tag4': 'Automation',
      'e5.tag5': 'Security',
      'e6.loc': 'Zurich / St. Gallen',
      'e6.date': 'From Aug 2027',
      'e6.title': 'Looking for the right IPA project',
      'e6.desc': "For my 4th apprenticeship year I'm looking for a team where I can do my IPA (final practical project) — ideally in platform engineering: automation, containers, cloud and CI/CD.",
      'e6.tag2': 'Platform Engineering',
      'exp.projTitle': 'Projects',
      'exp.projSubtitle': 'Concrete work from these stations.',
      'p1.date': '494 tables',
      'p1.title': 'Moodle Migration to Docker',
      'p1.desc': 'Migrated an existing Moodle environment including its database onto Docker: over 494 tables exported with mysqldump and verified in the new environment. Planned according to HERMES.',
      'p2.title': 'Nextcloud Infrastructure on AWS',
      'p2.desc': 'Cloud-based Nextcloud setup with separate web and database servers, provisioned and configured through shell scripts.',
      'p3.title': 'Azure Cloud Infrastructure',
      'p3.desc': 'Configured virtual machines, virtual networks, subnets and network security groups in Microsoft Azure.',
      'p4.title': 'Virtualization with ESXi / vCenter',
      'p4.desc': 'Set up a VMware ESXi host managed through vCenter — snapshots, cloning and datastores, plus Active Directory and a file server.',
      'p5.title': 'Automated Application Process',
      'p5.desc': 'Automation for apprentice applications with duplicate checking and automatic email triggering, built on the Microsoft 365 stack.',
      'p6.title': 'CodemiX Web Application',
      'p6.desc': 'Built frontend and backend of a web application in a team, with version control and task management.',
      'skills.eyebrow': '03 · Skills',
      'skills.title': 'What I work with',
      'skills.subtitle': 'Technologies I use daily across cloud, systems and code.',
      'skills.cat1': 'Cloud & Containers',
      'skills.cat2': 'Systems & Network',
      'skills.cat3': 'Development',
      'skills.cat4': 'DevOps & Automation',
      'str.title': 'Social competencies',
      's1.title': 'Teamwork',
      's1.desc': 'I enjoy working in teams and actively contribute to shared goals.',
      's2.title': 'Clear communication',
      's2.desc': 'I explain technical topics so that everyone understands them.',
      's3.title': 'Independent work',
      's3.desc': 'I take ownership of tasks and see them through to the end.',
      's4.title': 'Solution mindset',
      's4.desc': 'Problems are starting points — I look for the pragmatic way forward.',
      's5.title': 'Social awareness',
      's5.desc': 'I listen, read the room and treat everyone with respect.',
      'next.eyebrow': '04 · Outlook',
      'next.title': 'Ready for the next step',
      'next.intro': "Third year, full momentum: from August 2027 I'm looking for an IPA project where I can take on real responsibility.",
      'next.bringTitle': 'What I bring',
      'next.bring1': 'A clean, structured way of working',
      'next.bring2': 'Focus on the task at hand',
      'next.bring3': 'Independent, self-driven work',
      'next.bring4': 'Team spirit',
      'next.bring5': 'Technical curiosity',
      'next.standTitle': 'What I stand for',
      'next.stand1': 'Clear, honest communication',
      'next.stand2': 'Reliability — what I start, I finish',
      'next.stand3': 'Automated, clean infrastructure',
      'contact.eyebrow': '05 · Contact',
      'contact.title': "Let's build something together",
      'contact.subtitle': 'Looking for an IPA project from August 2027 — and open to conversations about cloud, DevOps and everything in between.',
      'contact.email': 'Email',
      'contact.cv': 'Download CV',
      'contact.cvValue': 'PDF, 1 page',
      'contact.location': 'Location',
      'contact.locationValue': 'St. Gallen, Switzerland',
      'home.title': 'Dobridol, North Macedonia',
      'home.text': 'This is my home village — where my family comes from.',
      'footer.text': 'Designed & built with vanilla HTML, CSS & JS'
    },
    de: {
      'nav.about': 'Über mich',
      'nav.experience': 'Erfahrung',
      'nav.skills': 'Skills',
      'nav.contact': 'Kontakt',
      'hero.eyebrow': 'Plattformentwickler',
      'hero.tagline': 'Ich baue die Infrastruktur, auf der deine Software läuft.',
      'hero.sub': 'Zuverlässig, automatisiert und sauber dokumentiert — so soll Infrastruktur laufen, und genau daran arbeite ich bei Swisscom.',
      'hero.open': 'Suche IPA-Projekt · ab Aug 2027',
      'hero.badge': '3. Lehrjahr',
      'hero.location': 'St. Gallen / Zürich, Schweiz',
      'hero.ctaProjects': 'Erfahrung ansehen',
      'hero.ctaContact': 'Kontakt aufnehmen',
      'terminal.hint': 'drücke / für ein Terminal',
      'about.eyebrow': '01 · Über mich',
      'about.title': 'Wer ich bin',
      'about.lead': 'Lernender Plattformentwicklung im dritten Lehrjahr bei Swisscom — mit Leidenschaft für alles, was unter moderner Software läuft.',
      'about.body1': 'Ich sorge dafür, dass Infrastruktur zuverlässig läuft — von der Migration bestehender Plattformen in Docker über den Aufbau von Cloud-Umgebungen bis zur Virtualisierung und den Netzwerken, die am Ende alles zusammenhalten.',
      'about.body2': 'Vom Windows-Server-Bootcamp bis zum Full-Stack-Teamprojekt: Ich nehme Systeme gerne auseinander, verstehe sie und setze sie wieder zusammen — besser, schneller und voll automatisiert.',
      'about.portraitRole': 'Lernender Plattformentwicklung',
      'about.roleTitle': 'Lernender Plattformentwicklung',
      'about.workTitle': 'Was ich mache',
      'about.mindsetTitle': 'Mindset',
      'about.languagesHeading': 'Sprachen',
      'about.hobbiesHeading': 'Interessen & Hobbys',
      'lang.al': 'Albanisch',
      'lang.de': 'Deutsch',
      'lang.en': 'Englisch',
      'hobby1': 'Fitness',
      'hobby2': 'Kampfsport',
      'hobby3': 'Autos',
      'hobby4': 'Familie',
      'stats.projects': 'Projekte',
      'stats.skills': 'Kompetenzbereiche',
      'stats.languages': 'Sprachen',
      'exp.eyebrow': '02 · Erfahrung',
      'exp.title': 'Mein Weg bei Swisscom',
      'exp.subtitle': 'Vier abgeschlossene Stationen, jetzt im beem-App-Team — und ab August 2027 auf der Suche nach meinem IPA-Projekt.',
      'e1.date': 'Aug 2024 – Feb 2025',
      'e1.title': 'ICT Bootcamp – Windows Networking',
      'e1.desc': 'Sechs Monate praktische Infrastrukturarbeit: Active Directory, DNS und DHCP, Mail-Services, Firewall-Konfiguration und Netzwerk-Monitoring.',
      'e2.date': 'Feb 2025 – Jul 2025',
      'e2.title': 'CodemiX – Erstes Entwicklungsprojekt',
      'e2.desc': 'Strukturierter Einstieg in die Applikationsentwicklung bei Swisscom: eigene kleine Anwendungen mit Versionskontrolle und Aufgabenmanagement umgesetzt.',
      'e2.tag1': 'App-Entwicklung',
      'e2.tag3': 'Aufgabenmanagement',
      'e3.loc': 'Junior Center',
      'e3.date': 'Aug 2025 – Feb 2026',
      'e3.title': 'Management Support Assistant – Recruiting',
      'e3.desc': 'Unterstützung im Rekrutierungsprozess für Lernende: Bewertung von Video-Bewerbungen, Mitwirkung bei Selektionsentscheiden sowie Support im Eintrittsprozess und bei Lehrverträgen.',
      'e3.tag1': 'Recruiting',
      'e3.tag2': 'Selektion',
      'e3.tag3': 'Onboarding',
      'e3.tag4': 'Kommunikation',
      'e4.loc': 'Thurgau / St. Gallen',
      'e4.date': 'Mär 2026 – Jul 2026',
      'e4.title': 'cablex Fieldservices',
      'e4.desc': 'Im Field-Service-Team vor Ort: Begleitung von Service-Technikern bei Kundeneinsätzen und Störungsbehebungen in der Region.',
      'e4.tag1': 'Field Service',
      'e4.tag2': 'Netzwerk',
      'e4.tag3': 'Vor Ort',
      'e5.loc': 'Swisscom · Zürich',
      'e5.date': 'Aug 2026 – Jul 2027',
      'e5.title': 'beem App – Testautomatisierung & QA',
      'e5.desc': 'Einjähriges Projekt im beem-App-Team — der Security-App von Swisscom für Geschäftskunden auf iOS, macOS, Windows und Android. Ich teste neue Releases, bevor sie live gehen, dokumentiere Bugs und automatisiere wiederkehrende Abläufe, zum Beispiel den Release-Upload mit Kubernetes, Helm und einer GitLab-CI/CD-Pipeline.',
      'e5.tag1': 'Testautomatisierung',
      'e5.tag4': 'Automatisierung',
      'e5.tag5': 'Security',
      'e6.loc': 'Zürich / St. Gallen',
      'e6.date': 'ab Aug 2027',
      'e6.title': 'Auf der Suche nach dem richtigen IPA-Projekt',
      'e6.desc': 'Für mein 4. Lehrjahr suche ich ein Team, in dem ich meine IPA (individuelle praktische Arbeit) machen kann — am liebsten im Platform Engineering: Automatisierung, Container, Cloud und CI/CD.',
      'e6.tag2': 'Platform Engineering',
      'exp.projTitle': 'Projekte',
      'exp.projSubtitle': 'Konkrete Arbeiten aus diesen Stationen.',
      'p1.date': '494 Tabellen',
      'p1.title': 'Moodle-Migration nach Docker',
      'p1.desc': 'Bestehende Moodle-Umgebung samt Datenbank auf Docker migriert: über 494 Tabellen mit mysqldump exportiert und in der neuen Umgebung getestet. Planung nach HERMES.',
      'p2.title': 'Nextcloud-Infrastruktur auf AWS',
      'p2.desc': 'Cloud-basiertes Nextcloud-Setup mit getrennten Web- und Datenbankservern, aufgesetzt und konfiguriert über Shell-Skripte.',
      'p3.title': 'Azure-Cloud-Infrastruktur',
      'p3.desc': 'Virtuelle Maschinen, Virtual Networks, Subnetze und Network Security Groups in Microsoft Azure konfiguriert.',
      'p4.title': 'Virtualisierung mit ESXi / vCenter',
      'p4.desc': 'VMware-ESXi-Host mit vCenter-Management aufgesetzt — Snapshots, Klone und Datastores sowie Active Directory und Fileserver.',
      'p5.title': 'Automatisierter Bewerbungsprozess',
      'p5.desc': 'Automatisierung für Lernenden-Bewerbungen mit Duplikatsprüfung und automatischem E-Mail-Versand, aufgebaut auf dem Microsoft-365-Stack.',
      'p6.title': 'CodemiX Webanwendung',
      'p6.desc': 'Frontend und Backend einer Webanwendung im Team entwickelt, mit Versionskontrolle und Aufgabenmanagement.',
      'skills.eyebrow': '03 · Skills',
      'skills.title': 'Womit ich arbeite',
      'skills.subtitle': 'Technologien, die ich täglich in Cloud, Systemen und Code einsetze.',
      'skills.cat1': 'Cloud & Container',
      'skills.cat2': 'Systeme & Netzwerk',
      'skills.cat3': 'Entwicklung',
      'skills.cat4': 'DevOps & Automatisierung',
      'str.title': 'Soziale Kompetenzen',
      's1.title': 'Teamarbeit',
      's1.desc': 'Ich arbeite gerne im Team und bringe mich aktiv für gemeinsame Ziele ein.',
      's2.title': 'Klare Kommunikation',
      's2.desc': 'Ich erkläre technische Themen so, dass sie alle verstehen.',
      's3.title': 'Selbstständigkeit',
      's3.desc': 'Ich übernehme Verantwortung für Aufgaben und ziehe sie bis zum Ende durch.',
      's4.title': 'Lösungsorientierung',
      's4.desc': 'Probleme sind Ausgangspunkte — ich suche den pragmatischen Weg nach vorne.',
      's5.title': 'Sozialkompetenz',
      's5.desc': 'Ich höre zu, lese die Situation und begegne allen mit Respekt.',
      'next.eyebrow': '04 · Ausblick',
      'next.title': 'Bereit für den nächsten Schritt',
      'next.intro': 'Drittes Lehrjahr, voller Schwung: Ab August 2027 suche ich ein IPA-Projekt, in dem ich echte Verantwortung übernehmen kann.',
      'next.bringTitle': 'Was ich mitbringe',
      'next.bring1': 'Eine saubere, strukturierte Arbeitsweise',
      'next.bring2': 'Fokus auf die Aufgabe',
      'next.bring3': 'Selbstständiges, eigeninitiatives Arbeiten',
      'next.bring4': 'Teamgeist',
      'next.bring5': 'Technische Neugier',
      'next.standTitle': 'Wofür ich stehe',
      'next.stand1': 'Klare, ehrliche Kommunikation',
      'next.stand2': 'Verlässlichkeit — was ich anfange, bringe ich zu Ende',
      'next.stand3': 'Automatisierte, saubere Infrastruktur',
      'contact.eyebrow': '05 · Kontakt',
      'contact.title': 'Lass uns etwas gemeinsam bauen',
      'contact.subtitle': 'Ich suche ab August 2027 ein IPA-Projekt — und bin offen für Gespräche über Cloud, DevOps und alles dazwischen.',
      'contact.email': 'E-Mail',
      'contact.cv': 'Lebenslauf herunterladen',
      'contact.cvValue': 'PDF, 1 Seite',
      'contact.location': 'Standort',
      'contact.locationValue': 'St. Gallen, Schweiz',
      'home.title': 'Dobridol, Nordmazedonien',
      'home.text': 'Das ist mein Heimatdorf — von dort kommt meine Familie.',
      'footer.text': 'Entworfen & gebaut mit purem HTML, CSS & JS'
    },
    al: {
      'nav.about': 'Rreth meje',
      'nav.experience': 'Përvoja',
      'nav.skills': 'Aftësitë',
      'nav.contact': 'Kontakt',
      'hero.eyebrow': 'Zhvillues Platformash',
      'hero.tagline': 'Ndërtoj infrastrukturën mbi të cilën funksionon softueri juaj.',
      'hero.sub': 'E qëndrueshme, e automatizuar dhe e dokumentuar mirë — kështu duhet të funksionojë infrastruktura, dhe pikërisht me këtë merrem te Swisscom.',
      'hero.open': 'Kërkoj projekt IPA · nga gush 2027',
      'hero.badge': 'Viti i 3-të i praktikës',
      'hero.location': 'St. Gallen / Cyrih, Zvicër',
      'hero.ctaProjects': 'Shiko përvojën',
      'hero.ctaContact': 'Më kontakto',
      'terminal.hint': 'shtyp / për një terminal',
      'about.eyebrow': '01 · Rreth meje',
      'about.title': 'Kush jam unë',
      'about.lead': 'Praktikant i vitit të tretë në zhvillim platformash te Swisscom, me pasion për gjithçka që punon nën softuerin modern.',
      'about.body1': 'Sigurohem që infrastruktura të funksionojë në mënyrë të qëndrueshme — nga migrimi i platformave ekzistuese në Docker, përmes ndërtimit të mjediseve cloud, e deri te virtualizimi dhe rrjetet që lidhin gjithçka.',
      'about.body2': 'Nga bootcamp-et e Windows Server deri te projektet full-stack në ekip: më pëlqen t’i zbërthej sistemet, t’i kuptoj dhe t’i rindërtoj — më mirë, më shpejt dhe plotësisht të automatizuara.',
      'about.portraitRole': 'Praktikant në Zhvillim Platformash',
      'about.roleTitle': 'Praktikant në zhvillim platformash',
      'about.workTitle': 'Çfarë bëj',
      'about.mindsetTitle': 'Mendësia',
      'about.languagesHeading': 'Gjuhët',
      'about.hobbiesHeading': 'Interesat & hobet',
      'lang.al': 'Shqip',
      'lang.de': 'Gjermanisht',
      'lang.en': 'Anglisht',
      'hobby1': 'Fitnes',
      'hobby2': 'Arte marciale',
      'hobby3': 'Makina',
      'hobby4': 'Familja',
      'stats.projects': 'Projekte',
      'stats.skills': 'Fusha aftësish',
      'stats.languages': 'Gjuhë',
      'exp.eyebrow': '02 · Përvoja',
      'exp.title': 'Rrugëtimi im te Swisscom',
      'exp.subtitle': 'Katër stacione të përfunduara, tani në ekipin e beem App — dhe nga gushti 2027 kërkoj projektin tim IPA.',
      'e1.date': 'Gush 2024 – Shk 2025',
      'e1.title': 'ICT Bootcamp – Rrjete Windows',
      'e1.desc': 'Gjashtë muaj punë praktike me infrastrukturën: Active Directory, DNS dhe DHCP, shërbime mail, konfigurim firewall dhe monitorim rrjeti.',
      'e2.date': 'Shk 2025 – Korr 2025',
      'e2.title': 'CodemiX – Projekti i parë i zhvillimit',
      'e2.desc': 'Hyrje e strukturuar në zhvillimin e aplikacioneve te Swisscom: ndërtova aplikacione të vogla me kontroll versioni dhe menaxhim detyrash.',
      'e2.tag1': 'Zhvillim Aplikacionesh',
      'e2.tag3': 'Menaxhim Detyrash',
      'e3.loc': 'Junior Center',
      'e3.date': 'Gush 2025 – Shk 2026',
      'e3.title': 'Management Support Assistant – Rekrutim',
      'e3.desc': 'Mbështetje në procesin e rekrutimit të praktikantëve: vlerësim i aplikimeve me video, kontribut në vendimet e përzgjedhjes dhe ndihmë në procesin e hyrjes dhe kontratat e praktikës.',
      'e3.tag1': 'Rekrutim',
      'e3.tag2': 'Vlerësim',
      'e3.tag3': 'Onboarding',
      'e3.tag4': 'Komunikim',
      'e4.loc': 'Thurgau / St. Gallen',
      'e4.date': 'Mars 2026 – Korr 2026',
      'e4.title': 'cablex Fieldservices',
      'e4.desc': 'Në terren me ekipin e shërbimit: shoqërim i teknikëve gjatë ndërhyrjeve te klientët dhe riparimit të defekteve në rajon.',
      'e4.tag1': 'Shërbim në Terren',
      'e4.tag2': 'Rrjet',
      'e4.tag3': 'Në Vend',
      'e5.loc': 'Swisscom · Cyrih',
      'e5.date': 'Gush 2026 – Korr 2027',
      'e5.title': 'beem App – Automatizim testesh & QA',
      'e5.desc': 'Projekt njëvjeçar në ekipin e beem App — aplikacioni i sigurisë i Swisscom për klientët e biznesit në iOS, macOS, Windows dhe Android. Testoj versionet e reja para se të publikohen, dokumentoj gabimet dhe automatizoj punët e përsëritura, p.sh. ngarkimin e versioneve me Kubernetes, Helm dhe një pipeline GitLab CI/CD.',
      'e5.tag1': 'Automatizim testesh',
      'e5.tag4': 'Automatizim',
      'e5.tag5': 'Siguri',
      'e6.loc': 'Cyrih / St. Gallen',
      'e6.date': 'Nga gush 2027',
      'e6.title': 'Në kërkim të projektit të duhur IPA',
      'e6.desc': 'Për vitin e 4-t të mësimit të profesionit kërkoj një ekip ku mund ta bëj IPA-n time (punimin praktik përfundimtar) — mundësisht në platform engineering: automatizim, kontejnerë, cloud dhe CI/CD.',
      'e6.tag2': 'Platform Engineering',
      'exp.projTitle': 'Projekte',
      'exp.projSubtitle': 'Punë konkrete nga këto stacione.',
      'p1.date': '494 tabela',
      'p1.title': 'Migrimi i Moodle në Docker',
      'p1.desc': 'Migrova një mjedis ekzistues Moodle bashkë me bazën e të dhënave në Docker: mbi 494 tabela të eksportuara me mysqldump dhe të testuara në mjedisin e ri. Planifikim sipas HERMES.',
      'p2.title': 'Infrastrukturë Nextcloud në AWS',
      'p2.desc': 'Konfigurim i Nextcloud në cloud me serverë të ndarë për web dhe bazën e të dhënave, të ngritur përmes shell-skripteve.',
      'p3.title': 'Infrastrukturë Cloud në Azure',
      'p3.desc': 'Konfigurova makina virtuale, rrjete virtuale, nënrrjete dhe grupe sigurie rrjeti në Microsoft Azure.',
      'p4.title': 'Virtualizim me ESXi / vCenter',
      'p4.desc': 'Ngrita një host VMware ESXi të menaxhuar përmes vCenter — snapshot-e, klonime dhe datastore, si dhe Active Directory e fileserver.',
      'p5.title': 'Proces i automatizuar aplikimi',
      'p5.desc': 'Automatizim për aplikimet e praktikantëve me kontroll dublikatash dhe dërgim automatik emailesh, ndërtuar mbi Microsoft 365.',
      'p6.title': 'Aplikacioni web CodemiX',
      'p6.desc': 'Zhvillova frontend-in dhe backend-in e një aplikacioni web në ekip, me kontroll versioni dhe menaxhim detyrash.',
      'skills.eyebrow': '03 · Aftësitë',
      'skills.title': 'Me çfarë punoj',
      'skills.subtitle': 'Teknologjitë që përdor çdo ditë në cloud, sisteme dhe kod.',
      'skills.cat1': 'Cloud & Kontejnerë',
      'skills.cat2': 'Sisteme & Rrjete',
      'skills.cat3': 'Zhvillim',
      'skills.cat4': 'DevOps & Automatizim',
      'str.title': 'Kompetenca sociale',
      's1.title': 'Puna në ekip',
      's1.desc': 'Më pëlqen të punoj në ekip dhe kontribuoj aktivisht për qëllimet e përbashkëta.',
      's2.title': 'Komunikim i qartë',
      's2.desc': 'I shpjegoj temat teknike ashtu që t’i kuptojnë të gjithë.',
      's3.title': 'Punë e pavarur',
      's3.desc': 'Marr përgjegjësi për detyrat dhe i çoj deri në fund.',
      's4.title': 'Mendësi zgjidhjeje',
      's4.desc': 'Problemet janë pikënisje — kërkoj rrugën pragmatike përpara.',
      's5.title': 'Ndjeshmëri sociale',
      's5.desc': 'Dëgjoj, lexoj situatën dhe i trajtoj të gjithë me respekt.',
      'next.eyebrow': '04 · Perspektiva',
      'next.title': 'Gati për hapin tjetër',
      'next.intro': 'Viti i tretë, me plot vrull: nga gushti 2027 kërkoj një projekt IPA ku mund të marr përgjegjësi të vërtetë.',
      'next.bringTitle': 'Çfarë sjell',
      'next.bring1': 'Një mënyrë pune të pastër dhe të strukturuar',
      'next.bring2': 'Fokus te detyra',
      'next.bring3': 'Punë e pavarur me iniciativë',
      'next.bring4': 'Frymë ekipi',
      'next.bring5': 'Kureshtje teknike',
      'next.standTitle': 'Për çfarë qëndroj',
      'next.stand1': 'Komunikim i qartë dhe i ndershëm',
      'next.stand2': 'Besueshmëri — çfarë nis, e përfundoj',
      'next.stand3': 'Infrastrukturë e automatizuar dhe e pastër',
      'contact.eyebrow': '05 · Kontakt',
      'contact.title': 'Le të ndërtojmë diçka së bashku',
      'contact.subtitle': 'Nga gushti 2027 kërkoj një projekt IPA — dhe jam i hapur për biseda rreth cloud, DevOps dhe gjithçkaje tjetër.',
      'contact.email': 'Email',
      'contact.cv': 'Shkarko CV-në',
      'contact.cvValue': 'PDF, 1 faqe',
      'contact.location': 'Vendndodhja',
      'contact.locationValue': 'St. Gallen, Zvicër',
      'home.title': 'Dobridoll, Maqedoni e Veriut',
      'home.text': 'Ky është fshati im i lindjes — prej andej vjen familja ime.',
      'footer.text': 'Dizajnuar & ndërtuar me HTML, CSS & JS të pastër'
    }
  };

  const STORAGE_KEY = 'portfolio-lang';
  const langButtons = document.querySelectorAll('.lang-btn');
  const i18nNodes = document.querySelectorAll('[data-i18n]');
  const toast = document.getElementById('toast');
  let toastTimer = null;

  const portrait = document.getElementById('portrait');
  const portraitImg = document.getElementById('portrait-img');
  if (portrait && portraitImg) {
    const markPhoto = () => portrait.classList.add('has-photo');
    const markMissing = () => portrait.classList.add('no-photo');
    if (portraitImg.complete) {
      portraitImg.naturalWidth > 0 ? markPhoto() : markMissing();
    } else {
      portraitImg.addEventListener('load', markPhoto);
      portraitImg.addEventListener('error', markMissing);
    }
  }

  function setLanguage(lang) {
    const dict = translations[lang] || translations.en;
    i18nNodes.forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.documentElement.lang = lang === 'al' ? 'sq' : lang;
    if (typeof window.setGlobeLang === 'function') window.setGlobeLang(lang);
    langButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}
  }

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3500);
  }

  let currentLang = 'en';
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && translations[stored]) currentLang = stored;
  } catch (e) {}
  setLanguage(currentLang);

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      const previous = currentLang;
      currentLang = lang;
      setLanguage(lang);
      if (lang === 'al' && previous !== 'al') {
        const played = typeof window.playDobridol === 'function' && window.playDobridol();
        if (!played) showToast('Dobridol · 41.9° N, 20.9° E');
      }
    });
  });

  const homeNote = document.getElementById('home-note');
  if (homeNote) {
    window.addEventListener('dobridol:start', () => homeNote.classList.add('show'));
    window.addEventListener('dobridol:end', () => homeNote.classList.remove('show'));
  }

  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  function closeMenu() {
    navMenu.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }

  navToggle.addEventListener('click', () => {
    const open = navMenu.classList.toggle('open');
    navToggle.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', String(open));
  });

  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });

  const scrollProgress = document.getElementById('scroll-progress');

  let scrollTicking = false;
  function onScroll() {
    nav.classList.toggle('scrolled', window.scrollY > 24);
    updateActiveLink();
    if (scrollProgress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
    }
    scrollTicking = false;
  }
  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(onScroll);
    }
  });

  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function updateActiveLink() {
    let currentId = '';
    sections.forEach((section) => {
      if (window.scrollY >= section.offsetTop - 140) currentId = section.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  }

  const revealNodes = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealNodes.forEach((el) => el.classList.add('in-view'));
  } else {
    const grouped = new Map();
    revealNodes.forEach((el) => {
      const parent = el.parentElement;
      if (!grouped.has(parent)) grouped.set(parent, 0);
      const index = grouped.get(parent);
      grouped.set(parent, index + 1);
      el.style.transitionDelay = `${Math.min(index * 90, 450)}ms`;
    });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealNodes.forEach((el) => observer.observe(el));
  }

  const statNodes = document.querySelectorAll('.stat-num[data-target]');

  function animateCount(el) {
    const target = parseInt(el.getAttribute('data-target'), 10);
    if (reduceMotion) {
      el.textContent = String(target);
      return;
    }
    const duration = 1300;
    const start = performance.now();
    function tick(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = String(Math.round(target * eased));
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  if ('IntersectionObserver' in window && !reduceMotion) {
    const statObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            statObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    statNodes.forEach((el) => statObserver.observe(el));
  } else {
    statNodes.forEach((el) => {
      el.textContent = el.getAttribute('data-target');
    });
  }

  const meterNodes = document.querySelectorAll('.meter-fill[data-level]');

  function fillMeter(el) {
    el.style.width = Math.max(0, Math.min(100, Number(el.getAttribute('data-level')) || 0)) + '%';
  }

  if ('IntersectionObserver' in window && !reduceMotion) {
    const meterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            fillMeter(entry.target);
            meterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    meterNodes.forEach((el) => meterObserver.observe(el));
  } else {
    meterNodes.forEach(fillMeter);
  }

  updateActiveLink();
  onScroll();
})();
