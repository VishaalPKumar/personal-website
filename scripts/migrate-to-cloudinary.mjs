#!/usr/bin/env node
/**
 * Migrates memories assets from public/media/memories/ to Cloudinary,
 * then updates all MDX frontmatter to use the Cloudinary URLs.
 *
 * Usage: node scripts/migrate-to-cloudinary.mjs
 * Requires: CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET in .env.local
 */

import { readFileSync, writeFileSync } from 'fs';
import { resolve, relative, dirname, basename, extname } from 'path';
import { fileURLToPath } from 'url';
import { readdirSync, statSync } from 'fs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');

// Load .env.local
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

// Configure Cloudinary
const { v2: cloudinary } = await import('cloudinary');
cloudinary.config({ cloud_name: CLOUD_NAME, api_key: API_KEY, api_secret: API_SECRET });

// --- Helpers ---

function walkDir(dir) {
  const results = [];
  for (const entry of readdirSync(dir)) {
    if (entry.startsWith('.')) continue;
    const full = resolve(dir, entry);
    if (statSync(full).isDirectory()) {
      results.push(...walkDir(full));
    } else {
      results.push(full);
    }
  }
  return results;
}

function publicPathToCloudinaryId(absolutePath) {
  // e.g. .../public/media/memories/2025/01/hero.jpg → memories/2025/01/hero
  const rel = relative(resolve(ROOT, 'public'), absolutePath);
  const withoutExt = rel.replace(/\.[^.]+$/, '');
  return withoutExt; // e.g. "media/memories/2025/01/hero"
}

function cloudinaryUrl(publicId, resourceType) {
  if (resourceType === 'video') {
    return `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/${publicId}`;
  }
  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${publicId}`;
}

// --- Upload all memories assets ---

const memoriesDir = resolve(ROOT, 'public/media/memories');
const allFiles = walkDir(memoriesDir);

const VIDEO_EXTS = new Set(['.mp4', '.mov', '.avi', '.webm']);

// Map from local relative path (as used in MDX) → Cloudinary URL
// e.g. "/media/memories/2025/01/hero.jpg" → "https://res.cloudinary.com/..."
const urlMap = {};

let uploaded = 0;
let skipped = 0;
let failed = 0;

console.log(`\nUploading ${allFiles.length} files to Cloudinary...\n`);

for (const filePath of allFiles) {
  const ext = extname(filePath).toLowerCase();
  const isVideo = VIDEO_EXTS.has(ext);
  const resourceType = isVideo ? 'video' : 'image';
  const publicId = publicPathToCloudinaryId(filePath);
  const localKey = '/' + relative(resolve(ROOT, 'public'), filePath); // e.g. /media/memories/2025/01/hero.jpg

  try {
    process.stdout.write(`  Uploading ${basename(filePath)} → ${publicId} ... `);
    const result = await cloudinary.uploader.upload(filePath, {
      public_id: publicId,
      resource_type: resourceType,
      overwrite: true,
      unique_filename: false,
    });
    urlMap[localKey] = result.secure_url;
    console.log(`✓ (${(result.bytes / 1024).toFixed(0)}KB)`);
    uploaded++;
  } catch (err) {
    console.log(`✗ ${err.message}`);
    failed++;
  }
}

console.log(`\nUploaded: ${uploaded}, Failed: ${failed}\n`);

if (failed > 0) {
  console.warn('Some uploads failed — MDX files will only be updated for successful uploads.\n');
}

// --- Update MDX files ---

const mdxDir = resolve(ROOT, 'content/memories');
const mdxFiles = walkDir(mdxDir).filter(f => f.endsWith('.mdx'));

console.log(`Updating ${mdxFiles.length} MDX files...\n`);

for (const mdxPath of mdxFiles) {
  let content = readFileSync(mdxPath, 'utf8');
  let changed = false;

  for (const [localPath, cdnUrl] of Object.entries(urlMap)) {
    // Match both with and without extension variants (jpg/jpeg)
    // The MDX uses the exact filename as stored on disk
    if (content.includes(localPath)) {
      content = content.replaceAll(localPath, cdnUrl);
      changed = true;
    }
  }

  if (changed) {
    writeFileSync(mdxPath, content, 'utf8');
    console.log(`  ✓ Updated ${relative(ROOT, mdxPath)}`);
  } else {
    console.log(`  – No changes: ${relative(ROOT, mdxPath)}`);
  }
}

console.log('\nDone! All memories assets migrated to Cloudinary.\n');
console.log('URL map summary:');
for (const [local, cdn] of Object.entries(urlMap)) {
  console.log(`  ${local}\n    → ${cdn}`);
}
