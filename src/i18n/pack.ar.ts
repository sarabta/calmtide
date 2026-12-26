import { extraGuideList } from '../../web/extra/meta';
import { GUIDES_AR } from '../../web/guide-list';
import { EXERCISES_AR } from '../content/exercises.ar';
import type { Pack } from '../lib/i18n';
import ui from './ar.json';

const pack: Pack = { ui, exercises: EXERCISES_AR, guides: [...GUIDES_AR, ...extraGuideList('ar')] };
export default pack;
