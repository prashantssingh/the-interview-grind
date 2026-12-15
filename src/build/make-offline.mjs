import { readdir, readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname, sep } from 'node:path';

const dist = resolve('dist');
const readAsset = async (url, relativeTo = dist) => {
  const file = url.startsWith('/') ? resolve(dist, '.' + url) : resolve(relativeTo, url);
  if (!file.startsWith(dist + sep)) throw new Error(`Unexpected export asset: ${url}`);
  return { file, contents: await readFile(file) };
};

let html = (await readFile(resolve(dist, 'index.html'), 'utf8')).replace(/[\t ]+$/gm, '');
html = html.replace(/<link\b(?=[^>]*\brel="(?:preload|modulepreload)")[^>]*>/gi, '');
html = html.replace(/^[\t ]+$/gm, '');

for (const match of html.matchAll(/<link\b(?=[^>]*\brel="stylesheet")[^>]*\bhref="([^"]+)"[^>]*>/gi)) {
  const { file, contents } = await readAsset(match[1]);
  let css = contents.toString();
  for (const font of css.matchAll(/url\((['"]?)([^)'"]+\.woff2)\1\)/gi)) {
    const { contents: bytes } = await readAsset(font[2], dirname(file));
    css = css.replace(font[0], `url(data:font/woff2;base64,${bytes.toString('base64')})`);
  }
  html = html.replace(match[0], () => `<style>${css}</style>`);
}

for (const match of html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"[^>]*><\/script>/gi)) {
  const { contents } = await readAsset(match[1]);
  const script = contents.toString().replace(/<\/script/gi, '<\\/script');
  html = html.replace(match[0], () => `<script>${script}</script>`);
}

const landmarks = await Promise.all(
  (await readdir(resolve(dist, 'landmarks'))).filter((name) => /\.(png|jpg)$/.test(name)).map(async (name) => {
    const { contents: bytes } = await readAsset(`landmarks/${name}`);
    const format = name.endsWith('.jpg') ? 'jpeg' : 'png';
    return [name, `data:image/${format};base64,${bytes.toString('base64')}`];
  }),
);
const landmarkAssets = JSON.stringify(Object.fromEntries(landmarks));
const titleFontLicense = await readFile(resolve(dist, 'fonts/title-OFL.txt'), 'utf8');
html = html.replace('</head>', () => `<script id="landmark-assets" type="application/json">${landmarkAssets}</script>
<script id="title-font-license" type="text/plain">${titleFontLicense}</script>
</head>`);

await writeFile('interview-grind-reader.html', html);
