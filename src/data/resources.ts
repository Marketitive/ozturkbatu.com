// Files for /resources. Put the file in public/resources/ and add an entry here.
// The page is unlisted (noindex, no nav link, not in sitemap): only people with the link find it.
export interface Resource {
  title: string;
  description: string;
  file: string;   // path under public/, e.g. '/resources/my-file.pdf'
  type?: string;  // label, e.g. 'PDF', 'ZIP', 'Template'
  date?: string;  // YYYY-MM-DD
  image?: string; // preview image under public/, e.g. '/resources/my-file-preview.jpg'
}

export const resources: Resource[] = [
  {
    title: 'Selbstcheck: Skill-Identifikation',
    description: 'Worksheet (German): name your 3 biggest recurring time sinks and turn them into your first AI skills.',
    file: '/resources/selbstcheck-skill-identifikation.pdf',
    type: 'PDF',
    image: '/resources/selbstcheck-skill-identifikation-preview.jpg',
    date: '2026-11-18',
  },
];
