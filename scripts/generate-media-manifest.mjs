import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const projectRoot = process.cwd();
const imageRoots = ['public/images', 'public/Couplesimg'];
const imageExtensions = /\.(?:jpe?g|png)$/i;

async function collectImages(directory) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const filePath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectImages(filePath)));
    } else if (imageExtensions.test(entry.name)) {
      files.push(filePath);
    }
  }

  return files;
}

const dimensions = {};
for (const imageRoot of imageRoots) {
  const files = await collectImages(path.join(projectRoot, imageRoot));
  for (const filePath of files) {
    const metadata = await sharp(filePath, { failOn: 'none' }).metadata();
    if (!metadata.width || !metadata.height) {
      throw new Error(`Missing image dimensions: ${filePath}`);
    }

    const isRotated = metadata.orientation && metadata.orientation >= 5 && metadata.orientation <= 8;
    const relativePath = path.relative(path.join(projectRoot, 'public'), filePath).split(path.sep).join('/');
    dimensions[`/${relativePath}`] = {
      width: isRotated ? metadata.height : metadata.width,
      height: isRotated ? metadata.width : metadata.height,
    };
  }
}

const manifestPath = path.join(projectRoot, 'src/utils/mediaDimensions.ts');
const manifest = `export interface MediaDimensions {
  width: number;
  height: number;
}

export const MEDIA_DIMENSIONS: Record<string, MediaDimensions> = ${JSON.stringify(dimensions, null, 2)};
`;

await fs.writeFile(manifestPath, manifest, 'utf8');
console.info(`[media-manifest] Recorded dimensions for ${Object.keys(dimensions).length} images.`);
