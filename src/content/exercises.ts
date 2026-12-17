import type { BreathPattern } from '../lib/breath';
import { getLang, t } from '../lib/i18n';
import { EXERCISES_AR } from './exercises.ar';
import type { Resources } from '../lib/types';

/**
 * Guided exercises.
 *
 * Everything here comes from the preparation / stabilisation side of EMDR practice
 * (calm place, butterfly hug, container, light stream, four elements, resource
 * strengthening) plus paced breathing and sensory grounding. None of it asks the person
 * to bring up a distressing memory: bilateral stimulation is only ever paired with
 * something calm or strong, in slow, short sets.
 */

export type Step =
  | { kind: 'read'; title: string; body: string[] }
  | { kind: 'input'; title: string; body: string[]; field: keyof Resources; placeholder: string }
  | { kind: 'pause'; title: string; body: string[]; seconds: number }
  | {
      kind: 'bls';
      title: string;
      body: string[];
      sets: number;
      passes: number;
      speedHz: number;
      /** what to show while resting between sets */
      between: string;
      /** self-tapping pacer instead of the moving dot */
      butterfly?: boolean;
    }
  | { kind: 'breath'; title: string; body: string[]; pattern: BreathPattern['id']; seconds: number }
  | { kind: 'senses'; title: string; body: string[] };

export type Category = 'resource' | 'breath' | 'ground';

export interface Exercise {
  id: string;
  title: string;
  category: Category;
  minutes: number;
  tagline: string;
  /** shown on the card, and what the exercise is good for */
  goodFor: string;
  steps: Step[];
}

const STOP_RULE =
  'If anything upsetting starts to come up, stop the set. Open your eyes, look around the room, and come back to something neutral. This exercise is only for strengthening what feels good.';

export const EXERCISES: Exercise[] = [
  {
    id: 'calm-place',
    title: 'Calm place',
    category: 'resource',
    minutes: 7,
    tagline: 'Build a place in your mind you can return to.',
    goodFor: 'A steady base. Worth doing first, and again whenever you like.',
    steps: [
      {
        kind: 'read',
        title: 'A place that feels calm',
        body: [
          'You are going to choose a place, real or imagined, where you feel calm or at ease. A beach, a room, a forest path, somewhere you once visited. It only has to feel good to you.',
          'Pick somewhere with no difficult memories attached. If a place brings up mixed feelings, choose another one.',
          STOP_RULE,
        ],
      },
      {
        kind: 'input',
        title: 'Name your place',
        body: ['A short name is enough. You will use it again in other exercises.'],
        field: 'calmPlace',
        placeholder: 'e.g. the olive grove at dusk',
      },
      {
        kind: 'pause',
        title: 'Step into {calmPlace}',
        body: [
          'Close your eyes if that is comfortable, or rest your gaze on one spot.',
          'What do you see there? What sounds are around you? What is the temperature, the light, the smell of the air?',
          'Notice where in your body the calm shows up.',
        ],
        seconds: 45,
      },
      {
        kind: 'bls',
        title: 'Let it settle in',
        body: [
          'Hold the picture of {calmPlace} and the pleasant feeling in your body.',
          'Follow the dot with your eyes, keeping your head still. Slow and easy.',
        ],
        sets: 3,
        passes: 6,
        speedHz: 0.5,
        between: 'Take a breath. What do you notice? If it feels good, go on.',
      },
      {
        kind: 'input',
        title: 'Choose a cue word',
        body: [
          'Pick one word that goes with this place and this feeling. Later, saying the word to yourself can help bring the feeling back.',
        ],
        field: 'cueWord',
        placeholder: 'e.g. still',
      },
      {
        kind: 'bls',
        title: 'Link the word',
        body: ['Bring up {calmPlace}, notice the feeling, and silently repeat your word: “{cueWord}”.'],
        sets: 3,
        passes: 6,
        speedHz: 0.5,
        between: 'Breathe. Say “{cueWord}” once more and notice your body.',
      },
      {
        kind: 'pause',
        title: 'Try it on your own',
        body: [
          'Let the image go for a moment. Now say “{cueWord}” to yourself and let {calmPlace} come back, without the dot.',
          'This is the part you can do anywhere: in a queue, before a meeting, in bed.',
        ],
        seconds: 30,
      },
    ],
  },
  {
    id: 'butterfly-hug',
    title: 'Butterfly hug',
    category: 'resource',
    minutes: 4,
    tagline: 'Slow, alternating taps you give yourself.',
    goodFor: 'Settling quickly, with no screen-watching needed. Easy to do anywhere.',
    steps: [
      {
        kind: 'read',
        title: 'How to do it',
        body: [
          'Cross your arms over your chest so each hand rests just below the opposite collarbone. You can hook your thumbs together to make a butterfly shape.',
          'Tap your hands alternately, left, right, left, right, slowly, like wings. Breathe gently into your belly.',
          'Let thoughts, sounds and feelings pass like clouds. You do not need to change or judge anything.',
          STOP_RULE,
        ],
      },
      {
        kind: 'bls',
        title: 'Tap along',
        body: ['Tap in time with the wings. Eyes closed or half-closed is fine; the sound will keep the pace.'],
        sets: 4,
        passes: 8,
        speedHz: 0.5,
        between: 'Rest your hands. Take one slow breath and notice how you feel.',
        butterfly: true,
      },
      {
        kind: 'pause',
        title: 'Notice',
        body: ['Let your hands rest. Scan from head to feet. What is a little softer than before?'],
        seconds: 20,
      },
    ],
  },
  {
    id: 'four-elements',
    title: 'Four elements',
    category: 'ground',
    minutes: 6,
    tagline: 'Earth, air, water, fire: a quick reset.',
    goodFor: 'Bringing stress down a notch during the day. Short enough to repeat.',
    steps: [
      {
        kind: 'pause',
        title: 'Earth: ground yourself',
        body: [
          'Put both feet flat on the floor. Feel the chair holding your weight.',
          'Look around and quietly name three things you can see. Then notice one thing you can hear.',
          'You are here, now, and this moment is safe enough.',
        ],
        seconds: 40,
      },
      {
        kind: 'breath',
        title: 'Air: breathe',
        body: ['Breathe a little slower and deeper than usual, letting the out-breath run long.'],
        pattern: 'long-exhale',
        seconds: 80,
      },
      {
        kind: 'pause',
        title: 'Water: relax',
        body: [
          'Notice whether there is saliva in your mouth. Make a little more: imagine biting into a lemon, or move your tongue around.',
          'When you are tense your mouth dries. Making saliva switches the relaxation response back on, and with it your ability to steer your thoughts.',
        ],
        seconds: 30,
      },
      {
        kind: 'bls',
        title: 'Fire: light up something good',
        body: [
          'Bring up {calmPlace}, or any image that feels good or strong. Notice where you feel it in your body.',
          'Follow the dot and let the feeling grow.',
        ],
        sets: 2,
        passes: 6,
        speedHz: 0.5,
        between: 'Breathe. Let the good feeling spread a little further.',
      },
      {
        kind: 'read',
        title: 'Carry it with you',
        body: [
          'Earth, air, water, fire. Some people wear a band on their wrist and run through the four each time they notice it.',
          'The aim is small and often: catching stress early, while it is still easy to bring down.',
        ],
      },
    ],
  },
  {
    id: 'container',
    title: 'Container',
    category: 'resource',
    minutes: 5,
    tagline: 'Set worries aside until you choose to return to them.',
    goodFor: 'A busy mind at bedtime, or thoughts that keep interrupting your day.',
    steps: [
      {
        kind: 'read',
        title: 'A place to put things down',
        body: [
          'Imagine a container strong enough to hold whatever is bothering you: a vault, a chest, a shipping container, a jar with a tight lid. It should close securely, and only you can open it.',
          'This is not about pushing things away for good. It is setting them down for now, so you can pick them up at a better time, ideally with someone to help.',
        ],
      },
      {
        kind: 'input',
        title: 'Describe your container',
        body: ['What is it made of? How does it lock?'],
        field: 'container',
        placeholder: 'e.g. a steel chest with a heavy lid',
      },
      {
        kind: 'pause',
        title: 'Put it all inside',
        body: [
          'Picture {container}. Without looking closely at any one thing, let the worries, images and to-do lists flow into it, like smoke or sand or sheets of paper.',
          'You do not need to go through them. Just let them move in.',
          'When everything that wants to go in is in, close it. Lock it the way it locks.',
        ],
        seconds: 60,
      },
      {
        kind: 'pause',
        title: 'Check the seal',
        body: [
          'Is it holding? If something is leaking, make it stronger: thicker walls, another lock, bury it, send it far away.',
          'Decide where it stays. You can come back to it when you choose.',
        ],
        seconds: 30,
      },
      {
        kind: 'bls',
        title: 'Rest in the space that is left',
        body: [
          'With {container} closed, notice the room in your mind and body. Pair that lighter feeling with the slow movement.',
        ],
        sets: 2,
        passes: 6,
        speedHz: 0.5,
        between: 'Breathe out slowly. Notice the space.',
      },
    ],
  },
  {
    id: 'light-stream',
    title: 'Light stream',
    category: 'resource',
    minutes: 6,
    tagline: 'Let a soothing light move through tension.',
    goodFor: 'Tightness in the body: a knot in the stomach, a tight chest, a tense jaw.',
    steps: [
      {
        kind: 'pause',
        title: 'Find the tension',
        body: [
          'Scan your body and find where the tension or unease sits most strongly right now.',
          'If it had a shape, what would it be? A size? A colour? A temperature? A texture?',
          'You are only describing a body sensation. There is no need to think about why it is there.',
        ],
        seconds: 40,
      },
      {
        kind: 'pause',
        title: 'Choose a healing colour',
        body: [
          'Which colour do you associate with calm or healing? Imagine light of that colour coming in through the top of your head.',
          'Its source is endless. The more you use, the more there is.',
        ],
        seconds: 20,
      },
      {
        kind: 'pause',
        title: 'Let the light flow',
        body: [
          'Direct the light towards the shape. Let it flow into and around it, vibrating gently through it.',
          'As it does, notice what happens to the shape, its size, its colour.',
          'Keep the light coming for as long as it changes.',
        ],
        seconds: 75,
      },
      {
        kind: 'pause',
        title: 'Fill your whole body',
        body: [
          'Now let the light move through all of you: head, neck, shoulders, down your arms to your fingertips; chest, belly, hips, down your legs and out through your feet.',
        ],
        seconds: 45,
      },
      {
        kind: 'bls',
        title: 'Keep what is good',
        body: ['Notice how your body feels now and pair it with the slow movement.'],
        sets: 2,
        passes: 6,
        speedHz: 0.5,
        between: 'Breathe. Stay with the ease in your body.',
      },
    ],
  },
  {
    id: 'inner-strength',
    title: 'Inner strength',
    category: 'resource',
    minutes: 7,
    tagline: 'Strengthen a quality you already have.',
    goodFor: 'Before something you are nervous about: a conversation, an exam, a journey.',
    steps: [
      {
        kind: 'read',
        title: 'Borrow from a good moment',
        body: [
          'Think of a quality that would help you right now: calm, courage, patience, confidence, feeling cared for.',
          'Then find a time you had it, even briefly. It can be small. It can also be a person, a figure from a story, or a symbol that carries that quality for you.',
          STOP_RULE,
        ],
      },
      {
        kind: 'input',
        title: 'Name the quality',
        body: ['One or two words.'],
        field: 'strength',
        placeholder: 'e.g. steady courage',
      },
      {
        kind: 'pause',
        title: 'Bring the moment back',
        body: [
          'Recall the time, person or image that holds {strength}. See it clearly. What do you hear? How are you standing or sitting?',
          'Find the feeling of {strength} in your body. Where does it live? Let your posture match it.',
        ],
        seconds: 45,
      },
      {
        kind: 'bls',
        title: 'Strengthen it',
        body: ['Hold the image and the body feeling of {strength}. Follow the dot.'],
        sets: 3,
        passes: 6,
        speedHz: 0.5,
        between: 'Breathe. Is the feeling the same, or stronger? If it stays good, continue.',
      },
      {
        kind: 'pause',
        title: 'Take it forward',
        body: [
          'Picture yourself in the next few days, carrying {strength} with you into an ordinary moment. Notice how you move and speak.',
          'Keep it simple and positive. If the scene turns stressful, let it go and return to the feeling itself.',
        ],
        seconds: 40,
      },
      {
        kind: 'bls',
        title: 'One more round',
        body: ['Stay with {strength} in your body.'],
        sets: 2,
        passes: 6,
        speedHz: 0.5,
        between: 'Breathe and notice.',
      },
    ],
  },
  {
    id: 'grounding',
    title: '5-4-3-2-1 grounding',
    category: 'ground',
    minutes: 3,
    tagline: 'Come back to the room through your senses.',
    goodFor: 'Racing thoughts, a wave of panic, or feeling far away from yourself.',
    steps: [
      {
        kind: 'senses',
        title: 'Notice what is here',
        body: ['Go slowly. Say each thing out loud or in your head, then tap a circle.'],
      },
      {
        kind: 'breath',
        title: 'Three slow breaths',
        body: ['Let each out-breath be long and unforced.'],
        pattern: 'long-exhale',
        seconds: 30,
      },
    ],
  },
  {
    id: 'breath-sigh',
    title: 'Cyclic sighing',
    category: 'breath',
    minutes: 5,
    tagline: 'Double inhale, long exhale.',
    goodFor: 'A fast way down from a spike of anxiety. Five minutes a day builds the effect.',
    steps: [
      {
        kind: 'read',
        title: 'How it works',
        body: [
          'Breathe in through your nose. Before breathing out, take a second, shorter sip of air to fill your lungs completely. Then let it all go slowly through your mouth.',
          'The long exhale is the part that slows you down. Keep it comfortable; if you feel light-headed, breathe normally for a while.',
        ],
      },
      {
        kind: 'breath',
        title: 'Cyclic sighing',
        body: ['Follow the circle.'],
        pattern: 'sigh',
        seconds: 300,
      },
    ],
  },
  {
    id: 'breath-coherent',
    title: 'Coherent breathing',
    category: 'breath',
    minutes: 5,
    tagline: 'Even breaths, about 5½ a minute.',
    goodFor: 'General tension and winding down. A good daily habit.',
    steps: [
      {
        kind: 'read',
        title: 'How it works',
        body: [
          'Breathe in and out through your nose, evenly, a little slower than feels natural: about five and a half seconds each way.',
          'At this pace your heart rhythm and breathing fall into step. No need to breathe deeply; smooth matters more than big.',
        ],
      },
      {
        kind: 'breath',
        title: 'Coherent breathing',
        body: ['Follow the circle.'],
        pattern: 'coherent',
        seconds: 300,
      },
    ],
  },
  {
    id: 'breath-box',
    title: 'Box breathing',
    category: 'breath',
    minutes: 4,
    tagline: 'In, hold, out, hold. Four counts each.',
    goodFor: 'Steadying focus before something demanding.',
    steps: [
      {
        kind: 'read',
        title: 'How it works',
        body: [
          'Breathe in for four, hold for four, out for four, rest for four. The holds should feel easy. If they do not, shorten them or switch to coherent breathing.',
        ],
      },
      {
        kind: 'breath',
        title: 'Box breathing',
        body: ['Follow the circle.'],
        pattern: 'box',
        seconds: 240,
      },
    ],
  },
  {
    id: 'breath-478',
    title: '4-7-8 breathing',
    category: 'breath',
    minutes: 2,
    tagline: 'In for four, hold for seven, out for eight.',
    goodFor: 'Winding down at bedtime. Four rounds are enough to begin with.',
    steps: [
      {
        kind: 'read',
        title: 'How it works',
        body: [
          'Breathe in quietly through your nose for four, hold for seven, then breathe out slowly through your mouth for eight. The long hold and longer exhale slow everything down.',
          'Begin with four rounds. If the hold feels like a strain, or you feel light-headed, stop and breathe normally; cyclic sighing is a gentler alternative. Skip breath-holds if you are pregnant or have a heart or lung condition, unless your doctor agrees.',
        ],
      },
      {
        kind: 'breath',
        title: '4-7-8 breathing',
        body: ['Follow the circle for four rounds.'],
        pattern: '478',
        seconds: 76,
      },
    ],
  },
];

export const SENSES: { count: number; sense: string; hint: string }[] = [
  { count: 5, sense: 'things you can see', hint: 'Colours, shapes, light and shadow.' },
  { count: 4, sense: 'things you can feel', hint: 'Your feet in your shoes, the chair, the air on your skin.' },
  { count: 3, sense: 'things you can hear', hint: 'Near sounds and far ones.' },
  { count: 2, sense: 'things you can smell', hint: 'Or two smells you like, if nothing is in the air.' },
  { count: 1, sense: 'thing you can taste', hint: 'Or one slow sip of water.' },
];

/** Text of one exercise in another language: same steps in the same order, words only. */
export interface ExerciseText {
  title: string;
  tagline: string;
  goodFor: string;
  steps: { title: string; body: string[]; between?: string; placeholder?: string }[];
}

function localize(ex: Exercise): Exercise {
  if (getLang() !== 'ar') return ex;
  const ar = EXERCISES_AR[ex.id];
  if (!ar) return ex;
  return {
    ...ex,
    title: ar.title,
    tagline: ar.tagline,
    goodFor: ar.goodFor,
    steps: ex.steps.map((step, i) => ({ ...step, ...(ar.steps[i] ?? {}) }) as Step),
  };
}

/** Exercises in the current interface language. */
export const allExercises = (): Exercise[] => EXERCISES.map(localize);

export function exerciseById(id: string): Exercise | undefined {
  const found = EXERCISES.find((e) => e.id === id);
  return found && localize(found);
}

const FALLBACK: Resources = {
  calmPlace: 'your calm place',
  cueWord: 'calm',
  container: 'your container',
  strength: 'that strength',
};

/** Fill {calmPlace}-style placeholders from what the person has saved. */
export function fill(text: string, r: Resources): string {
  return text.replace(/\{(\w+)\}/g, (_m, key: string) => {
    const k = key as keyof Resources;
    return (r[k] && r[k].trim()) || (FALLBACK[k] ? t(FALLBACK[k]) : '');
  });
}

/** Pick exercises that suit how distressed the person says they are (0 – 10). */
export function suggestFor(sud: number): { ids: string[]; message: string } {
  if (sud >= 7) {
    return {
      ids: ['grounding', 'breath-sigh', 'butterfly-hug'],
      message:
        'That is a lot to be carrying. Start by coming back to the room, then slow your breathing. Imagery can wait until things have eased a little.',
    };
  }
  if (sud >= 4) {
    return {
      ids: ['butterfly-hug', 'breath-sigh', 'four-elements'],
      message: 'Something to bring it down a notch: slow taps, a long exhale, or a quick four-step reset.',
    };
  }
  return {
    ids: ['calm-place', 'inner-strength', 'breath-coherent'],
    message: 'A good moment to build your resources. They are easiest to strengthen when you are fairly settled.',
  };
}
