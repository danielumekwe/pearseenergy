export type Service = {
  slug: string;
  name: string;
  short: string;
  image: string;
  description: string[];
  highlights: string[];
};

export const services: Service[] = [
  {
    slug: "engineering-designs",
    name: "Engineering Designs",
    short:
      "Customized subsea and topside engineering services tailored to formulate innovative solutions for our clients.",
    image: "/images/service-engineering.jpeg",
    description: [
      "Pearse Energy delivers customized subsea and topside engineering design services, tailored to the unique demands of each client and field development.",
      "Our engineering team works closely with operators from concept through detailed design, formulating innovative solutions that reduce cost and improve reliability across the asset lifecycle.",
    ],
    highlights: [
      "Subsea and topside engineering design",
      "Concept and detailed design support",
      "Field development studies",
      "Cost-efficient, standards-compliant solutions",
    ],
  },
  {
    slug: "procurement-services",
    name: "Procurement Services",
    short:
      "A leading provider of procurement solutions for drilling, engineering management, and facility development.",
    image: "/images/service-procurement.jpg",
    description: [
      "Pearse Energy is a leading provider of procurement services for drilling programs, engineering management, and facility development projects across the Oil & Gas, Petrochemical, and Chemical industries.",
      "We source and manage equipment, materials, and services from a vetted global supply base, ensuring quality, traceability, and on-time delivery for every project.",
    ],
    highlights: [
      "Drilling and completions procurement",
      "Engineering and facility development sourcing",
      "Vetted, global supplier network",
      "Quality assurance and traceability",
    ],
  },
  {
    slug: "inspection-maintenance-repair",
    name: "Inspection, Maintenance & Repair",
    short:
      "Asset maintenance programs that keep operations running safely and cost-effectively.",
    image: "/images/service-inspection.jpg",
    description: [
      "Our Inspection, Maintenance & Repair (IMR) services help operators maintain the integrity and cost-effectiveness of their assets throughout their operating life.",
      "From routine inspection to corrective repair, our certified teams work to minimize downtime while maintaining strict compliance with safety and quality standards.",
    ],
    highlights: [
      "Asset integrity inspection programs",
      "Preventive and corrective maintenance",
      "Downtime reduction and cost control",
      "Certified, safety-first execution",
    ],
  },
  {
    slug: "wellhead-maintenance-services",
    name: "Wellhead Maintenance Services",
    short:
      "Complete wellhead-related maintenance delivered by certified, experienced technicians.",
    image: "/images/service-wellhead.jpg",
    description: [
      "Pearse Energy provides complete wellhead-related maintenance services, supporting operators in keeping wellhead systems safe, compliant, and fully operational.",
      "Our technicians bring extensive field experience and use state-of-the-art equipment to deliver dependable service on every job, on time.",
    ],
    highlights: [
      "Wellhead inspection and servicing",
      "Valve and component maintenance",
      "Certified field technicians",
      "State-of-the-art equipment",
    ],
  },
  {
    slug: "offshore-services",
    name: "Offshore Services",
    short:
      "Comprehensive hull, topside, and subsea services delivered by experienced offshore technicians.",
    image: "/images/offshore-services.jpeg",
    description: [
      "Pearse Energy provides comprehensive offshore services spanning hull, topside, and subsea operations, supporting operators across the full lifecycle of their offshore assets.",
      "Our capabilities include non-destructive testing, structural repair, cathodic protection, and ROV-mounted tooling solutions, delivered by experienced offshore technicians to the highest safety standards.",
    ],
    highlights: [
      "Topside inspection, maintenance & construction",
      "Hull repair, tank cleaning & confined space entry",
      "Subsea pipeline & platform inspection",
      "ROV-mounted tooling & cathodic protection",
    ],
  },
];

export type Partner = {
  name: string;
  logo: string;
};

export const partners: Partner[] = [
  { name: "Chevron", logo: "/clients/chevron.png" },
  { name: "TotalEnergies", logo: "/clients/total.png" },
  { name: "NNPC", logo: "/clients/nnpcw.png" },
  { name: "ExxonMobil", logo: "/clients/exxonmobil.png" },
  { name: "Addax Petroleum", logo: "/clients/addax.png" },
  { name: "BW Offshore", logo: "/clients/bwoffshore.png" },
  { name: "Brittania-U Energy Resources", logo: "/clients/britania.png" },
];

export type HeroSlide = {
  image: string;
  eyebrow: string;
  title: string;
  description: string;
};

export const heroSlides: HeroSlide[] = [
  {
    image: "/images/hero-1.jpg",
    eyebrow: "Client-Focused Solutions",
    title: "Innovative Solutions for the Energy Industry",
    description:
      "Pearse Energy delivers engineering, procurement, inspection, and maintenance services across the Oil & Gas, Petrochemical, and Chemical industries.",
  },
  {
    image: "/images/hero-3.jpeg",
    eyebrow: "Certified Professionals",
    title: "Experienced Teams, On Every Platform",
    description:
      "Our certified technicians bring extensive offshore and onshore field experience to every project we deliver.",
  },
  {
    image: "/images/hero-5.jpg",
    eyebrow: "State-of-the-Art Equipment",
    title: "Modern Technology, Reliable Results",
    description:
      "We invest in the latest equipment and technology to meet and exceed our clients' evolving demands.",
  },
  {
    image: "/images/hero-4.jpg",
    eyebrow: "On-Time Delivery",
    title: "A Customer-Friendly Approach Built on Integrity",
    description:
      "Licensed, insured, and ISO 9001:2015 compliant — we deliver honest, dependable service on every project.",
  },
];

export type NewsItem = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  image: string;
};

export const news: NewsItem[] = [
  {
    slug: "bw-offshore",
    title: "Pearse Energy — BW Offshore",
    date: "2020-01-09",
    excerpt:
      "Pearse Energy is glad to announce its relationship with Bergesen Worldwide (BW) Offshore Limited as a supplier of offloading hose equipment.",
    image: "/images/hero-1.jpg",
  },
  {
    slug: "total-ng-egina-workboat",
    title: "Pearse Energy — Total NG Egina Workboat",
    date: "2020-01-09",
    excerpt:
      "Pearse Energy announces a contract with Total NG for maintenance services on an offshore workboat vessel operating on the Egina field.",
    image: "/images/hero-4.jpg",
  },
  {
    slug: "total-ng-akpo-workboat",
    title: "Pearse Energy — Total NG Akpo Workboat",
    date: "2020-01-09",
    excerpt:
      "A further Total NG contract award, involving workboat maintenance services delivered by Pearse Energy on the Akpo field.",
    image: "/images/hero-2.jpg",
  },
  {
    slug: "engineering-procurement-capabilities",
    title: "Pearse Energy Advances Engineering & Procurement Capabilities",
    date: "2024-06-18",
    excerpt:
      "Pearse Energy continues to strengthen its engineering design and procurement capabilities, reinforcing its commitment to innovative, cost-effective solutions across the Oil & Gas value chain.",
    image: "/images/service-engineering.jpeg",
  },
];

export type Project = {
  client: string;
  project: string;
  facility: string;
};

export const projects: Project[] = [
  {
    client: "Brittania-U Nigeria Limited",
    project: "Wellhead installation & maintenance",
    facility: "Brittania-U FPSO Ajapa Marginal Field (OML 90)",
  },
  {
    client: "Brittania-U Nigeria Limited",
    project:
      "Non-intrusive inspection of crude oil separator using AUT technique",
    facility: "Brittania-U FPSO Ajapa Marginal Field (OML 90)",
  },
  {
    client: "Brittania-U Nigeria Limited",
    project: "Repair of hull compartment",
    facility: "Brittania-U FPSO Ajapa Marginal Field (OML 90)",
  },
  {
    client: "Brittania-U Nigeria Limited",
    project: "Procurement of submarine hoses & cables",
    facility: "Brittania-U FPSO Ajapa Marginal Field (OML 90)",
  },
  {
    client: "Brittania-U Nigeria Limited",
    project: "Procurement of 2.5\" flow line",
    facility: "Brittania-U FPSO Ajapa Marginal Field (OML 90)",
  },
  {
    client: "Brittania-U Nigeria Limited",
    project: "Procurement of single skid triplex pump (500 PSI with manifold)",
    facility: "Brittania-U FPSO Ajapa Marginal Field (OML 90)",
  },
  {
    client: "Brittania-U Nigeria Limited",
    project: "Procurement of safety relief valve",
    facility: "Brittania-U FPSO Ajapa Marginal Field (OML 90)",
  },
  {
    client: "Brittania-U Nigeria Limited",
    project: "Supply and refurbishment of pumps",
    facility: "Brittania-U FPSO Ajapa Marginal Field (OML 90)",
  },
  {
    client: "BW Offshore Nigeria Limited",
    project: "Pressure vessel — Automated Ultrasonic Testing",
    facility: "Sendje Berge and ABO FPSOs",
  },
  {
    client: "BW Offshore Nigeria Limited",
    project:
      "Non-intrusive inspection of nitrogen storage drum using AUT technique",
    facility: "Sendje Berge and ABO FPSOs",
  },
  {
    client: "BW Offshore Nigeria Limited",
    project: "Wellhead maintenance",
    facility: "ABO FPSO",
  },
  {
    client: "BW Offshore Nigeria Limited",
    project: "Topside inspection and maintenance",
    facility: "ABO FPSO",
  },
  {
    client: "BW Offshore Nigeria Limited",
    project:
      "Procurement of 10-string single carcass mainline fully floating hose and accessories",
    facility: "Sendje Berge FPSO",
  },
  {
    client: "BW Offshore Nigeria Limited",
    project:
      "Procurement of 8-string single carcass mainline fully floating hose and accessories",
    facility: "ABO FPSO",
  },
  {
    client: "Total Upstream Nigeria Limited",
    project: "Repair and maintenance of FPSO",
    facility: "Total FPSO Egina Field (OML 130)",
  },
  {
    client: "Total Upstream Nigeria Limited",
    project: "Repair and maintenance of workboat",
    facility: "Total FPSO Egina Field (OML 130)",
  },
  {
    client: "TotalEnergies Nigeria Limited",
    project:
      "CTR055329 — Supply of crude oil offloading hoses and accessories",
    facility: "Akpo FPSO",
  },
  {
    client: "Chevron Nigeria Limited",
    project: "Agbami export tandem hawser",
    facility: "Chevron Agbami FPSO",
  },
  {
    client: "Chevron Nigeria Limited",
    project: "Routine maintenance and installation of power generator and gas turbine",
    facility: "Escravos",
  },
  {
    client: "Chevron Nigeria Limited",
    project: "EGTL provision of power supply — diesel generator & gas turbine",
    facility: "Escravos",
  },
  {
    client: "Addax Petroleum Nigeria Limited",
    project: "Procurement of 100-meter subsea flexible hose",
    facility: "Addax Petroleum offshore operations",
  },
  {
    client: "NNPC-Antan Producing Limited",
    project:
      "SR-4024-4858 — Provision of Caterpillar spare parts for Izombe Flowstation",
    facility: "Izombe Flowstation",
  },
  {
    client: "Nigerian Petroleum Development Company Ltd (NPDC)",
    project: "Provision of wellhead maintenance",
    facility: "OML 30 Field",
  },
];

export type Certification = {
  name: string;
  detail: string;
};

export const certifications: Certification[] = [
  {
    name: "ISO 9001:2015",
    detail:
      "Quality Management System certification, issued and audited by IEMA (Institute for Enterprise Management and Analytics).",
  },
  {
    name: "API Certified",
    detail:
      "Certified in accordance with American Petroleum Institute (API) standards.",
  },
  {
    name: "NOGIC JQS Registered",
    detail:
      "Registered on the Nigerian Oil & Gas Industry Content Joint Qualification System (NOGIC JQS) as a service company.",
  },
];

export const regulatoryRegistrations = [
  { abbr: "DPR", name: "Department of Petroleum Resources" },
  { abbr: "NAPIMS", name: "National Petroleum Investment Management Services" },
  { abbr: "NIPEX", name: "Nigerian Petroleum Exchange" },
  { abbr: "NCDMB", name: "Nigerian Content Development and Monitoring Board" },
];

export type OemPartner = {
  name: string;
  description: string;
};

export const oemPartners: OemPartner[] = [
  {
    name: "Flexomarine S/A",
    description:
      "Exclusive representative for the manufacturing, supply, and assembly of Flexomarine marine hoses in Nigeria.",
  },
  {
    name: "Copper State Rubber",
    description:
      "Authorized exclusive representative for Nigeria and the entire West African region.",
  },
  {
    name: "Fothergill Polycom Ltd",
    description:
      "Sole representative for the supply and maintenance of Fothergill Polycom products in Nigeria.",
  },
  {
    name: "Offshore & Trawl Supply AS",
    description:
      "Sole representative promoting, offering, and reselling Offshore & Trawl Supply products in Nigeria.",
  },
];

export const offices = [
  {
    country: "Nigeria",
    address: "Plot 6, Wole Olateju, Lekki Phase 1, Lagos, Nigeria",
    phone: "+234 814 957 3191",
    phoneHref: "+2348149573191",
  },
  {
    country: "United States",
    address: "9100 Southwest Frwy Suite 240, Houston, TX 77074, USA",
    phone: "+1 281 936 8281",
    phoneHref: "+12819368281",
  },
];

export const stats = [
  { label: "Successful Projects", value: "50+" },
  { label: "Satisfied Clients", value: "100%" },
  { label: "Awards Won", value: "50+" },
];

export const whyChooseUs = [
  {
    title: "Latest Technology",
    description:
      "State-of-the-art equipment and technology that meets and exceeds client demands.",
  },
  {
    title: "Licensed & Insured",
    description:
      "Registered with Nigerian Oil & Gas regulatory boards and ISO 9001:2015 compliant.",
  },
  {
    title: "Ontime Delivery",
    description:
      "Committed to credible, punctual service delivery on every project.",
  },
  {
    title: "Professional Workers",
    description:
      "An experienced team with strong technical expertise across every discipline.",
  },
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/media", label: "Media" },
  { href: "/contact", label: "Contact" },
];
