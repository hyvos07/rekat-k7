import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';

const photoDirectory = path.join(process.cwd(), 'public', 'assets', 'photos');

export type LocalPhoto = {
  id: string;
  src: string;
  title: string;
  alt: string;
  date: string;
  width: number;
  height: number;
};

function dimensions(file: string) {
  const data = readFileSync(path.join(photoDirectory, file));

  if (data.toString('ascii', 1, 4) === 'PNG') {
    return { width: data.readUInt32BE(16), height: data.readUInt32BE(20) };
  }

  if (data[0] === 0xff && data[1] === 0xd8) {
    let offset = 2;
    while (offset < data.length) {
      if (data[offset] !== 0xff) { offset += 1; continue; }
      while (data[offset] === 0xff) offset += 1;
      const marker = data[offset++];
      if (marker === 0xd8 || marker === 0xd9 || (marker >= 0xd0 && marker <= 0xd7)) continue;
      if (offset + 7 >= data.length) break;
      const segmentLength = data.readUInt16BE(offset);
      if ([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf].includes(marker)) {
        return { height: data.readUInt16BE(offset + 3), width: data.readUInt16BE(offset + 5) };
      }
      offset += segmentLength;
    }
  }

  return { width: 4, height: 3 };
}

const files = readdirSync(photoDirectory)
  .filter((file) => /\.(jpe?g|png|webp|avif)$/i.test(file))
  .sort((a, b) => b.localeCompare(a, undefined, { numeric: true, sensitivity: 'base' }));

export const photos: LocalPhoto[] = files.map((file) => {
  const filename = path.parse(file).name;
  const match = filename.match(/^(\d{8})_(.+)$/);
  const date = match?.[1] ?? '';
  const title = (match?.[2] ?? filename).replace(/[_]+/g, ' ').trim();
  const { width, height } = dimensions(file);

  return {
    id: filename,
    src: `/assets/photos/${encodeURIComponent(file).replace(/%2F/gi, '/')}`,
    title,
    alt: title ? `Foto kegiatan: ${title}` : 'Foto kegiatan REKAT K7',
    date,
    width,
    height,
  };
});
