#!/usr/bin/env node
/**
 * Deterministic Local Suite export: wraps the Vite build (chromalink/dist)
 * in Local Suite chrome and writes ../tools/chromalink.html. Local Suite's
 * build.py then inlines core CSS/JS and generates dist/chromalink.html —
 * never edit Local Suite dist/ by hand, and never run this against a stale
 * Vite build (run `npm run build` first).
 *
 * The output depends only on chromalink/dist plus this template, so
 * re-running it is byte-stable and Local Suite's staleness gate stays
 * meaningful.
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const HERE = resolve(import.meta.dirname, '..');
const DIST = join(HERE, 'dist');
const TARGET = resolve(HERE, '..', 'tools', 'chromalink.html');

const indexHtml = readFileSync(join(DIST, 'index.html'), 'utf8');
const jsMatch = indexHtml.match(/src="\.\/(assets\/index-[^"]+\.js)"/);
const cssMatch = indexHtml.match(/href="\.\/(assets\/index-[^"]+\.css)"/);
if (!jsMatch || !cssMatch) {
  throw new Error('export-suite: could not locate built assets in dist/index.html');
}
const bundle = readFileSync(join(DIST, jsMatch[1]), 'utf8');
const css = readFileSync(join(DIST, cssMatch[1]), 'utf8');

// Guard rails: the inline embedding must survive HTML parsing and the
// Local Suite build gates byte-exactly.
const guards = [
  [/<\/script/i.test(bundle), 'bundle contains "</script"'],
  [/<\/style/i.test(css), 'css contains "</style"'],
  [/data-suite-inline/.test(bundle), 'bundle collides with data-suite-inline marker'],
  // eslint-disable-next-line no-control-regex
  [/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(bundle + css), 'control bytes in build output'],
];
for (const [bad, reason] of guards) {
  if (bad) throw new Error(`export-suite: ${reason}`);
}

const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>ChromaLink · Local Sea</title>
<link rel="stylesheet" href="../core/suite.css" data-suite-inline>
<style>
  .wrap { max-width: 1040px; margin: 0 auto; }
  .warning {
    margin: 0 0 1.15rem;
    padding: 0.85rem 1rem;
    border: 2px outset var(--bevel-mid);
    border-left: 4px solid var(--warn);
    border-radius: var(--radius-sm);
    background: var(--warn-soft);
    color: var(--ink);
    box-shadow: var(--shadow-sm);
    line-height: 1.5;
    font-size: 0.9rem;
  }
  .warning strong { color: var(--warn); font-weight: 700; }
  :root[data-calm="on"] .warning {
    border: 1px solid var(--border);
    box-shadow: none;
  }
  footer { margin-top: 2rem; line-height: 1.55; font-size: 0.82rem; }
${css.trimEnd()}
</style>
</head>
<body>
<div class="tool-shell wrap">
  <header class="app-bar topbar">
    <div class="app-bar-top">
      <a class="back" href="index.html">← Local Sea</a>
      <div class="app-bar-title">
        <h1>ChromaLink</h1>
      </div>
      <div class="app-bar-actions">
        <button class="theme-btn icon-btn" id="themeBtn" type="button" title="Toggle light/dark" aria-label="Toggle light/dark theme">◐</button>
      </div>
    </div>
    <div class="app-bar-meta">
      <p class="tag">Move one file between two phones with light: the sender animates 8-color frames on its screen and the receiver decodes them through its camera with RaptorQ fountain coding. Payload bytes never touch a network — there is no upload, relay, pairing server, or account.</p>
      <span class="badge badge-beta">8-Color RaptorQ</span>
    </div>
  </header>

  <div class="warning" role="note"><strong>Beta:</strong> ChromaLink's protocol passes deterministic synthetic-camera and loopback gates, but two-device over-air speed, range, and reliability are not yet verified on physical phones. Sending works from this file directly; mobile browsers generally require the hosted HTTPS page for camera receive. Anyone whose camera can see the sending screen can receive the file — this is a no-network transport, not encryption.</div>

  <div id="chromalink-app"></div>

  <footer>Local processing only. The camera image, file bytes, and transfer progress never leave this page; camera tracks, the decode worker, and temporary download URLs are released on Stop, Reset, completion, and page exit. SHA-256 verification proves the received bytes match what was sent, not who sent them.</footer>
</div>
<script src="../core/suite.js" data-suite-inline></script>
<script>
"use strict";
Suite.theme.init();
</script>
<script type="module">
${bundle.trimEnd()}
</script>
</body>
</html>
`;

writeFileSync(TARGET, page, 'utf8');
console.log(
  `export-suite: wrote tools/chromalink.html (${Buffer.byteLength(page)} bytes; bundle ${jsMatch[1]}, css ${cssMatch[1]})`,
);
