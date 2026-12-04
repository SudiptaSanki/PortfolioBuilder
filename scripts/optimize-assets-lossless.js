/**
 * optimize-assets-lossless.js
 * Strictly lossless media optimizer for Portfolio Builder templates/.
 * 1. PNG files: tries lossless deflate recompression (compress_level=9 / optimize)
 *    via sharp and verifies 100% byte-for-byte decoded RGBA pixel equality before replacing.
 * 2. MP4 files: stream-copies with `ffmpeg -c copy -movflags +faststart` when `moov`
 *    is not already placed ahead of `mdat` (zero re-encoding).
 *
 * Never lossily re-encodes JPEGs or resizes/quantizes images.
 * Usage: node scripts/optimize-assets-lossless.js [--dry-run]
 */

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const repoRoot = path.resolve(__dirname, '..');
const templatesRoot = path.join(repoRoot, 'templates');
const dryRun = process.argv.includes('--dry-run');

let sharp;
try {
  sharp = require(path.join(repoRoot, 'scratch', 'node_modules', 'sharp'));
} catch {
  try {
    sharp = require('sharp');
  } catch {
    sharp = null;
  }
}

function walkAssets(dir, pngs = [], mp4s = []) {
  if (!fs.existsSync(dir)) return { pngs, mp4s };
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (['node_modules', '.git'].includes(entry.name)) continue;
      walkAssets(full, pngs, mp4s);
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (ext === '.png') pngs.push(full);
      else if (ext === '.mp4') mp4s.push(full);
    }
  }
  return { pngs, mp4s };
}

function hasFaststartMoov(filePath) {
  const buf = fs.readFileSync(filePath);
  let offset = 0;
  while (offset + 8 <= buf.length) {
    const size = buf.readUInt32BE(offset);
    const type = buf.toString('ascii', offset + 4, offset + 8);
    if (type === 'moov') return true;
    if (type === 'mdat') return false;
    if (size < 8) break;
    offset += size;
  }
  return false;
}

async function optimizePngs(pngFiles) {
  if (!sharp) {
    console.log('PNG check skipped: sharp not available.');
    return { scanned: pngFiles.length, optimized: 0, savedBytes: 0 };
  }

  let optimized = 0;
  let savedBytes = 0;

  for (const filePath of pngFiles) {
    const origBuf = fs.readFileSync(filePath);
    let origRaw;
    try {
      origRaw = await sharp(origBuf).ensureAlpha().raw().toBuffer();
    } catch {
      continue;
    }

    const candidates = [
      await sharp(origBuf).png({ compressionLevel: 9, adaptiveFiltering: true, effort: 10 }).toBuffer(),
      await sharp(origBuf).png({ compressionLevel: 9, adaptiveFiltering: false, effort: 10 }).toBuffer(),
    ];

    let bestBuf = origBuf;
    for (const cand of candidates) {
      if (cand.length >= bestBuf.length) continue;
      try {
        const candRaw = await sharp(cand).ensureAlpha().raw().toBuffer();
        if (candRaw.length === origRaw.length && candRaw.equals(origRaw)) {
          bestBuf = cand;
        }
      } catch {
        // Ignore candidate verification failure
      }
    }

    if (bestBuf.length < origBuf.length) {
      const saved = origBuf.length - bestBuf.length;
      optimized++;
      savedBytes += saved;
      if (!dryRun) {
        fs.writeFileSync(filePath, bestBuf);
      }
    }
  }

  return { scanned: pngFiles.length, optimized, savedBytes };
}

function optimizeMp4s(mp4Files) {
  let remuxed = 0;
  let alreadyFaststart = 0;

  for (const filePath of mp4Files) {
    if (hasFaststartMoov(filePath)) {
      alreadyFaststart++;
      continue;
    }
    if (dryRun) {
      remuxed++;
      continue;
    }

    const tmpOut = `${filePath}.faststart.tmp.mp4`;
    try {
      execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', filePath, '-c', 'copy', '-movflags', '+faststart', tmpOut]);
      const origProbe = execFileSync(
        'ffprobe',
        ['-v', 'error', '-show_entries', 'stream=codec_type,codec_name,width,height', '-of', 'json', filePath],
        { encoding: 'utf8' }
      );
      const nextProbe = execFileSync(
        'ffprobe',
        ['-v', 'error', '-show_entries', 'stream=codec_type,codec_name,width,height', '-of', 'json', tmpOut],
        { encoding: 'utf8' }
      );
      if (origProbe === nextProbe && hasFaststartMoov(tmpOut)) {
        fs.renameSync(tmpOut, filePath);
        remuxed++;
      } else if (fs.existsSync(tmpOut)) {
        fs.unlinkSync(tmpOut);
      }
    } catch {
      if (fs.existsSync(tmpOut)) fs.unlinkSync(tmpOut);
    }
  }

  return { scanned: mp4Files.length, remuxed, alreadyFaststart };
}

async function main() {
  const { pngs, mp4s } = walkAssets(templatesRoot);
  const pngResult = await optimizePngs(pngs);
  const mp4Result = optimizeMp4s(mp4s);

  console.log(
    `[optimize-assets-lossless${dryRun ? ' --dry-run' : ''}] ` +
    `PNGs: ${pngResult.optimized}/${pngResult.scanned} strictly lossless reduced (${(pngResult.savedBytes / 1024).toFixed(1)} KB saved) | ` +
    `MP4s: ${mp4Result.remuxed}/${mp4Result.scanned} stream-copied to +faststart (${mp4Result.alreadyFaststart} already faststart)`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
