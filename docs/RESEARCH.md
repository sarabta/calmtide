# Research behind Calmtide

Research was done before any code was written, in December 2026. This note records what was found, how solid it is, and how each
finding shaped the app. Where the evidence is thin, it says so.

## 1. Does EMDR help anxiety?

| Finding | Source | Confidence |
|---|---|---|
| EMDR therapy reduced anxiety (g = −0.71), panic (g = −0.62) and phobia (g = −0.45) across 17 RCTs, 647 participants. Effects were larger against passive controls. | Yunitri et al., 2020, *J Psychiatric Research* [(EMDRIA summary)](https://www.emdria.org/resource/the-effectiveness-of-eye-movement-desensitization-and-reprocessing-toward-anxiety-disorder-a-meta-analysis-of-randomized-controlled-trials-journal-of-psychiatric-research/) | Moderate |
| An umbrella review of meta-analyses agrees EMDR lowers anxiety on average, but its advantage over other active treatments is small and most underlying meta-analyses are low quality. | Antuña-Camblor et al., 2026, *J Anxiety Disorders* [(PubMed)](https://pubmed.ncbi.nlm.nih.gov/42880055/) | Moderate; abstract only |
| A 40-RCT meta-analysis (N = 2,064) found reductions in depression and anxiety, mainly versus passive or minimal controls. | [*J EMDR Practice and Research*](https://spj.science.org/doi/10.34133/jemdr.0033) | Moderate |
| EMDR is listed for PTSD by WHO (2023), ISTSS, NICE (2018) and APA (2025); recommendation strength differs between bodies. | [EMDRIA guideline list](https://www.emdria.org/about-emdr-therapy/emdr-and-ptsd/), [comparison of guidelines](https://connect.springerpub.com/content/sgremdr/13/4/247) | Secondary sources; exact grades not verified |

**All of this is therapist-delivered EMDR.** None of it is evidence for an app.

**Design consequence:** the app describes EMDR for anxiety as "promising but less certain" and never claims to treat anything.

## 2. Is self-administered EMDR safe?

| Finding | Source |
|---|---|
| Only one small primary study of self-administered EMDR existed in 2020; the authors conclude the risks and efficacy are unknown. | Waterman & Cooper, 2020, *BJPsych Open* [(full text)](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7576659/) |
| Risks named by clinicians: activating material that stays unresolved, unnoticed dissociation, and losing the structure of the eight-phase protocol. EMDRIA does not endorse self-administered trauma reprocessing. | Clinical practice sources (lower authority) |
| The stabilisation end of the protocol (butterfly hug, calm place, slow bilateral stimulation paired with positive imagery) is what clinicians describe as reasonable between sessions. | Clinical practice sources (lower authority) |
| Dissociation is the main screening concern in EMDR: not an automatic exclusion, but such clients need stabilisation first and a clinician trained to work with it. | [PESI clinical guide](https://www.pesi.com/blogs/how-to-know-when-your-client-is-ready-to-start-emdr-processing/), [EMDRIA](https://www.emdria.org/resource/eye-movement-desensitization-and-reprocessing-its-cautious-use-in-the-dissociative-disorder-dissociation) |

**Design consequences**

- The self-guided side contains **preparation-phase exercises only**. No exercise asks for a distressing memory.
- Fast, long reprocessing sets sit behind a separate, gated **With my therapist** screen.
- A self-check at first run asks about seizures / light sensitivity and about trauma, dissociation or crisis, and adjusts defaults and advice.
- **Stop & ground** (button or `Esc`) is available in every session. It silences everything and walks through orientation to the room.
- Distress is rated before and after. If it rose, or ends at 7 or above, the app says so plainly and shows support options.
- A unit test fails the build if any self-guided step exceeds 0.8 Hz, 12 passes or 4 sets.

## 3. Stimulation parameters

| Finding | Source | Confidence |
|---|---|---|
| Resource and calm-place work uses slow, short sets: roughly 4 to 12 passes, a few sets, stopping as soon as material turns negative. Reprocessing uses fast sets of 24 or more passes. | [Janina Fisher, modified RDI protocol](https://janinafisher.com/wp-content/uploads/2023/03/modemdr.pdf), [Springer RDI appendix](https://connect.springerpub.com/binary/sgrworks/69b3de5feeed0f7e/e87e63562e1961d86eebb2e98de990933fe0c03eb2eac567f3bcdeaa66ac068c/9780826194558_ap03.pdf) | Clinical consensus, not controlled trials |
| Whether bilateral stimulation adds anything to positive imagery is contested. | Hornsveld et al., 2011 [(EMDRIA)](https://www.emdria.org/?p=55667) concluded its value in resource installation is questionable; see also a [near-infrared spectroscopy study of stimulation during positive imagery](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5061320/) (not read in full) | Unsettled |
| Eye movements reduced the emotionality of memories more than tones; tones still beat recall alone; 64% of patients preferred tones. | de Jongh et al., 2013 [(PubMed)](https://pubmed.ncbi.nlm.nih.gov/23892070/) | One study, n = 64 |
| A registered trial uses 1.2 left-right cycles per second to load working memory during reprocessing. | [NCT06469333](https://clinicaltrials.gov/study/NCT06469333) | Protocol only |
| Existing tools offer dot, light bar, tones and controller rumble, with set counting and SUD / VoC logging. | Vendor pages (Bilateral Base, Mentalyc, Crown Counseling) | Marketing |

**Design consequences**

- Calm preset: **0.5 Hz, 8 passes, auto-rest**. Guided exercises use 6 passes × 2 to 3 sets. Self-guided speed is capped at 0.8 Hz.
- Therapist preset: **1.1 Hz, 24 passes**, manual start for each set, up to 2 Hz.
- Three channels (eyes, stereo sound, controller pulses) plus a butterfly-hug tapping pacer, so people can use what is comfortable.
- The in-app evidence page says outright that the imagery and breathing probably do a good share of the work.

## 4. Stabilisation exercises included

Calm / safe place, container, light stream and resource development are standard preparation-phase techniques
([overview](https://www.simplypsychology.org/about-emdr-therapy.html)). The butterfly hug was developed by Lucina Artigas and Ignacio Jarero
after Hurricane Pauline in Acapulco ([EMDRIA](https://www.emdria.org/?p=62226), [scripted protocol](https://connect.springerpub.com/content/book/978-0-8261-2245-2/part/part1/chapter/ch01));
its evidence is mostly field reports. The four elements exercise is Elan Shapiro's. All scripts in the app are written fresh, in plain language.

## 5. Breathing and grounding

| Finding | Source |
|---|---|
| Breathwork lowers self-reported stress, with a small effect on anxiety (g = −0.32), across randomised trials. | Fincham et al., 2023, *Scientific Reports* [(summary)](https://www.news-medical.net/news/20230113/Review-and-meta-analysis-suggests-breathwork-may-be-effective-for-improving-stress-and-mental-health.aspx) |
| Five minutes a day of cyclic sighing for a month improved mood more than mindfulness meditation (n = 111); state anxiety fell in all groups. | Balban et al., 2023, *Cell Reports Medicine* [(full text)](https://pmc.ncbi.nlm.nih.gov/articles/PMC9873947) |
| Slow-paced breathing gives reliable short-term cardiovascular changes and a modest drop in negative emotion; heart rhythm and breathing resonate near 6 breaths a minute. | [Mindfulness meta-analysis, 2024](https://link.springer.com/article/10.1007/s12671-023-02294-2), [5.5 breaths/min study](https://pubmed.ncbi.nlm.nih.gov/24380741/) |
| 5-4-3-2-1 grounding has no trials of its own; it is a low-risk, in-the-moment skill. | [Cleveland Clinic](https://health.clevelandclinic.org/54321-grounding-technique) |

**Design consequences:** four pacers (cyclic sighing, coherent 5.5 s / 5.5 s, box, 4 in / 6 out). When distress is 7 or higher the home screen
suggests grounding and breathing before any imagery.

## 6. Accessibility and visual safety

WCAG 2.3.1 limits flashing to three per second ([W3C](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html)).
The target here moves continuously and never flashes; it eases to rest at the centre at the start and end of each set. People who report
seizures or light sensitivity start with the visual channel off. The OS "reduce motion" preference removes interface transitions. No search
result gave EMDR-specific guidance on epilepsy, eye conditions or pregnancy, so the app tells people to check with their doctor rather than
making a claim.

## 7. Technology choice

Electron and Tauri are both sound for this in 2026 ([comparison](https://www.pkgpulse.com/guides/electron-vs-tauri-2026),
[security trade-offs](https://www.safeguard.sh/resources/blog/electron-vs-tauri-security-tradeoffs)). Electron was chosen because the animation
and Web Audio timing then run on one known Chromium on every platform, and because building needs only Node. The cost is a larger download
(about 100 MB against roughly 10 MB for Tauri). The standard hardening is applied and tested: context isolation, renderer sandbox, no Node
integration, a narrow validated IPC bridge, a strict Content-Security-Policy, and all navigation, pop-ups, permissions and network requests denied.

## Limits of this research

- Several numbers come from abstracts or secondary summaries rather than full papers; those rows are marked.
- The slow-versus-fast convention is clinical practice, not the result of a head-to-head trial.
- There is no trial of this app. Its effect on anxiety is unknown.
