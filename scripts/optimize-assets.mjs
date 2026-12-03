import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const projectRoot = process.cwd();
const sourceRoot = path.resolve(projectRoot, 'assets/source-images');
const outputRoot = path.resolve(projectRoot, 'public/assets');
const allowedSourceExtensions = new Set(['.jpg', '.jpeg', '.png', '.webp', '.tif', '.tiff', '.avif']);

async function listImages(directory) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const absolutePath = path.resolve(directory, entry.name);
    if (entry.isDirectory()) files.push(...await listImages(absolutePath));
    else if (allowedSourceExtensions.has(path.extname(entry.name).toLowerCase())) files.push(absolutePath);
  }

  return files;
}

const images = await listImages(sourceRoot);

for (const sourcePath of images) {
  const relativePath = path.relative(sourceRoot, sourcePath);
  const sourceName = path.basename(relativePath).toLowerCase();
  const relativeDirectory = path.dirname(relativePath);
  const isFavicon = sourceName === 'rekat-favicon.png';
  const isShareCard = sourceName === 'rekat-share.png';
  const outputExtension = isFavicon ? '.png' : isShareCard ? '.jpg' : '.webp';
  const outputName = `${path.parse(relativePath).name}${outputExtension}`;
  const outputPath = path.resolve(outputRoot, relativeDirectory, outputName);

  if (!outputPath.startsWith(`${outputRoot}${path.sep}`)) {
    throw new Error(`Output path escapes public assets: ${outputPath}`);
  }

  await fs.mkdir(path.dirname(outputPath), { recursive: true });
  const image = sharp(sourcePath).rotate();

  if (isFavicon) {
    await fs.copyFile(sourcePath, outputPath);
  } else if (isShareCard) {
    await image
      .resize(1200, 630, { fit: 'cover', position: 'centre' })
      .jpeg({ quality: 90, mozjpeg: true, chromaSubsampling: '4:4:4' })
      .toFile(outputPath);
  } else {
    await image
      .resize(1920, 1920, { fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 83, effort: 6, smartSubsample: true })
      .toFile(outputPath);
  }

  const inputBytes = (await fs.stat(sourcePath)).size;
  const outputBytes = (await fs.stat(outputPath)).size;
  console.log(`${relativePath}: ${inputBytes} -> ${outputName}: ${outputBytes} bytes`);
}

console.log(`Optimized ${images.length} images from ${path.relative(projectRoot, sourceRoot)}.`);
