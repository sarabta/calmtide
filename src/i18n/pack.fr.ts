import { extraGuideList } from '../../web/extra/meta';
import { GUIDES_FR } from '../../web/meta.fr';
import { EXERCISES_FR } from '../content/exercises.fr';
import type { Pack } from '../lib/i18n';
import ui from './fr.json';

const pack: Pack = { ui, exercises: EXERCISES_FR, guides: [...GUIDES_FR, ...extraGuideList('fr')] };
export default pack;
