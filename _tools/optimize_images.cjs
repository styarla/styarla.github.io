// Optional authoring step. GitHub Pages serves the checked-in WebP files directly.
const path = require('node:path');
const sharp = require('sharp');

const assets = path.resolve(__dirname, '../public/assets');
const photo = { quality: 92, smartSubsample: true };
const text = { lossless: true };

async function encode(source, options, width) {
  const input = path.join(assets, source);
  const suffix = width ? '-' + width : '';
  const output = input.slice(0, -path.extname(input).length) + suffix + '.webp';
  if (input === output) throw new Error('Refusing to overwrite ' + input);

  const image = sharp(input);
  if (width) image.resize({ width, withoutEnlargement: true });
  const info = await image.webp(options).toFile(output);
  console.log(path.basename(output), info.width, info.height, info.size);
}

async function generate() {
  await encode('baby2home/baby2home-comparison.png', text);
  await encode('dearborn/dearborn-personas.png', photo);
  await encode('dearborn/dearborn-personas.png', photo, 840);
  for (const name of ['Chat', 'Notes']) {
    await encode('study-buddy-app/' + name + '.png', text);
  }
  for (const name of ['find-buddy', 'buddy-info', 'paper-prototype', 'digital-prototype']) {
    await encode('study-buddy-app/' + name + '.png', photo);
  }
  for (const name of ['pouch', 'keychain']) {
    await encode('mastery/luna/' + name + '.webp', photo, 540);
  }
}

generate().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
