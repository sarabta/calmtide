// Lists every English source string the interface can pass to t(): literal calls, plus the
// data tables that are translated at render time. Used by the unit test and when translating.
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const DATA_ARRAYS = new Set(['NAV', 'CATEGORY_LABEL', 'SENSES', 'PATHS', 'SHAPES', 'TONES', 'SUPPORT_LINES', 'GROUND_STEPS', 'EVIDENCE', 'SAFETY', 'INSIDE', 'FEELINGS', 'FREE_MEANS', 'WHO', 'FALLBACK', 'BREATH_PATTERNS', 'groups']);
const DATA_FUNCS = new Set(['greeting', 'suggestFor']);
const SKIP_PROPS = new Set(['name', 'icon', 'id', 'kind', 'slug', 'ids', 'sense_id']);

export function collectKeys(root = 'src') {
  const keys = new Set(['this computer', 'this device']);
  const files = [];
  const walkDir = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => (e.isDirectory() ? walkDir(path.join(d, e.name)) : /\.tsx?$/.test(e.name) && files.push(path.join(d, e.name))));
  walkDir(root);
  for (const file of files) {
    if (file.includes(`${path.sep}i18n${path.sep}`) || file.endsWith('exercises.ar.ts') || file.endsWith('Icon.tsx')) continue;
    const sf = ts.createSourceFile(file, fs.readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true, file.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
    const strings = (node, into) => {
      if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
        const parent = node.parent;
        const prop = ts.isPropertyAssignment(parent) ? parent.name.getText() : '';
        if (!SKIP_PROPS.has(prop) && /[A-Za-z]{2}/.test(node.text) && /[ A-Z]/.test(node.text)) into.add(node.text);
      }
      ts.forEachChild(node, (c) => strings(c, into));
    };
    const visit = (node) => {
      if (ts.isCallExpression(node) && node.expression.getText() === 't' && node.arguments[0] && (ts.isStringLiteral(node.arguments[0]) || ts.isNoSubstitutionTemplateLiteral(node.arguments[0]))) {
        keys.add(node.arguments[0].text);
      }
      if (ts.isVariableDeclaration(node) && DATA_ARRAYS.has(node.name.getText()) && node.initializer) strings(node.initializer, keys);
      if (ts.isFunctionDeclaration(node) && node.name && DATA_FUNCS.has(node.name.text) && node.body) strings(node.body, keys);
      ts.forEachChild(node, visit);
    };
    visit(sf);
  }
  return [...keys].sort();
}

if (import.meta.url === `file://${process.argv[1]}`) console.log(collectKeys().join('\n'));
