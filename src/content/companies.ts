export type Company = {
  name: string;
  /** Shown when there's no logo file — the site's own type, not a fake logo. */
  wordmark: string;
  role: string;
  years: string;
  /**
   * Drop an official SVG at /public/logos/<file>.svg and set it here; the strip
   * renders the real mark instead of the wordmark. Left undefined on purpose —
   * company logos are trademarks and should come from the owner's brand kit,
   * not scraped off the web.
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
    url: "https://www.hemocue.com",
  },
  {
    name: "Boeing India",
    wordmark: "Boeing",
    role: "Software Engineer",
    years: "2023 – 2025",
    url: "https://www.boeing.co.in",
  },
  {
    name: "Hexaware Technologies",
    wordmark: "Hexaware",
    role: "Associate Software Engineer",
    years: "2022",
    url: "https://hexaware.com",
  },
  {
    name: "Wiley mthree",
    wordmark: "Wiley mthree",
    role: "Engineering Intern",
    years: "2022",
    url: "https://www.mthree.com",
  },
];
