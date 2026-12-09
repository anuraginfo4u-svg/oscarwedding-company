import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import ffmpegPath from 'ffmpeg-static';

const projectRoot = process.cwd();
const sourcePath = path.join(projectRoot, 'public/videos/IMG_20261206_202340_925.mp4');
const optimizedPath = path.join(projectRoot, 'public/videos/featured-wedding-film.mp4');
const posterPath = path.join(projectRoot, 'public/images/featured-wedding-film-poster.webp');

if (!ffmpegPath) {
  throw new Error('The ffmpeg-static binary is unavailable for this platform.');
}

async function exists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function isGitLfsPointer(filePath) {
  const handle = await fs.open(filePath, 'r');
  try {
    const buffer = Buffer.alloc(200);
    const {bytesRead} = await handle.read(buffer, 0, buffer.length, 0);
    return buffer.subarray(0, bytesRead).toString('utf8')
      .startsWith('version https://git-lfs.github.com/spec/v1');
  } finally {
    await handle.close();
  }
}

async function runFfmpeg(args) {
  await new Promise((resolve, reject) => {
    const process = spawn(ffmpegPath, args, { stdio: 'inherit' });
    process.once('error', reject);
    process.once('close', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`ffmpeg exited with code ${code}.`));
    });
  });
}

const sourceStat = await fs.stat(sourcePath);
const sourceIsGitLfsPointer = await isGitLfsPointer(sourcePath);
const outputStats = await Promise.all([optimizedPath, posterPath].map(async (filePath) => {
  if (!(await exists(filePath))) return undefined;
  return fs.stat(filePath);
}));
const force = process.argv.includes('--force');
const outputMissing = outputStats.some((stat) => !stat);
const needsOptimization =
  !sourceIsGitLfsPointer &&
  (
    force ||
    outputMissing ||
    outputStats.some((stat) => stat && sourceStat.mtimeMs > stat.mtimeMs)
  );

if (!needsOptimization) {
  if (sourceIsGitLfsPointer && outputMissing) {
    throw new Error(
      'The source video is a Git-LFS pointer and the optimized film/poster are missing.',
    );
  }
  console.info(
    sourceIsGitLfsPointer
      ? '[video-optimizer] Git-LFS source pointer detected; using committed H.264 film and poster.'
      : '[video-optimizer] H.264 film and WebP poster are up to date.',
  );
} else {
  await runFfmpeg([
    '-hide_banner',
    '-y',
    '-i',
    sourcePath,
    '-map',
    '0:v:0',
    '-map',
    '0:a?',
    '-c:v',
    'libx264',
    '-preset',
    'medium',
    '-crf',
    '21',
    '-pix_fmt',
    'yuv420p',
    '-c:a',
    'copy',
    '-movflags',
    '+faststart',
    optimizedPath,
  ]);
  await runFfmpeg([
    '-hide_banner',
    '-y',
    '-ss',
    '8',
    '-i',
    sourcePath,
    '-frames:v',
    '1',
    '-vf',
    'scale=960:-2',
    '-c:v',
    'libwebp',
    '-quality',
    '82',
    posterPath,
  ]);

  const optimizedStat = await fs.stat(optimizedPath);
  console.info(
    `[video-optimizer] Wrote H.264 film (${(optimizedStat.size / 1024 / 1024).toFixed(1)} MiB) and WebP poster.`,
  );
}
