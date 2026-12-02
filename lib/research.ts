// Selected research for the publications page, most cited first (8 to 10 papers).
// PLACEHOLDER: replace these entries with the real papers. Leave `url` out
// for a paper with no link.
export type Paper = {
  title: string;
  authors: string; // co-authors as they appear on the paper
  venue: string;
  year: string;
  url?: string;
};

export const SELECTED_RESEARCH: Paper[] = Array.from({ length: 8 }, (_, i) => ({
  title: `[Cory: paper ${i + 1} title]`,
  authors: '[Co-authors]',
  venue: '[Venue]',
  year: '[Year]',
}));

// PLACEHOLDER: Google Scholar profile URL. While empty, the page shows a
// placeholder note instead of a link.
export const SCHOLAR_URL = '';
