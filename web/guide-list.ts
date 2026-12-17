/** The guide pages of the website: one per group of things people search for. Shared by the build and the app. */
export interface GuideMeta {
  slug: string;
  /** short name used in lists and links */
  title: string;
  blurb: string;
}

export const GUIDES: GuideMeta[] = [
  { slug: 'bilateral-stimulation', title: 'Bilateral stimulation', blurb: 'What it is, the three kinds, and how to try it free.' },
  { slug: 'bilateral-stimulation-music', title: 'Bilateral stimulation music and sounds', blurb: 'Left-right audio for calming, and why you need headphones.' },
  { slug: 'butterfly-hug', title: 'The butterfly hug', blurb: 'Step-by-step instructions and a free paced exercise.' },
  { slug: 'emdr-tapping', title: 'EMDR tapping', blurb: 'How tapping works in EMDR, and how it differs from EFT.' },
  { slug: 'what-is-emdr', title: 'What is EMDR?', blurb: 'The therapy explained in plain language.' },
  { slug: 'emdr-for-anxiety', title: 'EMDR for anxiety', blurb: 'What the research says, and what you can do yourself.' },
  { slug: 'free-online-emdr-tool', title: 'Free online EMDR tool', blurb: 'A free tool for the calming side of EMDR, with no sign-up.' },
  { slug: 'emdr-light-bar', title: 'Online EMDR light bar', blurb: 'A free on-screen alternative to a light bar.' },
  { slug: 'self-emdr-at-home', title: 'Can you do EMDR on yourself?', blurb: 'What is safe to do at home, and what is not.' },
];
