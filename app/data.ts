export const profile = {
  name: "Syarifah Radzi",
  role: "Web & Mobile App Developer",
  email: "norsyarifah.work@gmail.com",
  whatsapp: "https://wa.link/un14s9",
  linkedin: "https://www.linkedin.com/in/syarifahradzi",
  github: "https://github.com/SyarifahR",
};

export const copyright = "© 2026 Syarifah Radzi. All rights reserved.";

export type Project = {
  name: string;
  about: string;
  sector: string;
  image: string;
  url?: string;
  preview?: boolean;
};

export const websites: Project[] = [
  { name: "BYOND Corporate", about: "Company registration, accounting and tax", sector: "Corporate", image: "byond", url: "https://byondcorp.my/" },
  { name: "Zahra MH Resources", about: "Mechanical and electrical contractor, Seremban", sector: "Contractor", image: "zahra", url: "https://zahramh.com.my/" },
  { name: "Klinik Al-Biruni", about: "General clinic in Sungai Petani", sector: "Healthcare", image: "albiruni", url: "https://klinikalbiruni.com/" },
  { name: "Klinik Pertama", about: "Clinic group in Kuala Lumpur", sector: "Healthcare", image: "pertama", url: "https://klinikpertama.my/" },
  { name: "SKR Properties", about: "Homes for sale across Malaysia", sector: "Property", image: "skr", url: "https://skrproperties.my/" },
  { name: "Klinik Ivorymedic", about: "24-hour clinic in Kuantan", sector: "Healthcare", image: "ivorymedic", url: "https://klinikivorymedic.com/" },
  { name: "Rozlinah Othman", about: "Financial coach, with interactive calculators", sector: "Finance", image: "rozlinah", url: "https://rozlinah.com/" },
];

export const landingPages: Project[] = [
  { name: "Mujahid's Car Rental", about: "Family cars in Kuala Lumpur and Selangor", sector: "Automotive", image: "mujahid", url: "https://kl.mujahidcarrental.my/" },
  { name: "Zahra Fire Safety", about: "Fire extinguisher supply and renewal", sector: "Contractor", image: "pemadam", url: "https://zahramh.com.my/pemadam-api-gads/" },
  { name: "MIC Home Appliances", about: "CUCKOO and MOVON authorised seller", sector: "Retail", image: "cuckoo", url: "https://cuckoodeal.com.my/" },
  { name: "Al-Biruni Wound Clinic", about: "Wound treatment and dressing", sector: "Healthcare", image: "wound", url: "https://klinikalbiruni.com/wound-clinic/" },
  { name: "Hafiz Car Rental", about: "Airport car rental in Senai, Johor", sector: "Automotive", image: "hafiz", url: "https://www.hafizcarental.com/hafiz-car-rental-old/" },
  { name: "D Riz Laundry", about: "Self and full-service laundry, Alor Setar", sector: "Services", image: "driz", url: "https://drizlaundry.my/" },
  { name: "Medina Smart Foods", about: "Palm-based coconut milk for homes and chefs", sector: "F&B", image: "medina", url: "https://wordpress-1594153-6243289.cloudwaysapps.com/" },
  { name: "AIA Takaful Agent", about: "Medical card, hibah and critical illness cover", sector: "Insurance", image: "aia", url: "https://takafulaianaqia.com/" },
  { name: "Breeze at Lake Ville", about: "Garden wedding venue in Ipoh", sector: "Events", image: "ipoh", url: "https://ipohgardenwedding.com/" },
  { name: "Aliyah & Fadhli Wedding", about: "Digital wedding card with RSVPs sent to a live Data Studio dashboard", sector: "Events", image: "wedding", preview: true },
  { name: "CoverLah.my", about: "Zurich Takaful protection plans", sector: "Insurance", image: "coverlah", url: "https://coverlah.my/" },
  { name: "Carexera DISC", about: "Children's personality test kit", sector: "Retail", image: "carexera", url: "https://shop.carexera.com/" },
  { name: "Dream Automotive", about: "Mobile car wash and detailing, Kedah and Penang", sector: "Automotive", image: "dream", url: "https://dreamautomative.com/" },
  { name: "Sambung IPMA", about: "KPTM and UPTM college admissions", sector: "Education", image: "ipma", url: "https://sambungipma.com/" },
  { name: "Zahra Air Conditioning", about: "Aircond installation and servicing", sector: "Contractor", image: "aircond", url: "https://zahramh.com.my/aircond-gads/" },
  { name: "CMA Malaysia", about: "Management accountant programme", sector: "Education", image: "cma", url: "https://cmamalaysia.org/" },
  { name: "Rent Scaffolding", about: "Scaffolding rental and installation", sector: "Contractor", image: "scaffolding", url: "https://rentscaffolding.com.my/" },
];

export const hongKong: Project[] = [
  { name: "Keychain Innovation", about: "Healthcare technology company, in English and Chinese", sector: "Technology", image: "keychain", url: "https://www.keychaininnov.com/" },
  { name: "Brain & Mental Health Conference 2024", about: "International event for Hong Kong Shue Yan University", sector: "Education", image: "brain" },
  { name: "Phantom Triangle", about: "Company profile with a demo booking calendar", sector: "Technology", image: "phantom" },
  { name: "PHRsync", about: "Outpatient solutions, with an online shop", sector: "Healthcare", image: "phrsync" },
];

export const featured = [
  { name: "BYOND Corporate", about: "Company registration, accounting and tax", image: "byond-tall", url: "https://byondcorp.my/", tags: ["Website", "Corporate"] },
  { name: "MIC Home Appliances", about: "CUCKOO and MOVON catalogue", image: "cuckoo-tall", url: "https://cuckoodeal.com.my/", tags: ["Landing page", "Retail"] },
  { name: "Zahra Fire Safety", about: "Fire extinguisher supply and renewal", image: "pemadam-tall", url: "https://zahramh.com.my/pemadam-api-gads/", tags: ["Landing page", "Contractor"] },
  { name: "Al-Biruni Wound Clinic", about: "Wound treatment landing page", image: "wound-tall", url: "https://klinikalbiruni.com/wound-clinic/", tags: ["Landing page", "Healthcare"] },
  { name: "Mujahid's Car Rental", about: "Family car rental landing page", image: "mujahid-tall", url: "https://kl.mujahidcarrental.my/", tags: ["Landing page", "Automotive"] },
  { name: "Klinik Pertama", about: "Clinic group website", image: "pertama-tall", url: "https://klinikpertama.my/", tags: ["Website", "Healthcare"] },
];

export type App = {
  name: string;
  stack: string;
  about: string;
  images: string[];
  cover?: string;
  web?: string;
  demo?: string;
  android?: boolean;
  note?: string;
};

export const apps: App[] = [
  {
    name: "KitaDesk360",
    stack: "React Native, Expo, TypeScript, Firebase, MCP, Jest",
    about:
      "One shared workspace for a sales team: calendar, tasks, team chat, KPIs, deals and expense claims, with roles and private items. Try it as the boss or as a sales executive, no account needed.",
    images: ["kita-dashboard", "kita-kpis", "kita-week", "kita-deals", "kita-chat", "kita-claims", "kita-ask"],
    web: "https://kitadesk360.norsyarifah.my",
    android: true,
  },
  {
    name: "Planner",
    stack: "React Native, Expo, TypeScript",
    about:
      "A personal planner for tasks, appointments, habits, to-dos and money. It sends phone reminders, reads receipts from a photo and works offline with no account.",
    images: ["planner-today", "planner-calendar", "planner-money"],
    web: "https://planner.norsyarifah.my",
    android: true,
  },
  {
    name: "Work Style Quizzes",
    stack: "Flutter, Dart, Firebase",
    about:
      "DISC and personality type quizzes that turn each result into a chart with practical work tips, kept in a history and saved as an image.",
    images: ["disc-home", "disc-question", "disc-result"],
    web: "https://disc.norsyarifah.my",
    android: true,
  },
  {
    name: "Executive Planner",
    stack: "WordPress, PHP, JavaScript",
    about: "A shared planner with two sides. The assistant plans the week; the boss checks the day, moves tasks and sends urgent requests. Changes sync live.",
    images: ["exec-admin", "exec-boss", "exec-phone"],
    cover: "exec-cover",
    note: "Private system, in daily use. Shown with sample data.",
  },
  {
    name: "BP Scanner App",
    stack: "Flutter, Dart, Bluetooth LE",
    about:
      "A mobile prototype that pairs with a blood pressure monitor over Bluetooth, shows the reading against a guide table, and keeps a history you can sort. My team later built on it for remote patient monitoring.",
    images: ["bp-home", "bp-reading", "bp-data"],
    demo: "https://www.figma.com/proto/KyljQxuyH1wGauJuE74HWd/Mobile-Apps?t=YpdBpCN48sjz3oj2-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&node-id=1-194",
  },
  {
    name: "Form Builder",
    stack: "Next.js, React, Ant Design",
    about:
      "Clinics build their own patient forms by dragging fields into place, then fill them in and review every submission in one table.",
    images: ["form"],
    demo: "https://www.figma.com/proto/c10x9jFiHsES1gpYhPI792/Websites?node-id=3-4&p=f&t=UWBg6S4oUoyuvIWq-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=3%3A4",
  },
  {
    name: "Interactive Map",
    stack: "React, OBJ and MTL models",
    about:
      "A 2.5D floor plan viewer. Load a building model, zoom and pan around it, and jump straight to a marked room.",
    images: ["map"],
  },
];

export const steps = [
  { step: "Discover", text: "Understanding your goals, customers and market." },
  { step: "Design", text: "Planning the layout and look, for phones first." },
  { step: "Build", text: "Developing in WordPress, Next.js, React Native or Flutter." },
  { step: "Launch", text: "Setting up the domain, hosting and email." },
  { step: "Measure", text: "Tracking visits and leads, then improving." },
];

export const tools = ["WordPress", "Next.js", "React Native", "Flutter", "Firebase", "Figma", "Google Ads", "GA4"];
export const moreTools = [
  { group: "Mobile", items: "Expo, Dart, Android Studio, Reanimated, Zustand, Riverpod, Bluetooth LE, Zoom SDK, Amazon Chime SDK" },
  { group: "Web", items: "HTML, CSS, JavaScript, TypeScript, PHP, React, Three.js, Ant Design" },
  { group: "CMS and shops", items: "Breakdance Pro, Elementor Pro, Advanced Custom Fields, WooCommerce, Billplz, Stripe, Yoast SEO" },
  { group: "Backend", items: "Cloud Firestore, Firebase Authentication, App Check, WordPress REST API, Webhooks, SQL, Google Cloud Console" },
  { group: "Data and ads", items: "Microsoft Clarity, Tag Manager, Data Studio (Looker Studio), Power BI, Google Sheets, Python, Meta Ads, TikTok Ads" },
  { group: "Automation and AI", items: "Google Apps Script, MCP servers, Claude Code, ChatGPT, Gemini, GitHub Copilot" },
  { group: "Testing", items: "Jest, React Native Testing Library, Firebase Emulator, ESLint, WCAG accessibility" },
  { group: "Hosting", items: "Git, GitHub, Vercel, EAS Build, Cloudways, cPanel, Exabytes, Hostinger, Shinjiru, GoDaddy, DNS, SMTP" },
  { group: "Design and hardware", items: "Canva Pro, Raspberry Pi, Arduino" },
];

export const experience = [
  {
    text: "Delivered 30+ websites and landing pages, plus lead automation that shares WhatsApp enquiries between sales staff and tracks which ad each one came from.",
    company: "OptimyzeData Digital Marketing",
    role: "Web Developer & Digital Marketing (CRO)",
    when: "Mar 2025 to now",
  },
  {
    text: "Built Flutter app prototypes with blood pressure monitoring and video calls, web app features in Next.js, and WordPress sites for Hong Kong and China.",
    company: "Primary Priority Technology",
    role: "Programmer",
    when: "Aug 2022 to Mar 2025",
  },
  {
    text: "Led an IoT prototype that tracks temperature and humidity in real time with a Raspberry Pi, and presented it to clients.",
    company: "Automated Design Xpress",
    role: "Software Engineer",
    when: "Feb 2022 to Jul 2022",
  },
];

export const education = [
  { title: "BSc Computational Physics", place: "International Islamic University Malaysia" },
  { title: "Data Science and Analytics", place: "Professional Certificate, Veritas University College" },
  { title: "Digitalization and Smart Manufacturing", place: "MyRAS Certificate, MySTEP Program by Britay Asia" },
];
