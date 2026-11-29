#!/usr/bin/env node
// Photo library tool. Resizes a photo, uploads it to Cloudflare R2 (or a local
// folder with --local) and records it, with its tags, in photos.json.
//
//   npm run photos -- add ./owl.jpg --title "Barred owl" --tags wildlife,owl
//   npm run photos -- list
//   npm run photos -- tag <id> --tags wildlife,birds
//   npm run photos -- remove <id>
//
// R2 credentials are read from .env.local (see .env.example).

import { createHash } from 'node:crypto';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { parseArgs } from 'node:util';

const MANIFEST = 'photos.json';
const LOCAL_DIR = path.resolve('public/_photos');
const THUMB_WIDTH = 480;
const FULL_WIDTH = 2000;

const { values: opts, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    title: { type: 'string' },
    tags: { type: 'string' },
    description: { type: 'string' },
    taken: { type: 'string' },
    local: { type: 'boolean', default: false },
  },
});
const [command, target] = positionals;

function fail(message) {
  console.error(`Error: ${message}`);
  process.exit(1);
}

function parseTags(raw) {
  const tags = (raw ?? '')
    .split(',')
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean);
  return [...new Set(tags)];
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);
}

// ---------- Storage backends ----------

function localStorage() {
  const file = (key) => path.join(LOCAL_DIR, key);
  return {
    name: `local folder ${LOCAL_DIR}`,
    async get(key) {
      try {
        return await readFile(file(key));
      } catch (err) {
        if (err.code === 'ENOENT') return null;
        throw err;
      }
    },
    async put(key, body) {
      await mkdir(path.dirname(file(key)), { recursive: true });
      await writeFile(file(key), body);
    },
    async removePrefix(prefix) {
      await rm(file(prefix), { recursive: true, force: true });
    },
  };
}

async function r2Storage() {
  try {
    process.loadEnvFile('.env.local');
  } catch {
    // No .env.local; fall through to whatever is already in the environment.
  }
  const { R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET } = process.env;
  const missing = ['R2_ACCOUNT_ID', 'R2_ACCESS_KEY_ID', 'R2_SECRET_ACCESS_KEY', 'R2_BUCKET'].filter(
    (name) => !process.env[name],
  );
  if (missing.length) {
    fail(`missing ${missing.join(', ')}. Add them to .env.local, or pass --local to use a local folder.`);
  }
  const { S3Client, GetObjectCommand, PutObjectCommand, ListObjectsV2Command, DeleteObjectsCommand } =
    await import('@aws-sdk/client-s3');
  const client = new S3Client({
    region: 'auto',
    endpoint: `https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
    credentials: { accessKeyId: R2_ACCESS_KEY_ID, secretAccessKey: R2_SECRET_ACCESS_KEY },
  });
  return {
    name: `R2 bucket ${R2_BUCKET}`,
    async get(key) {
      try {
        const res = await client.send(new GetObjectCommand({ Bucket: R2_BUCKET, Key: key }));
        return Buffer.from(await res.Body.transformToByteArray());
      } catch (err) {
        if (err.name === 'NoSuchKey') return null;
        throw err;
      }
    },
    async put(key, body, contentType, cacheControl) {
      await client.send(
        new PutObjectCommand({
          Bucket: R2_BUCKET,
          Key: key,
          Body: body,
          ContentType: contentType,
          CacheControl: cacheControl,
        }),
      );
    },
    async removePrefix(prefix) {
      const listed = await client.send(
        new ListObjectsV2Command({ Bucket: R2_BUCKET, Prefix: `${prefix}/` }),
      );
      const objects = (listed.Contents ?? []).map((o) => ({ Key: o.Key }));
      if (objects.length) {
        await client.send(
          new DeleteObjectsCommand({ Bucket: R2_BUCKET, Delete: { Objects: objects } }),
        );
      }
    },
  };
}

// ---------- Manifest ----------

async function readManifest(storage) {
  const raw = await storage.get(MANIFEST);
  if (!raw) return { photos: [] };
  return JSON.parse(raw.toString('utf8'));
}

async function writeManifest(storage, manifest) {
  const body = Buffer.from(`${JSON.stringify(manifest, null, 2)}\n`);
  // Short cache so new photos show up quickly; the images themselves never change.
  await storage.put(MANIFEST, body, 'application/json', 'public, max-age=60');
}

// ---------- Commands ----------

async function add(storage) {
  if (!target) fail('give the path of the photo to add.');
  if (!opts.title) fail('--title is required.');
  const tags = parseTags(opts.tags);
  if (!tags.length) fail('--tags is required, for example --tags wildlife,owl');
  if (opts.taken && !/^\d{4}-\d{2}-\d{2}$/.test(opts.taken)) fail('--taken must be YYYY-MM-DD.');

  const { default: sharp } = await import('sharp');
  const original = await readFile(target);
  const hash = createHash('sha256').update(original).digest('hex').slice(0, 6);
  const id = `${slugify(opts.title)}-${hash}`;

  const manifest = await readManifest(storage);
  if (manifest.photos.some((p) => p.id === id)) fail(`this photo is already in the library as ${id}.`);

  // rotate() applies the camera's orientation. Sharp drops EXIF (including GPS) by default.
  const render = (width, quality) =>
    sharp(original)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality })
      .toBuffer({ resolveWithObject: true });
  const [thumb, full] = await Promise.all([render(THUMB_WIDTH, 76), render(FULL_WIDTH, 84)]);

  const immutable = 'public, max-age=31536000, immutable';
  const thumbKey = `photos/${id}/thumb.webp`;
  const fullKey = `photos/${id}/full.webp`;
  await storage.put(thumbKey, thumb.data, 'image/webp', immutable);
  await storage.put(fullKey, full.data, 'image/webp', immutable);

  const photo = {
    id,
    title: opts.title,
    ...(opts.description ? { description: opts.description } : {}),
    tags,
    ...(opts.taken ? { taken: opts.taken } : {}),
    thumb: thumbKey,
    full: fullKey,
    width: full.info.width,
    height: full.info.height,
    added: new Date().toISOString().slice(0, 10),
  };
  manifest.photos.unshift(photo);
  await writeManifest(storage, manifest);
  const kb = (n) => `${Math.round(n / 1024)} KB`;
  console.log(`Added ${id} to ${storage.name}`);
  console.log(`  full ${full.info.width}x${full.info.height} ${kb(full.data.length)}, thumb ${kb(thumb.data.length)}`);
  console.log(`  tags: ${tags.join(', ')}`);
}

async function list(storage) {
  const { photos } = await readManifest(storage);
  if (!photos.length) return console.log(`No photos in ${storage.name} yet.`);
  for (const p of photos) console.log(`${p.id}\n  ${p.title}  [${p.tags.join(', ')}]`);
  console.log(`\n${photos.length} photos in ${storage.name}`);
}

async function tag(storage) {
  if (!target) fail('give the id of the photo to retag (see "list").');
  const tags = parseTags(opts.tags);
  if (!tags.length) fail('--tags is required.');
  const manifest = await readManifest(storage);
  const photo = manifest.photos.find((p) => p.id === target);
  if (!photo) fail(`no photo with id ${target}.`);
  photo.tags = tags;
  await writeManifest(storage, manifest);
  console.log(`${photo.id} is now tagged: ${tags.join(', ')}`);
}

async function title(storage) {
  if (!target) fail('give the id of the photo to retitle (see "list").');
  if (!opts.title) fail('--title is required.');
  const manifest = await readManifest(storage);
  const photo = manifest.photos.find((p) => p.id === target);
  if (!photo) fail(`no photo with id ${target}.`);
  photo.title = opts.title;
  await writeManifest(storage, manifest);
  console.log(`${photo.id} is now titled: ${photo.title}`);
}

async function remove(storage) {
  if (!target) fail('give the id of the photo to remove (see "list").');
  const manifest = await readManifest(storage);
  if (!manifest.photos.some((p) => p.id === target)) fail(`no photo with id ${target}.`);
  // Update the manifest first so the site never points at a deleted image.
  manifest.photos = manifest.photos.filter((p) => p.id !== target);
  await writeManifest(storage, manifest);
  await storage.removePrefix(`photos/${target}`);
  console.log(`Removed ${target} from ${storage.name}`);
}

const commands = { add, list, tag, title, remove };
if (!commands[command]) {
  fail('usage: photos <add|list|tag|title|remove> [file or id] [--title] [--tags a,b] [--description] [--taken YYYY-MM-DD] [--local]');
}
const storage = opts.local ? localStorage() : await r2Storage();
await commands[command](storage);
