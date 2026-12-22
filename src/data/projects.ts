import type { Props as DoodleProps } from '../components/Doodle.astro';

export interface Project {
  name: string;
  shortName?: string;
  title: string;
  tag: string;
  description: string;
  mascot: DoodleProps['name'];
  href?: string;
  featured?: boolean;
}

// This order also defines the next case study at the end of each page.
export const portfolio = {
  luna: {
    name: "Luna",
    title: "Period Pain Support System",
    tag: "Co-design",
    description: "What if support met people in the middle of a painful day?",
    mascot: "luna",
    href: "/mastery-project.html",
    featured: true,
  },
  baby: {
    name: "Baby2Home",
    title: "AI-Assisted Dashboard for Baby2Home",
    tag: "UX research",
    description: "How might care managers keep track of 200+ families without losing sight of one?",
    mascot: "baby",
    href: "/ai-dashboard-for-b2h.html",
    featured: true,
  },
  bloom: {
    name: "Bloom",
    title: "Bloom, a task companion",
    tag: "Behavior change · UX research",
    description: "Can a reminder help college students start on time without adding stress?",
    mascot: "bloom",
    href: "/bloom.html",
  },
  issho: {
    name: "Issho",
    title: "Issho, a home for two",
    tag: "Interaction design",
    description: "A virtual apartment for the small rituals we miss when we live far apart.",
    mascot: "issho",
    href: "/issho.html",
  },
  buddy: {
    name: "Study Buddy",
    title: "Study Buddy for CBIT",
    tag: "Interaction design",
    description: "A way to find a study partner or borrow notes at a 5,000-student engineering college.",
    mascot: "buddy",
    shortName: "CBIT Study Buddy",
    href: "/peer-study-app.html",
    featured: true,
  },
  dearborn: {
    name: "City of Dearborn",
    title: "City of Dearborn website",
    tag: "Civic research",
    description: "Six ways to find out where residents get stuck when they try to use city services.",
    mascot: "dearborn",
    shortName: "Dearborn",
    href: "/dearborn-project.html",
  },
  search: {
    name: "Michigan Medicine",
    title: "Michigan Medicine",
    tag: "Content strategy",
    description: "I used Gemini and keyword research to rethink how the medical school’s content appears in AI search results.",
    mascot: "search",
  },
} satisfies Record<string, Project>;

export const projects: Project[] = Object.values(portfolio);
