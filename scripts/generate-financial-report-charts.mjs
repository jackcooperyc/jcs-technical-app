import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = "public/financial-reports";
mkdirSync(outDir, { recursive: true });

const colors = {
  cuprOs: "#4f5ff0",
  physical: "#18b7d8",
  budBook: "#21c78a",
  budBeat: "#e85aa8",
  ownership: "#ff8a2a",
  revenue: "#2563eb",
  ebitda: "#16a34a",
  fcf: "#dc2626",
  cumulative: "#0891b2",
  grid: "#dbe4ef",
  text: "#0f172a",
  muted: "#64748b",
  bg: "#f8fafc",
  panel: "#ffffff",
};

const years = ["Year 1", "Year 2", "Year 3"];

const revenueSegments = [
  { label: "CUPR.OS", color: colors.cuprOs, values: [360080, 2376900, 7221288] },
  { label: "CUPR Physical", color: colors.physical, values: [325500, 1122000, 3450000] },
  { label: "BudBook", color: colors.budBook, values: [9144, 65988, 231480] },
  { label: "BudBeat", color: colors.budBeat, values: [5280, 18596, 51105] },
  { label: "Digital Ownership & Loyalty", color: colors.ownership, values: [24000, 85350, 264375] },
];

const revenueStreams = [
  { id: 1, label: "SaaS Base Subs", brand: "CUPR.OS", color: colors.cuprOs, values: [142771, 698490, 1478016] },
  { id: 2, label: "SaaS Pro Subs", brand: "CUPR.OS", color: colors.cuprOs, values: [79716, 643410, 2264472] },
  { id: 3, label: "UIN Wholesale", brand: "CUPR.OS", color: colors.cuprOs, values: [108000, 810000, 2700000] },
  { id: 4, label: "UIN Affiliate", brand: "CUPR.OS", color: colors.cuprOs, values: [21600, 180000, 628800] },
  { id: 5, label: "Print-on-Demand", brand: "CUPR.OS", color: colors.cuprOs, values: [8000, 45000, 150000] },
  { id: 6, label: "LockBox DTC", brand: "CUPR", color: colors.physical, values: [49500, 198000, 742500] },
  { id: 7, label: "Stash Bags", brand: "CUPR", color: colors.physical, values: [15000, 60000, 187500] },
  { id: 8, label: "Smokeware Wholesale", brand: "CUPR", color: colors.physical, values: [180000, 540000, 1440000] },
  { id: 9, label: "Sub Box", brand: "CUPR", color: colors.physical, values: [81000, 324000, 1080000] },
  { id: 10, label: "Ad Revenue", brand: "BudBook", color: colors.budBook, values: [3564, 25272, 90720] },
  { id: 11, label: "BudBook Plus+", brand: "BudBook", color: colors.budBook, values: [2772, 19656, 70560] },
  { id: 12, label: "BudBook Pro Biz", brand: "BudBook", color: colors.budBook, values: [2808, 21060, 70200] },
  { id: 13, label: "BudBeat Premium", brand: "BudBeat", color: colors.budBeat, values: [480, 4196, 15105] },
  { id: 14, label: "Sponsored Events", brand: "BudBeat", color: colors.budBeat, values: [4800, 14400, 36000] },
  { id: 15, label: "NFT Minting Fees", brand: "Digital Ownership & Loyalty", color: colors.ownership, values: [18000, 48600, 157500] },
  { id: 16, label: "NFT Secondary Fees", brand: "Digital Ownership & Loyalty", color: colors.ownership, values: [1800, 12150, 39375] },
  { id: 17, label: "NFT Drop Events", brand: "Digital Ownership & Loyalty", color: colors.ownership, values: [4200, 12600, 31500] },
  { id: 18, label: "Enterprise NFT Licensing", brand: "Digital Ownership & Loyalty", color: colors.ownership, values: [0, 12000, 36000] },
];

const totalRevenue = [724004, 3668834, 11218248];
const ebitda = [-1258, 1371879, 5253075];
const freeCashFlow = [-108571, 811279, 3484922];
const cumulativeFcf = [-108571, 702708, 4187630];

const opex = [
  { label: "Headcount", color: colors.cuprOs, values: [220000, 440000, 790000] },
  { label: "Infrastructure & AI APIs", color: colors.physical, values: [48000, 120000, 300000] },
  { label: "Marketing & Sales", color: colors.budBook, values: [95000, 265000, 450000] },
  { label: "Legal & Compliance", color: colors.budBeat, values: [35000, 55000, 90000] },
  { label: "G&A", color: colors.ownership, values: [28000, 65000, 130000] },
  { label: "D&A", color: "#64748b", values: [0, 15000, 30000] },
];

function escapeXml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function money(value) {
  const sign = value < 0 ? "-" : "";
  const abs = Math.abs(value);
  if (abs >= 1_000_000) return `${sign}$${(abs / 1_000_000).toFixed(abs >= 10_000_000 ? 1 : 2)}M`;
  if (abs >= 1_000) return `${sign}$${Math.round(abs / 1_000)}K`;
  return `${sign}$${Math.round(abs)}`;
}

function pct(value, digits = 1) {
  return `${value.toFixed(digits)}%`;
}

function text(x, y, content, options = {}) {
  const {
    size = 24,
    weight = 500,
    fill = colors.text,
    anchor = "start",
    className = "",
    rotate,
    opacity,
  } = options;
  const transform = rotate ? ` transform="rotate(${rotate} ${x} ${y})"` : "";
  const opacityAttr = opacity == null ? "" : ` opacity="${opacity}"`;
  const classAttr = className ? ` class="${className}"` : "";
  return `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}"${transform}${opacityAttr}${classAttr}>${escapeXml(content)}</text>`;
}

function line(x1, y1, x2, y2, options = {}) {
  const { stroke = colors.grid, width = 2, dash = "", opacity } = options;
  const dashAttr = dash ? ` stroke-dasharray="${dash}"` : "";
  const opacityAttr = opacity == null ? "" : ` opacity="${opacity}"`;
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${width}"${dashAttr}${opacityAttr}/>`;
}

function rect(x, y, width, height, options = {}) {
  const { fill = colors.revenue, stroke = "none", radius = 0, opacity } = options;
  const opacityAttr = opacity == null ? "" : ` opacity="${opacity}"`;
  return `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}" fill="${fill}" stroke="${stroke}"${opacityAttr}/>`;
}

function circle(cx, cy, r, options = {}) {
  const { fill = colors.cumulative, stroke = colors.panel, width = 3 } = options;
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
}

function svg(title, description, body, width = 1200, height = 760) {
  const titleId = title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="${titleId}-title ${titleId}-desc">
  <title id="${titleId}-title">${escapeXml(title)}</title>
  <desc id="${titleId}-desc">${escapeXml(description)}</desc>
  <style>
    text { font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
    .small { font-size: 18px; }
    .axis { fill: ${colors.muted}; font-size: 18px; font-weight: 500; }
    .label { fill: ${colors.text}; font-size: 20px; font-weight: 650; }
  </style>
  ${rect(0, 0, width, height, { fill: colors.bg })}
  ${body}
</svg>
`;
}

function legend(items, x, y, gap = 190) {
  return items
    .map((item, i) => {
      const lx = x + i * gap;
      return `${rect(lx, y - 14, 22, 22, { fill: item.color, radius: 4 })}${text(lx + 34, y + 4, item.label, {
        size: 18,
        weight: 600,
      })}`;
    })
    .join("\n");
}

function chart1() {
  const width = 1200;
  const height = 760;
  const left = 110;
  const right = 70;
  const top = 165;
  const bottom = 105;
  const plotW = width - left - right;
  const plotH = height - top - bottom;
  const max = 12_000_000;
  const y = (v) => top + plotH - (v / max) * plotH;
  const barW = 165;
  const gap = (plotW - barW * 3) / 2;
  const x = (i) => left + i * (barW + gap);
  const ticks = [0, 3_000_000, 6_000_000, 9_000_000, 12_000_000];
  let body = "";
  body += text(width / 2, 62, "Annual Revenue by Segment (Y1-Y3)", { size: 36, weight: 700, anchor: "middle" });
  body += text(width / 2, 98, "Digital Ownership & Loyalty added as an embedded high-margin revenue layer", {
    size: 20,
    fill: colors.muted,
    anchor: "middle",
  });
  body += legend(
    revenueSegments.map((s) => ({ label: s.label === "Digital Ownership & Loyalty" ? "Ownership & Loyalty" : s.label, color: s.color })),
    160,
    132,
    190,
  );
  for (const tick of ticks) {
    body += line(left, y(tick), width - right, y(tick), { stroke: colors.grid, width: tick === 0 ? 3 : 2 });
    body += text(left - 16, y(tick) + 7, money(tick), { size: 18, fill: colors.muted, anchor: "end" });
  }
  years.forEach((year, i) => {
    let running = 0;
    revenueSegments.forEach((segment) => {
      const value = segment.values[i];
      const h = (value / max) * plotH;
      const yy = y(running + value);
      body += rect(x(i), yy, barW, h, { fill: segment.color });
      if (value / totalRevenue[i] > 0.08 && h > 34) {
        body += text(x(i) + barW / 2, yy + h / 2 + 8, money(value), {
          size: 22,
          weight: 700,
          fill: "#ffffff",
          anchor: "middle",
        });
      }
      running += value;
    });
    body += text(x(i) + barW / 2, y(totalRevenue[i]) - 14, money(totalRevenue[i]), {
      size: 20,
      weight: 750,
      anchor: "middle",
    });
    body += text(x(i) + barW / 2, height - 48, year, { size: 22, weight: 650, anchor: "middle" });
  });
  body += text(30, top + plotH / 2, "Revenue", { size: 20, fill: colors.muted, rotate: -90, anchor: "middle" });
  return svg("Annual Revenue by Segment", "Stacked revenue by segment for Years 1 through 3.", body, width, height);
}

function groupedBars({ title, subtitle, series, max, min = 0, filenameTitle }) {
  const width = 1200;
  const height = 760;
  const left = 115;
  const right = 65;
  const top = 160;
  const bottom = 100;
  const plotW = width - left - right;
  const plotH = height - top - bottom;
  const y = (v) => top + ((max - v) / (max - min)) * plotH;
  const zeroY = y(0);
  const groupW = plotW / 3;
  const barW = 92;
  let body = "";
  body += text(width / 2, 62, title, { size: 36, weight: 700, anchor: "middle" });
  body += text(width / 2, 98, subtitle, { size: 20, fill: colors.muted, anchor: "middle" });
  body += legend(series, 380, 132, 230);
  const ticks = [min, 0, max * 0.25, max * 0.5, max * 0.75, max].filter((v, i, arr) => arr.indexOf(v) === i);
  ticks.forEach((tick) => {
    body += line(left, y(tick), width - right, y(tick), { stroke: tick === 0 ? "#94a3b8" : colors.grid, width: tick === 0 ? 3 : 2 });
    body += text(left - 16, y(tick) + 7, money(tick), { size: 18, fill: colors.muted, anchor: "end" });
  });
  years.forEach((year, i) => {
    const gx = left + i * groupW + groupW / 2;
    series.forEach((s, j) => {
      const v = s.values[i];
      const bx = gx - barW - 8 + j * (barW + 16);
      const by = v >= 0 ? y(v) : zeroY;
      const bh = Math.max(2, Math.abs(y(v) - zeroY));
      body += rect(bx, by, barW, bh, { fill: s.color, radius: 6 });
      body += text(bx + barW / 2, v >= 0 ? by - 12 : by + bh + 24, money(v), {
        size: 18,
        weight: 700,
        anchor: "middle",
      });
    });
    body += text(gx, height - 48, year, { size: 22, weight: 650, anchor: "middle" });
  });
  return svg(filenameTitle ?? title, subtitle, body, width, height);
}

function chart2() {
  return groupedBars({
    title: "Total Revenue vs. EBITDA",
    subtitle: "Near breakeven in Year 1, then strong operating leverage",
    series: [
      { label: "Total Revenue", color: colors.revenue, values: totalRevenue },
      { label: "EBITDA", color: colors.ebitda, values: ebitda },
    ],
    max: 12_000_000,
    min: -500_000,
  });
}

function chart3() {
  const width = 1200;
  const height = 760;
  const left = 420;
  const right = 70;
  const top = 145;
  const rowH = 82;
  const max = totalRevenue[2];
  const data = revenueSegments
    .map((segment) => ({ label: segment.label, value: segment.values[2], color: segment.color }))
    .sort((a, b) => b.value - a.value);
  let body = "";
  body += text(width / 2, 62, "Year 3 Revenue Mix", { size: 36, weight: 700, anchor: "middle" });
  body += text(width / 2, 98, `Total revenue: ${money(totalRevenue[2])}`, { size: 20, fill: colors.muted, anchor: "middle" });
  data.forEach((item, i) => {
    const y = top + i * rowH;
    const barW = Math.max(10, (item.value / max) * (width - left - right));
    body += text(left - 22, y + 36, item.label, { size: 22, weight: 700, anchor: "end" });
    body += rect(left, y + 8, width - left - right, 38, { fill: "#e2e8f0", radius: 8 });
    body += rect(left, y + 8, barW, 38, { fill: item.color, radius: 8 });
    body += text(left + barW + 18, y + 35, `${money(item.value)} / ${pct((item.value / max) * 100)}`, {
      size: 20,
      weight: 700,
    });
  });
  body += text(width / 2, height - 72, "Ranked bars keep smaller software, media, and loyalty segments readable.", {
    size: 20,
    fill: colors.muted,
    anchor: "middle",
  });
  return svg("Year 3 Revenue Mix", "Ranked Year 3 revenue mix by segment.", body, width, height);
}

function chart4() {
  const width = 1200;
  const height = 890;
  const left = 360;
  const right = 95;
  const top = 135;
  const rowH = 58;
  const data = [
    ["Affiliate Commissions", 100, "#0f766e"],
    ["SaaS Subscriptions", 95, colors.cuprOs],
    ["BudBook (blended)", 85, colors.budBook],
    ["Digital Ownership & Loyalty", 85, colors.ownership],
    ["BudBeat (blended)", 80, colors.budBeat],
    ["LockBox DTC", 58, "#2563eb"],
    ["Stash Bags", 52, "#65a30d"],
    ["Subscription Box", 48, "#0891b2"],
    ["UIN Wholesale", 35, "#9333ea"],
    ["Print-on-Demand", 30, "#ea580c"],
    ["Smokeware Wholesale", 25, "#475569"],
  ];
  let body = "";
  body += text(width / 2, 62, "Gross Margin by Product Line", { size: 36, weight: 700, anchor: "middle" });
  body += text(width / 2, 98, "Y3 margin profile unless a product line is unchanged across years", {
    size: 20,
    fill: colors.muted,
    anchor: "middle",
  });
  [0, 25, 50, 75, 100].forEach((tick) => {
    const x = left + (tick / 100) * (width - left - right);
    body += line(x, top - 16, x, height - 115, { stroke: colors.grid, width: 2 });
    body += text(x, height - 82, `${tick}%`, { size: 18, fill: colors.muted, anchor: "middle" });
  });
  data.forEach(([label, value, color], i) => {
    const y = top + i * rowH;
    const barW = (value / 100) * (width - left - right);
    body += text(left - 20, y + 30, label, { size: 20, weight: 700, anchor: "end" });
    body += rect(left, y + 8, width - left - right, 32, { fill: "#e2e8f0", radius: 7 });
    body += rect(left, y + 8, barW, 32, { fill: color, radius: 7 });
    body += text(left + barW + 14, y + 31, `${value}%`, { size: 19, weight: 750 });
  });
  return svg("Gross Margin by Product Line", "Gross margin by product line with Digital Ownership and Loyalty included.", body, width, height);
}

function chart5() {
  const width = 1200;
  const height = 760;
  const left = 115;
  const right = 85;
  const top = 130;
  const bottom = 105;
  const plotW = width - left - right;
  const plotH = height - top - bottom;
  const max = 4_500_000;
  const min = -500_000;
  const y = (v) => top + ((max - v) / (max - min)) * plotH;
  const zeroY = y(0);
  const groupW = plotW / 3;
  const barW = 120;
  const x = (i) => left + i * groupW + groupW / 2;
  let body = "";
  body += text(width / 2, 62, "Free Cash Flow and Cumulative FCF", { size: 36, weight: 700, anchor: "middle" });
  body += legend(
    [
      { label: "Annual FCF", color: colors.fcf },
      { label: "Cumulative FCF", color: colors.cumulative },
    ],
    380,
    105,
    250,
  );
  [-500000, 0, 1000000, 2000000, 3000000, 4000000].forEach((tick) => {
    body += line(left, y(tick), width - right, y(tick), { stroke: tick === 0 ? "#94a3b8" : colors.grid, width: tick === 0 ? 3 : 2 });
    body += text(left - 16, y(tick) + 7, money(tick), { size: 18, fill: colors.muted, anchor: "end" });
  });
  const points = cumulativeFcf.map((v, i) => [x(i), y(v)]);
  years.forEach((year, i) => {
    const v = freeCashFlow[i];
    const by = v >= 0 ? y(v) : zeroY;
    const bh = Math.abs(y(v) - zeroY);
    body += rect(x(i) - barW / 2, by, barW, Math.max(3, bh), { fill: colors.fcf, radius: 7 });
    body += text(x(i), v >= 0 ? by - 14 : by + bh + 28, money(v), { size: 20, weight: 750, anchor: "middle" });
    body += text(x(i), height - 50, year, { size: 22, weight: 650, anchor: "middle" });
  });
  body += `<polyline points="${points.map((p) => p.join(",")).join(" ")}" fill="none" stroke="${colors.cumulative}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
  points.forEach(([px, py], i) => {
    body += circle(px, py, 8, { fill: colors.cumulative });
    body += text(px, py - 18, money(cumulativeFcf[i]), { size: 19, weight: 750, anchor: "middle" });
  });
  return svg("Free Cash Flow and Cumulative FCF", "Annual and cumulative free cash flow for Years 1 through 3.", body, width, height);
}

function chart6() {
  return groupedBars({
    title: "CUPR.OS Unit Economics",
    subtitle: "LTV materially exceeds CAC across all modeled years",
    series: [
      { label: "LTV", color: colors.cuprOs, values: [12360, 14910, 16633] },
      { label: "CAC", color: colors.budBeat, values: [1029, 718, 650] },
    ],
    max: 18_000,
    min: 0,
    filenameTitle: "LTV vs CAC",
  });
}

function chart7() {
  const width = 1200;
  const height = 760;
  const left = 115;
  const right = 70;
  const top = 165;
  const bottom = 105;
  const plotW = width - left - right;
  const plotH = height - top - bottom;
  const max = 2_000_000;
  const y = (v) => top + plotH - (v / max) * plotH;
  const barW = 165;
  const gap = (plotW - barW * 3) / 2;
  const x = (i) => left + i * (barW + gap);
  const totals = [426000, 960000, 1790000];
  const pctRevenue = [58.8, 26.2, 15.9];
  let body = "";
  body += text(width / 2, 62, "Operating Expense Breakdown", { size: 36, weight: 700, anchor: "middle" });
  body += text(width / 2, 98, "OpEx scales from launch buildout to operating leverage", {
    size: 20,
    fill: colors.muted,
    anchor: "middle",
  });
  body += legend(opex.slice(0, 3), 165, 123, 285);
  body += legend(opex.slice(3), 270, 150, 255);
  [0, 500000, 1000000, 1500000, 2000000].forEach((tick) => {
    body += line(left, y(tick), width - right, y(tick), { stroke: colors.grid, width: tick === 0 ? 3 : 2 });
    body += text(left - 16, y(tick) + 7, money(tick), { size: 18, fill: colors.muted, anchor: "end" });
  });
  years.forEach((year, i) => {
    let running = 0;
    opex.forEach((item) => {
      const value = item.values[i];
      const h = (value / max) * plotH;
      const yy = y(running + value);
      body += rect(x(i), yy, barW, h, { fill: item.color });
      running += value;
    });
    body += text(x(i) + barW / 2, y(totals[i]) - 34, money(totals[i]), { size: 20, weight: 750, anchor: "middle" });
    body += text(x(i) + barW / 2, y(totals[i]) - 10, `${pctRevenue[i]}% of revenue`, {
      size: 17,
      fill: colors.muted,
      anchor: "middle",
    });
    body += text(x(i) + barW / 2, height - 48, year, { size: 22, weight: 650, anchor: "middle" });
  });
  return svg("Operating Expense Breakdown", "Stacked operating expenses by year and expense category.", body, width, height);
}

function chart8() {
  const width = 1800;
  const height = 1200;
  const left = 320;
  const right = 240;
  const top = 170;
  const bottom = 85;
  const plotW = width - left - right;
  const rowH = 48;
  const max = 3_000_000;
  const x = (v) => left + (v / max) * plotW;
  const y = (i) => top + i * rowH;
  const yearOpacity = [0.28, 0.58, 1];
  const yearOffset = [-13, 1, 15];
  const barH = 12;
  const boundaries = [5, 9, 12, 14];
  const brandGroups = [
    { label: "CUPR.OS", color: colors.cuprOs, start: 0, end: 4 },
    { label: "CUPR", color: colors.physical, start: 5, end: 8 },
    { label: "BudBook", color: colors.budBook, start: 9, end: 11 },
    { label: "BudBeat", color: colors.budBeat, start: 12, end: 13 },
    { label: "Ownership & Loyalty", color: colors.ownership, start: 14, end: 17 },
  ];
  let body = "";

  body += text(width / 2, 58, "All 18 Revenue Streams (Y1-Y3)", { size: 42, weight: 800, anchor: "middle" });
  body += text(width / 2, 96, "Color = segment | opacity = year | solid Y3 bars carry labels", {
    size: 22,
    fill: colors.muted,
    anchor: "middle",
  });
  [
    { label: "Year 1", opacity: 0.28 },
    { label: "Year 2", opacity: 0.58 },
    { label: "Year 3", opacity: 1 },
  ].forEach((item, i) => {
    const lx = 430 + i * 140;
    body += rect(lx, 116, 22, 22, { fill: colors.cuprOs, radius: 4, opacity: item.opacity });
    body += text(lx + 34, 134, item.label, { size: 18, weight: 600 });
  });
  body += legend(
    brandGroups.map((group) => ({ label: group.label, color: group.color })),
    820,
    130,
    160,
  );

  [0, 500000, 1000000, 1500000, 2000000, 2500000, 3000000].forEach((tick) => {
    const tx = x(tick);
    body += line(tx, top - 24, tx, height - bottom, { stroke: tick === 0 ? "#94a3b8" : colors.grid, width: tick === 0 ? 3 : 2 });
    body += text(tx, height - 40, tick === 0 ? "$0" : money(tick), { size: 18, fill: colors.muted, anchor: "middle" });
  });

  boundaries.forEach((boundary) => {
    const by = top + boundary * rowH - rowH / 2;
    body += line(left, by, width - right + 40, by, { stroke: "#94a3b8", width: 2, dash: "8 8", opacity: 0.7 });
  });

  revenueStreams.forEach((stream, i) => {
    const cy = y(i);
    body += text(left - 18, cy + 6, `#${stream.id}  ${stream.label}`, { size: 20, weight: 650, anchor: "end" });
    stream.values.forEach((value, yearIndex) => {
      const yy = cy + yearOffset[yearIndex];
      const barW = Math.max(value > 0 ? 3 : 0, x(value) - left);
      body += rect(left, yy, barW, barH, {
        fill: stream.color,
        radius: 3,
        opacity: yearOpacity[yearIndex],
      });
      if (yearIndex === 2 && value > 0) {
        body += text(left + barW + 12, yy + 10, money(value), {
          size: 18,
          weight: 800,
          fill: colors.text,
        });
      }
    });
  });

  brandGroups.forEach((group) => {
    const mid = y((group.start + group.end) / 2);
    body += text(width - 62, mid + 7, group.label, {
      size: 21,
      weight: 800,
      fill: group.color,
      anchor: "end",
    });
  });
  body += text(width / 2, height - 10, "Annual Revenue (USD)", { size: 21, weight: 700, fill: colors.muted, anchor: "middle" });
  return svg(
    "All 18 Revenue Streams",
    "Horizontal stream-level chart showing all 18 revenue streams across Years 1 through 3, with segment color, year opacity, dashed segment dividers, and Year 3 labels.",
    body,
    width,
    height,
  );
}

function chart9() {
  const width = 1200;
  const height = 760;
  const boxes = [
    { x: 88, y: 210, w: 250, h: 120, title: "Partner Programs", detail: "12 -> 135 -> 525 active programs" },
    { x: 475, y: 145, w: 250, h: 120, title: "Minting Fees", detail: "$18K -> $49K -> $158K" },
    { x: 475, y: 315, w: 250, h: 120, title: "Market + Drops", detail: "secondary fees, drops, licensing" },
    { x: 862, y: 210, w: 250, h: 120, title: "Gross Profit", detail: "$19K -> $73K -> $225K" },
    { x: 475, y: 545, w: 250, h: 110, title: "Strategic Value", detail: "retention, wallet cohorts, lock-in" },
  ];
  let body = "";
  body += text(width / 2, 62, "Digital Ownership & Loyalty Economics", { size: 36, weight: 700, anchor: "middle" });
  body += text(width / 2, 98, "A modest direct revenue segment with high-margin retention upside", {
    size: 20,
    fill: colors.muted,
    anchor: "middle",
  });
  const arrow = (x1, y1, x2, y2) =>
    `${line(x1, y1, x2, y2, { stroke: colors.muted, width: 4 })}<polygon points="${x2},${y2} ${x2 - 13},${y2 - 8} ${x2 - 13},${y2 + 8}" fill="${colors.muted}"/>`;
  body += `<defs><filter id="shadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#0f172a" flood-opacity="0.14"/></filter></defs>`;
  body += arrow(338, 270, 462, 207);
  body += arrow(338, 270, 462, 377);
  body += arrow(725, 207, 848, 270);
  body += arrow(725, 377, 848, 270);
  body += line(987, 330, 600, 545, { stroke: colors.muted, width: 4, dash: "10 10" });
  boxes.forEach((box, i) => {
    const fill = i === 4 ? "#ecfeff" : colors.panel;
    const stroke = i === 4 ? colors.cumulative : "#dbe4ef";
    body += `<rect x="${box.x}" y="${box.y}" width="${box.w}" height="${box.h}" rx="14" fill="${fill}" stroke="${stroke}" stroke-width="2" filter="url(#shadow)"/>`;
    body += text(box.x + box.w / 2, box.y + 46, box.title, {
      size: 22,
      weight: 800,
      anchor: "middle",
      fill: i === 4 ? colors.cumulative : colors.text,
    });
    body += text(box.x + box.w / 2, box.y + 84, box.detail, {
      size: 18,
      weight: 600,
      anchor: "middle",
      fill: colors.muted,
    });
  });
  body += text(width / 2, 500, "NFT mechanics remain technical infrastructure; the page-facing segment is professional and non-branded.", {
    size: 19,
    fill: colors.muted,
    anchor: "middle",
  });
  return svg("Digital Ownership and Loyalty Economics", "Flywheel diagram for the Digital Ownership and Loyalty revenue and retention logic.", body, width, height);
}

const charts = [
  ["chart-1.svg", chart1()],
  ["chart-2.svg", chart2()],
  ["chart-3.svg", chart3()],
  ["chart-4.svg", chart4()],
  ["chart-5.svg", chart5()],
  ["chart-6.svg", chart6()],
  ["chart-7.svg", chart7()],
  ["chart-8.svg", chart8()],
  ["chart-9.svg", chart9()],
];

for (const [filename, contents] of charts) {
  writeFileSync(join(outDir, filename), contents);
}

console.log(`Generated ${charts.length} financial report charts in ${outDir}`);
