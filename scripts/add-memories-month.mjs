#!/usr/bin/env node
/**
 * Full memories-month pipeline:
 *   1. Renames files in the source folder to the standard convention
 *      (hero.jpg, photo-01.jpg, video-01.mp4, …)
 *   2. Uploads directly from that folder to Cloudinary
 *   3. Creates the MDX file in content/memories/YYYY/month.mdx
 *
 * No files are ever written to public/ — the repo stays media-free.
 *
 * Usage:
 *   node scripts/add-memories-month.mjs <source-folder> [--hero <original-filename>]
 *
 * Examples:
 *   node scripts/add-memories-month.mjs ~/Desktop/Memories/Apr\ 2025
 *   node scripts/add-memories-month.mjs ~/Desktop/Memories/Apr\ 2025 --hero IMG_0512.jpeg
 *
 * Requires: CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET in .env.local
 */

import { readFileSync, writeFileSync, existsSync, readdirSync, renameSync } from 'fs';
import { resolve, extname, basename, dirname } from 'path';
import { fileURLToPath } from 'url';
import { homedir } from 'os';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');

// ── Parse CLI args ────────────────────────────────────────────────────────────

const args = process.argv.slice(2);
if (!args.length) {
  console.error('Usage: node scripts/add-memories-month.mjs <source-folder> [--hero <filename>]');
  process.exit(1);
}

const sourcePath = args[0].replace(/^~/, homedir());
const heroArg = (() => {
  const idx = args.indexOf('--hero');
  return idx !== -1 ? args[idx + 1] : null;
})();

if (!existsSync(sourcePath)) {
  console.error(`Source folder not found: ${sourcePath}`);
  process.exit(1);
}

// ── Parse month/year from folder name ────────────────────────────────────────

const MONTH_MAP = {
  jan: { num: 1,  name: 'january',   title: 'January' },
  feb: { num: 2,  name: 'february',  title: 'February' },
  mar: { num: 3,  name: 'march',     title: 'March' },
  apr: { num: 4,  name: 'april',     title: 'April' },
  may: { num: 5,  name: 'may',       title: 'May' },
  jun: { num: 6,  name: 'june',      title: 'June' },
  jul: { num: 7,  name: 'july',      title: 'July' },
  aug: { num: 8,  name: 'august',    title: 'August' },
  sep: { num: 9,  name: 'september', title: 'September' },
  oct: { num: 10, name: 'october',   title: 'October' },
  nov: { num: 11, name: 'november',  title: 'November' },
  dec: { num: 12, name: 'december',  title: 'December' },
};

const folderName = basename(sourcePath);
const yearMatch = folderName.match(/\b(20\d\d)\b/);
const monthMatch = folderName.match(/^([A-Za-z]+)/);

if (!yearMatch || !monthMatch) {
  console.error(`Cannot parse month/year from folder name: "${folderName}"`);
  console.error('Expected a format like "Apr 2025" or "March 2025"');
  process.exit(1);
}

const year = parseInt(yearMatch[1], 10);
const monthKey = monthMatch[1].slice(0, 3).toLowerCase();
const monthInfo = MONTH_MAP[monthKey];

if (!monthInfo) {
  console.error(`Unrecognised month in folder name: "${folderName}"`);
  process.exit(1);
}

const { num: monthNum, name: monthName, title: monthTitle } = monthInfo;
const monthPadded = String(monthNum).padStart(2, '0');
const cloudinaryFolder = `media/memories/${year}/${monthPadded}`;

console.log(`\nProcessing memories: ${monthTitle} ${year}`);
console.log(`  Source : ${sourcePath}`);
console.log(`  Cloudinary folder: ${cloudinaryFolder}\n`);

// ── Categorise source files ───────────────────────────────────────────────────

const IMAGE_EXTS = new Set(['.jpg', '.jpeg', '.png', '.heic', '.webp', '.gif']);
const VIDEO_EXTS = new Set(['.mp4', '.mov', '.avi', '.webm', '.m4v']);

// Skip already-renamed files so re-running is safe
const ALREADY_NAMED = /^(hero|photo-\d+|video-\d+)\./;

const allFiles = readdirSync(sourcePath)
  .filter(f => !f.startsWith('.') && !ALREADY_NAMED.test(f))
  .sort();

const imageFiles = allFiles.filter(f => IMAGE_EXTS.has(extname(f).toLowerCase()));
const videoFiles = allFiles.filter(f => VIDEO_EXTS.has(extname(f).toLowerCase()));

// Also pick up already-renamed files so we don't lose them on re-run
const alreadyImages = readdirSync(sourcePath).filter(f => /^(hero|photo-\d+)\./.test(f)).sort();
const alreadyVideos = readdirSync(sourcePath).filter(f => /^video-\d+\./.test(f)).sort();

if (imageFiles.length === 0 && videoFiles.length === 0 && alreadyImages.length === 0 && alreadyVideos.length === 0) {
  console.error('No image or video files found in source folder.');
  process.exit(1);
}

// ── Step 1: Rename in source folder ──────────────────────────────────────────

if (imageFiles.length > 0 || videoFiles.length > 0) {
  console.log('── Step 1: Renaming files in source folder ──');

  // Hero: --hero arg, or first image alphabetically
  const heroOriginal = heroArg ?? imageFiles[0];
  if (!heroOriginal) {
    console.error('No images found to designate as hero.');
    process.exit(1);
  }

  // Rename hero
  const heroExt = extname(heroOriginal).toLowerCase();
  const heroTarget = `hero${heroExt}`;
  renameSync(resolve(sourcePath, heroOriginal), resolve(sourcePath, heroTarget));
  console.log(`  ${heroOriginal} → ${heroTarget}`);

  // Rename remaining images
  const remainingImages = imageFiles.filter(f => f !== heroOriginal);
  for (let i = 0; i < remainingImages.length; i++) {
    const n = String(i + 1).padStart(2, '0');
    const ext = extname(remainingImages[i]).toLowerCase();
    const target = `photo-${n}${ext}`;
    renameSync(resolve(sourcePath, remainingImages[i]), resolve(sourcePath, target));
    console.log(`  ${remainingImages[i]} → ${target}`);
  }

  // Rename videos
  for (let i = 0; i < videoFiles.length; i++) {
    const n = String(i + 1).padStart(2, '0');
    const ext = extname(videoFiles[i]).toLowerCase();
    const target = `video-${n}${ext}`;
    renameSync(resolve(sourcePath, videoFiles[i]), resolve(sourcePath, target));
    console.log(`  ${videoFiles[i]} → ${target}`);
  }

  console.log();
} else {
  console.log('── Step 1: Files already renamed, skipping.\n');
}

// ── Re-read renamed files ─────────────────────────────────────────────────────

const renamedFiles = readdirSync(sourcePath).filter(f => ALREADY_NAMED.test(f)).sort();
const heroFile = renamedFiles.find(f => f.startsWith('hero.') || f.startsWith('hero.'));
const photoFiles = renamedFiles.filter(f => f.startsWith('photo-')).sort();
const videoFinalFiles = renamedFiles.filter(f => f.startsWith('video-')).sort();

if (!heroFile) {
  console.error('Expected a hero.* file after renaming — something went wrong.');
  process.exit(1);
}

// ── Step 2: Load Cloudinary credentials ──────────────────────────────────────

const envPath = resolve(ROOT, '.env.local');
const envVars = {};
for (const line of readFileSync(envPath, 'utf8').split('\n')) {
  const [key, ...rest] = line.split('=');
  if (key && rest.length) envVars[key.trim()] = rest.join('=').trim();
}

const CLOUD_NAME = 'dp6jefxzv';
const API_KEY = envVars.CLOUDINARY_API_KEY;
const API_SECRET = envVars.CLOUDINARY_API_SECRET;

if (!API_KEY || !API_SECRET) {
  console.error('Missing CLOUDINARY_API_KEY or CLOUDINARY_API_SECRET in .env.local');
  process.exit(1);
}

const { v2: cloudinary } = await import('cloudinary');
cloudinary.config({ cloud_name: CLOUD_NAME, api_key: API_KEY, api_secret: API_SECRET });

// ── Step 3: Upload to Cloudinary ──────────────────────────────────────────────

console.log('── Step 2: Uploading to Cloudinary ──');

async function upload(filename, publicId, resourceType = 'image') {
  const filePath = resolve(sourcePath, filename);
  process.stdout.write(`  ${filename} → ${publicId} ... `);
  const result = await cloudinary.uploader.upload(filePath, {
    public_id: publicId,
    resource_type: resourceType,
    overwrite: true,
    unique_filename: false,
  });
  console.log('✓');
  return result.secure_url;
}

const heroUrl = await upload(heroFile, `${cloudinaryFolder}/hero`);

const photoUrls = [];
for (const f of photoFiles) {
  const stem = f.replace(/\.[^.]+$/, ''); // e.g. "photo-01"
  photoUrls.push(await upload(f, `${cloudinaryFolder}/${stem}`));
}

const videoUrls = [];
for (const f of videoFinalFiles) {
  const stem = f.replace(/\.[^.]+$/, ''); // e.g. "video-01"
  videoUrls.push(await upload(f, `${cloudinaryFolder}/${stem}`, 'video'));
}

console.log();

// ── Step 4: Write MDX ─────────────────────────────────────────────────────────

console.log('── Step 3: Writing MDX ──');

const mdxDir = resolve(ROOT, `content/memories/${year}`);
const mdxPath = resolve(mdxDir, `${monthName}.mdx`);

const photoLines = [
  ...photoUrls.map(src => `  - src: ${src}`),
  ...videoUrls.map(src => `  - src: ${src}\n    type: video`),
].join('\n');

const mdx = `---
title: ${monthTitle} ${year}
year: ${year}
month: ${monthNum}
monthName: ${monthTitle}
heroImage: ${heroUrl}
photos:
${photoLines}
---

A collection of moments from ${monthTitle} ${year}.
`;

writeFileSync(mdxPath, mdx, 'utf8');
console.log(`  ✓ content/memories/${year}/${monthName}.mdx`);
console.log(`\nDone! ${1 + photoFiles.length} images + ${videoFinalFiles.length} videos uploaded.\n`);
