export type Company = {
  name: string;
  /** Fallback when there's no mark — the site's own type, not a fake logo. */
  wordmark: string;
  role: string;
  years: string;
  /** simple-icons export name, when the brand ships one (CC0 icon set). */
  icon?: "siBoeing";
  /**
   * Drop an official file at /public/logos/<name>.svg and set it here to
   * override everything above. Left undefined deliberately: company logos are
   * trademarks and belong to the owner's brand kit, not a web scrape.
   */
  logo?: string;
  url?: string;
};

export const companies: Company[] = [
  {
    name: "Danaher — HemoCue",
    wordmark: "HemoCue",
    role: "Senior Software Engineer",
    years: "2025 —",
    logo: "/logos/hemocue.png",
    url: "https://www.hemocue.com",
  },
  {
    name: "Boeing India",
    wordmark: "Boeing",
    role: "Software Engineer",
    years: "2023 – 2025",
    icon: "siBoeing",
    url: "https://www.boeing.co.in",
  },
  {
    name: "Hexaware Technologies",
    wordmark: "Hexaware",
    role: "Associate Software Engineer",
    years: "2022",
    logo: "/logos/hexaware.png",
    url: "https://hexaware.com",
  },
  {
    name: "Wiley mthree",
    wordmark: "Wiley mthree",
    role: "Engineering Intern",
    years: "2022",
    logo: "/logos/mthree.png",
    url: "https://www.mthree.com",
  },
];
