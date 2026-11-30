import type { CaseStudy } from './types';
import cover from '../../assets/motion/feature-01.png';
import kit from '../../assets/work/nutu-videos/kit.png';
import alexProps from '../../assets/work/nutu-videos/alex-props.png';
import appLog from '../../assets/work/nutu-videos/app-log-a-meal.jpg';
import videoLog from '../../assets/work/nutu-videos/video-log-a-meal.jpg';
import frameAlex from '../../assets/work/nutu-videos/frame-alex.jpg';
import frameSearch from '../../assets/work/nutu-videos/frame-search.jpg';
import frameDescribe from '../../assets/work/nutu-videos/frame-describe.jpg';
import frameFound from '../../assets/work/nutu-videos/frame-found.jpg';
import contactSheet from '../../assets/work/nutu-videos/contact-sheet.jpg';

// Mirrors Figma "nutu videos · Desktop 1440" / "· Mobile 390".
// Framing: the workflow is Roman's; AI tools are helpers for the repetitive steps.
export const nutuFeatureVideos: CaseStudy = {
  slug: 'nutu-feature-videos',
  eyebrow: 'Motion & AI workflow · Willow Laboratories',
  title: 'nutu feature videos',
  lead: 'Seven app videos in one week, for a brand-new look with no animation team. I built a reusable, AI-assisted workflow behind them: a shared library, a way to check every flow against the real app, a fast review loop and a finishing pipeline. Tools handled the repetitive steps, so my time went to the motion and the story.',
  meta: [
    { label: 'Role', value: 'Designer, writer, animator' },
    { label: 'Team', value: 'Me, plus product reviewers' },
    { label: 'Timeline', value: 'One week' },
    { label: 'Tools', value: 'Figma, Android Studio, ElevenLabs, Claude Code' },
  ],
  live: { href: 'https://www.youtube.com/playlist?list=PLZS3_Qm7NqLw', label: 'Watch on YouTube' },
  cover: {
    kind: 'image',
    wide: true,
    shot: { src: cover, alt: 'Meet nutu, the first video: the new nutu logo, a Start here button and the app’s Home screen on a phone' },
    caption: 'Meet nutu, the intro. Six feature guides follow it.',
  },
  chapters: [
    [
      {
        type: 'section',
        kicker: 'Overview',
        title: 'Seven videos, one week',
        body: [
          'nutu got a new brand, and the videos had to match: one intro and six feature guides for YouTube. No brand guide yet, no animation team, and one week. Instead of animating seven videos from scratch, I set up a workflow where each video went faster than the one before.',
        ],
      },
    ],
    [
      {
        type: 'section',
        kicker: '01 · System first',
        title: 'Build the parts once',
        body: [
          'Before any video, I set up the pieces every video would share: real app screens as components, callout pills, captions, the phone and a demo user named Alex. Alex comes from Open Peeps, a free illustration library. I recolored the poses to fit the brand and paired them with food props in the same style. When the app changed, I fixed a screen once and every video picked it up.',
        ],
      },
      {
        type: 'gallery',
        layout: 'stack',
        images: [
          { src: kit, alt: 'The video kit: callout pills in three styles and sizes, a subtitle bar, a highlight ring and a phone showing the nutu Home screen' },
          { src: alexProps, alt: 'Alex in seven poses (phone, coffee, pointing, walking, biking, arms crossed) next to six food props' },
        ],
        caption: 'The shared kit: callouts, captions and the phone, plus Alex (from Open Peeps) and food props.',
      },
    ],
    [
      {
        type: 'section',
        kicker: '02 · Scripts',
        title: 'The real app is the source of truth',
        body: [
          'Before building each video, I ran the current app build on an Android phone through Android Studio and walked through that video’s flows. The screens in the videos come from that build, not from old design files. If the app had changed, the script changed with it, and the team reviewed it again.',
        ],
      },
      {
        type: 'gallery',
        layout: 'pair',
        images: [
          { src: appLog, alt: 'The Log a meal sheet in the real app: Scan food, Search foods, Describe it and Log again' },
          { src: videoLog, alt: 'The same Log a meal sheet in the video, with the headline “Tap +” and a “4 ways to log” callout' },
        ],
        caption: 'Left: the current app, running on an Android phone. Right: the same sheet in the finished video.',
      },
    ],
    [
      {
        type: 'section',
        kicker: '03 · Animation',
        title: 'Script the setup, hand-tune the motion',
        body: [
          'Every scene is animated in Figma. I wrote the motion rules once, like one idea per beat and phones settling a second before each cut. Then I used Claude Code as a helper to set up the repetitive parts through the Figma API, like placing phones, camera moves and taps. From there I adjusted timing and easing by hand, scene by scene, until it felt right.',
        ],
      },
      {
        type: 'gallery',
        layout: 'grid',
        images: [
          { src: frameAlex, alt: 'Alex holding a phone, surrounded by food icons, next to the headline “Logging is quick.”' },
          { src: frameSearch, alt: 'The Search foods screen with the headline “Search foods”' },
          { src: frameDescribe, alt: 'Alex saying “A turkey sandwich and a brewed iced tea” while the app listens, with the headline “Describe it”' },
          { src: frameFound, alt: 'A meal card for oatmeal with callouts for Add more and Log, and the headline “Found it?”' },
        ],
        caption: 'Frames from Logging food. The setup is scripted, the timing and easing are tuned by hand.',
      },
    ],
    [
      {
        type: 'section',
        kicker: '04 · Review',
        title: 'Check it like a contact sheet',
        body: [
          'Rendering a whole video to check one change is slow. So I export quick low-res frames and lay them out as a contact sheet. A missing icon or an old screen jumps out in seconds, and the fix goes back into Figma, not the video file.',
        ],
      },
      {
        type: 'strip',
        image: { src: contactSheet, alt: 'A contact sheet of six frames from the Lessons and weight video, each labeled with its time' },
        caption: 'A contact sheet: frames from one scene, side by side, each labeled with its time.',
      },
    ],
    [
      {
        type: 'section',
        kicker: '05 · Voice & sound',
        title: 'Move the picture, not the voice',
        body: [
          'The voiceover is AI (ElevenLabs), one natural read per line. I set up a finishing pipeline that places each line on its caption, sets the voice level, ducks the music and checks loudness for YouTube. If a line didn’t fit, I moved the picture. Chopping up the voice to fit always sounded fake.',
        ],
      },
      {
        type: 'steps',
        steps: ['Scenes', 'Voice on captions', 'Voice level', 'Music', 'Mix', 'Loudness check', 'Captions file'],
        caption: 'The finishing steps, the same for all seven videos.',
      },
    ],
    [
      {
        type: 'section',
        kicker: '06 · Who did what',
        title: 'An honest split',
        body: ['The tools took a lot of busywork off my plate. They didn’t make the calls. Here’s how the work actually split up.'],
      },
      {
        type: 'split',
        cards: [
          { title: 'Me', body: 'The workflow itself, brand calls, scripts, storyboards, motion rules, hand-tuned timing, and every review and final call.' },
          { title: 'Tools', body: 'Claude Code as a helper for Figma setup and audio scripts. ElevenLabs for the voice. Android Studio to run the current app.' },
          { title: 'Team and assets', body: 'The team reviewed and signed off on every script. Alex is from Open Peeps, and the music is licensed stock.' },
        ],
      },
    ],
    [
      {
        type: 'section',
        kicker: '07 · Results',
        title: 'What shipped',
        body: [
          'All seven videos are live on YouTube, and the workflow behind them is built to be reused. When the app gets a new build, I install it on the phone and check the app’s code for what changed, update the affected screens in the library once, and every video that uses them picks up the change. Then the same finishing pipeline runs again.',
          'So the next video, or the next app update, starts halfway done.',
        ],
      },
      { type: 'series' },
    ],
    [
      {
        type: 'section',
        kicker: '08 · Reflection',
        title: 'What I learned',
        body: [
          'AI didn’t make these videos good. The decisions did. What the tools changed is how many decisions I could make in one week, and how much of my time went to the parts people actually see.',
        ],
      },
    ],
  ],
};
