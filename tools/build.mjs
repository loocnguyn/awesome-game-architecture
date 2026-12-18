// Builds the website in dist/ from README.md and genres/*.md. No dependencies. Fails when a guide is incomplete.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { diagram } from "./diagram.mjs";
import { blocks, escape, inline } from "./markdown.mjs";

const REPO = "https://github.com/loocnguyn/awesome-game-architecture";
const RAW = "https://raw.githubusercontent.com/loocnguyn/awesome-game-architecture/main";
const SITE = "https://awesome-game-architecture.vercel.app";
const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8").replaceAll("\r\n", "\n");

function sections(markdown) {
  const [top, ...rest] = markdown.split(/^## /m);
  const body = new Map(rest.map((part) => [part.slice(0, part.indexOf("\n")), part.slice(part.indexOf("\n") + 1).trim()]));
  return { title: top.match(/^# (.+)/)[1], intro: top.replace(/^# .+/, "").trim(), body };
}

function link(href) {
  if (/^(https?:|#)/.test(href)) return href;
  const guide = href.match(/^(?:\.\.\/)?genres\/([\w-]+)\.md$/);
  if (guide) return `/${guide[1]}/`;
  if (href.startsWith("../README.md")) return `/${href.slice("../README.md".length)}`;
  return `${REPO}/blob/main/${href}`;
}
const render = (markdown) => blocks(markdown, link);

const readme = sections(read("README.md"));
const need = (map, key, where) => {
  if (!map.has(key)) throw new Error(`${where}: section "${key}" is missing`);
  return map.get(key);
};

const order = [...need(readme.body, "Pick your game type", "README.md").matchAll(/^\| \[(.+?)\]\(genres\/([\w-]+)\.md\) \| (.+?) \| (.+?) \|$/gm)];
const files = readdirSync(new URL("genres/", root)).map((file) => file.replace(".md", ""));
const missing = files.filter((slug) => !order.some((row) => row[2] === slug));
if (missing.length || order.length !== files.length) throw new Error(`README.md table and genres/ differ: ${missing}`);
const guides = order.map(([, name, slug, line, patterns]) => ({ name, slug, line, patterns, ...sections(read(`genres/${slug}.md`)) }));

// One real screenshot per game type. credits.json names the game, its link and its license.
const credits = JSON.parse(read("site/shots/credits.json"));
for (const { slug } of guides) {
  if (!credits[slug] || !existsSync(new URL(`site/shots/${slug}.webp`, root))) throw new Error(`site/shots: no picture or credit for ${slug}`);
}
const shot = (guide, extra = "") => `<img src="/shots/${guide.slug}.webp" width="720" height="405" alt="Screenshot of ${escape(credits[guide.slug].game)}"${extra}>`;

const prompt = (path) => `Read ${RAW}/${path}\nand follow it to plan the structure of my game before writing code.`;
const copy = (text, label) => `<button type="button" class="btn" data-copy="${escape(text)}">${label}</button>`;

function page({ title, description, path, body }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title>
<meta name="description" content="${escape(description)}">
<link rel="canonical" href="${SITE}${path}">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(description)}">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:image" content="${SITE}/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/style.css">
</head>
<body>
<header class="top"><div class="wrap">
<a class="brand" href="/">Game Architecture</a>
<nav><a href="/#problem-to-pattern">Patterns</a><a href="/#start-a-project">Templates</a><a href="${REPO}">GitHub</a></nav>
</div></header>
<main class="wrap">
${body}
</main>
<footer class="wrap">
<p>Free to use, CC0. <a href="${REPO}/blob/main/CONTRIBUTING.md">Add a repo or a game type</a>. Need art and sound? See <a href="https://awesome-free-game-assets.vercel.app">Awesome Free Game Assets</a>.</p>
</footer>
<script src="/app.js" defer></script>
</body>
</html>
`;
}

const legend = `<ul class="legend"><li class="input">Player input</li><li class="rules">Rules</li><li class="data">Data files</li><li class="screen">Screen and sound</li></ul>`;

function guidePage(guide, index) {
  const get = (key) => need(guide.body, key, `genres/${guide.slug}.md`);
  const mermaid = get("How it fits together").match(/```mermaid\n([\s\S]+?)```/);
  if (!mermaid) throw new Error(`genres/${guide.slug}.md: the diagram is missing`);
  const repos = ["Start from", "Read the code of"].filter((key) => guide.body.has(key));
  if (!repos.length) throw new Error(`genres/${guide.slug}.md: no repos`);
  const next = guides[(index + 1) % guides.length];
  const previous = guides.at(index - 1);
  return page({
    title: `${guide.name}: how to structure the game`,
    description: guide.line,
    path: `/${guide.slug}/`,
    body: `<p class="crumb"><a href="/#pick-your-game-type">All game types</a></p>
<section class="hero split"><div><h1>${escape(guide.name)}</h1><p class="lede">${inline(guide.line, link)}</p></div>
<figure>${shot(guide)}<figcaption><a href="${escape(credits[guide.slug].url)}">${escape(credits[guide.slug].game)}</a>, ${escape(credits[guide.slug].license)}</figcaption></figure></section>
<div class="two">
<section><h2>How it fits together</h2>${legend}${diagram(mermaid[1], `How the parts of a ${guide.name} game connect`)}</section>
<section><h2>What each part does</h2><div class="parts">${render(get("What each part does"))}</div></section>
</div>
<section><h2>Patterns that pay off</h2><div class="patterns">${render(get("Patterns that pay off"))}</div></section>
<div class="three">
<section class="box data"><h2>Keep in data files</h2>${render(get("Keep in data files"))}</section>
<section class="box screen"><h2>Test this first</h2>${render(get("Test this first"))}</section>
<section class="box warn"><h2>Common mistake</h2>${render(get("Common mistake"))}</section>
</div>
${repos.map((key) => `<section><h2>${key}</h2>${render(guide.body.get(key).replace(/\n\[All game types\].*$/, ""))}</section>`).join("\n")}
<section class="ai"><h2>Let an AI agent plan it with you</h2><pre><code>${escape(prompt(`genres/${guide.slug}.md`))}</code></pre>${copy(prompt(`genres/${guide.slug}.md`), "Copy prompt")}</section>
<nav class="pager"><a href="/${previous.slug}/">Previous: ${escape(previous.name)}</a><a href="/${next.slug}/">Next: ${escape(next.name)}</a></nav>`,
  });
}

const anchor = (title) => title.toLowerCase().replaceAll(/[^\w ]/g, "").replaceAll(" ", "-");
const skip = new Set(["Pick your game type", "Contributing", "Use it with an AI agent"]);
const home = page({
  title: "Game Architecture: how to structure a game, by game type",
  description: `Pick the game you are making and see which parts it needs, how they connect, and open source games to learn from. ${guides.length} game types.`,
  path: "/",
  body: `<section id="pick-your-game-type"><h1>How do I structure my game?</h1>
<div class="grid">${guides.map((g, i) => `<a class="card" href="/${g.slug}/">${shot(g, i > 5 ? ' loading="lazy"' : "")}<h2>${escape(g.name)}</h2><p>${inline(g.line, link)}</p></a>`).join("")}</div>
<p>Making a mix? Take the page of the part that is hardest, usually the one with the most objects or the most rules.</p></section>
${[...readme.body].filter(([title]) => !skip.has(title)).map(([title, text]) => `<section id="${anchor(title)}" class="${anchor(title)}"><h2>${escape(title)}</h2>${render(text)}</section>`).join("\n")}
<section class="ai" id="use-it-with-an-ai-agent"><h2>Use it with an AI agent</h2><pre><code>${escape(prompt("skills/game-architecture/SKILL.md"))}</code></pre>${copy(prompt("skills/game-architecture/SKILL.md"), "Copy prompt")}</section>`,
});

// Every internal link must lead to a page, and every #anchor to an element.
const pages = new Map([["/", home], ...guides.map((g, i) => [`/${g.slug}/`, guidePage(g, i)])]);
for (const [from, html] of pages) {
  for (const [, path, hash] of html.matchAll(/href="(\/[\w-]*\/?)(?:#([\w-]+))?"/g)) {
    if (!pages.has(path) || (hash && !pages.get(path).includes(`id="${hash}"`))) throw new Error(`${from}: dead link ${path}#${hash ?? ""}`);
  }
}

const dist = new URL("dist/", root);
rmSync(dist, { recursive: true, force: true });
cpSync(new URL("site/", root), dist, { recursive: true });
for (const [path, html] of pages) {
  mkdirSync(new URL(`.${path}`, dist), { recursive: true });
  writeFileSync(new URL(`.${path}index.html`, dist), html);
}
console.log(`Built ${pages.size} pages.`);
