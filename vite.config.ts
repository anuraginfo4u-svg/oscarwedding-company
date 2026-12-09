import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import {defineConfig, type Plugin} from 'vite';

const COUPLE_IMAGE_ROOT = path.resolve(__dirname, 'public', 'Couplesimg');
const PUBLIC_IMAGE_ROOT = path.resolve(__dirname, 'public', 'images');
const MAX_COUPLE_IMAGE_DIMENSION = 1800;
const COUPLE_IMAGE_PREFIX = '/Couplesimg/';
const RESPONSIVE_IMAGE_WIDTHS = [480, 960, 1600, 2400];
const MAX_CACHED_PHOTO_BYTES = 4 * 1024 * 1024;
const MAX_CACHED_PHOTOS = 48;
const optimizedPhotoCache = new Map<
  string,
  {size: number; modifiedAt: number; buffer: Buffer}
>();
const pendingPhotoOptimizations = new Map<string, Promise<Buffer>>();

sharp.concurrency(2);

function collectImages(directory: string): string[] {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory, {withFileTypes: true}).flatMap((entry) => {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return collectImages(entryPath);
    return /\.(?:jpe?g)$/i.test(entry.name) ? [entryPath] : [];
  });
}

function collectResponsiveImages(directory: string): string[] {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory, {withFileTypes: true}).flatMap((entry) => {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return collectResponsiveImages(entryPath);
    return /\.(?:jpe?g|png)$/i.test(entry.name) ? [entryPath] : [];
  });
}

function collectCoupleImages(directory: string): string[] {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory, {withFileTypes: true})
    .filter((entry) => entry.isDirectory())
    .flatMap((entry) => collectImages(path.join(directory, entry.name)));
}

function getCoupleImagePath(url: string | undefined, root: string): string | undefined {
  if (!url) return undefined;

  let pathname: string;
  try {
    pathname = new URL(url, 'http://localhost').pathname;
  } catch {
    return undefined;
  }
  if (!pathname.startsWith(COUPLE_IMAGE_PREFIX)) return undefined;

  let relativePath: string;
  try {
    relativePath = decodeURIComponent(pathname.slice(COUPLE_IMAGE_PREFIX.length));
  } catch {
    return undefined;
  }

  const segments = relativePath.split('/');
  if (
    segments.length < 2 ||
    segments.some((segment) =>
      !segment || segment === '.' || segment === '..' || segment.includes('\\') || segment.includes(':'),
    )
  ) {
    return undefined;
  }

  const imagePath = path.resolve(root, ...segments);
  const relativeToRoot = path.relative(root, imagePath);
  if (
    !relativeToRoot ||
    relativeToRoot === '..' ||
    relativeToRoot.startsWith(`..${path.sep}`) ||
    path.isAbsolute(relativeToRoot) ||
    !/\.(?:jpe?g)$/i.test(imagePath)
  ) {
    return undefined;
  }

  const coupleDirectory = path.join(root, segments[0]);
  if (
    !fs.existsSync(coupleDirectory) ||
    !fs.statSync(coupleDirectory).isDirectory() ||
    !fs.existsSync(imagePath) ||
    !fs.statSync(imagePath).isFile()
  ) {
    return undefined;
  }

  return imagePath;
}

function optimizeCouplePhoto(filePath: string): Promise<Buffer> {
  return sharp(filePath, {failOn: 'none'})
    .rotate()
    .resize({
      width: MAX_COUPLE_IMAGE_DIMENSION,
      height: MAX_COUPLE_IMAGE_DIMENSION,
      fit: 'inside',
      withoutEnlargement: true,
    })
    .withIccProfile('srgb')
    .jpeg({quality: 82, mozjpeg: true})
    .toBuffer();
}

function getResponsiveImageRequest(url: string | undefined) {
  if (!url) return undefined;

  let pathname: string;
  try {
    pathname = new URL(url, 'http://localhost').pathname;
  } catch {
    return undefined;
  }

  const match = /^(\/(?:images|Couplesimg)\/.+\.(?:jpe?g|png))\.w(\d+)\.webp$/i.exec(pathname);
  if (!match) return undefined;

  const width = Number(match[2]);
  if (!Number.isInteger(width) || width < 1 || width > 2400) return undefined;

  const prefix = match[1].startsWith('/images/') ? '/images/' : '/Couplesimg/';
  const root = prefix === '/images/' ? PUBLIC_IMAGE_ROOT : COUPLE_IMAGE_ROOT;
  let relativePath: string;
  try {
    relativePath = decodeURIComponent(match[1].slice(prefix.length));
  } catch {
    return undefined;
  }

  const segments = relativePath.split('/');
  if (
    segments.some((segment) =>
      !segment || segment === '.' || segment === '..' || segment.includes('\\') || segment.includes(':'),
    )
  ) {
    return undefined;
  }

  const imagePath = path.resolve(root, ...segments);
  const relativeToRoot = path.relative(root, imagePath);
  if (
    relativeToRoot === '..' ||
    relativeToRoot.startsWith(`..${path.sep}`) ||
    path.isAbsolute(relativeToRoot) ||
    !fs.existsSync(imagePath) ||
    !fs.statSync(imagePath).isFile()
  ) {
    return undefined;
  }

  return {imagePath, width};
}

function deliverResponsiveImages(): Plugin {
  return {
    name: 'deliver-responsive-webp-images',
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        if (request.method !== 'GET') return next();
        const imageRequest = getResponsiveImageRequest(request.url);
        if (!imageRequest) return next();

        void sharp(imageRequest.imagePath, {failOn: 'none'})
          .rotate()
          .resize({width: imageRequest.width, withoutEnlargement: true})
          .withIccProfile('srgb')
          .webp({quality: 82, effort: 4})
          .toBuffer()
          .then((buffer) => {
            response.statusCode = 200;
            response.setHeader('Content-Type', 'image/webp');
            response.setHeader('Cache-Control', 'public, max-age=86400');
            response.setHeader('Content-Length', buffer.length);
            response.end(buffer);
          })
          .catch(next);
      });
    },
  };
}

async function writeResponsiveImageVariants(outputDirectory: string): Promise<{count: number; bytes: number}> {
  const sources = [...collectResponsiveImages(PUBLIC_IMAGE_ROOT), ...collectResponsiveImages(COUPLE_IMAGE_ROOT)];
  let count = 0;
  let bytes = 0;

  for (let index = 0; index < sources.length; index += 2) {
    const batch = await Promise.all(
      sources.slice(index, index + 2).flatMap(async (sourcePath) => {
        const metadata = await sharp(sourcePath, {failOn: 'none'}).metadata();
        if (!metadata.width) return [];

        const sourceWidth =
          metadata.orientation && metadata.orientation >= 5 && metadata.orientation <= 8
            ? metadata.height ?? metadata.width
            : metadata.width;
        const relativePath = path.relative(path.resolve(__dirname, 'public'), sourcePath);
        const targetDirectory = path.dirname(path.resolve(outputDirectory, relativePath));
        const extension = path.extname(sourcePath);
        const outputs: Array<{width: number; targetPath: string}> = [];
        for (const requestedWidth of RESPONSIVE_IMAGE_WIDTHS) {
          const width = Math.min(requestedWidth, sourceWidth);
          if (outputs.some((output) => output.width === width)) continue;
          const targetPath = path.join(
            targetDirectory,
            `${path.basename(sourcePath, extension)}${extension}.w${width}.webp`,
          );
          outputs.push({width, targetPath});
        }

        return Promise.all(
          outputs.map(async ({width, targetPath}) => {
            await fs.promises.mkdir(path.dirname(targetPath), {recursive: true});
            const info = await sharp(sourcePath, {failOn: 'none'})
              .rotate()
              .resize({width, withoutEnlargement: true})
              .withIccProfile('srgb')
              .webp({quality: 82, effort: 4})
              .toFile(targetPath);
            return info.size;
          }),
        );
      }),
    );
    for (const sizes of batch) {
      for (const size of sizes) {
        count += 1;
        bytes += size;
      }
    }
  }

  return {count, bytes};
}

function optimizeCouplePhotoDelivery(): Plugin {
  return {
    name: 'optimize-couple-photo-delivery',
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        if (request.method !== 'GET') return next();
        const filePath = getCoupleImagePath(request.url, COUPLE_IMAGE_ROOT);
        if (!filePath) return next();

        const source = fs.statSync(filePath);
        const cached = optimizedPhotoCache.get(filePath);
        let optimization = pendingPhotoOptimizations.get(filePath);

        if (cached && cached.size === source.size && cached.modifiedAt === source.mtimeMs) {
          optimizedPhotoCache.delete(filePath);
          optimizedPhotoCache.set(filePath, cached);
          optimization = Promise.resolve(cached.buffer);
        } else {
          if (cached) optimizedPhotoCache.delete(filePath);
          if (!optimization) {
            optimization = optimizeCouplePhoto(filePath);
            pendingPhotoOptimizations.set(filePath, optimization);
            const currentOptimization = optimization;
            void optimization.then(
              (buffer) => {
                if (pendingPhotoOptimizations.get(filePath) !== currentOptimization) return;
                pendingPhotoOptimizations.delete(filePath);
                if (buffer.length > MAX_CACHED_PHOTO_BYTES) return;
                optimizedPhotoCache.set(filePath, {
                  size: source.size,
                  modifiedAt: source.mtimeMs,
                  buffer,
                });
                if (optimizedPhotoCache.size > MAX_CACHED_PHOTOS) {
                  const oldestPath = optimizedPhotoCache.keys().next().value;
                  if (oldestPath) optimizedPhotoCache.delete(oldestPath);
                }
              },
              () => {
                if (pendingPhotoOptimizations.get(filePath) === currentOptimization) {
                  pendingPhotoOptimizations.delete(filePath);
                }
              },
            );
          }
        }

        const originalSize = source.size;
        void optimization
          .then((optimized) => {
            response.statusCode = 200;
            response.setHeader('Content-Type', 'image/jpeg');
            response.setHeader('Cache-Control', 'public, max-age=86400');

            if (optimized.length < originalSize) {
              response.setHeader('Content-Length', optimized.length);
              response.end(optimized);
              return;
            }

            response.setHeader('Content-Length', originalSize);
            const imageStream = fs.createReadStream(filePath);
            imageStream.on('error', (error) => {
              if (response.headersSent) {
                response.destroy(error);
              } else {
                next(error);
              }
            });
            imageStream.pipe(response);
          })
          .catch(next);
      });
    },
    async writeBundle() {
      const outputDirectory = path.resolve(__dirname, 'dist', 'Couplesimg');
      const files = collectCoupleImages(outputDirectory);
      let optimizedCount = 0;
      let bytesSaved = 0;

      for (let index = 0; index < files.length; index += 2) {
        const batch = await Promise.all(
          files.slice(index, index + 2).map(async (filePath) => {
            const sourcePath = path.resolve(COUPLE_IMAGE_ROOT, path.relative(outputDirectory, filePath));
            const originalSize = fs.statSync(sourcePath).size;
            const optimized = await optimizeCouplePhoto(sourcePath);
            return {filePath, originalSize, optimized};
          }),
        );

        for (const {filePath, originalSize, optimized} of batch) {
          if (optimized.length >= originalSize) continue;
          await fs.promises.writeFile(filePath, optimized);
          optimizedCount += 1;
          bytesSaved += originalSize - optimized.length;
        }
      }

      console.info(
        `[couple-photo-optimizer] Optimized ${optimizedCount}/${files.length} images; saved ${(bytesSaved / 1024 / 1024).toFixed(1)} MiB.`,
      );

      const responsive = await writeResponsiveImageVariants(path.resolve(__dirname, 'dist'));
      console.info(
        `[responsive-image-optimizer] Generated ${responsive.count} WebP variants (${(responsive.bytes / 1024 / 1024).toFixed(1)} MiB).`,
      );
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      deliverResponsiveImages(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      optimizeCouplePhotoDelivery(),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
    },
  };
});
