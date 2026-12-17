/**
 * Content of the website's guide pages. Plain, sourced, and honest about what is and is not known.
 * Health content: every claim here should be traceable to a source listed in SOURCES. No promises of cure.
 * Body strings are trusted HTML written in this file.
 */

export interface GuidePage {
  /** <title>, about 60 characters */
  metaTitle: string;
  /** meta description, about 155 characters */
  description: string;
  h1: string;
  lead: string;
  /** where the main button goes: an exercise id, or 'free' for free practice */
  start: string;
  startLabel: string;
  sections: { h: string; html: string }[];
  faq: { q: string; a: string }[];
  sources: (keyof typeof SOURCES)[];
}

export const SOURCES = {
  yunitri:
    'Yunitri N. et al. (2020). The effectiveness of EMDR toward anxiety disorder: a meta-analysis of randomized controlled trials. Journal of Psychiatric Research, 123.',
  umbrella:
    'Antuña-Camblor C. et al. (2026). Efficacy of EMDR for anxiety: an umbrella review and meta-meta-analysis. Journal of Anxiety Disorders, 124.',
  waterman:
    'Waterman L., Cooper M. (2020). Self-administered EMDR therapy: potential solution or unregulated recipe for disaster? BJPsych Open, 6(6).',
  dejongh:
    'de Jongh A. et al. (2013). The impact of eye movements and tones on disturbing memories involving PTSD and other mental disorders. Journal of Behavior Therapy and Experimental Psychiatry, 44(4).',
  hornsveld:
    'Hornsveld H. et al. (2011). Evaluating the effect of eye movements on positive memories such as those used in resource development and installation. Journal of EMDR Practice and Research, 5(4).',
  jarero: 'Jarero I., Artigas L. The EMDR therapy butterfly hug method for self-administered bilateral stimulation.',
  shapiro: 'Shapiro F. (2018). Eye Movement Desensitization and Reprocessing (EMDR) therapy: basic principles, protocols and procedures (3rd ed.). Guilford Press.',
  who: 'World Health Organization. Guidelines for the management of conditions specifically related to stress.',
  balban: 'Balban M. et al. (2023). Brief structured respiration practices enhance mood and reduce physiological arousal. Cell Reports Medicine, 4(1).',
} as const;

const STOP_RULE =
  '<p><strong>One rule:</strong> pair the stimulation only with something calm or neutral. If anything upsetting comes up, stop, open your eyes and look around the room. Working through distressing memories belongs with a trained therapist.</p>';

export const GUIDE_PAGES: Record<string, GuidePage> = {
  'bilateral-stimulation': {
    metaTitle: 'Bilateral stimulation: what it is and how to try it free',
    description:
      'Bilateral stimulation is a slow left-right rhythm of eye movements, sounds or taps, used in EMDR therapy. Learn the three kinds and try it free in your browser.',
    h1: 'Bilateral stimulation: what it is and how to try it',
    lead: 'Bilateral stimulation is a steady rhythm that alternates between the left and right sides of the body: your eyes following a moving dot, a tone that switches between your ears, or taps on each side in turn.',
    start: 'free',
    startLabel: 'Try bilateral stimulation free',
    sections: [
      {
        h: 'The three kinds',
        html: `<ul>
<li><strong>Visual.</strong> Your eyes follow something that moves from side to side while your head stays still. Therapists use a hand, a light bar or a dot on a screen.</li>
<li><strong>Auditory.</strong> A tone plays in one ear, then the other. This only works with headphones, because speakers mix the two sides together.</li>
<li><strong>Tactile.</strong> Alternating taps on your knees, shoulders or upper chest, by hand or with small buzzers held in each palm.</li>
</ul>
<p>Calmtide offers all three: a moving dot, stereo tones, and a paced guide for tapping. You can combine them.</p>`,
      },
      {
        h: 'Where it comes from',
        html: `<p>Bilateral stimulation is best known from EMDR therapy, where a client holds a distressing memory in mind while following fast left-right movements. A leading explanation is that the rhythm takes up working memory, so the memory is recalled less vividly and with less emotion.</p>
<p>Therapists also use a slower, gentler form before any memory work, paired with calming imagery, to help clients steady themselves. That slow form is what Calmtide offers.</p>`,
      },
      {
        h: 'Slow or fast?',
        html: `<p>For calming, clinical practice uses <strong>slow, short sets</strong>: roughly one full pass every two seconds, for four to twelve passes, followed by a breath and a check-in. The fast, long sets used to reprocess memories are a different thing and are meant for therapy sessions.</p>
<p>Calmtide's free practice starts at one pass every two seconds, eight passes a set, and limits self-guided speed on purpose.</p>`,
      },
      {
        h: 'Does it work?',
        html: `<p>EMDR therapy as a whole is well supported for post-traumatic stress and has moderate evidence for anxiety. The slow, calming use on its own has been studied much less. It is standard practice among EMDR therapists, but it rests on clinical experience more than on trials, and at least one laboratory study questioned how much the stimulation adds to calming imagery.</p>
<p>A fair summary: many people find it settling, and it is low-risk when paired with something pleasant. Treat it as one tool among several, alongside slow breathing and grounding.</p>`,
      },
      { h: 'How to try it safely', html: STOP_RULE + '<p>Sit an arm’s length from the screen, keep your head still, and stop if your eyes feel strained. If you have epilepsy or get migraines from moving light, use sound or tapping instead and check with your doctor.</p>' },
    ],
    faq: [
      { q: 'Is bilateral stimulation the same as EMDR?', a: 'No. Bilateral stimulation is one ingredient of EMDR. EMDR is a full eight-phase therapy delivered by a trained clinician.' },
      { q: 'How long should a set last?', a: 'For calming, about 8 to 20 seconds: four to twelve slow passes, then pause, breathe and notice how you feel before the next set.' },
      { q: 'Can I do bilateral stimulation on my own?', a: 'The slow, calming form paired with pleasant imagery is commonly taught for home use. Do not use it alone to work through traumatic memories.' },
      { q: 'Is Calmtide really free?', a: 'Yes. There is no subscription, account or advert, and nothing is locked behind a payment.' },
    ],
    sources: ['shapiro', 'dejongh', 'hornsveld', 'yunitri'],
  },

  'bilateral-stimulation-music': {
    metaTitle: 'Bilateral stimulation music and sounds, free in your browser',
    description:
      'Bilateral stimulation audio moves a sound between your left and right ears. Learn how it works, why headphones matter, and play free left-right tones online.',
    h1: 'Bilateral stimulation music and sounds',
    lead: 'Bilateral audio is sound that alternates between your left and right ears in a slow, steady rhythm. People use it to settle before sleep, during stress, or alongside calming imagery.',
    start: 'free',
    startLabel: 'Play left-right tones free',
    sections: [
      {
        h: 'What it is',
        html: `<p>Most “bilateral music” is ordinary relaxing music with its volume panned from one ear to the other. The alternation is what makes it bilateral; the melody is there to make it pleasant.</p>
<p>Calmtide takes the simpler route. It plays soft tones that alternate left and right, or one tone that glides between your ears, with an optional background of slow waves. It is not a music library, and the sound is generated on your device, so it works offline.</p>`,
      },
      {
        h: 'You need headphones',
        html: `<p>Through a phone or laptop speaker, the left and right channels blend before they reach your ears, and the effect is lost. Use headphones or earbuds, and check they are the right way round.</p>`,
      },
      {
        h: 'How to use it',
        html: `<ol>
<li>Put on headphones and set a low, comfortable volume.</li>
<li>Choose a tone you like. Calmtide has a soft hum, a chime, a water drop and a wood tap.</li>
<li>Bring to mind something calm: a place, a person, or simply your breath.</li>
<li>Listen for a short set, then pause, breathe and notice how you feel.</li>
</ol>
<p>You can close your eyes and switch the moving dot off, or follow the dot at the same time.</p>` + STOP_RULE,
      },
      {
        h: 'What the research says',
        html: `<p>In a 2013 study of 64 patients, alternating tones reduced the emotional charge of difficult memories more than recalling them alone, though less than eye movements did. Most participants still preferred the tones. That study was about therapy, not relaxation.</p>
<p>For winding down, there is little direct research on bilateral audio. Slow breathing has better evidence, which is why Calmtide's breathing exercises can play alongside.</p>`,
      },
    ],
    faq: [
      { q: 'Does bilateral music work without headphones?', a: 'Not properly. Speakers mix the two channels, so the sound no longer alternates between your ears.' },
      { q: 'Is bilateral music safe to fall asleep to?', a: 'Gentle left-right audio at low volume is generally harmless. Keep the volume low, and stop if it leaves you unsettled.' },
      { q: 'Is this the same as binaural beats?', a: 'No. Binaural beats play two slightly different pitches at once. Bilateral audio plays one sound that moves from side to side.' },
    ],
    sources: ['dejongh', 'balban'],
  },

  'butterfly-hug': {
    metaTitle: 'Butterfly hug: how to do it, step by step (free guide)',
    description:
      'The butterfly hug is a self-soothing technique from EMDR: cross your arms and tap your shoulders slowly, left and right. Steps, tips and a free paced exercise.',
    h1: 'The butterfly hug: how to do it',
    lead: 'The butterfly hug is a way to give yourself slow, alternating taps. It takes a minute to learn, needs no equipment, and can be done almost anywhere.',
    start: 'butterfly-hug',
    startLabel: 'Start the paced butterfly hug',
    sections: [
      {
        h: 'Steps',
        html: `<ol>
<li><strong>Cross your arms over your chest</strong> so each hand rests just below the opposite collarbone. You can hook your thumbs together to make a butterfly shape.</li>
<li><strong>Tap alternately</strong>: left hand, right hand, left, right. Slowly, like wings, about one tap a second.</li>
<li><strong>Breathe gently into your belly.</strong> Close your eyes or let them rest half-open.</li>
<li><strong>Let thoughts and feelings pass</strong> like clouds. There is nothing to change or judge.</li>
<li><strong>After about eight slow pairs of taps, rest your hands.</strong> Take one slow breath and notice how you feel. Repeat a few times.</li>
</ol>`,
      },
      {
        h: 'A pacer helps',
        html: `<p>The hardest part is keeping the taps slow when you feel tense. Calmtide's butterfly hug exercise shows two wings that pulse in turn and plays a soft left-right tone, so you can tap along with your eyes closed. It runs four short sets with a pause between them, and it is free.</p>`,
      },
      {
        h: 'Where it comes from',
        html: `<p>The butterfly hug was developed by Lucina Artigas and Ignacio Jarero in the late 1990s, while working with survivors of Hurricane Pauline in Acapulco, Mexico. It has since been used widely in group work after disasters, and EMDR therapists teach it to clients for use between sessions.</p>`,
      },
      {
        h: 'What to expect',
        html: `<p>Many people notice their breathing slow and their shoulders drop within a few sets. The evidence for it comes mostly from field reports and clinical use; there are few controlled trials of the technique on its own.</p>` + STOP_RULE,
      },
    ],
    faq: [
      { q: 'How fast should I tap?', a: 'Slowly: about one tap a second, alternating sides. If you notice yourself speeding up, pause and breathe out before continuing.' },
      { q: 'How long should I do the butterfly hug?', a: 'A few short sets of about eight pairs of taps, with a breath in between. Two or three minutes in total is plenty.' },
      { q: 'Can children do the butterfly hug?', a: 'Yes, it was first used with children, and it is often taught as “giving yourself a hug”. An adult should stay with a child who is distressed.' },
    ],
    sources: ['jarero', 'shapiro'],
  },

  'emdr-tapping': {
    metaTitle: 'EMDR tapping: how it works and how to try it safely',
    description:
      'EMDR tapping uses slow alternating taps on the left and right of the body. How it works, how it differs from EFT tapping, and a free guided tapping exercise.',
    h1: 'EMDR tapping: how it works',
    lead: 'In EMDR, tapping means slow, alternating touches on the left and right sides of the body. It is the tactile form of bilateral stimulation, used instead of, or together with, eye movements.',
    start: 'butterfly-hug',
    startLabel: 'Start a guided tapping exercise',
    sections: [
      {
        h: 'Ways to tap',
        html: `<ul>
<li><strong>Butterfly hug.</strong> Arms crossed over the chest, hands tapping just below the collarbones in turn.</li>
<li><strong>Knee taps.</strong> Hands resting on your thighs, tapping left and right. Easy to do unnoticed in a meeting or on a bus.</li>
<li><strong>Buzzers.</strong> Therapists sometimes use small vibrating paddles held in each hand. A game controller can do something similar, and Calmtide supports one.</li>
</ul>`,
      },
      {
        h: 'It is not the same as EFT tapping',
        html: `<p>The two are often confused. <strong>EFT</strong> (Emotional Freedom Techniques) involves tapping a sequence of points on the face and body while repeating phrases. <strong>EMDR tapping</strong> has no special points and no phrases: what matters is the slow left-right alternation.</p>`,
      },
      {
        h: 'How to try it',
        html: `<ol>
<li>Sit comfortably with both feet on the floor.</li>
<li>Think of something calm, or simply follow your breath.</li>
<li>Tap left, right, left, right, about one tap a second, for about eight pairs.</li>
<li>Stop, take a slow breath, and notice how your body feels.</li>
<li>Repeat for a few sets.</li>
</ol>` + STOP_RULE,
      },
      {
        h: 'Why some people prefer it',
        html: `<p>Tapping needs no screen and can be done with your eyes closed, which suits people who find eye movements tiring or who get headaches from following a moving light. In therapy the choice between eyes, sounds and taps is usually made on comfort.</p>`,
      },
    ],
    faq: [
      { q: 'Where do you tap for EMDR?', a: 'Anywhere that gives a clear left and right: the upper chest in a butterfly hug, the knees or thighs, or the shoulders. There are no special points.' },
      { q: 'How fast should EMDR tapping be?', a: 'For calming, about one tap a second. The faster tapping used to process memories is for sessions with a therapist.' },
      { q: 'Can I use EMDR tapping for anxiety?', a: 'Slow tapping paired with calm imagery or breathing is a common self-soothing skill. It is not a treatment for an anxiety disorder; see a professional if anxiety keeps returning.' },
    ],
    sources: ['jarero', 'shapiro', 'dejongh'],
  },

  'what-is-emdr': {
    metaTitle: 'What is EMDR? A plain-language explanation',
    description:
      'EMDR is a structured therapy that uses left-right stimulation while recalling difficult memories. What happens in a session, who it helps, and the evidence.',
    h1: 'What is EMDR?',
    lead: 'EMDR stands for Eye Movement Desensitization and Reprocessing. It is a structured psychotherapy, developed by Francine Shapiro in the late 1980s, that helps people process distressing memories so they lose their emotional charge.',
    start: 'calm-place',
    startLabel: 'Try a calming EMDR exercise free',
    sections: [
      {
        h: 'What happens in EMDR',
        html: `<p>EMDR follows eight phases. In plain terms:</p>
<ol>
<li><strong>History.</strong> The therapist learns what you are struggling with and what you want to change.</li>
<li><strong>Preparation.</strong> You learn ways to steady yourself, such as a calm place image or the butterfly hug.</li>
<li><strong>Assessment.</strong> You pick a target memory and rate how disturbing it feels.</li>
<li><strong>Desensitization.</strong> You hold the memory in mind while following left-right eye movements, tones or taps, in sets, reporting what comes up.</li>
<li><strong>Installation.</strong> A more helpful belief about yourself is strengthened.</li>
<li><strong>Body scan.</strong> You check for tension left in the body.</li>
<li><strong>Closure.</strong> The session ends with you feeling steady.</li>
<li><strong>Re-evaluation.</strong> Next time, you review how things have settled.</li>
</ol>`,
      },
      {
        h: 'Who it helps',
        html: `<p>EMDR is recommended for post-traumatic stress by bodies including the World Health Organization, with different strengths of recommendation from different organisations. Research on anxiety, panic and phobias is promising but less certain: it shows moderate benefits, mostly compared with no treatment.</p>`,
      },
      {
        h: 'Why the eye movements?',
        html: `<p>Nobody is completely sure. A well-supported idea is that following the movement takes up working memory, so the memory you are holding becomes less vivid and less upsetting each time it is recalled. Tones and taps are used the same way.</p>`,
      },
      {
        h: 'Can I do it myself?',
        html: `<p>The memory-processing part should be done with a trained EMDR therapist. The preparation skills are different: they are taught precisely so that people can use them on their own. Calmtide offers those skills free, and never asks you to bring up a distressing memory.</p>`,
      },
    ],
    faq: [
      { q: 'How long does EMDR therapy take?', a: 'It varies. A single clear-cut memory can take a few sessions; long-standing or repeated trauma usually takes longer. Your therapist can give a realistic estimate.' },
      { q: 'Is EMDR hypnosis?', a: 'No. You stay awake, aware and in control throughout, and can stop at any moment.' },
      { q: 'How do I find an EMDR therapist?', a: 'Professional associations keep directories: EMDRIA in the United States and EMDR Europe for European countries. Your doctor can also refer you.' },
    ],
    sources: ['shapiro', 'who', 'yunitri'],
  },

  'emdr-for-anxiety': {
    metaTitle: 'EMDR for anxiety: what the research says',
    description:
      'Does EMDR help anxiety? What clinical trials show for anxiety, panic and phobias, where the evidence is thin, and calming exercises you can try free today.',
    h1: 'EMDR for anxiety: what the research says',
    lead: 'EMDR was designed for trauma, but it is increasingly used for anxiety. The research is encouraging and also has clear limits.',
    start: 'calm-place',
    startLabel: 'Try a calming exercise free',
    sections: [
      {
        h: 'What the trials show',
        html: `<p>A 2020 meta-analysis pooled 17 randomised trials with 647 participants. EMDR therapy was linked to moderate reductions in anxiety, panic and phobia symptoms.</p>
<p>A 2026 review of reviews reached a more cautious conclusion: EMDR lowers anxiety on average, but its advantage over other active treatments is small, and most of the underlying studies are of low quality.</p>`,
      },
      {
        h: 'What that means for you',
        html: `<ul>
<li>EMDR is a reasonable option for anxiety, especially when the anxiety is tied to specific upsetting experiences.</li>
<li>Cognitive behavioural therapy has a larger evidence base for anxiety disorders and is the usual first recommendation.</li>
<li>All of this research is about therapy delivered by a clinician. None of it tested an app.</li>
</ul>`,
      },
      {
        h: 'What you can do yourself',
        html: `<p>The calming skills that EMDR therapists teach before any memory work are meant for home use, and they are low-risk:</p>
<ul>
<li><strong>Calm place.</strong> A detailed image of somewhere you feel at ease, strengthened with slow left-right stimulation.</li>
<li><strong>Butterfly hug.</strong> Slow alternating taps on your upper chest.</li>
<li><strong>Slow breathing.</strong> The best-evidenced self-help step. In a 2023 trial, five minutes a day of long-exhale breathing improved mood, with anxiety falling too.</li>
<li><strong>Grounding.</strong> Naming what you can see, feel and hear to come back to the present.</li>
</ul>
<p>Calmtide offers all of these free, with a check-in before and after so you can see what helps you.</p>` + STOP_RULE,
      },
      {
        h: 'When to get help',
        html: `<p>If anxiety keeps returning, stops you doing ordinary things, or comes with panic attacks, see a doctor or a licensed mental-health professional. If you are in danger or thinking about ending your life, call your local emergency number now.</p>`,
      },
    ],
    faq: [
      { q: 'How many EMDR sessions does anxiety need?', a: 'It depends on the person and the cause. Trials of EMDR for anxiety have typically used a handful to a dozen sessions.' },
      { q: 'Is EMDR better than CBT for anxiety?', a: 'Current evidence does not show that. CBT has more and stronger studies for anxiety disorders; EMDR is a reasonable alternative, particularly where upsetting memories are involved.' },
      { q: 'Can an app treat my anxiety?', a: 'No app has been shown to treat an anxiety disorder the way therapy can. Calming tools can help you manage difficult moments, alongside professional care if you need it.' },
    ],
    sources: ['yunitri', 'umbrella', 'balban'],
  },

  'free-online-emdr-tool': {
    metaTitle: 'Free online EMDR tool: no sign-up, works on any device',
    description:
      'A free online tool for the calming side of EMDR: a moving dot, stereo tones and guided tapping. No subscription, no account. Works on phone and computer, offline.',
    h1: 'A free online EMDR tool',
    lead: 'Calmtide is a free tool for EMDR-style bilateral stimulation that runs in your browser. There is no subscription, no account and no advert, and it works on a phone or a computer.',
    start: 'free',
    startLabel: 'Open the free tool',
    sections: [
      {
        h: 'What it does',
        html: `<ul>
<li><strong>A moving dot</strong> to follow with your eyes, with six paths, adjustable speed, size and colour.</li>
<li><strong>Left-right tones</strong> through headphones, in four sounds, with an optional background of slow waves.</li>
<li><strong>A tapping pacer</strong> for the butterfly hug, and pulses through a game controller if you have one.</li>
<li><strong>Sets and rests</strong> counted for you, with a pause to breathe and check in.</li>
<li><strong>Guided exercises:</strong> calm place, container, light stream, inner strength, four elements.</li>
<li><strong>Breathing and grounding</strong> for the moments when anxiety spikes.</li>
</ul>`,
      },
      {
        h: 'For therapists and their clients',
        html: `<p>A separate “With my therapist” screen offers the faster speeds and longer sets used for reprocessing, with a log for distress and belief ratings between sets. It works over a video call: the client opens Calmtide and shares their screen, or simply follows the therapist's instructions. No licence or permission is needed to use it in practice.</p>`,
      },
      {
        h: 'Free, and private',
        html: `<p>Everything you enter stays in your own browser. There are no accounts, analytics or tracking, and the site makes no further requests once it has loaded. After the first visit it works with no internet connection, and you can add it to your phone's home screen.</p>`,
      },
      {
        h: 'What it is not',
        html: `<p>Calmtide is a self-care tool, not EMDR therapy. On your own, it offers slow, short sets paired with calming material, and it never asks you to bring up a distressing memory. Working through trauma should be done with a trained EMDR therapist.</p>` + STOP_RULE,
      },
    ],
    faq: [
      { q: 'Is it really free?', a: 'Yes. No subscription, no trial that runs out, no account, no adverts, and nothing locked behind a payment.' },
      { q: 'Does it work on a phone?', a: 'Yes. Hold the phone sideways for a wider sweep and tap the full-screen button. It also installs to your home screen.' },
      { q: 'Can therapists use it with clients?', a: 'Yes, freely, in person or online. The therapist screen has reprocessing speeds and a simple ratings log.' },
      { q: 'Do I need to install anything?', a: 'No. It runs in the browser. A desktop version is also available from the project’s source page.' },
    ],
    sources: ['shapiro', 'waterman', 'dejongh'],
  },

  'emdr-light-bar': {
    metaTitle: 'Online EMDR light bar: a free on-screen alternative',
    description:
      'An EMDR light bar moves a light from side to side for the eyes to follow. Use a free on-screen version with adjustable speed, path and colour. No purchase needed.',
    h1: 'A free online EMDR light bar',
    lead: 'An EMDR light bar is a strip of lights that moves a point of light from left to right for the eyes to follow. A screen can do the same job, and Calmtide provides one free.',
    start: 'free',
    startLabel: 'Open the free light bar',
    sections: [
      {
        h: 'What a light bar is for',
        html: `<p>In EMDR therapy the client follows a moving target with their eyes while the head stays still. Therapists traditionally moved two fingers back and forth; light bars were made to do it more evenly and with less strain on the therapist's arm. Physical light bars cost from tens to hundreds of dollars.</p>`,
      },
      {
        h: 'The on-screen version',
        html: `<ul>
<li><strong>Speed</strong> from very slow up to the faster pace used in therapy sessions.</li>
<li><strong>Paths:</strong> side to side, arc, two diagonals, figure eight, and up and down.</li>
<li><strong>Look:</strong> a glowing orb, a plain dot or a ring, in several colours and sizes, on a dark background.</li>
<li><strong>Smooth motion</strong> that slows at the edges like a hand does, or an even speed if you prefer.</li>
<li><strong>Full screen</strong>, so the dot can travel the whole width.</li>
<li><strong>Sets counted automatically</strong>, with optional left-right tones in time with the dot.</li>
</ul>`,
      },
      {
        h: 'Getting a good sweep',
        html: `<ul>
<li>Use the widest screen you have. A laptop or monitor beats a phone; a phone works best held sideways.</li>
<li>Sit about an arm's length away, with the screen at eye level.</li>
<li>Keep your head still and let only your eyes move.</li>
<li>Dim the room a little so the dot stands out, and blink normally.</li>
</ul>`,
      },
      {
        h: 'Safety',
        html: `<p>The dot moves smoothly and never flashes. Even so, if you have epilepsy, a history of seizures, or get migraines or dizziness from moving light, use the sound or tapping options instead and check with your doctor.</p>` + STOP_RULE,
      },
    ],
    faq: [
      { q: 'Is a screen as good as a physical light bar?', a: 'For following a moving target, a wide screen works well. A physical bar is wider than most screens, which matters most to therapists who use it all day.' },
      { q: 'What speed should the light move?', a: 'For calming, about one full pass every two seconds. Therapists use faster speeds during memory processing, adjusted to the client.' },
      { q: 'Can I use it in remote EMDR sessions?', a: 'Yes. The client opens Calmtide on their own device, so the motion stays smooth, and the therapist directs when to start and stop each set.' },
    ],
    sources: ['shapiro', 'dejongh'],
  },

  'self-emdr-at-home': {
    metaTitle: 'Can you do EMDR on yourself at home? An honest answer',
    description:
      'Self-administered EMDR is barely researched and not advised for trauma. Learn what is safe to do at home, what is not, and try the calming exercises free.',
    h1: 'Can you do EMDR on yourself?',
    lead: 'Partly. The calming skills from EMDR are safe and useful to practise alone. Processing traumatic memories on your own is a different matter, and it is not advised.',
    start: 'calm-place',
    startLabel: 'Start with a safe exercise, free',
    sections: [
      {
        h: 'What the research says',
        html: `<p>Very little. A 2020 review in BJPsych Open found only one small study of self-administered EMDR and concluded that its risks and benefits are unknown. The evidence that EMDR works comes from therapy delivered by trained clinicians.</p>`,
      },
      {
        h: 'Why therapists advise against doing it alone',
        html: `<ul>
<li><strong>It can stir things up and leave them unfinished.</strong> A session with a therapist ends with steps to settle you. Alone, there is nobody to do that.</li>
<li><strong>Dissociation is easy to miss.</strong> Feeling far away, numb or unreal during processing is a sign to stop, and it is hard to notice in yourself.</li>
<li><strong>The structure matters.</strong> EMDR is eight phases, not only eye movements. Skipping the preparation and closing phases removes the parts that make it safe.</li>
</ul>`,
      },
      {
        h: 'What is safe to do at home',
        html: `<p>The preparation skills are taught so that clients can use them between sessions:</p>
<ul>
<li>A <strong>calm place</strong> image, strengthened with slow left-right stimulation.</li>
<li>The <strong>butterfly hug</strong>.</li>
<li>A <strong>container</strong> image for setting worries aside.</li>
<li><strong>Slow breathing</strong> and <strong>grounding</strong>.</li>
</ul>
<p>Calmtide offers these free. It keeps self-guided stimulation slow and short, pairs it only with calm material, and has a Stop &amp; ground button on every screen.</p>` + STOP_RULE,
      },
      {
        h: 'If you cannot afford therapy',
        html: `<p>Cost is a real barrier, and it is the reason this tool is free. Some routes to lower-cost help: your doctor or local public health service, community mental health centres, university training clinics where supervised trainees see clients at reduced fees, and charities for specific groups such as veterans or survivors of violence. Many crisis lines are free; search <strong>findahelpline.com</strong> for one in your country.</p>`,
      },
    ],
    faq: [
      { q: 'Is self-EMDR dangerous?', a: 'For everyday stress paired with calm imagery, the risk is low. For traumatic memories it can bring up strong emotion with no one to help you settle, which is why professional bodies advise against it.' },
      { q: 'What should I do if I get overwhelmed?', a: 'Stop at once. Open your eyes, press your feet into the floor, name five things you can see, and breathe out slowly. If you stay distressed, contact someone you trust or a crisis line.' },
      { q: 'Are EMDR apps a replacement for therapy?', a: 'No. They can provide the left-right stimulation and calming exercises, but not the assessment, guidance and safety that a therapist provides.' },
    ],
    sources: ['waterman', 'shapiro', 'yunitri'],
  },
};
