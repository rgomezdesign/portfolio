import type { ImageMetadata } from 'astro';

// video: an optional looping clip (path in /public); src is then its poster, shown before it
// plays and instead of it with reduced motion
export type Screen = { src: ImageMetadata; alt: string; video?: string };

// Mirrors the Figma "Case Study" components: Case/Section, Case/Screen rows, Case/Callout.
export type Block =
  | { type: 'section'; kicker?: string; title: string; body: string[] }
  | { type: 'screens'; screens: Screen[]; caption: string }
  | { type: 'callout'; statement: string; support: string }
  // Interactive demos that recreate a design decision (Figma "Demo/…" components)
  | { type: 'goal-demo'; statement: string; support: string }
  | { type: 'balance-demo'; caption: string; screens: { good: Screen; off: Screen } }
  // Web projects: a screenshot in a browser frame, optionally with a phone beside it
  | { type: 'browser'; shot: Screen; url?: string; phone?: Screen; caption?: string }
  | { type: 'resize-demo'; caption: string; url?: string; shots: { desktop: Screen; tablet: Screen; mobile: Screen } }
  // Process images in a tinted panel (moodboards, studies, renders)
  // single = one image; row = tall studies side by side; stack = wide images on top of each other;
  // grid = two per row (one on phones); pair = a phone capture next to a wide video frame
  | { type: 'gallery'; images: Screen[]; caption: string; layout?: 'single' | 'row' | 'stack' | 'grid' | 'pair' }
  // A process as numbered steps (wraps on small screens)
  | { type: 'steps'; steps: string[]; caption: string }
  // Who did what: a row of short cards (stacks on phones)
  | { type: 'split'; cards: { title: string; body: string }[] }
  // The nutu feature video series: player + all videos (data in site.ts motionSeries)
  | { type: 'series' }
  // Drag to compare two aligned images (e.g. wireframe vs final)
  | { type: 'compare'; before: Screen & { label: string }; after: Screen & { label: string }; caption: string; size?: 'wide' | 'phone' }
  // tend: a working recreation of the chat box ("Emma paid $60 cash" → confirm → saved)
  | { type: 'chat-demo'; statement: string; support: string }
  // The real site, embedded and usable, with desktop/phone views
  | { type: 'live'; src: string; url: string; caption: string; hint?: string; title?: string }
  // Design system pages (Figma "Portfolio system" / "tend system")
  | { type: 'token-layers'; caption: string; rows: { primitive: string; value: string; role: string; use: string }[] }
  | { type: 'decisions'; caption: string }
  | { type: 'playground'; caption: string }
  | { type: 'name-map'; caption: string; tables: { title: string; rows: [string, string][] }[] }
  | { type: 'contrast'; caption: string; image: Screen; rows: [string, string, string][] }
  | { type: 'stats'; caption: string; stats: { value: string; label: string }[]; parts: string[] }
  // tend: a small score table (test set, rules vs. AI)
  | { type: 'scores'; caption: string; head: [string, string, string]; rows: [string, string, string][] }
  // A wide image that scrolls sideways on phones instead of shrinking
  | { type: 'strip'; caption: string; image: Screen };

export type Cover =
  | { kind: 'phones'; screens: Screen[] }
  | { kind: 'browser'; shot: Screen; url?: string; phone?: Screen }
  // Design system pages: a board of the real components, or a single image
  | { kind: 'parts'; caption: string }
  | { kind: 'image'; shot: Screen; caption: string; wide?: boolean };

export type CaseStudy = {
  slug: string;
  eyebrow: string;
  title: string;
  lead: string;
  /** Shown as a small label next to the eyebrow, e.g. "In progress" */
  status?: string;
  meta: { label: string; value: string }[];
  live?: { href: string; label: string; /** Links inside the site: no new tab, no external icon */ internal?: boolean };
  cover: Cover;
  /** Each chapter is a group of blocks; chapters are spaced further apart than blocks. */
  chapters: Block[][];
};
