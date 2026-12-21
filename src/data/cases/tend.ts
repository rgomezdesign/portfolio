import type { CaseStudy } from './types';
import today from '../../assets/work/tend/today.png';
import client from '../../assets/work/tend/client.png';
import calendar from '../../assets/work/tend/calendar.png';
import finances from '../../assets/work/tend/finances.png';
import markpaid from '../../assets/work/tend/markpaid.png';
import install from '../../assets/work/tend/install.png';
import todayEs from '../../assets/work/tend/today-es.png';
import wfClient from '../../assets/work/tend/wf-client.png';
import wfTyping from '../../assets/work/tend/wf-typing.png';
import wfConfirm from '../../assets/work/tend/wf-confirm.png';
import wfSaved from '../../assets/work/tend/wf-saved.png';
import chatConfirm from '../../assets/work/tend/chat-confirm.png';
import todayDark from '../../assets/work/tend/today-dark.png';
import clientDark from '../../assets/work/tend/client-dark.png';
import desktopClient from '../../assets/work/tend/desktop-client.png';
import tabletClient from '../../assets/work/tend/tablet-client.png';
import directions from '../../assets/work/tend/directions-crop.png';
import brand from '../../assets/work/tend/brand-combo.png';
import aiThinking from '../../assets/work/tend/ai-thinking.png';
import aiThinkingDark from '../../assets/work/tend/ai-thinking-dark.png';
import aiAskAmount from '../../assets/work/tend/ai-ask-amount.png';
import aiDidntCatch from '../../assets/work/tend/ai-didnt-catch.png';
import aiAddManually from '../../assets/work/tend/ai-add-manually.png';
import aiTwoThings from '../../assets/work/tend/ai-two-things.png';
import aiWalkthrough from '../../assets/work/tend/ai-walkthrough-poster.png';
import petrol from '../../assets/work/tend-system/petrol-steps.png';
import lightDark from '../../assets/work/tend-system/light-dark.png';

export const tend: CaseStudy = {
  slug: 'tend',
  eyebrow: 'AI product design, my own product',
  status: 'In progress',
  title: 'tend',
  lead: "An AI assistant for tutors, teachers and other solo workers. You type what happened, the way you'd text a friend, and tend turns it into clients, appointments and payments. You check it before anything is saved.",
  meta: [
    { label: 'Role', value: 'Designer, solo' },
    { label: 'Type', value: 'AI product, in progress' },
    { label: 'Tools', value: 'Figma, Claude Code, Claude API' },
    { label: 'Year', value: '2026' },
  ],
  cover: {
    kind: 'phones',
    screens: [
      { src: today, alt: 'tend’s Today screen: today’s schedule and who owes you, with the chat box and tabs at the bottom' },
      {
        src: aiWalkthrough,
        video: '/work/tend/ai-walkthrough.mp4',
        alt: 'Animated walkthrough: typing “emma paid 60 cash”, a short thinking state, a card showing what tend understood, then Save, and $225 to collect drops to $165',
      },
      { src: client, alt: 'A client page: Emma Lopez owes $60, with Send reminder and Mark paid, then her schedule' },
    ],
  },
  chapters: [
    [
      {
        type: 'section',
        kicker: 'Overview',
        title: 'The problem',
        body: [
          'If you teach piano, tutor math or detail cars, you’re running a tiny business by yourself. Clients live in your phone, the schedule lives in a calendar (or your head), and who paid lives in Venmo, a notes app, or nowhere.',
          "The apps made for this are built for bigger businesses: lots of forms and a monthly fee that keeps going up. tend takes a different approach. You type what happened, the way you'd text a friend, and AI turns it into the record. You check it, then it's saved.",
        ],
      },
      {
        type: 'screens',
        screens: [
          { src: calendar, alt: 'Calendar day view with a week strip and four appointments, one cancelled' },
          { src: markpaid, alt: 'Mark paid sheet: amount, date, which visit it’s for, and payment method chips' },
          { src: finances, alt: 'Finances: earned this month, expenses, mileage, to collect, and how much to set aside for taxes' },
        ],
        caption: 'Where it ended up: the calendar, marking a payment, and Finances.',
      },
    ],
    [
      {
        type: 'section',
        kicker: '01 Research',
        title: 'Listening before I had anyone to ask',
        body: [
          'I didn’t have a list of people to interview, so I started with what people were already saying online: forums and reviews from tutors, teachers and mobile workers. Two things kept coming up. The tools get pricier and more complicated every year, and getting paid is the hard part. Late payments, prepaid packages, last-minute cancellations.',
          'I turned that into a short survey in English and Spanish, plus five proto-personas. Those are my best guesses about who this is for, written down so I can check them. They’re not real research yet. That’s what testing is for.',
        ],
      },
    ],
    [
      {
        type: 'section',
        kicker: '02 The idea',
        title: 'Just tell it',
        body: [
          'This is the heart of tend. Instead of filling out forms, you type what happened, like "Emma paid $60 cash." tend figures out who, how much and how, and shows you a card before anything is saved.',
          "If there are two Emmas, it asks. If you change your mind, there's Undo. Voice can come later: the card works the same either way.",
        ],
      },
      {
        type: 'chat-demo',
        statement: 'Nothing saves until you say so.',
        support: 'The card says back what tend understood, in plain words. One tap to save, one tap to fix.',
      },
    ],
    [
      {
        type: 'section',
        kicker: '03 Making it understand',
        title: 'Rules vs. AI, measured',
        body: [
          'People don\'t type like a form. They write "marcus pd me 60 cahs", skip apostrophes, mix Spanish and English, and write numbers as words.',
          "My first version read messages with simple rules. Before paying for AI, I measured both. I wrote test sets: 47 everyday phrases, then 39 messy ones that copy my own phone typing, with a third kept hidden while I tuned so the score stays fair. They're simulated for now; real phrases come with the beta.",
          'The smallest, fastest Claude model was enough: about $0.0003 a message and under a second. The answer always comes back in a fixed shape, the key stays on the server, and if the AI is down the rules take over.',
        ],
      },
      {
        type: 'scores',
        head: ['Test phrases', 'Basic rules', 'Claude (AI)'],
        rows: [
          ['Everyday, 47 phrases', '70%', '100%'],
          ['Messy phone typing, 39 phrases', '44%', '100%'],
        ],
        caption: 'Simulated test phrases, scored the same way for both. Claude got 98% on its first run and 100% after one category rule.',
      },
    ],
    [
      {
        type: 'section',
        kicker: '04 Trust',
        title: 'Never guess money',
        body: [
          'Nothing is saved until you see what tend understood and tap Save. When something\'s missing, like the amount in "Marcus paid", tend asks instead of guessing.',
          'It suggests the usual price and what\'s owed as chips, but it never fills in money by itself. A wrong payment costs more than one extra tap.',
        ],
      },
      {
        type: 'screens',
        screens: [
          { src: chatConfirm, alt: 'After typing "Emma paid $60 cash", a card shows what tend understood, with Edit and Save' },
          { src: aiAskAmount, alt: 'After typing "Marcus paid", tend asks for the amount, notes Marcus usually pays $60, and offers a $60 chip. Save stays off until there is an amount.' },
        ],
        caption: 'Check before saving, and ask when the amount is missing.',
      },
    ],
    [
      {
        type: 'section',
        kicker: '05 Waiting',
        title: "Show it's working where you're looking",
        body: [
          'When I tried it on my phone, the answers were right, but the only sign of work was a pulsing send button, and it was easy to miss.',
          'So the feedback moved to where the answer appears: a skeleton of the card. It only shows after 300 ms, so quick answers never flicker, and after 4 seconds it says "Still working...". With reduced motion on, the shimmer stops.',
        ],
      },
      {
        type: 'screens',
        screens: [
          { src: aiThinking, alt: 'The thinking state: a gray skeleton of the card above the chat box while tend reads the message' },
          { src: aiThinkingDark, alt: 'The same thinking state in dark mode' },
        ],
        caption: 'The thinking state in light and dark. The skeleton matches the real card, so nothing jumps.',
      },
    ],
    [
      {
        type: 'section',
        kicker: "06 When the AI can't help",
        title: 'Never a dead end',
        body: [
          "If the AI can't be reached, tend falls back to the basic rules and says why. If neither one understands, it shows example phrases you can tap, plus a way to add it by hand. You're never stuck.",
        ],
      },
      {
        type: 'screens',
        screens: [
          { src: aiDidntCatch, alt: "tend didn't catch that: three example phrases to tap, plus Add manually and Edit message" },
          { src: aiAddManually, alt: 'Add manually: a short list to record a payment, book an appointment, add a client, or add an expense or mileage' },
        ],
        caption: "Didn't catch that, and the Add manually list.",
      },
    ],
    [
      {
        type: 'section',
        kicker: '07 Edge cases',
        title: 'Two things at once',
        body: [
          'People write "emma and jake both paid 60". That\'s two records. tend lists them as a short checklist, "2 things to save". Each one opens its own card to check, and the list counts down as you go.',
          'My first draft said "One at a time for now". I cut it: it pointed at a limit instead of helping.',
        ],
      },
      {
        type: 'screens',
        screens: [
          { src: aiTwoThings, alt: 'After "emma and jake both paid 60", tend shows 2 things to save, with Emma paid $60 and Jake paid $60 to tap one by one' },
        ],
        caption: 'One message, two payments, checked one by one.',
      },
    ],
    [
      {
        type: 'section',
        kicker: '08 Scope',
        title: 'Small on purpose',
        body: [
          'A few early calls shaped everything after. It’s a web app you add to your home screen, so no app stores. It’s free, kept running by donations, because nobody here needs another monthly fee. And it’s in English and Spanish from day one.',
          'It also doesn’t assume your job. It says “appointment,” not “lesson,” so it works for a tutor or a landscaper. The only job-specific words are the ones you type in.',
        ],
      },
      {
        type: 'screens',
        screens: [
          { src: install, alt: 'Add tend to your Home Screen: three numbered steps for Safari on iPhone' },
          { src: todayEs, alt: 'The Today screen in Spanish: Hoy, Agenda, Quién te debe' },
        ],
        caption: 'Add it to your home screen in a few taps, and the whole app works in Spanish.',
      },
    ],
    [
      {
        type: 'section',
        kicker: '09 Wireframes',
        title: 'Start gray, then argue with it',
        body: [
          'I sketched the main flows in grayscale first: a client page, getting paid through the chat box, and the desktop view. No color, just layout and words.',
          'My first client page had three big buttons: Message, Mark paid and Book. Looking at it, I couldn’t say what each one did. Mark paid for which visit? Book another one, when most people set up repeating appointments? The redesign leads with what you actually want to know: does this person owe me, and for when. Booking and messaging moved to where you’d look for them.',
        ],
      },
      {
        type: 'screens',
        screens: [
          { src: wfClient, alt: 'Wireframe of the client page with three equal buttons: Message, Mark paid, Book' },
          { src: client, alt: 'Final client page: what Emma owes and for which visit, with Send reminder and Mark paid' },
        ],
        caption: 'First wireframe vs. where the client page ended up.',
      },
      {
        type: 'screens',
        screens: [
          { src: wfTyping, alt: 'Wireframe: typing “Emma paid $60 cash” in the chat box' },
          { src: wfConfirm, alt: 'Wireframe: the confirmation card with Edit and Save' },
          { src: wfSaved, alt: 'Wireframe: payment saved, with an Undo toast' },
        ],
        caption: 'The chat flow in gray: type it, check it, saved.',
      },
    ],
    [
      {
        type: 'section',
        kicker: '10 Look and feel',
        title: 'Calm, not corporate',
        body: [
          'I tried three directions, then three colors. Green was out because it’s too close to money and to “paid.” Plain blue felt like every other app. I landed on petrol, a deep blue-teal, then pushed it a little brighter so it didn’t feel heavy. The font is Plus Jakarta Sans: friendly, but serious enough for money stuff.',
          'Every color pair passes WCAG AA contrast in light and dark mode. Two didn’t at first, so I fixed them. The logo is two shapes: you and your client.',
        ],
      },
      {
        type: 'gallery',
        layout: 'single',
        images: [{ src: directions, alt: 'Three color options on the same Today screen: Iris violet, Petrol blue-teal, and Plum purple' }],
        caption: 'Round two: same screen, three colors. Petrol won, then got a little brighter.',
      },
      {
        type: 'gallery',
        layout: 'single',
        images: [{ src: brand, alt: 'The tend logo on white and on black, and the app icon in white, petrol and dark versions' }],
        caption: 'The logo, plus the app icons in light, petrol and dark.',
      },
    ],
    [
      {
        type: 'section',
        kicker: '11 Design system',
        title: 'Brighter, until it broke',
        body: [
          'Before drawing real screens, I set up color, type, spacing and the core parts, so dozens of screens later everything still matches.',
          'I picked petrol, then pushed it brighter one step at a time. The limit was readability: white text on a button needs 4.5:1. P4 and P5 looked great but failed, so I stopped at P2 (#08739A), the brightest step where petrol text on its own light tint still passes too.',
        ],
      },
      {
        type: 'strip',
        caption: 'Same hue, brighter from left to right. P4 and P5 fail white text, so P2 won.',
        image: {
          src: petrol,
          alt: 'Six petrol swatches from Original to P5, each with a Mark paid button. Original to P3 pass white text (7.6, 6.13, 5.34, 4.91); P4 and P5 are too light (4.33, 3.72).',
        },
      },
      {
        type: 'section',
        title: 'Same tokens, second mode',
        body: [
          'Every color in tend has a light and a dark value, so switching modes never breaks a screen. I checked every key pair in both. One failed: the green Paid text in light mode was 4.3:1, so it moved to a darker green.',
        ],
      },
      {
        type: 'contrast',
        caption: 'Contrast for the key pairs in both modes. Every one needs 4.5:1.',
        image: { src: lightDark, alt: 'The tend Today screen in light and dark mode, side by side' },
        rows: [
          ['Main text', '17.7', '17.5'],
          ['White on petrol button', '5.3', '5.3'],
          ['Petrol text', '5.3', '9.2'],
          ['Paid', '5.8', '8.3'],
          ['Owes', '5.5', '8.5'],
          ['Overdue', '5.1', '6.9'],
        ],
      },
      {
        type: 'section',
        title: 'Parts for a busy day',
        body: [
          'Buttons, status pills, client and appointment rows, the chat bar and the tab bar. Each one is built from tokens only, so it works in both modes without a second version. The button alone has 24 versions across style, size and state.',
        ],
      },
      {
        type: 'stats',
        caption: 'Part of the component set, all bound to the same tokens.',
        stats: [
          { value: '35', label: 'color tokens' },
          { value: '2', label: 'modes, light and dark' },
          { value: '24', label: 'button versions' },
        ],
        parts: ['Button', 'Status Pill', 'Avatar', 'Client Row', 'Appointment Row', 'Text Input', 'Chat Bar', 'Confirmation Card', 'Tab Bar', 'Toast', 'Chip', 'Segmented Control', 'Calendar Event', 'Transaction Row', 'List Row', 'Card'],
      },
    ],
    [
      {
        type: 'section',
        kicker: '12 Phone and desktop',
        title: 'One app, two sizes',
        body: [
          'It’s a web app, so it has to feel right on a phone and on a laptop. On a phone, the chat box and the tabs share one floating bar at the bottom, so typing is always one tap away. The active tab shows its name, the rest are just icons.',
          'On desktop, the tabs move to a sidebar and the chat stays at the bottom. Clients and their details sit side by side, so switching between them is one click. Both sizes come in light and dark.',
        ],
      },
      {
        type: 'resize-demo',
        url: 'tend · prototype',
        shots: {
          desktop: { src: desktopClient, alt: 'Desktop: sidebar, client list and Emma’s details side by side, chat bar at the bottom' },
          tablet: { src: tabletClient, alt: 'Tablet: the client page centered, with the floating chat and tab bar' },
          mobile: { src: client, alt: 'Phone: Emma’s client page with the floating chat and tab bar' },
        },
        caption: 'The same client page on desktop, tablet and phone. Drag the edge or pick a size.',
      },
      {
        type: 'screens',
        screens: [
          { src: todayDark, alt: 'Today in dark mode' },
          { src: clientDark, alt: 'A client page in dark mode' },
        ],
        caption: 'Dark mode, for late-night bookkeeping.',
      },
    ],
    [
      {
        type: 'section',
        kicker: '13 Build',
        title: 'From Figma to a working prototype',
        body: [
          'Everything started in Figma: color, spacing and type as variables, light and dark modes, and about 35 components. Then I built a working prototype with Claude Code, filled with sample data, so people can tap through it instead of looking at pictures.',
          'The chat box sends each message to Claude through a small server route, so the key never reaches the phone. The old rules stay as the backup. Every change gets scored against the test phrases before it ships.',
        ],
      },
      {
        type: 'name-map',
        caption: 'Same names in Figma and the prototype. Dark mode is just a second set of values for those names.',
        tables: [
          {
            title: 'Tokens',
            rows: [
              ['color/bg/brand', 'var(--color-bg-brand)'],
              ['color/text/paid', 'var(--color-text-paid)'],
              ['color/bg/elevated', 'var(--color-bg-elevated)'],
              ['color/border/focus', 'var(--color-border-focus)'],
            ],
          },
        ],
      },
    ],
    [
      {
        type: 'section',
        kicker: '14 Where it stands',
        title: 'What’s next',
        body: [
          "tend isn't live yet. Before real people can use it, it needs accounts so data isn't stuck on one phone, sign-in with a monthly AI limit, offline support and a privacy page. Then a private beta with 3 to 5 tutors, teachers and mobile workers, to find out where I guessed wrong, including how they really type.",
          "I'll keep updating this page as it goes.",
        ],
      },
    ],
    [
      {
        type: 'section',
        kicker: '15 Reflection',
        title: 'What I’m learning',
        body: [
          'Being the designer and the client at the same time is weird. Nobody tells you no. So I wrote every decision down with the reason next to it, 78 of them so far, and held myself to them. Measuring the AI did the same thing: the numbers told me when I was wrong.',
        ],
      },
    ],
  ],
};
