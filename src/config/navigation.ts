export interface NavItem {
  label: string;
  href: string;
}

export const PRIMARY_NAV: NavItem[] = [
  { label: "Kavach X", href: "/kavach-x" },
  { label: "Technology", href: "/technology" },
  { label: "The App", href: "/app" },
  { label: "Science", href: "/science" },
  { label: "About", href: "/about" },
];

export const UTILITY_NAV: NavItem[] = [
  { label: "Organizations", href: "/organizations" },
  { label: "Support", href: "/support" },
  { label: "FAQ", href: "/faq" },
  { label: "Early Access", href: "/early-access" },
];

export interface ScrollSubChapter {
  id: string;
  label: string;
}

export interface ScrollChapter {
  id: string;
  label: string;
  subpoints: ScrollSubChapter[];
}

export const HOME_SCROLL_CHAPTERS: ScrollChapter[] = [
  {
    id: "initial",
    label: "Dhritam",
    subpoints: [
      { id: "overview-textile", label: "Textile" },
      { id: "overview-modular", label: "Modular" },
      { id: "overview-sensors", label: "Sensors" },
    ],
  },
  {
    id: "benefits",
    label: "Benefits",
    subpoints: [
      { id: "benefits-activity", label: "Performance" },
      { id: "benefits-rest", label: "Use Cases" },
      { id: "benefits-patterns", label: "Fueling" },
    ],
  },
  {
    id: "insights",
    label: "Insights",
    subpoints: [
      { id: "insights-continuous", label: "Continuous" },
      { id: "insights-multisignal", label: "Holistic" },
      { id: "insights-localfirst", label: "Digital Twin" },
    ],
  },
  {
    id: "community",
    label: "Ecosystem",
    subpoints: [],
  },
];

export const FOOTER_COLUMNS: { title: string; links: NavItem[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Kavach X", href: "/kavach-x" },
      { label: "Technology", href: "/technology" },
      { label: "The App", href: "/app" },
      { label: "Early Access", href: "/early-access" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Support", href: "/support" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Research",
    links: [
      { label: "Science & Research", href: "/science" },
      { label: "Organizations", href: "/organizations" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Dhritam", href: "/about" },
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];
