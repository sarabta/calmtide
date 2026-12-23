import type { ExtraGuide } from './types';
import { GUIDE as PANIC_SYMPTOMS } from './panic-attack-symptoms';
import { GUIDE as RELAXATION } from './relaxation-techniques';
import { GUIDE as SLEEP } from './how-to-fall-asleep';
import { GUIDE as SOCIAL } from './social-anxiety';
import { GUIDE as STRESS } from './stress-relief';
import { GUIDE as PTSD } from './ptsd-and-emdr';
import { GUIDE as NIGHTMARES } from './nightmares';
import { GUIDE as RACING_HEART } from './racing-heart-anxiety';
import { GUIDE as FEAR_OF_DEATH } from './fear-of-death';

/** Guides kept one per file, each in all four languages. Order here is the order in guide lists. */
export const EXTRA_GUIDES: ExtraGuide[] = [PANIC_SYMPTOMS, RELAXATION, SLEEP, SOCIAL, STRESS, PTSD, NIGHTMARES, RACING_HEART, FEAR_OF_DEATH];
