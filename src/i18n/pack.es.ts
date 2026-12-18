import { GUIDES_ES } from '../../web/meta.es';
import { EXERCISES_ES } from '../content/exercises.es';
import type { Pack } from '../lib/i18n';
import ui from './es.json';

const pack: Pack = { ui, exercises: EXERCISES_ES, guides: GUIDES_ES };
export default pack;
