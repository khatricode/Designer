import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const assetDir = 'dist/assets';
const assets = await readdir(assetDir);
const jsName = assets.find(name => /^dev-.*\.js$/.test(name));
const cssName = assets.find(name => /^dev-.*\.css$/.test(name));
if (!jsName || !cssName) throw new Error('Vite output is missing the app bundle');

const [template, script, styles] = await Promise.all([
  readFile('dev.html', 'utf8'),
  readFile(join(assetDir, jsName), 'utf8'),
  readFile(join(assetDir, cssName), 'utf8'),
]);
if (script.includes('</script>') || styles.includes('</style>')) {
  throw new Error('Unsafe closing tag in generated bundle');
}
const marker = '<script type="module" src="/src/main.tsx"></script>';
if (!template.includes(marker)) throw new Error('Development entry point not found');
const standalone = template.replace(marker, () => `<style>${styles}</style><script>${script}</script>`);
await writeFile('index.html', standalone);
console.log('Wrote standalone index.html for direct browser opening');
