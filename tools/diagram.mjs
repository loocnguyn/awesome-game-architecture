// Draws the mermaid diagrams of the guides as plain SVG, so the website does not have to load mermaid.
import { escape } from "./markdown.mjs";

const W = 150;
const H = 54;
const GAP_X = 20;
const GAP_Y = 68;

export function diagram(source, title) {
  const nodes = new Map();
  const edges = [];
  for (const line of source.split("\n").map((l) => l.trim())) {
    const node = line.match(/^(\w+)\["(.+)"\]:::(\w+)$/);
    const edge = line.match(/^(\w+) -->\|(.+)\| (\w+)$/);
    if (node) nodes.set(node[1], { label: node[2], kind: node[3], row: 0 });
    else if (edge) edges.push({ from: edge[1], to: edge[3], label: edge[2] });
    else if (line && !/^(flowchart TB|classDef )/.test(line)) throw new Error(`${title}: cannot read "${line}"`);
  }
  for (const { from, to } of edges) if (!nodes.has(from) || !nodes.has(to)) throw new Error(`${title}: unknown part in ${from} > ${to}`);

  // Each part goes one row below the parts that feed it, then as low as its own arrows allow.
  for (let pass = 0; pass < nodes.size; pass++)
    for (const { from, to } of edges) nodes.get(to).row = Math.max(nodes.get(to).row, nodes.get(from).row + 1);
  for (let pass = 0; pass < nodes.size; pass++)
    for (const [id, node] of nodes) {
      const below = edges.filter((e) => e.from === id).map((e) => nodes.get(e.to).row);
      if (below.length) node.row = Math.min(...below) - 1;
    }
  for (const { from, to } of edges)
    if (nodes.get(to).row !== nodes.get(from).row + 1) throw new Error(`${title}: the arrow ${from} > ${to} must join neighbouring rows`);

  const rows = [];
  for (const node of nodes.values()) (rows[node.row] ??= []).push(node);
  const width = Math.max(...rows.map((row) => row.length)) * (W + GAP_X) - GAP_X + 4;
  const height = rows.length * (H + GAP_Y) - GAP_Y + 4;
  rows.forEach((row, y) =>
    row.forEach((node, x) => {
      node.x = (width - (row.length * (W + GAP_X) - GAP_X)) / 2 + x * (W + GAP_X);
      node.y = 2 + y * (H + GAP_Y);
    }),
  );

  // Arrows that share a part leave and arrive side by side.
  const port = (id, list, edge, other) => {
    const sorted = [...list].sort((a, b) => nodes.get(a[other]).x - nodes.get(b[other]).x);
    return nodes.get(id).x + W / 2 + (sorted.indexOf(edge) - (list.length - 1) / 2) * 34;
  };
  const tags = [];
  const arrows = edges.map((edge) => {
    const x1 = port(edge.from, edges.filter((e) => e.from === edge.from), edge, "to");
    const x2 = port(edge.to, edges.filter((e) => e.to === edge.to), edge, "from");
    const y1 = nodes.get(edge.from).y + H;
    const y2 = nodes.get(edge.to).y - 8;
    const middle = (y1 + y2) / 2;
    const half = edge.label.length * 3.5 + 5;
    for (const other of tags)
      if (other.y === middle && Math.abs(other.x - (x1 + x2) / 2) < other.half + half) throw new Error(`${title}: "${edge.label}" covers "${other.label}"`);
    tags.push({ x: (x1 + x2) / 2, y: middle, half, label: edge.label });
    return {
      line: `<path class="edge" d="M${x1} ${y1}C${x1} ${middle} ${x2} ${middle} ${x2} ${y2}" marker-end="url(#arrow)"/>`,
      label: `<rect class="tag" x="${(x1 + x2) / 2 - half}" y="${middle - 10}" width="${half * 2}" height="19" rx="3"/><text class="word" x="${(x1 + x2) / 2}" y="${middle + 4}">${escape(edge.label)}</text>`,
    };
  });
  const boxes = [...nodes.values()].map((node) => {
    const lines = wrap(node.label);
    const text = lines.map((line, i) => `<text x="${node.x + W / 2}" y="${node.y + H / 2 + 5 + (i - (lines.length - 1) / 2) * 18}">${escape(line)}</text>`);
    return `<g class="node ${node.kind}"><rect x="${node.x}" y="${node.y}" width="${W}" height="${H}" rx="4"/>${text.join("")}</g>`;
  });
  return `<svg class="diagram" viewBox="0 0 ${width} ${height}" style="max-width:${width}px" role="img" aria-label="${escape(title)}"><defs><marker id="arrow" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10z"/></marker></defs>${arrows.map((a) => a.line).join("")}${arrows.map((a) => a.label).join("")}${boxes.join("")}</svg>`;
}

function wrap(label) {
  if (label.length <= 17 || !label.includes(" ")) return [label];
  const words = label.split(" ");
  let best = [label];
  for (let i = 1; i < words.length; i++) {
    const pair = [words.slice(0, i).join(" "), words.slice(i).join(" ")];
    if (Math.max(...pair.map((p) => p.length)) < Math.max(...best.map((p) => p.length))) best = pair;
  }
  return best;
}
