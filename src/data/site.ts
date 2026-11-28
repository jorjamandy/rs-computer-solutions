// ─────────────────────────────────────────────────────────────
// Everything a non-developer is likely to change lives in this file.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "RS Computer Solutions",
  legalName: "RS Computer Solutions, LLC",
  description:
    "RS Computer Solutions provides IT and networking, security and surveillance, business communications, and software and technical support for businesses across Pennsylvania, New Jersey, and Delaware.",

  // All inquiries go to this address. There is no public phone number.
  email: "ron@myvirusfreecomputer.com",
  serviceArea: "Pennsylvania, New Jersey, and Delaware",

  // Search engines and AI answers use these to place the business on the map.
  url: "https://rscomputersolutions.com",
  city: "Elkins Park",
  county: "Montgomery County",
  region: "PA",
  postalCode: "19027",
  founded: "2006",
  // Not shown on the pages (his choice); the town stays in titles and the business data.
  localArea: "the Philadelphia area",

  // Wording chosen by the owner. Note: Panasonic has exited the business phone
  // market (announced 2020), so copy also covers refurbished equipment and support.
  panasonicTitle: "Authorized Panasonic Dealer",

  // Contact form delivery: messages are relayed to the email above by
  // formsubmit.co. The first message ever sent triggers a one-time
  // confirmation email to that address, which must be clicked to activate it.
};

// Read the date when a page renders, not when this file loads: on Cloudflare
// Workers the clock reads 1970 at load time, which showed "-36 Years".
const yearsInBusiness = () => new Date().getFullYear() - 2006;

// The quick-stats band on the Home and About pages.
export const stats = [
  { get value() { return `${yearsInBusiness()}`; }, unit: "Years", label: "In business since 2006" },
  { value: "100+", unit: "", label: "Businesses supported" },
  { value: "24", unit: "Hr", label: "Response time or less" },
  { value: "500+", unit: "", label: "Systems installed" },
];

// The navy band directly under the Home page hero. An entry with no value
// shows its label as a single bold line (used for the Panasonic badge).
export const heroStats = [
  { icon: "calendar", get value() { return `${yearsInBusiness()}+`; }, unit: "Years", label: "In business since 2006" },
  { icon: "users", value: "100+", unit: "", label: "Businesses supported" },
  { icon: "clock", value: "24", unit: "Hr", label: "Response time or less" },
  { icon: "award", value: "", unit: "", label: "Authorized Panasonic Dealer", href: "panasonic-solutions/" },
];

// The "Industries We Serve" photo reel on the Home page. Photos live in
// public/images/industries/. The first entry starts open.
export const reel = [
  { image: "dental-healthcare", focus: "55% center", icon: "tooth", title: "Dental & Healthcare", href: "industries/dental-healthcare/", text: "Practice networks, phones, and cameras, plus hands-on support for dental software like Carestream and Eaglesoft." },
  { image: "law-firms", focus: "80% center", icon: "gavel", title: "Law Firms", href: "industries/professional-offices/", text: "Secure file access, reliable phones, and protection for sensitive client information, with support when deadlines can't wait." },
  { image: "restaurants-retail", focus: "45% center", icon: "utensils", title: "Restaurants & Retail", href: "industries/retail-restaurants/", text: "Security cameras, phone lines, and networks that keep a busy counter running, from pizza shops to retail stores." },
  { image: "garages-parking", focus: "38% center", icon: "car", title: "Garages & Parking", href: "industries/commercial-properties/", text: "Camera systems for lots, garages, and commercial buildings, including multi-location operations, viewable from anywhere." },
  { image: "professional-offices", focus: "62% center", icon: "desktop", title: "Professional Offices", href: "industries/professional-offices/", text: "Networks, Microsoft 365, user accounts, and everyday IT support for offices of every size." },
  { image: "other-businesses", focus: "45% center", icon: "building", title: "Small & Growing Businesses", href: "contact/", text: "Whatever your business does, we install, connect, and support the technology it runs on, and grow it with you." },
];

// What a business usually has to juggle, versus one provider.
export const vendors = ["An IT company", "A security camera installer", "A phone system vendor", "A software support contact"];

export const nav = [
  { label: "Home", href: "" },
  { label: "Services", href: "services/" },
  { label: "Industries", href: "industries/" },
  { label: "About", href: "about/" },
  { label: "Contact", href: "contact/" },
];

// Extra links shown only in the footer.
export const footerNav = [...nav, { label: "Panasonic Phone Systems", href: "panasonic-solutions/" }];

export const services = [
  {
    id: "it-networking",
    icon: "network",
    photo: "networking-cabinet",
    image: "network",
    title: "IT & Networking",
    card: "Network design, installation, structured cabling, Wi-Fi, servers, and ongoing infrastructure support.",
    text: "Professional network design, infrastructure installation, structured cabling, connectivity, and maintenance for businesses of all sizes.",
  },
  {
    id: "security-surveillance",
    icon: "camera",
    photo: "security-surveillance-camera",
    image: "camera",
    title: "Security & Surveillance",
    card: "Commercial security camera systems, professional installation, and ongoing maintenance.",
    text: "Commercial security camera systems, video surveillance, installation, configuration, and ongoing support for offices, retail locations, parking areas, and commercial facilities.",
  },
  {
    id: "business-communications",
    icon: "phone",
    photo: "business-communications-reception",
    image: "phone",
    title: "Business Communications",
    card: "Business phone systems, PBX installation, programming, and Panasonic sales, service, and repair.",
    text: "Business telephone systems, PBX solutions, and communications infrastructure, with specialized experience in Panasonic systems.",
  },
  {
    id: "software-support",
    icon: "desktop",
    photo: "technical-support-workbench",
    image: "software",
    title: "Software & Technical Support",
    card: "Microsoft 365, business software, system troubleshooting, and hands-on IT support.",
    text: "Business software installation, configuration, troubleshooting, and everyday technical support, including Microsoft 365, QuickBooks, Microsoft Active Directory, and specialized practice-management applications.",
  },
  {
    id: "virus-removal",
    icon: "shield",
    photo: "virus-protection-laptop",
    image: "software",
    title: "Virus Removal & Protection",
    homeTitle: "Cybersecurity & Protection",
    card: "Malware removal, antivirus protection, system recovery, and preventive security solutions.",
    text: "Removal of viruses, malware, and ransomware from business computers, followed by the antivirus protection, updates, and safeguards that keep your systems clean and your data safe.",
  },
];

// "The RS Difference" points on the Home page.
export const beyond = [
  { icon: "medal", title: "Experience That Matters", text: "Decades of hands-on experience installing, maintaining, and troubleshooting the systems businesses depend on." },
  { icon: "monitor-gear", title: "Practical Solutions, Not Sales Pitches", text: "We recommend technology based on what your business actually needs, with a focus on reliability, performance, and long-term value." },
  { icon: "handshake", title: "Service You Can Count On", text: "Personal attention, straightforward communication, and dependable support from people who know your business." },
];

export const why = [
  { icon: "users", title: "Experienced & Knowledgeable", text: "Practical technical expertise across different systems and business environments." },
  { icon: "shield", title: "Reliable Solutions", text: "Technology designed to support everyday business operations." },
  { icon: "bolt", title: "Business Focused", text: "Solutions based on how each customer operates." },
  { icon: "pin", title: "Local & Responsive", text: "Accessible, hands-on technical assistance." },
];

export const industries = [
  {
    icon: "tooth",
    image: "dental",
    id: "dental-healthcare",
    photo: "industries/dental-healthcare.jpg",
    photoAlt: "Modern dental operatory with patient chair and x-ray screen",
    title: "Dental & Healthcare Practices",
    text: "Dependable practice technology, networking, communications, and specialized software support.",
  },
  {
    icon: "building",
    image: "office",
    id: "professional-offices",
    photo: "industries/professional-offices.jpg",
    photoAlt: "Open professional office with computer workstations",
    title: "Professional Offices",
    text: "IT infrastructure, business communications, and technical support for law firms and professional services.",
  },
  {
    icon: "store",
    image: "restaurant",
    id: "retail-restaurants",
    photo: "industries/restaurants-retail.jpg",
    photoAlt: "Restaurant dining room with set tables",
    title: "Retail & Restaurants",
    text: "Networking, phones, security cameras, and everyday technology support for pizza shops, restaurants, and retail stores.",
  },
  {
    icon: "parking",
    image: "commercial",
    id: "commercial-properties",
    photo: "industries/garages-parking.jpg",
    bannerFocus: "center 12%",
    photoAlt: "Parking garage entrance with ticket gate",
    title: "Commercial Properties",
    text: "Surveillance and technology for parking lots, garages, and commercial buildings, including multi-location operations.",
  },
];

export const panasonic = [
  {
    icon: "phone",
    title: "New & Refurbished Equipment",
    text: "New and refurbished Panasonic phones and system equipment, supplied, installed, and programmed for the way your business takes calls.",
  },
  {
    icon: "wrench",
    title: "Service & Repair",
    text: "Troubleshooting and repair for Panasonic phone systems and PBX equipment, to keep your existing system working.",
  },
  {
    icon: "shield",
    title: "Programming & Ongoing Support",
    text: "Extensions, call routing, greetings, and voicemail updated as your business changes, with a technician available when you need help.",
  },
];

export const about = [
  { icon: "users", title: "Relationship-Driven Service", text: "Building lasting working relationships with customers." },
  { icon: "wrench", title: "Hands-On Expertise", text: "Practical knowledge across networking, communications, security, and business technology." },
  { icon: "shield", title: "Reliable Support", text: "Helping businesses resolve problems and keep their systems running." },
  { icon: "compass", title: "Solutions That Fit", text: "Recommending technology based on operational needs rather than unnecessary complexity." },
];

// ─── Individual service pages (/services/<id>/) ───────────────────────────────
type Detail = {
  headline: string;
  highlight: string;
  lede: string;
  includes: { title: string; text: string }[];
  when: string[];
  cta: string;
  link?: { title: string; text: string; href: string };
};

export const serviceDetails: Record<string, Detail> = {
  "it-networking": {
    headline: "IT & Networking Built to",
    highlight: "Keep You Running.",
    lede: "Your network is the foundation everything else in your business depends on. We design it, install it, and keep it working, so your team can simply get on with the day.",
    includes: [
      { title: "Network Design & Installation", text: "Wired and wireless networks planned around your space, your staff, and the way you work." },
      { title: "Structured Cabling", text: "Clean, labeled, professionally installed cabling for offices, shops, and commercial buildings." },
      { title: "Servers & User Accounts", text: "Servers, domains, shared files, and user access set up properly and kept organized." },
      { title: "Wi-Fi That Reaches Everywhere", text: "Reliable wireless coverage across the whole building, for staff and for guests." },
      { title: "Secure Remote Access", text: "Safe ways for owners and staff to reach what they need from home or another location." },
      { title: "Ongoing Maintenance & Support", text: "Monitoring, updates, and a technician who already knows your setup when something comes up." },
    ],
    when: ["You're opening or moving into a new location", "The network is slow or keeps dropping", "Your server is aging or out of space", "You're adding staff, offices, or locations"],
    cta: "Let's Build a Network You Can Rely On.",
  },
  "security-surveillance": {
    headline: "Security Cameras That",
    highlight: "Protect Your Business.",
    lede: "A camera system only helps if it covers the right places, records reliably, and lets you find what you need. We handle the design, installation, and support from start to finish.",
    includes: [
      { title: "System Design & Camera Placement", text: "A walk-through of your property and a plan that covers what matters, without blind spots." },
      { title: "Professional Installation", text: "Cameras mounted and cabled neatly, indoors and outdoors, by an experienced technician." },
      { title: "Recording & Storage", text: "Recording equipment sized for how much footage you need to keep and for how long." },
      { title: "View From Anywhere", text: "Live and recorded video on your phone, tablet, or computer, wherever you are." },
      { title: "Lots, Garages & Large Properties", text: "Coverage for entrances, exits, parking areas, and multi-level or multi-location sites." },
      { title: "Service & Expansion", text: "Repairs, upgrades, and additional cameras for systems that are already in place." },
    ],
    when: ["You're opening a new location", "Your current system has blind spots", "Footage is unreliable or hard to find", "You manage a parking lot, garage, or multiple sites"],
    cta: "Let's Design the Right Camera System for Your Property.",
  },
  "business-communications": {
    headline: "Phone Systems That",
    highlight: "Never Miss a Call.",
    lede: "Every missed call is missed business. We install, program, and support business phone systems so calls reach the right person and your customers always hear a professional greeting.",
    includes: [
      { title: "New Phone Systems & PBX", text: "Complete business phone systems supplied and installed for offices of every size." },
      { title: "Programming & Call Routing", text: "Extensions, ring groups, auto attendants, and after-hours greetings set up for how you take calls." },
      { title: "Voicemail", text: "Voicemail configured for each person and department, so messages reach the right place." },
      { title: "Moves, Adds & Changes", text: "New extensions and updates whenever your staff, offices, or hours change." },
      { title: "Service & Repair", text: "Troubleshooting and repair for the phone system you already have." },
      { title: "Authorized Panasonic Dealer", text: "New and refurbished Panasonic equipment, plus service, repair, and programming for the system you already have." },
    ],
    when: ["Customers say they can't get through", "You've outgrown your current system", "You're moving or opening an office", "Your existing system needs service"],
    cta: "Let's Get Your Phones Working the Way They Should.",
    link: { title: "Panasonic Phone Systems", text: "New and refurbished equipment, service, and support from an authorized Panasonic dealer.", href: "panasonic-solutions/" },
  },
  "software-support": {
    headline: "Software & Support for",
    highlight: "Everyday Business.",
    lede: "The software your team uses every day should simply work. We install it, set it up correctly, and stay available when someone needs help.",
    includes: [
      { title: "Business Software Setup", text: "Installation and configuration of the programs your business depends on." },
      { title: "Microsoft 365 & Email", text: "Email, office applications, and accounts set up and supported for your whole team." },
      { title: "QuickBooks & Accounting Software", text: "Installation, upgrades, and troubleshooting for your accounting software." },
      { title: "Dental Practice Software", text: "Installation and support for practice software including Dentrix, Eaglesoft, and Carestream." },
      { title: "User Accounts & Access", text: "Logins, permissions, and Microsoft Active Directory managed so the right people have the right access." },
      { title: "Everyday Technical Support", text: "Remote and on-site help when a program, a computer, or a printer stops cooperating." },
    ],
    when: ["You're adding staff or new computers", "A program stopped working or runs slowly", "You're switching to new software", "Your dental practice needs software support"],
    cta: "Let's Keep Your Team Working.",
  },
  "virus-removal": {
    headline: "Virus Removal &",
    highlight: "Lasting Protection.",
    lede: "One bad click can slow a computer to a crawl or put your whole business at risk. We clean it up properly, then put protection in place so it doesn't happen again.",
    includes: [
      { title: "Virus & Malware Removal", text: "Thorough cleanup of infected computers, not a quick scan that leaves problems behind." },
      { title: "Ransomware Response", text: "Help containing the damage and getting your business back to work." },
      { title: "Antivirus Protection", text: "Reliable protection installed and kept current on every computer." },
      { title: "Security Updates", text: "Systems and software kept up to date to close the gaps attackers look for." },
      { title: "Safer Email & Passwords", text: "Practical guidance for your staff on avoiding the most common threats." },
      { title: "Security Checkups", text: "A review of your computers and network to find problems before they find you." },
    ],
    when: ["A computer is slow or full of pop-ups", "Someone clicked a suspicious link or attachment", "You see a ransom or warning message", "You want protection before something happens"],
    cta: "Let's Get Your Computers Clean and Protected.",
  },
};

// ─── Individual industry pages (/industries/<id>/) ────────────────────────────
type IndustryDetail = {
  headline: string;
  highlight: string;
  lede: string;
  includes: { title: string; text: string }[];
  projects: string[];
  cta: string;
};

export const industryDetails: Record<string, IndustryDetail> = {
  "dental-healthcare": {
    headline: "Technology for Dental &",
    highlight: "Healthcare Practices.",
    lede: "A practice can't see patients when its systems are down. We set up and support the technology behind the front desk and every operatory, so your team can focus on care.",
    includes: [
      { title: "Practice Software", text: "Installation and support for practice software including Dentrix, Eaglesoft, and Carestream." },
      { title: "Servers & Networks", text: "The server, network, and user accounts your practice software depends on, set up properly." },
      { title: "Operatory & Front-Desk Computers", text: "Workstations in every room, configured to work with your software and equipment." },
      { title: "Phone Systems", text: "Phones that route patients to the right person and handle after-hours calls professionally." },
      { title: "Security Cameras", text: "Coverage for entrances, reception, and parking areas, viewable from anywhere." },
      { title: "Virus Protection & Support", text: "Protection for the computers that hold your records, and fast help when something goes wrong." },
    ],
    projects: ["Opening a new practice", "Buying or merging a practice", "Switching practice software", "Adding operatories or a second location"],
    cta: "Let's Keep Your Practice Running Smoothly.",
  },
  "professional-offices": {
    headline: "Technology for",
    highlight: "Professional Offices.",
    lede: "Law firms and professional offices run on documents, deadlines, and the phone. We keep the systems behind all three dependable and secure.",
    includes: [
      { title: "Networks & Servers", text: "A reliable foundation for your files, your software, and everyone who needs access to them." },
      { title: "User Accounts & File Access", text: "The right people get access to the right files, in the office or working remotely." },
      { title: "Business Phone Systems", text: "Multi-line systems with extensions, call routing, and voicemail that reflect well on your firm." },
      { title: "Microsoft 365 & Email", text: "Email and office applications set up and supported for your whole team." },
      { title: "Business Software", text: "QuickBooks and the other programs your office relies on, installed and kept working." },
      { title: "Virus Protection & Support", text: "Protection for sensitive client information, with a technician available when you need one." },
    ],
    projects: ["Moving or expanding an office", "Setting up new staff", "Replacing an aging server", "Upgrading the phone system"],
    cta: "Let's Build Technology Your Office Can Depend On.",
  },
  "retail-restaurants": {
    headline: "Technology for Retail &",
    highlight: "Restaurants.",
    lede: "From neighborhood pizza shops to retail stores, customer-facing businesses can't afford downtime. We install and support the cameras, phones, and networks that keep you open and protected.",
    includes: [
      { title: "Security Cameras", text: "Coverage for the counter, register, kitchen, and entrances, installed neatly and built to last." },
      { title: "Watch From Anywhere", text: "Check on your shop from your phone, whether you're at home or at another location." },
      { title: "Phone Systems", text: "Phone lines and systems that keep up with takeout orders and a busy counter." },
      { title: "Network & Wi-Fi", text: "A dependable network for your registers, your staff, and your customers." },
      { title: "Computers & Office Systems", text: "Setup and support for the computers and software that run the back office." },
      { title: "Fast, Local Support", text: "Help from a technician who knows your setup when something stops working." },
    ],
    projects: ["Opening a new shop or location", "Adding or upgrading cameras", "Fixing phones that miss orders", "Replacing an unreliable network"],
    cta: "Let's Keep Your Business Open and Protected.",
  },
  "commercial-properties": {
    headline: "Technology for",
    highlight: "Commercial Properties.",
    lede: "Parking lots, garages, and commercial buildings need eyes on every entrance and systems that hold up outdoors. We design and support surveillance and technology for single sites and multi-location operations.",
    includes: [
      { title: "Camera Systems for Lots & Garages", text: "Coverage for entrances, exits, pay areas, and every level, with equipment suited to the conditions." },
      { title: "Multi-Location Operations", text: "Consistent systems across all of your sites, managed by one provider." },
      { title: "Remote Viewing", text: "Owners and managers can check any property from a phone or computer." },
      { title: "Networks & Cabling", text: "The cabling and network equipment that connect cameras and systems across a large property." },
      { title: "Phones & Communications", text: "Phone systems for offices, booths, and management." },
      { title: "Service & Expansion", text: "Repairs, upgrades, and added coverage as your properties change." },
    ],
    projects: ["Bringing a new lot or garage online", "Replacing an outdated camera system", "Adding coverage to existing sites", "Viewing multiple properties in one place"],
    cta: "Let's Protect Your Property.",
  },
};

// ─── Search: page titles and common questions ─────────────────────────────────
// Titles name the service and the area, because that's how people search
// ("security camera installation Montgomery County PA"). The questions show on
// each page and are also marked up so Google and AI assistants can quote them.

export const serviceSeo: Record<string, { title: string; description: string }> = {
  "it-networking": {
    title: "Business IT & Network Installation in Montgomery County, PA",
    description: "Business network design, structured cabling, Wi-Fi, and servers, installed and supported by RS Computer Solutions of Elkins Park, PA. Serving the Philadelphia area, PA, NJ, and DE.",
  },
  "security-surveillance": {
    title: "Business Security Camera Installation in Montgomery County, PA",
    description: "Commercial security camera systems designed, installed, and supported for offices, shops, parking lots, and garages. Based in Elkins Park, PA, serving PA, NJ, and DE.",
  },
  "business-communications": {
    title: "Business Phone Systems & PBX Installation in Montgomery County, PA",
    description: "Business phone systems and PBX installation, programming, and repair, including Panasonic systems. RS Computer Solutions, Elkins Park, PA, serving PA, NJ, and DE.",
  },
  "software-support": {
    title: "Business IT Support, Microsoft 365 & QuickBooks Help in Montgomery County, PA",
    description: "Hands-on IT support for businesses: Microsoft 365, QuickBooks, dental practice software, user accounts, and everyday troubleshooting. Based in Elkins Park, PA.",
  },
  "virus-removal": {
    title: "Business Virus, Malware & Ransomware Removal in Montgomery County, PA",
    description: "Virus, malware, and ransomware removal for business computers, plus antivirus protection and security checkups. RS Computer Solutions, Elkins Park, PA.",
  },
};

export type Faq = { q: string; a: string };

const generalFaqs: Faq[] = [
  { q: "Where is RS Computer Solutions located?", a: "RS Computer Solutions is based in Montgomery County, Pennsylvania, just outside Philadelphia. We work with businesses across Pennsylvania, New Jersey, and Delaware." },
  { q: "What does RS Computer Solutions do?", a: "We install and support the technology businesses run on: computer networks and Wi-Fi, structured cabling, security camera systems, business phone systems including Panasonic, Microsoft 365 and business software, and virus and malware removal." },
  { q: "How long has RS Computer Solutions been in business?", a: "RS Computer Solutions has been serving businesses since 2006." },
  { q: "Is the first consultation free?", a: "Yes. Consultations are free. Send a message about a project or an existing system and you'll hear back the same day." },
  { q: "How do I contact RS Computer Solutions?", a: "Use the contact form on rscomputersolutions.com or email ron@myvirusfreecomputer.com. We respond within 24 hours, usually the same day." },
  { q: "What kinds of businesses do you work with?", a: "Dental and healthcare practices, law firms and professional offices, restaurants and retail stores, parking lots, garages, and commercial properties, and small and growing businesses of all kinds." },
];

export const faqs: Record<string, Faq[]> = {
  general: generalFaqs,
  "it-networking": [
    { q: "Do you install business networks and structured cabling?", a: "Yes. We design and install wired and wireless networks and clean, labeled structured cabling for offices, shops, and commercial buildings, then keep them maintained." },
    { q: "Can you fix Wi-Fi that doesn't reach the whole building?", a: "Yes. We plan wireless coverage around your space so staff and guests get reliable Wi-Fi everywhere, not just near the router." },
    { q: "Do you set up servers and shared files?", a: "Yes. We set up servers, domains, shared files, and user access properly, and replace aging servers that are slow or out of space." },
    { q: "When should a business call about its network?", a: "When you're opening or moving into a new location, the network is slow or keeps dropping, your server is aging, or you're adding staff, offices, or locations." },
  ],
  "security-surveillance": [
    { q: "Do you install security cameras for businesses?", a: "Yes. We design, install, and support commercial security camera systems for offices, retail stores, restaurants, parking lots, garages, and commercial buildings." },
    { q: "Can I watch my business cameras from my phone?", a: "Yes. The systems we install let you view live and recorded video on your phone, tablet, or computer from anywhere." },
    { q: "Can you add cameras to or repair an existing system?", a: "Yes. We repair, upgrade, and expand camera systems that are already in place, including adding coverage for blind spots." },
    { q: "Do you handle parking lots, garages, and multiple locations?", a: "Yes. We cover entrances, exits, pay areas, and every level of lots and garages, and set up consistent systems across multi-location operations." },
  ],
  "business-communications": [
    { q: "Do you install business phone systems?", a: "Yes. We supply, install, and program complete business phone and PBX systems for offices of every size, including extensions, ring groups, auto attendants, and voicemail." },
    { q: "Can you service or repair the phone system we already have?", a: "Yes. We troubleshoot and repair existing business phone systems and handle moves, adds, and changes as your staff or offices change." },
    { q: "Do you work on Panasonic phone systems?", a: "Yes. RS Computer Solutions sells, installs, programs, and services Panasonic business phone systems." },
    { q: "Our customers say they can't get through. Can you help?", a: "Yes. We set up call routing, ring groups, and after-hours greetings so every call reaches the right person or a professional voicemail." },
  ],
  "software-support": [
    { q: "Do you support Microsoft 365 and business email?", a: "Yes. We set up and support Microsoft 365 email, office applications, and accounts for your whole team." },
    { q: "Can you help with QuickBooks?", a: "Yes. We install, upgrade, and troubleshoot QuickBooks and other accounting software." },
    { q: "Do you support dental practice software?", a: "Yes. We install and support dental practice software including Dentrix, Eaglesoft, and Carestream, along with the servers and computers it runs on." },
    { q: "Do you offer remote and on-site IT support?", a: "Yes. We help remotely and on-site when a program, computer, or printer stops working." },
  ],
  "virus-removal": [
    { q: "Can you remove a virus or malware from a business computer?", a: "Yes. We thoroughly clean infected computers, then install antivirus protection and updates so the problem doesn't come back." },
    { q: "What should I do if I see a ransom message?", a: "Disconnect the computer from the network and contact us right away. We help contain the damage and get your business back to work." },
    { q: "Someone clicked a suspicious link. Should we be worried?", a: "Get it checked. We can review the computer and your network, remove anything harmful, and put safeguards in place." },
    { q: "Do you offer security checkups?", a: "Yes. We review your computers and network to find problems early, and give your staff practical guidance on email and password safety." },
  ],
  "dental-healthcare": [
    { q: "Do you provide IT support for dental offices?", a: "Yes. We set up and support the servers, networks, front-desk and operatory computers, phones, and security cameras dental and healthcare practices rely on." },
    { q: "Which dental practice software do you support?", a: "We install and support dental practice software including Dentrix, Eaglesoft, and Carestream, along with the server and network it depends on." },
    { q: "Can you help when we open, buy, or move a practice?", a: "Yes. We handle technology for new practices, practice purchases and mergers, software switches, and added operatories or second locations." },
    { q: "Do you serve dental practices outside Montgomery County?", a: "Yes. We're based in Montgomery County, just outside Philadelphia, and work with practices across Pennsylvania, New Jersey, and Delaware." },
  ],
  "professional-offices": [
    { q: "Do you provide IT support for law firms?", a: "Yes. We support law firms and professional offices with networks, servers, file access, Microsoft 365, phone systems, and virus protection for sensitive client information." },
    { q: "Can staff access files securely from home?", a: "Yes. We set up user accounts and secure remote access so the right people can reach the right files in the office or working remotely." },
    { q: "Do you set up phone systems for professional offices?", a: "Yes. We install multi-line business phone systems with extensions, call routing, and voicemail." },
    { q: "Can you replace an aging office server?", a: "Yes. We replace and set up servers, and handle office moves, expansions, and new staff setups." },
  ],
  "retail-restaurants": [
    { q: "Do you install security cameras for restaurants and stores?", a: "Yes. We install cameras covering the counter, register, kitchen, and entrances, and you can watch from your phone wherever you are." },
    { q: "Our phones miss takeout orders. Can you help?", a: "Yes. We set up phone lines and systems that keep up with a busy counter and takeout orders." },
    { q: "Do you set up Wi-Fi for customers and staff?", a: "Yes. We install dependable networks and Wi-Fi for registers, staff, and customers." },
    { q: "Do you work with small shops like pizza places?", a: "Yes. We work with neighborhood pizza shops, restaurants, and retail stores, from a single location to several." },
  ],
  "commercial-properties": [
    { q: "Do you install cameras for parking lots and garages?", a: "Yes. We design and install camera systems covering entrances, exits, pay areas, and every level, with equipment suited to outdoor conditions." },
    { q: "Can I view several properties in one place?", a: "Yes. Owners and managers can check any property from a phone or computer, and we keep systems consistent across all of your sites." },
    { q: "Can you upgrade an outdated camera system?", a: "Yes. We replace outdated systems, repair existing ones, and add coverage as your properties change." },
    { q: "Do you handle cabling and networks for large properties?", a: "Yes. We install the cabling and network equipment that connect cameras and systems across a large property." },
  ],
  panasonic: [
    { q: "Panasonic discontinued its business phone systems. Can I still get support?", a: "Yes. Panasonic has left the business phone market, but your system doesn't stop working. RS Computer Solutions services, repairs, and reprograms Panasonic phone systems and keeps them running." },
    { q: "Can I still buy Panasonic phones and equipment?", a: "Yes. We supply new and refurbished Panasonic phones and system equipment, and install and program them for you." },
    { q: "Can you repair an older Panasonic phone system or PBX?", a: "Yes. We troubleshoot and repair Panasonic phone systems and PBX equipment to keep your existing system working." },
    { q: "Can you change extensions, call routing, or greetings on our Panasonic system?", a: "Yes. We update extensions, call routing, greetings, and voicemail as your business changes." },
    { q: "What area do you serve for Panasonic phone service?", a: "We're based in Montgomery County, just outside Philadelphia, and serve businesses across Pennsylvania, New Jersey, and Delaware." },
  ],
};
