import type { CaseStudy } from './types';

// Mirrors Figma "This portfolio · Desktop 1440" / "· Mobile 390" (was "Portfolio system").
export const thisPortfolio: CaseStudy = {
  slug: 'this-portfolio',
  eyebrow: 'Design & build · My own work',
  title: 'This portfolio',
  lead: 'I designed this site in Figma and used AI tools to speed up the build. One system on both sides, and a workflow that keeps them in sync.',
  meta: [
    { label: 'Role', value: 'Designer and builder' },
    { label: 'Type', value: 'Website + design system' },
    { label: 'Tools', value: 'Figma, Astro, Claude Code' },
    { label: 'Year', value: '2026' },
  ],
  cover: { kind: 'parts', caption: 'Some of the parts: buttons, tags, links and a project card. Every color here is a token.' },
  chapters: [
    [
      {
        type: 'section',
        kicker: 'Overview',
        title: 'From template to my own code',
        body: [
          'My old portfolio was a Squarespace template. It looked fine, but every change was a fight, and it didn’t show how I work now. So I designed a new one in Figma and built it with AI tools speeding up the busywork. This page is the system behind it and the workflow that got it live.',
        ],
      },
    ],
    [
      {
        type: 'section',
        kicker: '01 · Workflow',
        title: 'Figma first, code second',
        body: [
          'Every page is designed in Figma first, then reviewed before any code. AI tools sped up the slow parts: keeping tokens and components in sync between Figma and code, and checking every page at four screen sizes before anything goes live. The home page loads in about 133 KB.',
        ],
      },
      {
        type: 'steps',
        steps: ['Design in Figma', 'My review', 'Tokens + components', 'Code', 'Check 4 sizes', 'Preview, then live'],
        caption: 'The same loop for every page, from the home page to this one.',
      },
      {
        type: 'split',
        cards: [
          { title: 'Me', body: 'All of the design: layout, type, color, every token and component, all the copy, and the call on what ships.' },
          { title: 'AI tools', body: 'A way to move faster. They helped turn tokens and components into code with matching names, and ran the checks.' },
          { title: 'Both of us', body: 'QA at 1440, 1024, 768 and 390 wide. It finds the bugs, I decide what counts as one.' },
        ],
      },
    ],
    [
      {
        type: 'section',
        kicker: '02 · Structure',
        title: 'Two layers of color',
        body: [
          'Primitives are the raw values, like neutral/900. Roles are what the rest of the site uses, like color/text/primary. Components only ever use roles, so changing a color is one edit, not a hunt through every page.',
        ],
      },
      {
        type: 'token-layers',
        caption: 'Each role points at a primitive. Components only know the role.',
        rows: [
          { primitive: 'neutral/900', value: '#111110', role: 'color/text/primary', use: 'Headings and body text' },
          { primitive: 'neutral/600', value: '#52524e', role: 'color/text/secondary', use: 'Descriptions' },
          { primitive: 'neutral/25', value: '#fafaf9', role: 'color/bg/page', use: 'Page background' },
          { primitive: 'orange/500', value: '#de6e21', role: 'color/accent/brand', use: 'Card arrows, the playing outline' },
          { primitive: 'orange/700', value: '#9a4511', role: 'color/accent/text', use: 'Active tab text, section numbers' },
          { primitive: 'orange/50', value: '#fbeadf', role: 'color/accent/subtle', use: 'Active tab background, this panel' },
        ],
      },
    ],
    [
      {
        type: 'section',
        kicker: '03 · Decisions',
        title: 'Every token has a reason',
        body: [
          'I kept a short reason next to every choice, and most of them come down to contrast. If a color can’t pass AA where it’s used, it doesn’t go there. Even when it’s the logo color.',
        ],
      },
      { type: 'decisions', caption: 'Contrast ratios measured on the real token values. AA needs 4.5:1 for normal text.' },
    ],
    [
      {
        type: 'section',
        kicker: '04 · Components',
        title: 'Built once, used everywhere',
        body: [
          'Each component has its states and sizes built in, so a page is just parts snapped together. The home cards, the case study sections and the video grid all come from the same set. Try it: the controls below switch the real Button.',
        ],
      },
      { type: 'playground', caption: 'This is the same Button used across the site, not a picture of it.' },
    ],
    [
      {
        type: 'section',
        kicker: '05 · Figma to code',
        title: 'Same names on both sides',
        body: [
          'Every variable in Figma has a CSS variable with the same name, and every component has a matching file. So when a page goes from Figma to code there’s nothing to translate, and the design file and the live site stay in sync.',
        ],
      },
      {
        type: 'name-map',
        caption: 'A few of the matches. The full list lives in tokens.css, with a note to keep it in sync with Figma.',
        tables: [
          {
            title: 'Tokens',
            rows: [
              ['color/bg/page', 'var(--color-bg-page)'],
              ['color/text/primary', 'var(--color-text-primary)'],
              ['color/accent/brand', 'var(--color-accent-brand)'],
              ['space/24', 'var(--space-24)'],
              ['radius/lg', 'var(--radius-lg)'],
            ],
          },
          {
            title: 'Components',
            rows: [
              ['Button', 'Button.astro'],
              ['Project Card', 'ProjectCard.astro'],
              ['Pill Nav', 'PillNav.astro'],
              ['Tab Bar', 'TabBar.astro'],
              ['Case/Section', 'CaseSection.astro'],
            ],
          },
        ],
      },
    ],
    [
      {
        type: 'section',
        kicker: '06 · Where it stands',
        title: 'What’s next',
        body: [
          'Each new case study gets designed in Figma first, then built. Next on the list is motion tokens, so animation follows the same rules as color and spacing. After that, dark mode. The color layer is already split into primitives and roles, so it’s mostly a second set of values.',
        ],
      },
    ],
  ],
};
