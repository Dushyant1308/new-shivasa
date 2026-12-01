export const company = {
  name: "Shivasa Enterprise",
  tagline: "Simplify, Automate, Succeed",
  address:
    "STREET NO.8, ASHIRWAD, Kamdar Colony Road, Kamdar Colony, Jamnagar, Jamnagar, Gujarat, 361006",
  email: "info@shivasaenterprise.com",
  phones: ["+91 90676 10029", "+91 81414 44408", "+91 91060 63331"],
};

export const navLinks = [
  { href: "/about", label: "About us" },
  { href: "/services", label: "What We Offer" },
  { href: "/jobs", label: "Jobs" },
  { href: "/contact", label: "Contact us" },
];

export const vision =
  "Transforming lives through the enhancement of economic opportunities for the workforce, we strive to fulfil a billion dreams every day.";

export const mission =
  "Empowering our clients with specialized expertise while upholding the highest standards of ethics and integrity.";

export const industries = [
  { slug: "oil-gas", name: "Oil & Gas" },
  { slug: "iron-steel", name: "Iron / Steel" },
  { slug: "pharmaceutical", name: "Pharmaceutical" },
  { slug: "power-energy", name: "Power & Energy" },
  { slug: "construction", name: "Construction" },
  { slug: "manufacturing", name: "Manufacturing" },
  { slug: "chemical", name: "Chemical" },
  { slug: "renewable-energy", name: "Renewable energy" },
  { slug: "petrochemical", name: "Petrochemical" },
  { slug: "port-shipping", name: "Port & Shipping" },
  { slug: "cement", name: "Cement" },
  { slug: "fertilizer", name: "Fertilizer" },
  { slug: "epc", name: "EPC" },
];

export const clients = [
  { slug: "parth", name: "Parth Electricals & Engineering Pvt. Ltd.", wide: true },
  { slug: "sopan", name: "Sopan" },
  { slug: "godrej", name: "Godrej & Boyce Mfg. Co. Ltd." },
  { slug: "paramount", name: "Paramount Limited" },
  { slug: "bonace", name: "Bonace" },
];

export const complianceActs = [
  "Factories Act",
  "Contract Labour Act",
  "Minimum Wages Act",
  "Payment of Wages Act",
  "Shops & Establishment Act",
  "Employees' Provident Fund Act",
  "ESIC Act",
  "Maternity Benefit Act",
  "Gratuity Act",
  "Payment of Bonus Act.",
  "Employee Compensation etc.",
];

export type Service = {
  id: string;
  menu: string;
  title: string;
  paragraphs: string[];
  listIntro?: string;
  list?: string[];
};

export const services: Service[] = [
  {
    id: "engineering-services",
    menu: "Engineering Services",
    title: "Engineering Services",
    paragraphs: [
      "Shivasa is a premier provider of engineering services, delivering expert solutions across a diverse range of business sectors, including construction, manufacturing, and technology. Our highly skilled professionals possess extensive experience and expertise, enabling us to tackle any project with precision and confidence.",
      "When you seek reliable and experienced manpower for your engineering initiatives, Shivasa stands ready as your trusted partner. We provide a comprehensive suite of engineering solutions meticulously crafted to meet your unique needs. By understanding your objectives, we offer unwavering support that drives project success.",
      "We are dedicated to helping you achieve your goals, consistently meeting tight deadlines while upholding the highest standards of quality and safety. Choosing Shivasa means placing your engineering project in the hands of a team committed to exceeding your expectations and inspiring progress at every step.",
    ],
  },
  {
    id: "manpower-outsourcing",
    menu: "Manpower Outsourcing Services",
    title: "Manpower Outsourcing Services",
    paragraphs: [
      "Our comprehensive outsourcing services are designed to significantly enhance your productivity, accelerate operational efficiency, and enable scalable growth, all while minimizing costs and ensuring strict compliance with industry regulations.",
      "We offer a diverse range of solutions, including HR outsourcing to streamline your human resources functions, business process outsourcing to optimize core operations, recruitment process outsourcing to attract top talent, payroll services for accurate and timely compensation, workforce management for effective labour utilization, and much more.",
    ],
  },
  {
    id: "shutdown",
    menu: "Shutdown",
    title: "Shutdown",
    paragraphs: [
      "Turnarounds and shutdowns represent pivotal opportunities for transformation that demand exceptional planning, execution, and control. They have a profound impact on a company's success. With durations typically ranging from 1 month to 6 months, these projects rely on the dedicated expertise of seasoned professionals. Shivasa stands as the trusted partner for technical manpower solutions in India, ready to lead the charge in these critical initiatives.",
    ],
    listIntro: "We can provide complete support for the following manpower during Shutdown.",
    list: [
      "Inspection Engineers",
      "Maintenance Engineers & Technicians",
      "Safety Engineers / Supervisors",
      "Planning Engineers",
      "Plant Inspectors (API)",
      "Scaffolders",
      "Riggers",
    ],
  },
  {
    id: "payroll-outsourcing",
    menu: "Payroll Outsourcing",
    title: "Payroll Outsourcing",
    paragraphs: [
      "Shivasa specializes in offering comprehensive payroll outsourcing services across India, tailored to meet the diverse needs of businesses from various industries. Our solutions are designed to be cost-effective, allowing companies of all sizes to manage their payroll processes efficiently.",
      "We facilitate the management of local employees by providing payroll services for both Direct Employees and Contract staff, ensuring a flexible approach that aligns with your business requirements. Our team is well-versed in handling the intricacies of local employment laws and practices, making the onboarding process seamless for your workforce.",
      "Additionally, we take care of all interactions with local authorities related to licensing and regulations. This includes obtaining necessary permits and maintaining compliance with the relevant policies and legislation, so you can focus on your core business operations without the added stress of payroll-related issues. Our commitment to ensuring compliance protects your business from potential legal complications while fostering a transparent and reliable payroll system.",
    ],
  },
  {
    id: "compliance-management",
    menu: "Compliance Management",
    title: "Compliance Management",
    paragraphs: [
      "We strive to ensure that you remain completely free from any legal complications related to labor law management. Our comprehensive services encompass all aspects of compliance with various essential labour regulations.",
    ],
    listIntro: "Our service covers all aspects of compliance.",
    list: complianceActs,
  },
];

export const whyShivasa = [
  "We can save you from hefty prosecutions",
  "Strategic workforce planning",
  "Quality output at value prices",
  "Give you a better understanding about the workforce",
];
