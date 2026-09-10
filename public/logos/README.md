# Company logos

Drop official logo files here (SVG preferred, PNG fine) and point at them from
`src/content/companies.ts`:

```ts
{ name: "Boeing India", wordmark: "Boeing", logo: "/logos/boeing.svg", ... }
```

The strip renders the real mark when `logo` is set and falls back to the
typographic wordmark when it isn't — so it always looks deliberate.

Get files from each company's own brand/press kit rather than scraping them:
logos are trademarks, and the owner's kit is the only version you're licensed
to use. Monochrome or white-on-transparent variants suit this dark theme best.
