import { createServer } from 'node:http';
import {
  cpSync,
  existsSync,
  lstatSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  realpathSync,
  renameSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, extname, join, relative, resolve, isAbsolute, sep } from 'node:path';
import { MONOREPO_ROOT, discoverCourses, hasCourseBuildArtifacts } from './lib/courses.mjs';
import { runCommand, runPool } from './lib/pool.mjs';
import { renderHubHtml } from './lib/preview-html.mjs';
import { writeCourseSiteSeoArtifacts } from './lib/preview-seo.mjs';
import { siteRevision, writeSiteNotices } from './site-notices.mjs';

const npmBin = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const HUB_DIR = join(MONOREPO_ROOT, 'preview');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
};

const WORKER_CONCURRENCY = 4;

export async function buildPreviewHub({
  concurrency = WORKER_CONCURRENCY,
  env = process.env,
} = {}) {
  const courses = discoverCourses(MONOREPO_ROOT);
  const skipBuild = env.LINEARBITS_SKIP_COURSE_BUILD === '1';
  const results = await runPool(courses, concurrency, async (course) => {
    const canSkip = skipBuild && course.isTs && hasCourseBuildArtifacts(course);
    const courseEnv = {
      ...env,
      LINEARBITS_SKIP_COURSE_BUILD: canSkip ? '1' : '0',
    };
    const res = await runCommand(npmBin, ['run', 'pages:build', '-w', course.packageName], {
      cwd: MONOREPO_ROOT,
      env: courseEnv,
    });
    return { course, ...res };
  });

  const failed = [];
  for (const res of results) {
    console.log(`\n=== [${res.course.packageName}] pages:build ===`);
    if (res.stdout) process.stdout.write(res.stdout);
    if (res.stderr) process.stderr.write(res.stderr);
    if (res.error || res.status !== 0) failed.push(res.course.packageName);
  }
  if (failed.length) {
    throw new Error(`Preview build failed for ${failed.join(', ')}.`);
  }

  installPreviewHub(courses, HUB_DIR);
  console.log(`\n✓ Built unified preview hub for ${courses.length} courses at ${HUB_DIR}`);
}

const SHARED_COURSE_JS_RE = /<script\s+src="(?:\.\.?\/)*assets\/course\.js"(\s+defer)?\s*><\/script>/g;

function walkHtmlFiles(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const abs = join(dir, entry.name);
    if (entry.isDirectory()) walkHtmlFiles(abs, out);
    else if (entry.name.endsWith('.html')) out.push(abs);
  }
  return out;
}

function deduplicateSharedCourseJs(stage, courses) {
  if (courses.length < 2) return;
  const assetPaths = courses.map((course) => join(stage, course.slug, 'assets', 'course.js'));
  if (!assetPaths.every((path) => existsSync(path) && statSync(path).isFile())) return;
  const firstBytes = readFileSync(assetPaths[0]);
  if (!assetPaths.slice(1).every((path) => firstBytes.equals(readFileSync(path)))) return;

  const sharedPath = join(stage, 'assets', 'course.js');
  mkdirSync(dirname(sharedPath), { recursive: true });
  writeFileSync(sharedPath, firstBytes);
  for (const course of courses) {
    for (const htmlPath of walkHtmlFiles(join(stage, course.slug))) {
      const html = readFileSync(htmlPath, 'utf8');
      const sharedRel = relative(dirname(htmlPath), sharedPath).split(sep).join('/');
      const updated = html.replace(
        SHARED_COURSE_JS_RE,
        (_, deferAttr = '') => `<script src="${sharedRel}"${deferAttr}></script>`,
      );
      if (updated !== html) writeFileSync(htmlPath, updated, 'utf8');
    }
  }
  for (const path of assetPaths) rmSync(path);
}

const SUITE_NAV_RE = /<nav class="suite-nav"[^>]*>/g;
const HUB_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"></path></svg>';

/** Course pages are also built alone, where no hub exists, so the hub adds the way back. */
function linkCoursePagesToHub(stage, courses) {
  for (const course of courses) {
    for (const htmlPath of walkHtmlFiles(join(stage, course.slug))) {
      const html = readFileSync(htmlPath, 'utf8');
      const hub = relative(dirname(htmlPath), join(stage, 'index.html')).split(sep).join('/');
      const linked = html.replace(SUITE_NAV_RE, (nav) => `${nav}<a href="${hub}" class="suite-link">${HUB_ICON}All courses</a>`);
      if (linked !== html) writeFileSync(htmlPath, linked, 'utf8');
    }
  }
}

export function installPreviewHub(courses, destination) {
  if (!courses.length) throw new Error('No course previews to publish');
  const parent = dirname(destination);
  const revision = siteRevision();
  const stage = mkdtempSync(join(parent, '.preview-new-'));
  let previous;
  try {
    for (const course of courses) {
      const source = join(course.dir, 'preview');
      if (!/^[a-z0-9][a-z0-9-]*$/.test(course.slug)) throw new Error(`Invalid course slug: ${course.slug}`);
      const target = join(stage, course.slug);
      if (existsSync(target)) throw new Error(`Duplicate course preview: ${course.slug}`);
      cpSync(source, target, {
        recursive: true,
        filter(path) {
          if (lstatSync(path).isSymbolicLink()) throw new Error(`Linked preview entry: ${path}`);
          return true;
        },
      });
      const index = join(target, 'index.html');
      if (!existsSync(index) || !statSync(index).isFile() || !readFileSync(index, 'utf8').trim()) {
        throw new Error(`Missing course preview: ${course.slug}`);
      }
    }
    deduplicateSharedCourseJs(stage, courses);
    linkCoursePagesToHub(stage, courses);
    const source = writeSiteNotices(stage, courses, revision);
    writeFileSync(join(stage, 'index.html'), renderHubHtml(courses, { source }), 'utf8');
    writeCourseSiteSeoArtifacts(stage, courses);
    if (existsSync(destination)) {
      if (!lstatSync(destination).isDirectory()) throw new Error('Expected a preview directory');
      previous = mkdtempSync(join(parent, '.preview-old-'));
      renameSync(destination, join(previous, 'hub'));
    }
    try {
      renameSync(stage, destination);
    } catch (error) {
      if (previous) renameSync(join(previous, 'hub'), destination);
      throw error;
    }
    if (previous) rmSync(previous, { recursive: true, force: true });
  } finally {
    rmSync(stage, { recursive: true, force: true });
  }
}

function insidePreview(root, file) {
  const rel = relative(realpathSync(root), realpathSync(file));
  return !isAbsolute(rel) && rel.split(sep)[0] !== '..';
}

export function previewServer(root = HUB_DIR) {
  return createServer((req, res) => {
    if (!['GET', 'HEAD'].includes(req.method)) {
      res.writeHead(405, { Allow: 'GET, HEAD' });
      return res.end();
    }
    let route;
    try {
      route = decodeURIComponent((req.url ?? '/').split('?')[0]);
      if (!route.startsWith('/') || route.includes('\0')) throw new Error();
    } catch {
      res.writeHead(400);
      return res.end('Bad Request');
    }
    let file = resolve(root, `.${route}`);
    const rel = relative(root, file);
    if (isAbsolute(rel) || rel.split(sep)[0] === '..') {
      res.writeHead(403);
      return res.end('Forbidden');
    }
    try {
      if (!insidePreview(root, file)) {
        res.writeHead(404);
        return res.end('Not Found');
      }
      if (statSync(file).isDirectory()) {
        if (!route.endsWith('/')) {
          const reqUrl = req.url ?? '';
          const rawSearch = reqUrl.includes('?') ? reqUrl.slice(reqUrl.indexOf('?')) : '';
          const search = rawSearch ? encodeURI(rawSearch).replace(/[\r\n]/g, '') : '';
          const last = route.split('/').at(-1);
          const location =
            last === '.' || last === '..'
              ? '/' + (rel ? rel.split(sep).map(encodeURIComponent).join('/') + '/' : '') + search
              : './' + encodeURIComponent(last) + '/' + search;
          res.writeHead(308, { Location: location });
          return res.end();
        }
        file = join(file, 'index.html');
        if (!insidePreview(root, file)) {
          res.writeHead(404);
          return res.end('Not Found');
        }
      }
      const info = statSync(file);
      if (!info.isFile()) {
        res.writeHead(404);
        return res.end('Not Found');
      }
      const bytes = req.method === 'HEAD' ? undefined : readFileSync(file);
      res.writeHead(200, {
        'Content-Type': MIME_TYPES[extname(file).toLowerCase()] ?? 'application/octet-stream',
        'Content-Length': bytes?.length ?? info.size,
      });
      res.end(bytes);
    } catch (err) {
      if (err && (err.code === 'ENOENT' || err.code === 'ENOTDIR')) {
        res.writeHead(404);
        return res.end('Not Found');
      }
      res.writeHead(500);
      res.end('Internal Server Error');
    }
  });
}

function servePreviewHub(port) {
  const server = previewServer();
  server.on('error', (error) => {
    console.error(error.code === 'EADDRINUSE'
      ? `Port ${port} is already in use. Stop that server or pass --port <port>.`
      : error.message);
    process.exitCode = 1;
  });
  server.listen(port, '127.0.0.1', () => {
    console.log(`LinearBits Courses Preview Hub listening at http://127.0.0.1:${server.address().port}/`);
  });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const mode = process.argv[2] ?? 'build';
  if (mode === 'build') {
    buildPreviewHub().catch((error) => {
      console.error(error.message);
      process.exitCode = 1;
    });
  } else if (mode === 'preview') {
    const portIndex = process.argv.indexOf('--port');
    const raw = portIndex >= 0 ? process.argv[portIndex + 1] ?? '' : '4173';
    if (!/^\d+$/.test(raw) || Number(raw) > 65535) {
      console.error('--port must be a whole number from 0 to 65535.');
      process.exit(1);
    }
    const port = Number(raw);
    buildPreviewHub()
      .then(() => servePreviewHub(port))
      .catch((error) => {
        console.error(error.message);
        process.exitCode = 1;
      });
  } else {
    console.error('Usage: node scripts/preview-hub.mjs [build|preview] [--port <port>]');
    process.exit(1);
  }
}
