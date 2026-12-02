import { cp, mkdir, readFile, readdir, rm, stat } from 'node:fs/promises';
import { dirname, join, resolve, sep, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
const omitted = new Set(['tests', 'package.json', 'README.md', 'LICENSE']);
for (const name of ['index.html','style.css','main.js','assets','projects']) {
  await cp(join(root,name),join(dist,name),{recursive:true,filter:source=>!omitted.has(basename(source))&&!basename(source).startsWith('.')});
}
let pages = 0, links = 0;
async function validate(directory) {
  for (const entry of await readdir(directory,{withFileTypes:true})) {
    const file = join(directory,entry.name);
    if (entry.isDirectory()) { await validate(file); continue; }
    if (!entry.name.endsWith('.html')) continue;
    pages++;
    const html = await readFile(file,'utf8');
    for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
      const href=match[1]; if (/^(?:[a-z]+:|#)/i.test(href)) continue;
      const clean=decodeURIComponent(href.split(/[?#]/)[0]); if (!clean) continue;
      let target=clean.startsWith('/')?join(dist,clean):resolve(dirname(file),clean);
      if (!target.startsWith(dist+sep)&&target!==dist) throw new Error(`Link escapes output: ${href}`);
      const info=await stat(target).catch(()=>null);
      if(!info) throw new Error(`Missing resource from ${file}: ${href}`);
      if(info.isDirectory()) target=join(target,'index.html');
      await stat(target);links++;
    }
  }
}
await validate(dist);
console.log(`Built ${pages} pages; validated ${links} local links and resources. Output: dist/`);
