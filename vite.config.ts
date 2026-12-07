import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import {defineConfig, type Plugin} from 'vite';

const COUPLE_IMAGE_ROOT = path.resolve(__dirname, 'public', 'Couplesimg');
const MAX_COUPLE_IMAGE_DIMENSION = 1800;
const COUPLE_IMAGE_PREFIX = '/Couplesimg/';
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
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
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
