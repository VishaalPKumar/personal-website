#!/usr/bin/env node
/**
 * Uploads all images for goal detail pages to Cloudinary.
 * Places them under: media/goals/<slug>/photo-01.jpg, photo-02.jpg, …
 * (The first image becomes the hero and is also stored as hero.jpg)
 *
 * Usage:
 *   node scripts/upload-goal-images.mjs
 *
 * Requires: CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET in .env.local
 */

import { readFileSync, existsSync, readdirSync, statSync } from 'fs';
import { resolve, extname, dirname } from 'path';
import { fileURLToPath } from 'url';
import { homedir } from 'os';

const MAX_BYTES = 10 * 1024 * 1024; // 10 MB Cloudinary free-tier limit

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');

// ── Cloudinary credentials ────────────────────────────────────────────────────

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

// ── Goal config ───────────────────────────────────────────────────────────────

const IMAGE_EXTS = new Set(['.jpg', '.jpeg', '.png', '.heic', '.webp']);

const goals = [
  {
    slug: 'skydiving',
    sourceDir: `${homedir()}/Desktop/Memories/Skydiving`,
  },
  {
    slug: 'half-marathon',
    sourceDir: `${homedir()}/Desktop/Memories/Half Marathon`,
  },
  {
    slug: 'sketching',
    sourceDir: `${homedir()}/Desktop/Memories/Sketching`,
  },
];

// ── Upload helper ─────────────────────────────────────────────────────────────

async function upload(filePath, publicId) {
  process.stdout.write(`  uploading ${publicId} ... `);
  const result = await cloudinary.uploader.upload(filePath, {
    public_id: publicId,
    resource_type: 'image',
    overwrite: true,
    unique_filename: false,
  });
  console.log('✓');
  return result.secure_url;
}

// ── Process each goal ─────────────────────────────────────────────────────────

for (const goal of goals) {
  console.log(`\n── ${goal.slug} ──`);

  if (!existsSync(goal.sourceDir)) {
    console.error(`  ✗ Source folder not found: ${goal.sourceDir}`);
    continue;
  }

  const files = readdirSync(goal.sourceDir)
    .filter(f => {
      if (f.startsWith('.')) return false;
      if (!IMAGE_EXTS.has(extname(f).toLowerCase())) return false;
      const size = statSync(resolve(goal.sourceDir, f)).size;
      if (size > MAX_BYTES) {
        console.log(`  skipping ${f} (${(size / 1024 / 1024).toFixed(1)} MB — over 10 MB limit)`);
        return false;
      }
      return true;
    })
    .sort();

  if (files.length === 0) {
    console.log('  No images found, skipping.');
    continue;
  }

  const urls = [];
  for (let i = 0; i < files.length; i++) {
    const filePath = resolve(goal.sourceDir, files[i]);
    const n = String(i + 1).padStart(2, '0');
    const ext = extname(files[i]).toLowerCase();
    const publicId = `media/goals/${goal.slug}/photo-${n}`;
    const url = await upload(filePath, publicId);
    urls.push(url);
  }

  console.log(`\n  URLs for ${goal.slug}.mdx:`);
  console.log(`photos:`);
  for (const url of urls) {
    console.log(`  - ${url}`);
  }
}

console.log('\nDone!\n');
