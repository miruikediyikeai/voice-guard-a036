import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.resolve(root, '../algorithm_research_frontend/dist');
const dest = path.join(root, 'docs');
const manifest = JSON.parse(await fs.readFile(path.join(dist, 'methods/group_a036_voice_guard.json'), 'utf8'));
if (manifest.id !== 'group_a036_voice_guard' || manifest.examples.length < 3) throw Error('Missing A036 samples');
await fs.mkdir(dest, {recursive:true});
for (const file of ['assets', 'favicon.svg', 'methods', 'samples', 'templates']) {
  await fs.cp(path.join(dist, file), path.join(dest, file), {recursive:true});
}
const html = (await fs.readFile(path.join(dist, 'index.html'), 'utf8'))
  .replace(/<title>.*?<\/title>/,'<title>Voice Guard · A036 语音隐私保护</title>')
  .replace('</head>', '<script>if(!location.hash) history.replaceState(null, "", "#/methods/group_a036_voice_guard");</script>\n    <script defer src="./status.js"></script>\n  </head>');
await fs.writeFile(path.join(dest,'index.html'),html);
await fs.writeFile(path.join(dest,'.nojekyll'),'');
