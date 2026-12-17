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
  fincham:
    'Fincham G. et al. (2023). Effect of breathwork on stress and mental health: a meta-analysis of randomised-controlled trials. Scientific Reports, 13.',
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

  'box-breathing': {
    metaTitle: 'Box breathing: how to do it, with a free guided timer',
    description:
      'Box breathing is four equal counts: in, hold, out, hold. Learn the steps, what the research says, and follow a free on-screen pacer with no sign-up.',
    h1: 'Box breathing: how to do it',
    lead: 'Box breathing is a simple pattern of four equal parts: breathe in, hold, breathe out, hold. It gives a busy mind one steady thing to follow.',
    start: 'breath-box',
    startLabel: 'Start the box breathing pacer',
    sections: [
      {
        h: 'Steps',
        html: `<ol>
<li><strong>Breathe in</strong> through your nose for a count of four.</li>
<li><strong>Hold</strong> gently for four. No straining.</li>
<li><strong>Breathe out</strong> slowly for four.</li>
<li><strong>Rest</strong> with your lungs empty for four.</li>
<li>Repeat for two to four minutes.</li>
</ol>
<p>Picture tracing the four sides of a square, one side for each part. That is where the name comes from.</p>`,
      },
      {
        h: 'Follow a pacer instead of counting',
        html: `<p>Counting in your head is one more thing to think about. Calmtide shows a circle that grows as you breathe in, stays still while you hold, and shrinks as you breathe out, with the seconds counted for you. A soft tone marks each change, so it works with your eyes closed. It is free and needs no account.</p>`,
      },
      {
        h: 'What the research says',
        html: `<p>Slow, paced breathing has reasonable evidence. A 2023 meta-analysis of randomised trials found that breathing practices lower stress and, more modestly, anxiety. In a 2023 Stanford trial, five minutes a day of box breathing improved mood over a month, though a long-exhale pattern called cyclic sighing did slightly better.</p>
<p>The fair summary: box breathing is a sound, low-risk way to steady yourself. It is not a treatment for an anxiety disorder.</p>`,
      },
      {
        h: 'If the holds feel uncomfortable',
        html: `<ul>
<li>Shorten every part to a count of three.</li>
<li>Skip the holds and simply breathe in for four and out for six.</li>
<li>If you feel dizzy or tingly, stop and breathe normally.</li>
<li>If you are pregnant or have a heart or lung condition, check with your doctor before practising breath-holds.</li>
</ul>`,
      },
      {
        h: 'When to use it',
        html: `<p>Before something demanding: an exam, an interview, a hard conversation. It is also useful when your thoughts are racing and you need a single, simple task to hold on to. For a spike of panic, a long exhale usually works faster.</p>`,
      },
    ],
    faq: [
      { q: 'How long should I do box breathing?', a: 'Two to four minutes is enough to notice a difference. Five minutes a day builds the habit.' },
      { q: 'Is box breathing the same as 4-7-8 breathing?', a: 'No. Box breathing uses four equal counts. 4-7-8 breathing uses a longer hold and a much longer exhale.' },
      { q: 'Can box breathing stop a panic attack?', a: 'It can help you regain a sense of control. Many people find a long, slow exhale works faster in the first moments, then switch to box breathing.' },
    ],
    sources: ['balban', 'fincham'],
  },

  '5-4-3-2-1-grounding': {
    metaTitle: '5-4-3-2-1 grounding technique: steps and a free guide',
    description:
      'The 5-4-3-2-1 technique uses your five senses to bring you back to the present when anxiety or panic rises. Clear steps and a free guided version.',
    h1: 'The 5-4-3-2-1 grounding technique',
    lead: 'When anxiety pulls you into your head, your senses can bring you back to the room. The 5-4-3-2-1 technique gives you a simple order to follow.',
    start: 'grounding',
    startLabel: 'Start guided 5-4-3-2-1 grounding',
    sections: [
      {
        h: 'Steps',
        html: `<p>Go slowly. Say each thing out loud or in your head.</p>
<ol>
<li><strong>Five things you can see.</strong> Colours, shapes, light and shadow.</li>
<li><strong>Four things you can feel.</strong> Your feet in your shoes, the chair under you, the air on your skin.</li>
<li><strong>Three things you can hear.</strong> Near sounds and far ones.</li>
<li><strong>Two things you can smell.</strong> Or two smells you like, if nothing is in the air.</li>
<li><strong>One thing you can taste.</strong> Or take one slow sip of water.</li>
</ol>
<p>Finish with three slow breaths, letting each out-breath run long.</p>`,
      },
      {
        h: 'Why it helps',
        html: `<p>Anxiety and panic drag attention towards what might happen next. Naming what is in front of you gives your attention a different job, in the present, where things are usually more manageable than they feel. The counting adds just enough structure to follow when thinking is hard.</p>`,
      },
      {
        h: 'A guided version',
        html: `<p>Calmtide walks you through the five senses one at a time, with a circle to tap for each thing you notice, then paces three slow breaths. It also asks how you feel before and after, so you can see whether it helps you. It is free and works offline, which matters when you need it away from home.</p>`,
      },
      {
        h: 'How strong is the evidence?',
        html: `<p>Grounding is taught widely in trauma-informed care and in therapies such as DBT, and it carries very little risk. The 5-4-3-2-1 sequence itself has not been tested in its own clinical trials. Treat it as a useful skill for difficult moments, not as a treatment.</p>`,
      },
      {
        h: 'Tips',
        html: `<ul>
<li>Practise once or twice when you are calm, so it is familiar when you need it.</li>
<li>If a sense is hard to use, skip it. The order is a guide, not a rule.</li>
<li>Pressing your feet into the floor or holding something cold adds a strong physical anchor.</li>
<li>If you often feel unreal or far away, mention it to a doctor or therapist.</li>
</ul>`,
      },
    ],
    faq: [
      { q: 'What is the 5-4-3-2-1 rule for anxiety?', a: 'Name five things you can see, four you can feel, three you can hear, two you can smell and one you can taste, to bring your attention back to the present.' },
      { q: 'Does 5-4-3-2-1 grounding work for panic attacks?', a: 'Many people find it helps them ride out a panic attack. It has not been formally tested, and it works best alongside slow breathing.' },
      { q: 'Can children use it?', a: 'Yes. It works well as a game: “find five blue things”. An adult should stay with a child who is distressed.' },
    ],
    sources: ['fincham'],
  },

  'cyclic-sighing': {
    metaTitle: 'Cyclic sighing: the double-inhale breathing technique',
    description:
      'Cyclic sighing is two inhales through the nose and one long exhale through the mouth. How to do it, the Stanford study behind it, and a free guided pacer.',
    h1: 'Cyclic sighing: how to do it',
    lead: 'Cyclic sighing is a breathing pattern built on a natural sigh: two breaths in through the nose, then one long breath out through the mouth.',
    start: 'breath-sigh',
    startLabel: 'Start the cyclic sighing pacer',
    sections: [
      {
        h: 'Steps',
        html: `<ol>
<li><strong>Breathe in</strong> through your nose until your lungs feel comfortably full.</li>
<li><strong>Take a second, shorter sip of air</strong> through your nose to fill them completely.</li>
<li><strong>Breathe out slowly</strong> through your mouth, all the way, for roughly twice as long as the in-breaths.</li>
<li>Repeat for about five minutes.</li>
</ol>
<p>The long exhale is the part that slows you down. Keep it comfortable; there is no need to force the air out.</p>`,
      },
      {
        h: 'The study behind it',
        html: `<p>In a 2023 trial at Stanford, 111 volunteers practised one of three breathing exercises, or mindfulness meditation, for five minutes a day over a month. All groups felt better and less anxious. Cyclic sighing produced the largest improvement in mood, and the benefit grew the more days people practised. It also lowered resting breathing rate.</p>
<p>It is one study, of modest size, so it is encouraging and not the final word.</p>`,
      },
      {
        h: 'Follow a pacer',
        html: `<p>Getting the rhythm right is easier with something to follow. Calmtide shows a circle that fills, tops up, then slowly empties, with the seconds shown and a soft tone at each change. The exercise runs for five minutes and can be paused at any point. It is free, with no account.</p>`,
      },
      {
        h: 'When to use it',
        html: `<ul>
<li><strong>In the moment:</strong> one to three sighs can take the edge off a spike of stress.</li>
<li><strong>As a habit:</strong> five minutes a day is what the study tested.</li>
<li><strong>Before sleep:</strong> the long exhales are a gentle way to wind down.</li>
</ul>`,
      },
      {
        h: 'Take care',
        html: `<p>If you feel light-headed or tingly, stop and breathe normally for a while. This is slow breathing, not fast or forceful breathing. If you have a heart or lung condition, check with your doctor first.</p>`,
      },
    ],
    faq: [
      { q: 'How many cyclic sighs should I do?', a: 'For quick relief, one to three. As a daily practice, about five minutes.' },
      { q: 'Is cyclic sighing better than box breathing?', a: 'In one trial it improved mood slightly more. Both are reasonable; use whichever feels more comfortable.' },
      { q: 'Why two inhales?', a: 'The second, shorter inhale fully fills the lungs, which sets up a longer, more complete exhale.' },
    ],
    sources: ['balban', 'fincham'],
  },

  'calm-place-exercise': {
    metaTitle: 'Calm place exercise (safe place): a free guided version',
    description:
      'The calm place, or safe place, exercise builds a mental image you can return to when you feel anxious. Steps from EMDR practice, with a free guided version.',
    h1: 'The calm place exercise',
    lead: 'The calm place exercise, also called the safe place exercise, builds a detailed mental image of somewhere you feel at ease, so that you can return to it when you need to steady yourself.',
    start: 'calm-place',
    startLabel: 'Start the guided calm place exercise',
    sections: [
      {
        h: 'Steps',
        html: `<ol>
<li><strong>Choose a place</strong>, real or imagined, where you feel calm: a beach, a room, a forest path. Pick somewhere with no difficult memories attached.</li>
<li><strong>Fill in the detail.</strong> What do you see? What do you hear? What is the temperature, the light, the smell of the air?</li>
<li><strong>Notice your body.</strong> Where does the calm show up?</li>
<li><strong>Strengthen it</strong> with a few slow sets of left-right stimulation: following a slowly moving dot, or tapping your knees in turn.</li>
<li><strong>Choose a cue word</strong> that goes with the place, such as “still” or “home”.</li>
<li><strong>Practise recalling it</strong> with the word alone.</li>
</ol>`,
      },
      {
        h: 'Where it comes from',
        html: `<p>This is one of the first skills taught in EMDR therapy, in the preparation phase, before any work on difficult memories. Therapists teach it so that clients have a reliable way to settle themselves between sessions. You do not need to be in therapy to use it.</p>`,
      },
      {
        h: 'A guided version',
        html: `<p>Calmtide takes you through each step, with quiet pauses for the imagery and three short sets of a slow moving dot to help it settle. It remembers the name of your place and your cue word, and uses them in later exercises. It is free and private: what you type stays on your own device.</p>`,
      },
      {
        h: 'If it does not feel calm',
        html: `<p>Some people find that a “safe” place brings up mixed feelings, or that no place feels safe. That is common, and it is the reason many therapists now say “calm place”. Try a different image, an imagined place, or simply a pleasant activity. If nothing feels settling, use breathing or grounding instead, and consider talking it through with a therapist.</p>
<p><strong>One rule:</strong> if anything upsetting starts to come up, stop, open your eyes and look around the room.</p>`,
      },
      {
        h: 'Does the left-right part matter?',
        html: `<p>It is standard practice, but the evidence is mixed. At least one laboratory study questioned whether it adds much to the imagery. If you prefer, do the exercise with the imagery and slow breathing alone.</p>`,
      },
    ],
    faq: [
      { q: 'Is the calm place the same as the safe place exercise?', a: 'Yes. Many therapists prefer “calm place” because not everyone has a place that feels completely safe.' },
      { q: 'How often should I practise?', a: 'A few minutes a day for the first week makes it much easier to call up under stress.' },
      { q: 'Can I use a real place?', a: 'Yes, as long as it has no difficult memories attached. An imagined place works equally well.' },
    ],
    sources: ['shapiro', 'hornsveld'],
  },

  'container-exercise': {
    metaTitle: 'Container exercise: set worries aside (free guided version)',
    description:
      'The container exercise is a visualisation for setting intrusive worries aside until a better time. Steps from EMDR practice, and a free guided version.',
    h1: 'The container exercise',
    lead: 'The container exercise is a way to set worries and intrusive thoughts down for a while, so they stop interrupting your day or keeping you awake.',
    start: 'container',
    startLabel: 'Start the guided container exercise',
    sections: [
      {
        h: 'Steps',
        html: `<ol>
<li><strong>Imagine a container</strong> strong enough to hold whatever is bothering you: a vault, a chest, a shipping container, a jar with a tight lid.</li>
<li><strong>Make it secure.</strong> Decide what it is made of and how it locks. Only you can open it.</li>
<li><strong>Let things flow in.</strong> Without looking closely at any one of them, let the worries, images and to-do lists move inside, like smoke or sand or sheets of paper.</li>
<li><strong>Close and lock it.</strong></li>
<li><strong>Check the seal.</strong> If something leaks, strengthen it: thicker walls, another lock, or send it somewhere far away.</li>
<li><strong>Notice the space that is left</strong> in your mind and body.</li>
</ol>`,
      },
      {
        h: 'What it is for',
        html: `<p>The container is not about pushing things away for good. It is about choosing when to deal with them. People use it at bedtime, between therapy sessions, or before something that needs their full attention.</p>`,
      },
      {
        h: 'A guided version',
        html: `<p>Calmtide walks you through each step with quiet, timed pauses, then pairs the lighter feeling afterwards with two short sets of slow left-right movement. It remembers your container, so next time you can go straight to it. It is free and private.</p>`,
      },
      {
        h: 'Where it comes from',
        html: `<p>Therapists teach the container in the preparation phase of EMDR and in other trauma-informed approaches, as a way to close a session safely. It has been used clinically for many years, but it has not been tested in trials on its own.</p>`,
      },
      {
        h: 'Tips',
        html: `<ul>
<li>Make the container as detailed as you like. The more real it feels, the better it holds.</li>
<li>If the same worry keeps escaping, it may need attention: write it down and decide when you will deal with it.</li>
<li>What you put away is best opened again with support, especially if it is linked to trauma.</li>
</ul>`,
      },
    ],
    faq: [
      { q: 'Is the container exercise avoidance?', a: 'No. Avoidance means never facing something. The container postpones it to a time and place where you can face it properly.' },
      { q: 'What if I cannot visualise well?', a: 'Use words or a physical action instead: write the worries on paper and put them in a real box or drawer.' },
      { q: 'When should I open the container?', a: 'At a time you choose, when you are steady, and ideally with a therapist if the contents are painful.' },
    ],
    sources: ['shapiro'],
  },

  '4-7-8-breathing': {
    metaTitle: '4-7-8 breathing: how to do it, with a free guided pacer',
    description:
      '4-7-8 breathing is in for four, hold for seven, out for eight. Learn the steps, what is known about it, who should skip it, and follow a free pacer.',
    h1: '4-7-8 breathing: how to do it',
    lead: '4-7-8 breathing is a slow pattern with a long hold and an even longer exhale: in for four, hold for seven, out for eight. Many people use it to wind down before sleep.',
    start: 'breath-478',
    startLabel: 'Start the 4-7-8 pacer',
    sections: [
      {
        h: 'Steps',
        html: `<ol>
<li><strong>Breathe in</strong> quietly through your nose for a count of four.</li>
<li><strong>Hold</strong> your breath for a count of seven. Keep it soft, with no straining.</li>
<li><strong>Breathe out</strong> slowly through your mouth for a count of eight.</li>
<li><strong>Repeat for four rounds.</strong> That takes a little over a minute.</li>
</ol>
<p>The counts matter less than the ratio. If seven and eight feel too long, count faster and keep the same proportions.</p>`,
      },
      {
        h: 'Follow a pacer',
        html: `<p>Calmtide shows a circle that fills as you breathe in, stays full while you hold, and empties slowly as you breathe out, with the seconds counted for you and a soft tone at each change. It runs for four rounds and can be repeated. It is free, with no account.</p>`,
      },
      {
        h: 'What is known about it',
        html: `<p>The pattern was popularised by the physician Andrew Weil and comes from yogic breathing. It has been studied far less than its popularity suggests. What does have reasonable evidence is slow breathing in general: a 2023 meta-analysis of randomised trials found that breathing practices lower stress and, modestly, anxiety. A long exhale, which 4-7-8 has, is the common feature of the patterns that calm people fastest.</p>`,
      },
      {
        h: 'Who should skip it',
        html: `<ul>
<li>If you are pregnant, or have a heart or lung condition, avoid breath-holds unless your doctor agrees.</li>
<li>If you feel dizzy, tingly or short of breath, stop and breathe normally.</li>
<li>If holding your breath makes you more anxious, use a pattern with no hold, such as cyclic sighing or four in, six out.</li>
</ul>`,
      },
      {
        h: 'When to use it',
        html: `<p>At bedtime, after waking in the night, or when you have a minute to slow down. It is not well suited to the first moments of a panic attack, when a long hold can feel like too much; start with slow exhales and grounding instead.</p>`,
      },
    ],
    faq: [
      { q: 'How many rounds of 4-7-8 breathing should I do?', a: 'Start with four rounds. After a few weeks of practice some people go up to eight.' },
      { q: 'Does 4-7-8 breathing help you sleep?', a: 'Many people find it helps them settle. It has not been well tested as a sleep treatment, so treat it as a wind-down habit.' },
      { q: 'Is 4-7-8 breathing safe?', a: 'For most healthy adults, yes. Avoid breath-holds in pregnancy or with a heart or lung condition unless your doctor agrees, and stop if you feel dizzy.' },
    ],
    sources: ['fincham', 'balban'],
  },

  'panic-attack-grounding': {
    metaTitle: 'Panic attack: what to do right now (free grounding guide)',
    description:
      'In a panic attack, slow your out-breath and bring your attention back to the room. Simple steps that help, when to get medical help, and a free guided exercise.',
    h1: 'Panic attack: what to do right now',
    lead: 'A panic attack is a sudden wave of intense fear with strong physical symptoms. It is frightening and it passes. These steps can help you ride it out.',
    start: 'grounding',
    startLabel: 'Start guided grounding now',
    sections: [
      {
        h: 'First, right now',
        html: `<ol>
<li><strong>Breathe out slowly.</strong> Make the out-breath longer than the in-breath. Do not try to take big breaths in.</li>
<li><strong>Press your feet into the floor.</strong> Feel the ground or the chair holding you.</li>
<li><strong>Name what you can see.</strong> Five things in front of you, out loud if you can.</li>
<li><strong>Remind yourself:</strong> this is panic, it peaks and it passes, usually within minutes.</li>
<li><strong>Stay where you are if it is safe.</strong> Let the wave pass before you move on.</li>
</ol>`,
      },
      {
        h: 'When to get medical help',
        html: `<p>Panic symptoms can look like other problems. <strong>Call your local emergency number</strong> if you have chest pain or pressure, pain spreading to your arm or jaw, fainting, or trouble breathing that does not ease, or if this is your first episode and you are not sure what it is. It is always reasonable to be checked.</p>`,
      },
      {
        h: 'What a panic attack is',
        html: `<p>It is the body's alarm system firing when there is no immediate danger. Common symptoms are a racing heart, shortness of breath, chest tightness, dizziness, shaking, sweating, tingling, and a feeling of unreality or of losing control. Symptoms usually peak within about ten minutes and then fade, leaving you tired.</p>`,
      },
      {
        h: 'A guided exercise',
        html: `<p>Calmtide's grounding exercise walks you through your five senses one at a time, then paces three slow breaths. Its Stop &amp; ground screen offers the same help at any moment, with a breathing circle to follow. It is free and works offline, so it is there when you need it.</p>`,
      },
      {
        h: 'Between attacks',
        html: `<ul>
<li>Practise slow breathing for a few minutes a day, so it is familiar when panic comes.</li>
<li>Cut back on caffeine if you notice it sets attacks off.</li>
<li>Recurring panic attacks are very treatable. Cognitive behavioural therapy has the strongest evidence. See a doctor or a licensed mental-health professional.</li>
</ul>`,
      },
    ],
    faq: [
      { q: 'How long does a panic attack last?', a: 'Most peak within about ten minutes and ease over the following minutes, though some tiredness and unease can linger.' },
      { q: 'Can a panic attack hurt you?', a: 'A panic attack itself is not dangerous, though it feels as if it is. If you are unsure whether it is panic, or you have chest pain, get medical help.' },
      { q: 'Should I breathe into a paper bag?', a: 'No. It is no longer recommended. Slow your breathing by lengthening the out-breath instead.' },
    ],
    sources: ['fincham', 'balban'],
  },

  'light-stream-exercise': {
    metaTitle: 'Light stream exercise: a free guided relaxation from EMDR',
    description:
      'The light stream exercise uses the image of a healing light to ease tension held in the body. Steps from EMDR practice, and a free guided version.',
    h1: 'The light stream exercise',
    lead: 'The light stream is a guided visualisation for physical tension: a knot in the stomach, a tight chest, a clenched jaw. You picture a soothing light flowing through the place that feels tense.',
    start: 'light-stream',
    startLabel: 'Start the guided light stream',
    sections: [
      {
        h: 'Steps',
        html: `<ol>
<li><strong>Find the tension.</strong> Scan your body and notice where unease sits most strongly.</li>
<li><strong>Describe it.</strong> If it had a shape, what would it be? A size, a colour, a temperature, a texture?</li>
<li><strong>Choose a colour</strong> you associate with calm or healing.</li>
<li><strong>Imagine light of that colour</strong> coming in through the top of your head. Its source is endless.</li>
<li><strong>Direct the light at the shape.</strong> Let it flow into and around it. Notice what happens to its size and colour.</li>
<li><strong>Let the light fill your whole body</strong>, from your head down to your feet.</li>
</ol>`,
      },
      {
        h: 'Why it works for some people',
        html: `<p>Describing a sensation as a shape puts a little distance between you and it: you are observing it, not caught in it. The imagery then gives your attention something soothing to stay with. You are describing a body sensation only; there is no need to think about why it is there.</p>`,
      },
      {
        h: 'A guided version',
        html: `<p>Calmtide leads you through each step with unhurried, timed pauses and a soft bell when it is time to move on, then pairs the eased feeling with two short sets of slow left-right movement. It is free and private.</p>`,
      },
      {
        h: 'Where it comes from',
        html: `<p>The light stream is taught in the preparation phase of EMDR therapy and is often used to close a session calmly. It has long clinical use but has not been tested in trials on its own. If visualising is hard for you, slow breathing or the butterfly hug may suit you better.</p>
<p><strong>One rule:</strong> if anything upsetting comes up, stop, open your eyes and look around the room.</p>`,
      },
    ],
    faq: [
      { q: 'What if the tension does not change?', a: 'That is common at first. Stay with the light a little longer, or switch to slow breathing. Persistent pain should be checked by a doctor.' },
      { q: 'How long does the light stream take?', a: 'About five minutes. It can be shortened to a minute or two once you know it.' },
      { q: 'Do I need to believe in anything for it to work?', a: 'No. It is an imagery exercise for directing attention, with no belief required.' },
    ],
    sources: ['shapiro'],
  },

  'emdr-resourcing': {
    metaTitle: 'EMDR resourcing: what it is, and a free exercise to try',
    description:
      'Resourcing in EMDR means strengthening inner qualities such as calm, courage or feeling supported before any trauma work. How it is done, and a free exercise.',
    h1: 'EMDR resourcing: building inner resources',
    lead: 'In EMDR, resourcing means deliberately strengthening helpful inner states, such as calm, courage or the feeling of being supported, so that you have something steady to draw on.',
    start: 'inner-strength',
    startLabel: 'Start the inner strength exercise',
    sections: [
      {
        h: 'What a resource is',
        html: `<ul>
<li><strong>A memory</strong> of a time you felt capable, calm or cared for.</li>
<li><strong>A person or figure</strong>, real or imagined, who carries a quality you need: someone protective, wise or kind.</li>
<li><strong>A place</strong> where you feel at ease.</li>
<li><strong>A symbol or image</strong> that stands for strength to you.</li>
</ul>`,
      },
      {
        h: 'How it is done',
        html: `<ol>
<li>Choose a quality that would help you now.</li>
<li>Find a memory, person or image that holds it.</li>
<li>Bring it to mind in detail and notice where you feel it in your body.</li>
<li>Strengthen it with a few slow, short sets of left-right stimulation.</li>
<li>Give it a cue word.</li>
<li>Picture yourself carrying it into an ordinary moment in the days ahead.</li>
</ol>
<p>Therapists call the fuller version Resource Development and Installation.</p>`,
      },
      {
        h: 'Why therapists use it',
        html: `<p>Before working on difficult memories, an EMDR therapist makes sure the client can settle themselves and has enough steadiness to draw on. For people with a long history of stress or trauma, this preparation can take several sessions, and it is useful in its own right.</p>`,
      },
      {
        h: 'A free exercise',
        html: `<p>Calmtide's inner strength exercise follows these steps: you name a quality, recall where it comes from, strengthen it with slow sets, and rehearse taking it forward. The calm place exercise is another resource of the same kind. Both are free.</p>
<p><strong>One rule:</strong> keep to positive material. If the memory turns difficult, stop and choose a different one.</p>`,
      },
      {
        h: 'How strong is the evidence?',
        html: `<p>Resourcing is standard in EMDR and widely valued by clinicians. The research is thinner: it rests mostly on clinical experience, and at least one laboratory study questioned whether the left-right stimulation adds to positive imagery. The imagery itself is doing much of the work.</p>`,
      },
    ],
    faq: [
      { q: 'Can I do resourcing on my own?', a: 'Yes. Unlike trauma processing, resourcing uses only positive material and is commonly practised at home.' },
      { q: 'Why slow stimulation for resourcing?', a: 'Slow, short sets are used to strengthen a pleasant state. Fast, long sets are for reprocessing memories in therapy.' },
      { q: 'What if I cannot think of a good memory?', a: 'Use a person you admire, a character from a story, or an animal or place that carries the quality. It does not have to be your own memory.' },
    ],
    sources: ['shapiro', 'hornsveld'],
  },

  'calming-exercises-for-anxiety': {
    metaTitle: 'Calming exercises for anxiety: 8 you can do now, free',
    description:
      'Eight calming exercises for anxiety and stress, from slow breathing to grounding and the butterfly hug, with what each is best for. All free and guided.',
    h1: 'Calming exercises for anxiety',
    lead: 'When anxiety or stress builds, a few minutes of the right exercise can bring it down. Here are eight, with what each is best for. All of them are free and guided in Calmtide.',
    start: 'breath-sigh',
    startLabel: 'Start with five minutes of slow breathing',
    sections: [
      {
        h: 'For a sudden spike',
        html: `<ul>
<li><strong><a href="../panic-attack-grounding/">Grounding during panic</a>.</strong> Long out-breaths and attention on the room.</li>
<li><strong><a href="../5-4-3-2-1-grounding/">5-4-3-2-1 grounding</a>.</strong> Use your five senses to come back to the present.</li>
<li><strong><a href="../cyclic-sighing/">Cyclic sighing</a>.</strong> Two inhales, one long exhale. The fastest breathing pattern to learn.</li>
</ul>`,
      },
      {
        h: 'For everyday tension',
        html: `<ul>
<li><strong><a href="../butterfly-hug/">The butterfly hug</a>.</strong> Slow alternating taps on your chest. No screen needed.</li>
<li><strong><a href="../box-breathing/">Box breathing</a>.</strong> Four equal counts, for steadying focus.</li>
<li><strong><a href="../light-stream-exercise/">The light stream</a>.</strong> For tension held in the body.</li>
</ul>`,
      },
      {
        h: 'For worry and trouble sleeping',
        html: `<ul>
<li><strong><a href="../container-exercise/">The container</a>.</strong> Set worries aside until a better time.</li>
<li><strong><a href="../4-7-8-breathing/">4-7-8 breathing</a>.</strong> A slow pattern for winding down at bedtime.</li>
<li><strong><a href="../calm-place-exercise/">The calm place</a>.</strong> A mental place to return to.</li>
</ul>`,
      },
      {
        h: 'Which have the best evidence?',
        html: `<p>Slow breathing is the best supported. A 2023 meta-analysis of randomised trials found that breathing practices lower stress and, modestly, anxiety, and a 2023 trial found five minutes a day improved mood over a month. Grounding and the imagery exercises are widely taught and low-risk, with less formal research behind them. The most useful exercise is the one you will actually do, so try a few and keep what works.</p>`,
      },
      {
        h: 'When exercises are not enough',
        html: `<p>These are skills for difficult moments, not a treatment for an anxiety disorder. If anxiety keeps returning, stops you doing ordinary things, or comes with panic attacks, see a doctor or a licensed mental-health professional. If you are in danger or thinking about ending your life, call your local emergency number now.</p>`,
      },
    ],
    faq: [
      { q: 'What is the quickest way to calm anxiety?', a: 'Lengthen your out-breath. One to three slow sighs, with the exhale twice as long as the inhale, works within a minute for many people.' },
      { q: 'How often should I practise?', a: 'A few minutes a day builds the skill, so it is available when you need it. Trials of breathing practice used five minutes a day.' },
      { q: 'Are these exercises free?', a: 'Yes. Calmtide is free for everyone, with no account, subscription or adverts.' },
    ],
    sources: ['fincham', 'balban', 'shapiro'],
  },
};
