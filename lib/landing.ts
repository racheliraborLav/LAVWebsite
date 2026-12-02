// Content for the Home page, taken from the "LAV Systems landing page redesign" design.
// Edit the words here; the layout lives in app/page.tsx and app/landing.module.css.
// Items marked [like this] are placeholders in the design itself and still need real content.

export const NAV_LINKS = [
  { label: "Services", href: "/#services" },
  { label: "ACE platform", href: "/#ace" },
  { label: "Who we serve", href: "/#industries" },
  { label: "Customer success", href: "/customer-success" },
  { label: "Resources", href: "/#articles" },
];

export const ARTICLES = [
  {
    date: "Oct 07, 2025 / News",
    title: "Announcing the LAV DataOps Alliance: advancing enterprise analytics",
    image: "/landing/article-whiteboard.jpg",
    alt: "Two colleagues working through a diagram at a whiteboard",
  },
  {
    date: "Sept 24, 2025 / News",
    title: "LAV raises £12M in growth funding to expand data governance",
    image: "/landing/article-notebook.jpg",
    alt: "Hands sketching a plan in a notebook beside a laptop",
  },
  {
    date: "Sept 15, 2025 / News",
    title: "LAV opens London office as European hub for DataOps delivery",
    image: "/landing/article-building.jpg",
    alt: "A modern glass office building against the sky",
  },
];

export const CLIENTS = ["UNAIDS", "The White Company", "ChoiceCloud", "Stella McCartney", "Flying Tiger Copenhagen"];

export type DataOpsPractice = { tech: string; head: string; business: string; team: string };

export const DATAOPS: DataOpsPractice[] = [
  {
    tech: "Version control",
    head: "Turn back any change.",
    business:
      "If a figure looks wrong, you can see exactly what changed, when and by whom, and restore the last good version in minutes.",
    team: "Datasets, semantic models and reports live in Git, with branching, pull requests and a full change history.",
  },
  {
    tech: "CI/CD pipelines",
    head: "Release without the risk.",
    business: "New reports and fixes reach the business faster, without weekend releases or crossed fingers.",
    team: "Automated promotion from development to test to production through Azure DevOps or GitHub pipelines.",
  },
  {
    tech: "Automated testing",
    head: "Catch errors before your board does.",
    business: "Broken numbers are stopped before they reach a dashboard, so meetings start from facts, not disputes.",
    team: "Schema, freshness and reconciliation tests run on every change and block the release when they fail.",
  },
  {
    tech: "Observability",
    head: "Know first, not last.",
    business: "You hear about late or missing data from your own team, not from a frustrated stakeholder.",
    team: "Monitoring and alerting on pipeline runs, refresh times and data volumes, routed to the right owner.",
  },
  {
    tech: "Governance and lineage",
    head: "Every number has an owner.",
    business: "Clear ownership and certified reports make audits simpler and decisions easier to defend.",
    team: "Naming standards, access policies and end-to-end lineage from source system to report.",
  },
  {
    tech: "Cost optimisation",
    head: "Spend on insight, not idle capacity.",
    business: "Cloud spend tracks the value your data creates, not the clutter it collects.",
    team: "Capacity right-sizing, duplicate report clean-up and performance-tuned refreshes.",
  },
];

export type Stage = {
  label: string;
  title: string;
  titleStrong: string;
  points: string[];
  cta: string;
  href: string;
  tone: "peach" | "white" | "dark";
  image?: { src: string; alt: string };
};

export const STAGES: Stage[] = [
  {
    label: "01 / Advisory and strategy",
    title: "Understand where your platform stands,",
    titleStrong: "and what to fix first.",
    points: [
      "Data platform performance health check",
      "Reporting and architecture review",
      "Data governance",
      "Master data management",
    ],
    cta: "Explore advisory",
    href: "/services/dataops-advisory-strategy",
    tone: "peach",
    image: {
      src: "/landing/stage-advisory.jpg",
      alt: "Colleagues at a meeting table reviewing a report on a laptop, one pointing at the screen",
    },
  },
  {
    label: "02 / DataOps delivery",
    title: "We design and build the pipelines, standards and controls",
    titleStrong: "with your team.",
    points: [
      "CI/CD pipeline implementation",
      "Version control for data assets",
      "Automated testing and promotion",
      "Observability and alerting",
    ],
    cta: "Explore delivery",
    href: "/services/dataops-delivery",
    tone: "white",
    image: {
      src: "/landing/stage-delivery.jpg",
      alt: "An analyst mapping out a plan on a whiteboard, laptop balanced in one arm",
    },
  },
  {
    label: "03 / Managed data services",
    title: "We run and improve your data operations,",
    titleStrong: "so your team can focus on insight.",
    points: [
      "Pipeline monitoring and support",
      "Cost and capacity optimisation",
      "Governance reporting",
      "Continuous improvement",
    ],
    cta: "Explore managed services",
    href: "/services/managed-data-services",
    tone: "dark",
  },
];

export const ACE_NAV = ["Home", "Pipelines", "Environments", "Data quality", "Governance", "Cost"];
export const ACE_TABS = ["Shared", "My pipelines", "Shared with me", "Company pipelines"];

export const ACE_PIPELINES = [
  {
    title: "Sales model release",
    text: "Promotes the sales semantic model from dev to test to production.",
    tags: ["v2.3.0", "Azure DevOps", "Power BI"],
  },
  {
    title: "Data quality checks",
    text: "Flags schema issues, missing values and failed transformations.",
    tags: ["v1.8", "Azure DevOps", "Fabric"],
  },
  {
    title: "Workspace governance",
    text: "Applies naming standards, version control and access rules.",
    tags: ["v2.0", "Azure DevOps"],
  },
  {
    title: "Report deployment",
    text: "Ships Power BI reports through environments with automated steps.",
    tags: ["v1.2", "Power BI"],
  },
  { title: "Cost monitor", text: "Tracks capacity and cloud spend for every workspace.", tags: ["v1.1", "Fabric"] },
  {
    title: "Lineage tracker",
    text: "Traces every dataset from its source to the reports that use it.",
    tags: ["v0.9", "Azure DevOps"],
  },
];

export const INDUSTRIES = [
  {
    title: "Healthcare and life sciences",
    text: "Data accuracy and governance directly affect operational efficiency and research integrity. We build structured analytics pipelines that improve traceability, data sharing and compliance with global standards.",
    image: "/landing/industry-healthcare.jpg",
    alt: "A researcher looking through a microscope in a lab",
  },
  {
    title: "Financial services",
    text: "Regulators expect every reported figure to be explainable. We give finance teams versioned, auditable reporting with a clear line from source to board pack.",
    image: "/landing/industry-financial.jpg",
    alt: "Glass office towers in a financial district seen from above",
  },
  {
    title: "Retail and CPG",
    text: "Trading decisions move daily. We keep sales, stock and customer data flowing through tested pipelines, so teams act on numbers they do not have to second-guess.",
    image: "/landing/industry-retail.jpg",
    alt: "A customer tapping a card on a payment reader at a shop counter",
  },
  {
    title: "Public sector and non-profit",
    text: "Every figure is public, and every figure is questioned. We give programme teams governed, traceable reporting that stands up to funders, auditors and the people they serve.",
    image: "/landing/industry-public.jpg",
    alt: "A lone figure standing beneath sweeping white civic architecture",
  },
  {
    title: "Manufacturing and supply chain",
    text: "From the line to the ledger, one version of the truth. We connect plant, supplier and finance data through tested pipelines, so planners and operators work from the same numbers.",
    image: "/landing/industry-manufacturing.jpg",
    alt: "An engineer working on a laptop among test equipment on a factory floor",
  },
  {
    title: "Energy and utilities",
    text: "Critical assets deserve dependable data. We automate the flow from field and meter to regulatory report, with an audit trail for every change along the way.",
    image: "/landing/industry-energy.jpg",
    alt: "An offshore installation vessel at sea with wind turbines on the horizon",
  },
];

export type Testimonial = { quote: string; quoteStrong?: string; name: string; role: string; company: string };

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "LAV transformed how we manage and understand our data. What once took weeks now happens in days,",
    quoteStrong: "with complete accuracy.",
    name: "John Whitmore",
    role: "CFO",
    company: "Alderbridge Finance Ltd",
  },
  {
    quote: "[Client quote 2: the result they got, in their own words.]",
    name: "[Client name]",
    role: "[Role]",
    company: "[Company]",
  },
  {
    quote: "[Client quote 3: the result they got, in their own words.]",
    name: "[Client name]",
    role: "[Role]",
    company: "[Company]",
  },
];

export const STATS = [
  { value: "[XX]%", label: "faster release cycles [your figure]" },
  { value: "[XX]", label: "data products under governance [your figure]" },
  { value: "[XX]%", label: "reduction in cloud spend [your figure]" },
];

export const CALL_AGENDA = [
  "Map automated CI/CD pipelines to your specific enterprise use cases",
  "Identify the best deployment option for your platform",
  "Show how quickly your data can reach production-ready insight",
];

export const FOOTER_COLUMNS = [
  {
    heading: "Industries",
    links: [
      { label: "Healthcare and life sciences", href: "/#industries" },
      { label: "Financial services", href: "/#industries" },
      { label: "Retail and CPG", href: "/#industries" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "E-book", href: "/customer-success#e-book" },
      { label: "Webinars", href: "/webinars" },
      { label: "Customer success", href: "/customer-success" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/company" },
      { label: "Our expertise", href: "/#services" },
      { label: "Careers", href: "/company#career" },
      { label: "Contact", href: "/#contact" },
    ],
  },
];
