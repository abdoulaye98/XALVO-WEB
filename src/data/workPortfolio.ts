export const WORK_CASE_SLUGS = [
  "brand-identity-african-startup",
  "website-design-mali-company",
  "plugin-development-saas",
] as const;

export type WorkCaseSlug = (typeof WORK_CASE_SLUGS)[number];

export type WorkProject = {
  slug: WorkCaseSlug;
  /** Matches `home.latestProjects.p0` | `p1` | `p2` for titles, taglines, alt */
  copyKey: "p0" | "p1" | "p2";
  image: string;
  /** When false, use preview-only UI until a long-form page exists */
  hasFullCaseStudy: boolean;
};

export type WorkFolder = {
  id: "identity" | "web" | "tools";
  projects: WorkProject[];
};

export const WORK_FOLDERS: WorkFolder[] = [
  {
    id: "identity",
    projects: [
      {
        slug: "brand-identity-african-startup",
        copyKey: "p0",
        image: "/showreel/frame-01.svg",
        hasFullCaseStudy: true,
      },
    ],
  },
  {
    id: "web",
    projects: [
      {
        slug: "website-design-mali-company",
        copyKey: "p1",
        image: "/showreel/frame-02.svg",
        hasFullCaseStudy: true,
      },
    ],
  },
  {
    id: "tools",
    projects: [
      {
        slug: "plugin-development-saas",
        copyKey: "p2",
        image: "/showreel/frame-03.svg",
        hasFullCaseStudy: true,
      },
    ],
  },
];

export function isValidWorkSlug(slug: string): slug is WorkCaseSlug {
  return (WORK_CASE_SLUGS as readonly string[]).includes(slug);
}
