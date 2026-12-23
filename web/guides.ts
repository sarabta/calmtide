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
  /** keys of SOURCES (or of an extra guide's own sources) */
  sources: string[];
}

export const SOURCES: Record<string, string> = {
  yunitri:
    'Yunitri N. et al. (2020). The effectiveness of EMDR toward anxiety disorder: a meta-analysis of randomized controlled trials. Journal of Psychiatric Research, 123.',
  umbrella:
    'Antuña-Camblor C. et al. (2026). Efficacy of EMDR for anxiety: an umbrella review and meta-meta-analysis. Journal of Anxiety Disorders, 124.',
  waterman:
    'Waterman L., Cooper M. (2020). Self-administered EMDR therapy: potential solution or unregulated recipe for disaster? BJPsych Open, 6(6).',
  kaptan:
    'Kaptan S., Kaya Z., Akan A. (2024). Addressing mental health need after COVID-19: a systematic review of remote EMDR therapy studies as an emerging option. Frontiers in Psychiatry, 14.',
  moench:
    'Moench J., Billsten O. (2021). Randomized controlled trial: Self-Care Traumatic Episode Protocol, computerized EMDR treatment of COVID-19-related stress. Journal of EMDR Practice and Research, 15(2).',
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
  nice: "National Institute for Health and Care Excellence (2018). Post-traumatic stress disorder. NICE guideline NG116.",
  zaccaro: "Zaccaro A. et al. (2018). How breath-control can change your life: a systematic review on psycho-physiological correlates of slow breathing. Frontiers in Human Neuroscience, 12.",
  laborde: "Laborde S. et al. (2022). Effects of voluntary slow breathing on heart rate and heart rate variability: a systematic review and a meta-analysis. Neuroscience & Biobehavioral Reviews, 138.",
  najavits: "Najavits L. (2002). Seeking Safety: a treatment manual for PTSD and substance abuse. Guilford Press.",
  vonderembse: "von der Embse N. et al. (2018). Test anxiety effects, predictors, and correlates: a 30-year meta-analytic review. Journal of Affective Disorders, 227.",
  jacobson: "Jacobson E. (1938). Progressive relaxation (2nd ed.). University of Chicago Press.",
  toussaint: "Toussaint L. et al. (2021). Effectiveness of progressive muscle relaxation, deep breathing, and guided imagery in promoting psychological and physiological states of relaxation. Evidence-Based Complementary and Alternative Medicine, 2021.",
  borkovec: "Borkovec T. et al. (1983). Stimulus control applications to the treatment of worry. Behaviour Research and Therapy, 21(3).",
  jamieson: "Jamieson J. et al. (2010). Turning the knots in your stomach into bows: reappraising arousal improves performance on the GRE. Journal of Experimental Social Psychology, 46(1).",
  apa: "American Psychiatric Association (2013). Diagnostic and Statistical Manual of Mental Disorders (5th ed.). American Psychiatric Publishing.",
  niceSocial: "National Institute for Health and Care Excellence (2013). Social anxiety disorder: recognition, assessment and treatment. Clinical guideline CG159.",
  whoStress: "World Health Organization (2020). Doing What Matters in Times of Stress: an illustrated guide. Geneva: WHO.",
  bootzin: "Bootzin R. (1972). Stimulus control treatment for insomnia. Proceedings of the American Psychological Association, 7.",
  scullin: "Scullin M. et al. (2018). The effects of bedtime writing on difficulty falling asleep: a polysomnographic study comparing to-do lists and completed activity lists. Journal of Experimental Psychology: General, 147(1).",
  clevelandNight: "Cleveland Clinic. Nocturnal panic attacks. my.clevelandclinic.org.",
  mayoNight: "Mayo Clinic. Nighttime panic attacks: what causes them? mayoclinic.org.",
  harvey: "Harvey A. (2002). A cognitive model of insomnia. Behaviour Research and Therapy, 40(8).",
};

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
        html: `<p>Tapping needs no screen and can be done with your eyes closed, which suits people who find eye movements tiring or who get headaches from following a moving light. In therapy the choice between eyes, sounds and taps is usually made on comfort. Tapping at home is for calming only; see <a href="../self-emdr-at-home/">what is safe to do on yourself</a>.</p>`,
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
        html: `<p>The memory-processing part should be done with a trained EMDR therapist. The preparation skills are different: they are taught precisely so that people can use them on their own. Calmtide offers those skills free, and never asks you to bring up a distressing memory. More on this: <a href="../self-emdr-at-home/">can you do EMDR on yourself?</a></p>`,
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
<p>Calmtide offers all of these free, with a check-in before and after so you can see what helps you. Read more about <a href="../self-emdr-at-home/">doing EMDR on yourself</a>, and where to stop.</p>` + STOP_RULE,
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
        html: `<p>Everything you enter stays in your own browser. There are no accounts and no adverts. The website uses Google Analytics to count visits, and nothing you enter is ever sent anywhere. After the first visit it works with no internet connection, and you can add it to your phone's home screen.</p>`,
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
    metaTitle: 'Can you do EMDR on yourself? What is safe at home',
    description:
      'You can do the calming parts of EMDR on yourself, but not the trauma processing. What the research says, simple steps to try at home, and when to stop.',
    h1: 'Can you do EMDR on yourself?',
    lead: 'Partly. You can do the calming parts of EMDR on yourself, such as slow left-right tapping with a calm image. Working through a traumatic memory is different: that part belongs with a trained therapist.',
    start: 'calm-place',
    startLabel: 'Start with a calming exercise, free',
    sections: [
      {
        h: 'What you can do alone, and what to leave for a therapist',
        html: `<p>EMDR therapy has eight phases. The skills from the preparation phase are taught so that people can use them between sessions:</p>
<ul>
<li>A <a href="../calm-place-exercise/">calm place</a> image, strengthened with slow left-right stimulation.</li>
<li>The <a href="../butterfly-hug/">butterfly hug</a>, a way of tapping your own shoulders or upper chest.</li>
<li>A <a href="../container-exercise/">container</a> image for setting worries aside.</li>
<li><a href="../breathing-exercises-for-anxiety/">Slow breathing</a> and <a href="../grounding-techniques/">grounding</a>.</li>
</ul>
<p><strong>Leave for a therapist:</strong> choosing a painful memory, holding it in mind during eye movements or taps, and following what comes up. That is the processing part of EMDR, and copying the eye movements from a video does not make it safe to do alone.</p>`,
      },
      {
        h: 'How to do the calming part at home',
        html: `<ol>
<li>Sit comfortably with both feet on the floor. Check that you feel reasonably steady before you begin.</li>
<li>Bring to mind something calm or neutral: a place you like, or simply your breath. Do not choose a bad memory.</li>
<li>Cross your arms over your chest and tap left, right, left, right, about one tap a second, for about eight pairs.</li>
<li>Stop, take one slow breath, and notice how your body feels.</li>
<li>If it feels pleasant or neutral, repeat for two or three more sets. Then look around the room before you get up.</li>
</ol>
<p>This is a way to settle yourself. It is not EMDR therapy, and it does not treat trauma or an anxiety disorder. Calmtide guides you through it free, keeps the stimulation slow and short, and has a Stop &amp; ground button on every screen.</p>` + STOP_RULE,
      },
      {
        h: 'Why not to process trauma on your own',
        html: `<ul>
<li><strong>It can stir things up and leave them unfinished.</strong> A session with a therapist ends with steps to settle you. Alone, there is nobody to do that.</li>
<li><strong>Dissociation is easy to miss.</strong> Feeling far away, numb or unreal is a sign to stop, and it is hard to notice in yourself.</li>
<li><strong>The structure matters.</strong> EMDR is more than eye movements. Skipping the preparation and closing phases removes the parts that help keep it safe.</li>
</ul>`,
      },
      {
        h: 'When to speak to a professional first',
        html: `<p>Talk to a doctor or therapist before trying even the calming exercises if you:</p>
<ul>
<li>have flashbacks, PTSD or a history of repeated trauma;</li>
<li>often feel unreal, numb or cut off from yourself;</li>
<li>are in crisis, or feel worse after exercises like these;</li>
<li>have epilepsy or a history of seizures, or get migraines or dizziness from moving lights. Leave out anything that moves on a screen.</li>
</ul>
<p><strong>If you are in danger or thinking of harming yourself, call your local emergency number now.</strong></p>`,
      },
      {
        h: 'What the research says about self-administered EMDR',
        html: `<p>There is very little. A 2020 review in BJPsych Open found one small trial of self-help EMDR for post-traumatic stress. It had 15 participants, no comparison group, and weekly contact with a psychologist. On average symptoms fell, but some people had more flashback-type symptoms along the way. The authors concluded that the risks and benefits of doing it unsupervised are not known.</p>
<p>Newer studies have tested recorded or computer-led sessions. In one small trial, 34 mental health clinicians who used a computer-led session, adapted from EMDR, reported less stress, anxiety and low mood a week later. They were professionals themselves, so it says little about people using it alone for trauma. This is not the same as following a video by yourself.</p>`,
      },
      {
        h: 'EMDR at home with a therapist online',
        html: `<p>If you want real EMDR without travelling, many therapists offer it by video call. A 2024 review of 16 studies of remote EMDR, most of them led by a therapist, found it feasible and promising, though many of the studies were small. Here is <a href="../find-emdr-therapist/">how to find an EMDR therapist</a> and check their training.</p>`,
      },
      {
        h: 'If you cannot afford therapy',
        html: `<p>Cost is a real barrier, and it is the reason this tool is free. Some routes to lower-cost help: your doctor or local public health service, community mental health centres, university training clinics where supervised trainees see clients at reduced fees, and charities for specific groups such as veterans or survivors of violence. Many crisis lines are free; search <strong>findahelpline.com</strong> for one in your country.</p>`,
      },
    ],
    faq: [
      { q: 'Is it safe to do EMDR by yourself?', a: 'Slow tapping paired with a calm image is low-risk for most people with everyday stress. Processing a traumatic memory alone is not advised: it can bring up strong emotion with no one to help you settle. Francine Shapiro, who developed EMDR, said memories should be processed only with a trained therapist.' },
      { q: 'Can I do EMDR on myself with YouTube videos or an app?', a: 'A video or an app can give you the left-right movement, sounds or taps. It cannot assess you, notice when you are overwhelmed or help you settle. Use them only with something calm in mind, never to work on a painful memory.' },
      { q: 'What should I do if I get overwhelmed?', a: 'Stop at once. Open your eyes, press your feet into the floor, name five things you can see, and breathe out slowly. If you stay distressed, contact someone you trust or a crisis line.' },
    ],
    sources: ['waterman', 'kaptan', 'moench', 'shapiro'],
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
    metaTitle: '5-4-3-2-1 grounding technique for anxiety: the 5 steps',
    description:
      'Name 5 things you can see, 4 you can touch, 3 you can hear, 2 you can smell and 1 you can taste. Follow the steps, or tap through a free guided version.',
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
      { h: "An example, and when to use it", html: `<p>You may also see this called the 54321 technique or the five senses exercise. On a bus, it might sound like this: “I can see a red coat, a window, a phone, a shoe, a tree. I can feel the seat, my bag, my sleeve, the floor. I can hear the engine, a voice, a door. I can smell coffee and rain. I can taste mint.”</p>
<ul>
<li><strong>During panic:</strong> start with one long out-breath, then the five things you can see. See <a href="../panic-attack-grounding/">what to do in a panic attack</a>.</li>
<li><strong>In bed:</strong> use touch and sound more than sight. See <a href="../anxiety-at-night/">anxiety at night</a>.</li>
<li><strong>At work or in class:</strong> do it silently. Nobody needs to know.</li>
</ul>` },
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
        html: `<p>At bedtime, after waking in the night, or when you have a minute to slow down. It is not well suited to the first moments of a panic attack, when a long hold can feel like too much; start with slow exhales and grounding instead. If worry is what keeps you awake, see <a href="../anxiety-at-night/">how to calm anxiety at night</a>.</p>`,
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
    metaTitle: 'How to stop a panic attack: what to do right now',
    description:
      'How to calm down during a panic attack: slow your out-breath, name 5 things you can see, and come back to the room. When to get help, plus a free guide.',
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
</ol>
<p>If panic woke you from sleep, see also <a href="../anxiety-at-night/">anxiety at night</a>.</p>`,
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
    metaTitle: 'Anxiety exercises: 9 calming techniques to do right now',
    description:
      'Nine anxiety exercises and calming techniques, from slow breathing to grounding and the butterfly hug, with what each is best for. All free and guided.',
    h1: 'Calming exercises for anxiety',
    lead: 'When anxiety or stress builds, a few minutes of the right exercise can bring it down. Here are nine, with what each is best for. All of them are free and guided in Calmtide.',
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
<li><strong><a href="../anxiety-at-night/">Anxiety at night</a>.</strong> What to do when racing thoughts keep you awake.</li>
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
  "find-emdr-therapist": {
    metaTitle: "How to find an EMDR therapist near you (and what to check)",
    description: "Where to look for a qualified EMDR therapist, what the training levels mean, questions to ask, what it may cost, and what to do while you wait.",
    h1: "How to find an EMDR therapist",
    lead: "EMDR is done with a trained therapist. Here is where to look, how to tell who is properly trained, and what you can do for yourself while you wait for a first session.",
    start: "calm-place",
    startLabel: "Try a calming exercise while you wait",
    sections: [
      { h: "Where to look", html: `<p>The most reliable lists are kept by the professional EMDR associations. Each one lets you search by town or postcode, and lists only therapists who have completed approved training.</p>
<ul>
<li><strong>United States:</strong> the EMDR International Association (EMDRIA) runs a "Find an EMDR Therapist" directory at <a href="https://www.emdria.org/" rel="noopener">emdria.org</a>.</li>
<li><strong>United Kingdom and Ireland:</strong> the EMDR Association UK has a "Find a therapist" search at <a href="https://emdrassociation.org.uk/" rel="noopener">emdrassociation.org.uk</a>.</li>
<li><strong>Rest of Europe:</strong> <a href="https://emdr-europe.org/" rel="noopener">EMDR Europe</a> links to the national association in each member country.</li>
<li><strong>Canada and Australia:</strong> EMDR Canada and the EMDR Association of Australia keep their own directories.</li>
<li><strong>Elsewhere:</strong> search for the national EMDR association of your country, or ask your doctor for a referral. Many therapists now also work online across a whole country.</li>
</ul>
<p>General therapist directories and insurance lists also let you filter by "EMDR", but anyone can tick that box. Check the training yourself, as below.</p>` },
      { h: "What the training levels mean", html: `<p>EMDR is a specialist method that licensed mental health professionals learn after they qualify. The titles differ by country, but there are usually three levels:</p>
<ul>
<li><strong>EMDR trained.</strong> Has completed an approved basic training, which includes supervised practice. This is the minimum to look for.</li>
<li><strong>Certified or accredited.</strong> Has gone on to treat many clients under consultation with a senior clinician. In the US this is "EMDRIA Certified Therapist"; in Europe "EMDR Europe Accredited Practitioner".</li>
<li><strong>Consultant.</strong> Supervises and trains other EMDR therapists.</li>
</ul>
<p>A weekend course or an online certificate that is not approved by one of these associations is not the same thing. It is fine to ask a therapist where they trained and to look them up.</p>` },
      { h: "Questions worth asking", html: `<ul>
<li>Where did you do your EMDR training, and is it approved by the national association?</li>
<li>How often do you use EMDR, and with problems like mine?</li>
<li>How will you prepare me before we work on difficult memories?</li>
<li>What happens if I feel overwhelmed during or between sessions?</li>
<li>How many sessions do people with my kind of difficulty usually need?</li>
</ul>
<p>A good EMDR therapist spends the first sessions on history and preparation, teaches you ways to steady yourself, and does not rush into the hardest memory.</p>` },
      { h: "Cost, insurance and waiting", html: `<p>Prices vary widely by country and by therapist, so ask before you book. Some things that can lower the cost: public health services (for example the NHS in the UK offers EMDR for post-traumatic stress, usually after a wait), health insurance that covers psychotherapy, clinics with sliding-scale fees, and university or training clinics where supervised trainees see clients for less.</p>
<p>Waiting lists are common. If you are in crisis, do not wait for an EMDR appointment: contact your doctor, a crisis line, or your local emergency number.</p>` },
      { h: "While you wait", html: `<p>The first phase of EMDR is preparation: learning to calm your body and mind. Those skills are safe to practise on your own, and arriving with them already learned can make therapy go more smoothly.</p>
<p>Calmtide teaches them free: the <a href="../calm-place-exercise/">calm place exercise</a>, the <a href="../butterfly-hug/">butterfly hug</a>, the <a href="../container-exercise/">container exercise</a> and slow <a href="../breathing-exercises-for-anxiety/">breathing</a>. It never asks you to bring up a distressing memory; that part belongs with your therapist.</p>` },
    ],
    faq: [
      { q: "Is online EMDR as good as in person?", a: "Studies so far suggest EMDR delivered by video can work, though the research is smaller than for in-person therapy. Many accredited therapists now offer it. Ask how they adapt the left-right stimulation for a screen." },
      { q: "Do I need a diagnosis or referral?", a: "It depends on the country and on who is paying. Private therapists usually accept people directly. Public services and insurers often ask for a referral from a doctor." },
      { q: "Can Calmtide replace an EMDR therapist?", a: "No. Calmtide offers the calming and preparation exercises only. Working through distressing memories should be done with a trained therapist." },
    ],
    sources: ["shapiro", "who", "nice"],
  },
  "breathing-exercises-for-anxiety": {
    metaTitle: "Breathing exercises for anxiety: 5 to try, with a free timer",
    description: "Five slow breathing exercises for anxiety and stress, how to do each one, which to choose, and a free on-page timer that paces your breath.",
    h1: "Breathing exercises for anxiety",
    lead: "Slow breathing is one of the few calming methods you can use anywhere, in a minute, without anyone noticing. Here are five exercises, how to do each, and how to choose between them.",
    start: "breath-coherent",
    startLabel: "Start a five-minute breathing session",
    sections: [
      { h: "Why slow breathing helps", html: `<p>When you are anxious, breathing becomes fast and shallow, and that in turn keeps the body on alert. Slowing the breath, and especially lengthening the out-breath, does the opposite: heart rate eases and the body shifts toward rest.</p>
<p>A 2023 analysis of randomised trials found that breathing practices reduced stress, with smaller benefits for anxiety and low mood. It is a useful tool, not a cure.</p>` },
      { h: "Five exercises", html: `<ol>
<li><strong>Longer exhale.</strong> Breathe in through your nose for a count of four, out for six. The simplest place to start. The timer above uses this pattern.</li>
<li><strong>Coherent breathing.</strong> In for about five and a half seconds, out for the same, around five or six breaths a minute. Steady and easy to keep up for ten minutes.</li>
<li><strong><a href="../box-breathing/">Box breathing</a>.</strong> In four, hold four, out four, hold four. The counting gives a busy mind something to do.</li>
<li><strong><a href="../cyclic-sighing/">Cyclic sighing</a>.</strong> Two inhales through the nose, then one long exhale through the mouth. In one trial, five minutes a day improved mood more than mindfulness meditation did.</li>
<li><strong><a href="../4-7-8-breathing/">4-7-8 breathing</a>.</strong> In four, hold seven, out eight. Slow and sleepy, good at bedtime; skip it if holding your breath feels uncomfortable.</li>
</ol>` },
      { h: "Which one to choose", html: `<ul>
<li><strong>Anxious right now:</strong> longer exhale or cyclic sighing. No breath-holding, quick to learn.</li>
<li><strong>Before something stressful:</strong> box breathing, for the steadying effect of counting.</li>
<li><strong>A daily habit:</strong> coherent breathing for five to ten minutes.</li>
<li><strong>Cannot sleep:</strong> 4-7-8 or longer exhale. See <a href="../anxiety-at-night/">anxiety at night</a>.</li>
</ul>
<p>The best one is the one you will actually do. Try each for two minutes and keep the one that feels easiest.</p>` },
      { h: "How to do it well", html: `<ul>
<li>Breathe gently, not deeply. Big forced breaths can make you light-headed and more anxious.</li>
<li>Let your belly move, and keep your shoulders down.</li>
<li>Breathe in through your nose when you can.</li>
<li>If you feel dizzy or tingly, stop and breathe normally for a minute.</li>
<li>Give it at least two minutes; the first few breaths rarely feel different.</li>
</ul>` },
    ],
    faq: [
      { q: "How long should I do a breathing exercise?", a: "Two minutes is enough to notice a change. Five minutes a day is the amount used in several studies." },
      { q: "Why do I feel dizzy when I do breathing exercises?", a: "Usually from breathing too deeply or too fast, which lowers carbon dioxide in the blood. Breathe more gently and more slowly, or stop and breathe normally." },
      { q: "Can breathing exercises stop a panic attack?", a: "They can help it pass more easily, especially a slow out-breath. During strong panic, grounding with your senses is often easier to do first." },
    ],
    sources: ["fincham", "balban", "zaccaro"],
  },
  "grounding-techniques": {
    metaTitle: "Grounding techniques for anxiety: 10 ways to come back",
    description: "Ten grounding techniques for anxiety, panic and overwhelm, using your senses, your body and your attention. How each works and when to use it.",
    h1: "Grounding techniques for anxiety",
    lead: "Grounding means pulling your attention out of anxious thoughts and back to what is around you right now. These ten techniques take a minute or two, and most can be done without anyone noticing.",
    start: "grounding",
    startLabel: "Start a guided grounding exercise",
    sections: [
      { h: "Using your senses", html: `<ol>
<li><strong><a href="../5-4-3-2-1-grounding/">5-4-3-2-1</a>.</strong> Name five things you can see, four you can touch, three you can hear, two you can smell and one you can taste.</li>
<li><strong>Cold water.</strong> Hold your hands under cold water, or hold something cold, and notice the feeling.</li>
<li><strong>One object.</strong> Pick up something near you and describe it in detail: weight, texture, temperature, colour.</li>
<li><strong>Colours.</strong> Find five things of one colour in the room, then five of another.</li>
</ol>` },
      { h: "Using your body", html: `<ol start="5">
<li><strong>Feet on the floor.</strong> Press both feet down and notice the ground holding you. Push your back into the chair.</li>
<li><strong>Slow out-breath.</strong> Breathe in for four and out for six, a few times.</li>
<li><strong><a href="../butterfly-hug/">Butterfly hug</a>.</strong> Cross your arms over your chest and tap slowly, left then right.</li>
<li><strong>Stretch or walk.</strong> Stand up, stretch your arms, or walk a few steps while noticing each foot land.</li>
</ol>` },
      { h: "Using your attention", html: `<ol start="9">
<li><strong>Where and when.</strong> Say to yourself: my name, today's date, where I am, and that I am safe in this moment.</li>
<li><strong>Categories.</strong> Name as many animals, cities or foods as you can, or count backwards from 100 in sevens.</li>
</ol>` },
      { h: "When to use grounding", html: `<p>Grounding is for moments when anxiety, panic or a memory takes over and you feel far away, unreal or flooded. It does not solve the problem that set it off. It gets you back to steady, so you can decide what to do next.</p>
<p>Different techniques suit different people. Try a few when you are calm, pick two that work for you, and practise them, so they are ready when you need them.</p>` },
      { h: "If it is not working", html: `<p>Keep your eyes open and stay with one technique for at least a minute before switching. Say the words out loud if you can. If the distress stays very strong, contact someone you trust or a crisis line; if you are in danger, call your local emergency number.</p>` },
    ],
    faq: [
      { q: "What is the fastest grounding technique?", a: "Pressing your feet into the floor and naming five things you can see takes about twenty seconds and needs nothing." },
      { q: "Is grounding the same as mindfulness?", a: "They overlap. Grounding is a short, practical way to steady yourself in a hard moment. Mindfulness is a wider practice of paying attention, usually done regularly." },
      { q: "Does grounding help with flashbacks and dissociation?", a: "It is widely taught for both, as a way to reconnect with the present. If these happen to you often, a trauma-trained therapist can help with the cause." },
    ],
    sources: ["najavits", "shapiro"],
  },
  "how-to-stop-overthinking": {
    metaTitle: "How to stop overthinking: 6 things that help",
    description: "Six practical ways to stop overthinking and worry loops: worry time, writing it down, the container exercise, and what to do when it happens at night.",
    h1: "How to stop overthinking",
    lead: "Overthinking feels like problem-solving, but it goes round the same track without arriving anywhere. You cannot order a thought to stop. You can give your mind something better to do.",
    start: "container",
    startLabel: "Start the guided container exercise",
    sections: [
      { h: "Worry or problem-solving?", html: `<p>Ask one question: <strong>is there something I can do about this in the next day or two?</strong> If yes, decide the next small step and when you will do it. That is problem-solving, and it ends.</p>
<p>If the answer is no, because it is about the past, about what someone else thinks, or about something that may never happen, more thinking will not help. The six methods below are for that kind.</p>` },
      { h: "Six things that help", html: `<ol>
<li><strong>Set a worry time.</strong> Choose fifteen minutes a day, at the same time and place, not near bedtime. When a worry shows up outside it, note it and tell yourself you will think about it then. In the original study of this method, people who did it for four weeks spent less of their day worrying.</li>
<li><strong>Write it down.</strong> Putting the thought on paper gets it out of the loop. One line is enough.</li>
<li><strong>Put it in a container.</strong> Imagine a strong box, place the worry inside, and close it until a better time. The <a href="../container-exercise/">container exercise</a> walks you through it.</li>
<li><strong>Move your attention to your senses.</strong> A minute of <a href="../grounding-techniques/">grounding</a> breaks the loop because you cannot describe the room and rehearse a worry at the same moment.</li>
<li><strong>Slow your breath.</strong> A few long out-breaths lower the body's alarm that feeds the thoughts.</li>
<li><strong>Do something absorbing.</strong> A walk, a task with your hands, a conversation. Not to avoid the problem, but to let the loop cool.</li>
</ol>` },
      { h: "When it happens at night", html: `<p>Thoughts feel bigger in the dark, and there is nothing else for the mind to do. Keep paper by the bed and write the thought down. If you are still awake after about twenty minutes, get up, sit somewhere dim, and return to bed when sleepy. More in <a href="../anxiety-at-night/">anxiety at night</a>.</p>` },
      { h: "When to get help", html: `<p>If worry takes up much of most days, is hard to control, and comes with tension, poor sleep or trouble concentrating for months, that pattern has a name, generalised anxiety, and it is treatable. A doctor or therapist can help.</p>` },
    ],
    faq: [
      { q: "Why do I overthink everything?", a: "Often because worrying feels like preparing for danger, so the mind keeps returning to it. Stress, tiredness and uncertainty make it stronger." },
      { q: "Can I just tell myself to stop thinking about it?", a: "Trying to push a thought away tends to bring it back. It works better to postpone it to a set time, or to move your attention to something else." },
      { q: "Is overthinking a mental illness?", a: "No, everyone does it sometimes. When it is constant and hard to control it can be part of anxiety or depression, which a professional can assess." },
    ],
    sources: ["borkovec", "shapiro"],
  },
  "anxiety-at-night": {
    metaTitle: "How to stop racing thoughts at night and calm anxiety",
    description: "Racing thoughts at night, or an anxiety attack in bed? What to do right now to calm your mind, why it happens, and a free 4-7-8 breathing timer.",
    h1: "Anxiety at night: how to calm racing thoughts",
    lead: "Night is when anxiety is loudest: the day is over, the room is quiet, and nothing is left to distract you. Here is what to do right now, and what to change in the evening.",
    start: "breath-478",
    startLabel: "Start the 4-7-8 pacer",
    sections: [
      { h: "If you are awake right now", html: `<ol>
<li><strong>Slow your breathing.</strong> Use the timer above, or breathe in for four and out for six. Keep it gentle.</li>
<li><strong>Write the thought down.</strong> One line on paper by the bed. It will still be there in the morning, so your mind can let go of holding it.</li>
<li><strong>Stop watching the clock.</strong> Turn it away. Counting the hours left adds a second worry on top of the first.</li>
<li><strong>If twenty minutes pass, get up.</strong> Sit somewhere dim and do something quiet until you feel sleepy, then go back. This keeps your bed linked with sleep, not with struggling.</li>
<li><strong>Do not try to force sleep.</strong> Aim to rest comfortably. Sleep comes more easily when you stop chasing it.</li>
</ol>` },
      { h: "How to stop racing thoughts at night", html: `<p>You cannot switch a busy brain off, and pushing a thought away tends to bring it back. It works better to give your mind something else to do. Pick one of these:</p>
<ul>
<li><strong>Write tomorrow's list.</strong> Before bed, spend five minutes writing down what you need to do in the next few days. In a one-night sleep-lab study of 57 healthy young adults, people who did this fell asleep about nine minutes sooner than people who wrote about tasks they had finished. It was a small study, but the method costs nothing.</li>
<li><strong>Put the worry away until morning.</strong> The <a href="../container-exercise/">container exercise</a> has you picture a strong box, place the worry inside and close it.</li>
<li><strong>Use your senses in the dark.</strong> Notice the weight of the blanket, the pillow under your head, the furthest sound you can hear. This is <a href="../5-4-3-2-1-grounding/">5-4-3-2-1 grounding</a>, done lying down.</li>
<li><strong>Count your out-breaths.</strong> Count from one to ten, then start again. When a thought pulls you away, go back to one. Losing count is normal.</li>
</ul>` },
      { h: "If a panic attack wakes you at night", html: `<p>Panic can wake you from sleep with a pounding heart, sweating and short breath, even without a bad dream. It is frightening, but it usually peaks in less than ten minutes and then fades.</p>
<ol>
<li><strong>Sit up and turn on a soft light.</strong> Put your feet on the floor and look around the room.</li>
<li><strong>Make each out-breath long and slow.</strong> Leave out the long hold in 4-7-8 breathing for now; it can feel like too much during panic.</li>
<li><strong>Tell yourself what it is.</strong> This is panic. It rises, and it passes.</li>
<li><strong>Wait until your body settles</strong> before you lie down again. That can take a while.</li>
</ol>
<p><strong>Call your local emergency number</strong> if you have chest pain or pressure, fainting, or trouble breathing that does not ease, or if this is new and you are not sure what it is. If it keeps happening, see a doctor: sleep apnoea, asthma and thyroid problems can feel similar. More steps are in <a href="../panic-attack-grounding/">what to do in a panic attack</a>.</p>` },
      { h: "Why it is worse at night", html: `<p>During the day your attention is taken up. In bed there is nothing to compete with worries, so they fill the space. Tiredness also makes problems look larger and harder to solve than they will in the morning.</p>
<p>Then a loop starts: worrying keeps you alert, being alert keeps you awake, and being awake becomes one more thing to worry about. The steps above are aimed at breaking that loop.</p>` },
      { h: "Earlier in the evening", html: `<ul>
<li><strong>Give worries a slot before night.</strong> Fifteen minutes in the early evening to write down what is on your mind and the next step for each. See <a href="../how-to-stop-overthinking/">how to stop overthinking</a>.</li>
<li><strong>Wind down for the last half hour.</strong> Dim lights, no work, no news.</li>
<li><strong>Watch caffeine.</strong> It can still be active many hours later; try none after midday.</li>
<li><strong>Keep the same getting-up time,</strong> even after a bad night.</li>
<li><strong>Relax the body.</strong> <a href="../progressive-muscle-relaxation/">Progressive muscle relaxation</a> or the <a href="../light-stream-exercise/">light stream</a> in bed.</li>
</ul>` },
      { h: "When to see a doctor", html: `<p>See a doctor if poor sleep lasts more than a few weeks and affects your days, if you wake in panic often, or if low mood comes with it. Insomnia and anxiety both respond well to treatment.</p>
<p>If the night brings thoughts of hurting yourself or ending your life, do not wait for morning. Call your local emergency number or a crisis line, or wake someone you trust.</p>` },
    ],
    faq: [
      { q: "How do I stop my mind racing at night?", a: "Give it a small job instead of fighting it: write down tomorrow's tasks, count your out-breaths, or notice what you can feel and hear. If you are still awake after about twenty minutes, get up for a while." },
      { q: "How can I calm anxiety in the middle of the night?", a: "Breathe out slowly for longer than you breathe in, turn the clock away, and write the worry down in one line. If you feel tense and wide awake, sit somewhere dim until you are sleepy." },
      { q: "Why do I get anxiety when I try to sleep?", a: "With nothing else to attend to, the mind turns to unfinished worries, and tiredness makes them feel bigger. Worrying about not sleeping then adds to it." },
      { q: "Is it better to stay in bed or get up?", a: "If you have been awake for about twenty minutes and feel tense, getting up for a short while usually helps more than lying there trying." },
      { q: "Does 4-7-8 breathing help you sleep?", a: "Many people find it relaxing, and slow breathing in general lowers arousal. The 4-7-8 pattern itself has not been tested much in sleep studies." },
    ],
    sources: ["harvey", "bootzin", "borkovec", "fincham", "scullin", "clevelandNight", "mayoNight"],
  },
  "test-anxiety": {
    metaTitle: "How to calm nerves before an exam: test anxiety tips",
    description: "How to stay calm before an exam and during it: steps for the night before, the minutes before, and when your mind goes blank. With a free breathing timer.",
    h1: "Test anxiety: how to calm exam nerves",
    lead: "Some nerves before an exam are normal and even useful. Test anxiety is when the worry gets strong enough to block what you know. These steps cover the night before, the minutes before, and the exam itself.",
    start: "breath-box",
    startLabel: "Start the box breathing pacer",
    sections: [
      { h: "What test anxiety is", html: `<p>Test anxiety has two parts: the body's alarm (racing heart, tight stomach, shaky hands) and the worry ("I am going to fail"). The worry is the part that does most of the harm, because it uses up the working memory you need for the questions.</p>
<p>It is common, and a large review of thirty years of studies found it is linked with lower exam results. That link is the reason it is worth learning to manage, not a prediction about you.</p>` },
      { h: "The night before", html: `<ul>
<li>Stop studying at a set time and pack what you need.</li>
<li>Sleep matters more than one more hour of revision.</li>
<li>If your mind races in bed, write the worries down and use slow breathing. See <a href="../anxiety-at-night/">anxiety at night</a>.</li>
</ul>` },
      { h: "In the minutes before", html: `<ul>
<li><strong>Box breathing</strong> for two minutes: in four, hold four, out four, hold four. The timer above paces it.</li>
<li><strong>Stay away from panicked conversations</strong> outside the exam room.</li>
<li><strong>Read the nerves differently.</strong> A fast heart before a test is your body getting ready. In one study, students who were told that this arousal helps performance scored higher than those who were not.</li>
<li><strong>Press your feet into the floor</strong> and look around the room once you sit down.</li>
</ul>` },
      { h: "When your mind goes blank", html: `<ol>
<li>Put the pen down and look away from the paper.</li>
<li>Take three slow breaths with a long out-breath.</li>
<li>Move to a question you can answer. Getting started brings other memories back.</li>
<li>Return to the hard question later; it often looks different.</li>
</ol>
<p>A blank is the alarm system, not a sign that the knowledge is gone.</p>` },
      { h: "Over the longer term", html: `<p>Practise under test conditions: timed, no notes, at a desk. The more familiar the situation, the less alarm it sets off. Practising a breathing exercise on ordinary days makes it work better on the day.</p>
<p>If anxiety keeps wrecking exams you have prepared for, tell a teacher, tutor or student counsellor. Many schools and universities offer support and adjustments.</p>` },
    ],
    faq: [
      { q: "Is test anxiety real?", a: "Yes. It is well studied, common in school and university students, and linked with lower results even in people who know the material." },
      { q: "How can I calm down quickly during an exam?", a: "Look away from the paper, breathe out slowly three times, press your feet into the floor, then start with a question you can answer." },
      { q: "Does breathing really help with exams?", a: "Slow breathing lowers the physical alarm, which frees attention for the questions. It works best if you have practised it beforehand." },
    ],
    sources: ["vonderembse", "jamieson", "balban"],
  },
  "progressive-muscle-relaxation": {
    metaTitle: "Progressive muscle relaxation: a step-by-step script",
    description: "How to do progressive muscle relaxation: a full script from hands to feet, a five-minute short version, and tips for using it for anxiety and sleep.",
    h1: "Progressive muscle relaxation: step by step",
    lead: "Progressive muscle relaxation is simple: tense one group of muscles, let go, notice the difference, and move on to the next. It was developed by the physician Edmund Jacobson, and it teaches your body what relaxed feels like.",
    start: "light-stream",
    startLabel: "Try a guided body relaxation",
    sections: [
      { h: "Before you start", html: `<p>Sit or lie somewhere comfortable. Loosen anything tight. Tense each muscle group firmly but not painfully for about five seconds, then release all at once and rest for about fifteen seconds, noticing the difference. Breathe normally throughout.</p>
<p>Skip any area that is injured or painful, and do not strain.</p>` },
      { h: "The full script", html: `<ol>
<li><strong>Hands.</strong> Make two fists. Hold. Let go.</li>
<li><strong>Arms.</strong> Bend your elbows and tighten your upper arms. Hold. Let go.</li>
<li><strong>Shoulders.</strong> Lift them toward your ears. Hold. Drop them.</li>
<li><strong>Forehead.</strong> Raise your eyebrows high. Hold. Smooth it out.</li>
<li><strong>Eyes and cheeks.</strong> Squeeze your eyes shut. Hold. Soften.</li>
<li><strong>Jaw.</strong> Press your teeth together gently. Hold. Let the jaw hang loose.</li>
<li><strong>Neck.</strong> Press your head gently back into the chair or pillow. Hold. Release.</li>
<li><strong>Chest and back.</strong> Take a breath in and pull your shoulder blades together. Hold. Breathe out and let go.</li>
<li><strong>Stomach.</strong> Tighten it as if bracing. Hold. Let it go soft.</li>
<li><strong>Thighs.</strong> Press your knees together or tighten the muscles. Hold. Release.</li>
<li><strong>Calves.</strong> Point your toes toward your face. Hold. Release.</li>
<li><strong>Feet.</strong> Curl your toes down. Hold. Let go.</li>
</ol>
<p>Finish by scanning from head to feet. Where tension is left, breathe out and let that place soften. The whole sequence takes ten to fifteen minutes.</p>` },
      { h: "A five-minute version", html: `<p>Work in four blocks: both arms and hands together; face and neck; chest, shoulders and stomach; both legs and feet. Tense each block for five seconds and release for fifteen. Once you know the feeling, you can skip the tensing and simply release each area in turn.</p>` },
      { h: "What it is good for", html: `<p>Studies find that progressive muscle relaxation increases relaxation and reduces stress, and it is a standard part of treatment for anxiety and for trouble sleeping. It suits people who carry anxiety in the body: tight shoulders, clenched jaw, restless legs.</p>
<p>It works better with practice. Once a day for a week or two is a fair trial. In bed it pairs well with a slow <a href="../breathing-exercises-for-anxiety/">breathing exercise</a> or the <a href="../light-stream-exercise/">light stream</a>. If your mind is the part that will not settle, see <a href="../anxiety-at-night/">how to stop racing thoughts at night</a>.</p>` },
    ],
    faq: [
      { q: "How long does progressive muscle relaxation take?", a: "The full version takes ten to fifteen minutes. The short four-block version takes about five." },
      { q: "Should I tense as hard as I can?", a: "No. Firm enough to feel the muscle clearly, never to the point of pain or cramp. The release matters more than the tension." },
      { q: "Can I do it in bed to fall asleep?", a: "Yes. Many people use it for that. If you fall asleep before finishing, it has done its job." },
    ],
    sources: ["jacobson", "toussaint"],
  },
  "vagus-nerve-exercises": {
    metaTitle: "Vagus nerve exercises: what works and what is hype",
    description: "What the vagus nerve does, which calming exercises have research behind them, which are mostly hype, and a free timer for the one with the best evidence.",
    h1: "Vagus nerve exercises: what works",
    lead: "The vagus nerve is the main line of the body's \"rest and digest\" system, and many exercises claim to stimulate it. One has good evidence: slow breathing. Several others are harmless but oversold.",
    start: "breath-coherent",
    startLabel: "Start a slow breathing session",
    sections: [
      { h: "What the vagus nerve does", html: `<p>The vagus nerve runs from the brainstem to the heart, lungs and gut. When it is more active, heart rate slows and the body shifts toward rest. You cannot switch it on directly, but breathing is one input you control that affects it.</p>
<p>Researchers usually measure its activity through heart rate variability: the small, healthy changes in the time between heartbeats.</p>` },
      { h: "What has evidence: slow breathing", html: `<p>Breathing at about six breaths a minute, with the out-breath as long as or longer than the in-breath, raises heart rate variability while you do it. A 2022 analysis of more than two hundred studies found this effect during practice, right after it, and after weeks of regular sessions.</p>
<p>How to do it: breathe in gently through your nose for four or five seconds, and out for six. Keep the breaths soft, not big. Five minutes is a good session. The timer above paces it for you.</p>` },
      { h: "Plausible, with less evidence", html: `<ul>
<li><strong>Cold water on the face.</strong> Triggers the diving reflex, which briefly slows the heart. Real but short-lived; avoid it if you have a heart condition.</li>
<li><strong>Humming, singing, gargling.</strong> These lengthen the out-breath and involve muscles the vagus nerve supplies. Pleasant, and probably helpful mostly because they slow your breathing.</li>
<li><strong>Gentle exercise, good sleep, time with people you trust.</strong> All are linked with a calmer nervous system over time.</li>
</ul>` },
      { h: "Mostly hype", html: `<p>Ear massage, eye-movement tricks, special neck stretches and "reset in thirty seconds" routines are widely shared, with little or no research showing they act on the vagus nerve. Most are harmless. If one relaxes you, that is fine; it is just not doing what the label says.</p>
<p>Devices that stimulate the vagus nerve electrically are a separate, medical matter for a doctor.</p>` },
      { h: "The honest summary", html: `<p>You do not need to think about a nerve to calm down. Slow, gentle breathing with a long out-breath is the best-supported method, it is free, and it works within minutes. See more <a href="../breathing-exercises-for-anxiety/">breathing exercises</a>.</p>` },
    ],
    faq: [
      { q: "What is the quickest way to calm the vagus nerve?", a: "A few minutes of slow breathing with a long out-breath has the best evidence. Cold water on the face has a brief effect." },
      { q: "Do vagus nerve exercises cure anxiety?", a: "No. They can lower arousal in the moment and, with practice, may help you feel steadier. Ongoing anxiety is best assessed by a professional." },
      { q: "How often should I practise?", a: "Five minutes once or twice a day is the kind of amount used in studies. Regular short sessions seem to matter more than long ones." },
    ],
    sources: ["laborde", "zaccaro", "fincham"],
  },
  "for-therapists": {
    metaTitle: "For therapists: a free EMDR preparation tool for your clients",
    description: "Calmtide is a free, private tool therapists can give clients for stabilisation between sessions: calm place, butterfly hug, breathing and grounding.",
    h1: "For therapists and counsellors",
    lead: "Calmtide is a free tool you can hand to clients for the preparation and stabilisation side of the work: resourcing, self-soothing, paced breathing and grounding. There is no account and no cost, and nothing a client enters leaves their device.",
    start: "clinician",
    startLabel: "Open the in-session screen",
    sections: [
      { h: "What it is, and what it is not", html: `<p>Calmtide offers eleven guided exercises: calm place, butterfly hug, container, light stream, inner strength, the four elements, 5-4-3-2-1 grounding, and four paced-breathing patterns. Each one asks for a distress rating before and after, so clients can see what helps them.</p>
<p>It is deliberately limited for self-use. It never asks a client to bring up a distressing memory. Left-right stimulation is slow and comes in short sets with rests, a "Stop and ground" button is always on screen, and if a rating goes up the client is pointed to grounding and to support. It is a self-care tool, not therapy and not a medical device, and it has not itself been tested in a clinical trial.</p>` },
      { h: "Ways to use it with clients", html: `<ul>
<li><strong>In the preparation phase.</strong> Build a calm place or a container together in session, then ask the client to practise at home with the same exercise.</li>
<li><strong>Between sessions.</strong> A container exercise to close down after a hard session, grounding for difficult moments, slow breathing as a daily habit.</li>
<li><strong>On a waiting list.</strong> People waiting for a first appointment can start learning to steady themselves.</li>
<li><strong>In remote work.</strong> The client opens it in their own browser, on a phone or a computer. Nothing needs installing.</li>
<li><strong>In groups and teaching.</strong> For showing what bilateral stimulation and paced breathing look like.</li>
</ul>` },
      { h: "Links you can send", html: `<p>Each link opens one exercise directly, after a short safety check the first time.</p>
<ul>
<li><a href="../?start=calm-place">Calm place</a></li>
<li><a href="../?start=butterfly-hug">Butterfly hug</a></li>
<li><a href="../?start=container">Container</a></li>
<li><a href="../?start=light-stream">Light stream</a></li>
<li><a href="../?start=inner-strength">Inner strength</a></li>
<li><a href="../?start=grounding">5-4-3-2-1 grounding</a></li>
<li><a href="../?start=breath-coherent">Slow breathing</a></li>
</ul>
<p>A printable one-page handout with a QR code is available in <a href="../flyer/calmtide-flyer-en.pdf">English</a> and <a href="../flyer/calmtide-flyer-ar.pdf">Arabic</a>, for a waiting room or to give at the end of a session.</p>` },
      { h: "The in-session screen", html: `<p>Under "With my therapist" there is a second stimulation screen meant for use with you present, in the room or on a call. After a confirmation it allows faster speeds and longer sets than the self-guided screens, with visual, audio and tapping cues and your choice of path, colour and tone.</p>
<p>It provides the stimulation only. The protocol, the judgement and the relationship are yours.</p>` },
      { h: "Privacy", html: `<p>There are no accounts and no adverts. The website uses Google Analytics to count visits, but ratings and notes are stored only in the client's own browser or, in the desktop app, in an encrypted file on their computer. You cannot see a client's data, and neither can anyone else. Clients can show you their Progress screen, export their history as a file, or erase everything.</p>
<p>The code is open: anyone can read exactly what it does on <a href="https://github.com/sarabta/calmtide" rel="noopener">GitHub</a>.</p>` },
      { h: "Evidence and limits", html: `<p>The exercises are standard stabilisation and resourcing techniques from EMDR preparation and from trauma-informed practice. The evidence behind them varies. Slow breathing has several randomised trials. The butterfly hug and calm place are widely used in the field, with less controlled research. Laboratory work suggests fast eye movements can make positive images less vivid, which is one reason Calmtide keeps resourcing sets slow and short.</p>
<p>If you find a mistake, or something that should be safer, please open an issue on GitHub.</p>` },
    ],
    faq: [
      { q: "Is it free for clinics and services?", a: "Yes. It is free for everyone, with no licence, sign-up or limit on use. You can link to it, print the handout and use it in sessions." },
      { q: "Can I see my clients’ ratings?", a: "No. Nothing they enter leaves their device. They can show you the Progress screen or export a file if they choose to." },
      { q: "Does it work for remote sessions?", a: "Yes. The client opens it in their own browser. Left-right audio needs headphones." },
    ],
    sources: ["shapiro", "jarero", "hornsveld", "fincham"],
  },
  "how-it-works": {
    metaTitle: "How Calmtide works: a one-minute video tour",
    description: "Watch a one-minute tour of Calmtide, the free tool for easing anxiety: the safety check, the butterfly hug, the moving dot and breathing guides.",
    h1: "How Calmtide works",
    lead: "A one-minute tour: what you see when you open Calmtide, what the exercises look like, and where your information stays. The video is silent, with captions.",
    start: "calm-place",
    startLabel: "Start with the calm place exercise",
    sections: [
      { h: "What the video shows", html: `<ol>
<li><strong>A short safety check.</strong> The first time, Calmtide explains what it is and is not, and asks you to confirm you understand.</li>
<li><strong>A check-in.</strong> You rate how distressed you feel from 0 to 10, and it suggests where to start.</li>
<li><strong>The butterfly hug.</strong> Wings on the screen set a slow rhythm, and you tap along on your own shoulders.</li>
<li><strong>The moving dot.</strong> You follow a dot slowly from side to side, in short sets with a rest between them.</li>
<li><strong>Stop and ground.</strong> One button, always on screen, stops everything and walks you through coming back to the room.</li>
<li><strong>A breathing guide.</strong> A circle grows and shrinks to pace your breath, with a soft sound if you want to close your eyes.</li>
<li><strong>Your progress.</strong> A private record of what you practised and how you felt before and after.</li>
</ol>` },
      { h: "What you need", html: `<p>A phone, tablet or computer with a web browser. There is nothing to install and no account to create. Headphones are needed only for the left-right sounds. After the first visit it also works with no internet connection.</p>
<p>Everything you enter stays on your own device. Calmtide has no adverts, and visits are counted with Google Analytics only if you agree.</p>` },
      { h: "What it is, and what it is not", html: `<p>Calmtide is a self-care tool: calming exercises taken from the preparation stage of EMDR therapy, plus paced breathing and grounding. It is free for everyone.</p>
<p>It is not therapy, and it never asks you to bring up a distressing memory. Working through painful memories should be done with a trained therapist. If you are in danger or thinking about ending your life, call your local emergency number now.</p>` },
    ],
    faq: [
      { q: "Does the video have sound?", a: "No. It is silent and captioned, so you can watch it anywhere." },
      { q: "How long does an exercise take?", a: "Between two and ten minutes. You can stop at any moment." },
      { q: "Do I have to sign up or pay?", a: "No. There is no account, no subscription and no advertising." },
    ],
    sources: ["shapiro", "fincham"],
  },
};
