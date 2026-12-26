#!/usr/bin/env node
//
// Create (or re-find) the reading Products + Prices + Payment Links in
// Stripe, and print a block of URLs to paste into `src/lib/offerings.ts`.
//
// Plain Node against the Stripe REST API via fetch — no new dependency, and
// `scripts/` sits outside the static build.
//
//   node scripts/stripe-payment-links.mjs --dry-run      # print the plan only
//   node scripts/stripe-payment-links.mjs --test         # STRIPE_TEST_SECRET_KEY
//   node scripts/stripe-payment-links.mjs                # STRIPE_SECRET_KEY (LIVE)
//   node scripts/stripe-payment-links.mjs --deactivate-old   # after the new URLs are live
//   node scripts/stripe-payment-links.mjs --list         # inventory, changes nothing
//   node scripts/stripe-payment-links.mjs --set-fields [--dry-run]
//       # put the question and birth-data custom fields on the six reading links (in place)
//   node scripts/stripe-payment-links.mjs --only=report-2027 [--dry-run | --test]
//       # just one tier. This one makes the $27 link for /2027, with its own checkout
//       # fields and a cap on how many can sell
//
// Idempotent: a product is matched by `metadata.om_tier`, so re-running finds
// what already exists instead of creating duplicates.
//
// This script NEVER prints a secret key, and NEVER deletes a Product or Price.

import { readFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

// ── tiers ────────────────────────────────────────────────────────────────────

const SITE = "https://ordinarymysticreadings.com";

const TIERS = [
  { om_tier: "recorded-15", name: "Recorded Reading: 15 minutes", amount: 3500,  redirect: `${SITE}/book/thanks/recorded` },
  { om_tier: "recorded-30", name: "Recorded Reading: 30 minutes", amount: 6500,  redirect: `${SITE}/book/thanks/recorded` },
  { om_tier: "recorded-60", name: "Recorded Reading: 60 minutes", amount: 12500, redirect: `${SITE}/book/thanks/recorded` },
  { om_tier: "live-15",     name: "Live Online Reading: 15 minutes", amount: 4000,  redirect: `${SITE}/book/thanks/live` },
  { om_tier: "live-30",     name: "Live Online Reading: 30 minutes", amount: 10000, redirect: `${SITE}/book/thanks/live` },
  { om_tier: "live-60",     name: "Live Online Reading: 60 minutes", amount: 19500, redirect: `${SITE}/book/thanks/live` },
  // TikTok live stream readings, paid on /pay. One card ($1) is wallets-only.
  { om_tier: "stream-3card", name: "Live Stream Reading: Three Cards", amount: 300, redirect: `${SITE}/pay?paid=1` },
  { om_tier: "stream-5card", name: "Live Stream Reading: Five Cards", amount: 500,  redirect: `${SITE}/pay?paid=1` },
  { om_tier: "stream-full",  name: "Live Stream Reading: Full Spread", amount: 1500, redirect: `${SITE}/pay?paid=1` },
  // The written 2027 report, sold on /2027. `limit` matches REPORT_2027.spots in
  // offerings.ts: Stripe turns the link off after that many sales.
  {
    om_tier: "report-2027",
    name: "The 2027 Report",
    amount: 2700,
    redirect: `${SITE}/book/thanks/report`,
    limit: 20,
    inactive_message:
      "The 2027 reports are all taken. Recorded readings are open at ordinarymysticreadings.com/readings/recorded.",
    fields: [
      {
        key: "birth_date_time",
        label: { type: "custom", custom: 'Birth date with year, and time (or "don\'t know")' },
        type: "text",
        optional: false,
        text: { maximum_length: 150 },
      },
      {
        key: "birth_place",
        label: { type: "custom", custom: "Birth city, state, and country" },
        type: "text",
        optional: false,
        text: { maximum_length: 150 },
      },
      {
        key: "focus",
        label: { type: "custom", custom: "An area for the cards (love, work, money, home)" },
        type: "text",
        optional: true,
        text: { maximum_length: 100 },
      },
    ],
  },
];

const DESCRIPTIONS = {
  recorded:
    "Prepared privately off camera and delivered as a personalized video walkthrough plus a written synthesis.",
  live: "A live one-on-one reading over Zoom, followed by a written synthesis.",
  stream: "A tarot reading given during a TikTok live stream.",
  report:
    "A written report on your 2027, by email as a PDF: the astrology of your year and tarot cards pulled for you.",
};

// The six Payment Links currently wired into the site, by URL. These are the
// ONLY links --deactivate-old will ever touch.
const OLD_LINK_URLS = {
  "live-15": "https://buy.stripe.com/14A5kFaeocKR3joeEb6Zy0D",
  "live-30": "https://buy.stripe.com/eVqfZj2LWcKR2fkgMj6Zy0E",
  "live-60": "https://buy.stripe.com/dRmcN73Q07qx9HM0Nl6Zy0L",
  "recorded-15": "https://buy.stripe.com/4gMfZjaeo4elbPU1Rp6Zy0I",
  "recorded-30": "https://buy.stripe.com/fZu7sNcmw9yF4ns2Vt6Zy0J",
  "recorded-60": "https://buy.stripe.com/aFa7sN4U4bGN1bg7bJ6Zy0K",
};

// ── args ─────────────────────────────────────────────────────────────────────

const args = new Set(process.argv.slice(2));
const ONLY = process.argv.slice(2).find((a) => a.startsWith("--only="))?.slice("--only=".length);
if (ONLY && !TIERS.some((t) => t.om_tier === ONLY)) {
  console.error(`✗ No tier called ${ONLY}.`);
  process.exit(1);
}
const SELECTED = ONLY ? TIERS.filter((t) => t.om_tier === ONLY) : TIERS;
const DRY_RUN = args.has("--dry-run");
const TEST_MODE = args.has("--test");
const DEACTIVATE_OLD = args.has("--deactivate-old");
const LIST_ONLY = args.has("--list");
const SET_FIELDS = args.has("--set-fields");

// ── key (read, never printed) ────────────────────────────────────────────────

function readEnvLocal() {
  let text;
  try {
    text = readFileSync(join(root, ".env.local"), "utf8");
  } catch {
    return {};
  }
  const out = {};
  for (const line of text.split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)$/);
    if (!m) continue;
    out[m[1]] = m[2].trim().replace(/^["']|["']$/g, "");
  }
  return out;
}

const env = { ...readEnvLocal(), ...process.env };
const KEY_NAME = TEST_MODE ? "STRIPE_TEST_SECRET_KEY" : "STRIPE_SECRET_KEY";
const SECRET = env[KEY_NAME];

if (!DRY_RUN && !SECRET) {
  console.error(`✗ ${KEY_NAME} not found in .env.local or the environment.`);
  process.exit(1);
}
if (SECRET && !TEST_MODE && SECRET.startsWith("sk_test")) {
  console.error("✗ STRIPE_SECRET_KEY looks like a TEST key. Use --test, or fix the key.");
  process.exit(1);
}
if (SECRET && TEST_MODE && SECRET.startsWith("sk_live")) {
  console.error("✗ STRIPE_TEST_SECRET_KEY looks like a LIVE key. Refusing to run.");
  process.exit(1);
}

const MODE = DRY_RUN ? "DRY RUN" : TEST_MODE ? "TEST MODE" : "LIVE MODE";

// ── Stripe REST ──────────────────────────────────────────────────────────────

// Stripe takes form-encoded bodies with bracket notation for nesting.
function encodeForm(obj, prefix = "", out = []) {
  for (const [key, value] of Object.entries(obj)) {
    if (value === undefined || value === null) continue;
    const k = prefix ? `${prefix}[${key}]` : key;
    if (Array.isArray(value)) {
      value.forEach((item, i) =>
        typeof item === "object"
          ? encodeForm(item, `${k}[${i}]`, out)
          : out.push(`${encodeURIComponent(`${k}[${i}]`)}=${encodeURIComponent(item)}`)
      );
    } else if (typeof value === "object") {
      encodeForm(value, k, out);
    } else {
      out.push(`${encodeURIComponent(k)}=${encodeURIComponent(value)}`);
    }
  }
  return out.join("&");
}

async function stripe(method, path, body) {
  const res = await fetch(`https://api.stripe.com/v1${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${SECRET}`,
      "Content-Type": "application/x-www-form-urlencoded",
      "Stripe-Version": "2025-08-27.basil",
    },
    body: body ? encodeForm(body) : undefined,
  });
  const json = await res.json();
  if (!res.ok) {
    const message = json?.error?.message ?? res.statusText;
    // Never echo the request body — it is safe here, but the habit matters.
    throw new Error(`Stripe ${method} ${path} → ${res.status}: ${message}`);
  }
  return json;
}

async function listAll(path, params = {}) {
  const out = [];
  let starting_after;
  for (;;) {
    const qs = new URLSearchParams({ limit: "100", ...params });
    if (starting_after) qs.set("starting_after", starting_after);
    const page = await stripe("GET", `${path}?${qs}`);
    out.push(...page.data);
    if (!page.has_more) break;
    starting_after = page.data[page.data.length - 1].id;
  }
  return out;
}

// The two checkout fields on the six reading links (never the stream links).
// Stripe allows up to three custom fields per Payment Link and updates them in
// place, so the URLs in offerings.ts never change. Labels max 50 characters,
// text answers max 255. The full question and any context are asked for by
// email from /book/thanks/recorded; this is the short version so nothing is lost.
const CHECKOUT_FIELDS = [
  {
    key: "question",
    label: { type: "custom", custom: "Your question or topic, in a sentence" },
    type: "text",
    optional: false,
    text: { maximum_length: 255 },
  },
  {
    key: "birth_data",
    label: { type: "custom", custom: "Birth date, time, place (astrology only)" },
    type: "text",
    optional: true,
    text: { maximum_length: 255 },
  },
];

// ── actions ──────────────────────────────────────────────────────────────────

function dryRun() {
  console.log(`\n${MODE} — nothing will be created.\n`);
  for (const t of SELECTED) {
    console.log(`  ${t.om_tier.padEnd(13)} ${t.name}`);
    console.log(`  ${" ".repeat(13)} $${(t.amount / 100).toFixed(2)} USD one-time`);
    console.log(`  ${" ".repeat(13)} redirect → ${t.redirect}`);
    if (t.limit) console.log(`  ${" ".repeat(13)} turns off after ${t.limit} sales`);
    for (const f of t.fields ?? []) {
      console.log(`  ${" ".repeat(13)} asks for "${f.label.custom}"${f.optional ? "" : " (required)"}`);
    }
    console.log(`  ${" ".repeat(13)} metadata.om_tier = ${t.om_tier}\n`);
  }
  const n = SELECTED.length;
  console.log(`At most ${n} Products, ${n} Prices, ${n} Payment Links; existing ones are reused.`);
  console.log("Would deactivate nothing. Re-run without --dry-run to apply.\n");
}

async function inventory() {
  const [products, links] = await Promise.all([
    listAll("/products", { active: "true" }),
    listAll("/payment_links"),
  ]);
  console.log(`\n${MODE} — inventory\n`);
  console.log(`Active products: ${products.length}`);
  for (const p of products) {
    const tier = p.metadata?.om_tier ? ` [om_tier=${p.metadata.om_tier}]` : "";
    console.log(`  ${p.id}  ${p.name}${tier}`);
  }
  console.log(`\nPayment Links: ${links.length}`);
  for (const l of links) {
    console.log(`  ${l.id}  active=${l.active}  ${l.url}`);
  }
  console.log("");
  return { products, links };
}

async function apply() {
  console.log(`\n${MODE} — creating Products, Prices, and Payment Links.\n`);

  const products = await listAll("/products", { active: "true" });
  const byTier = new Map(
    products.filter((p) => p.metadata?.om_tier).map((p) => [p.metadata.om_tier, p])
  );
  const existingLinks = await listAll("/payment_links");

  const results = {};

  for (const t of SELECTED) {
    let product = byTier.get(t.om_tier);
    if (product) {
      console.log(`  = product exists  ${t.om_tier}  ${product.id}`);
    } else {
      product = await stripe("POST", "/products", {
        name: t.name,
        description: DESCRIPTIONS[t.om_tier.split("-")[0]],
        metadata: { om_tier: t.om_tier },
      });
      console.log(`  + product created ${t.om_tier}  ${product.id}`);
    }

    // Reuse a matching active price if one is already on the product.
    const prices = await listAll("/prices", { product: product.id, active: "true" });
    let price = prices.find(
      (p) => p.unit_amount === t.amount && p.currency === "usd" && !p.recurring
    );
    if (price) {
      console.log(`  = price exists    ${t.om_tier}  ${price.id}`);
    } else {
      price = await stripe("POST", "/prices", {
        product: product.id,
        currency: "usd",
        unit_amount: t.amount,
        metadata: { om_tier: t.om_tier },
      });
      console.log(`  + price created   ${t.om_tier}  ${price.id}`);
    }

    let link = existingLinks.find(
      (l) => l.active && l.metadata?.om_tier === t.om_tier
    );
    if (link) {
      console.log(`  = link exists     ${t.om_tier}  ${link.url}`);
    } else {
      link = await stripe("POST", "/payment_links", {
        line_items: [{ price: price.id, quantity: 1 }],
        after_completion: {
          type: "redirect",
          redirect: { url: t.redirect },
        },
        metadata: { om_tier: t.om_tier },
        custom_fields: t.fields,
        restrictions: t.limit ? { completed_sessions: { limit: t.limit } } : undefined,
        inactive_message: t.inactive_message,
      });
      console.log(`  + link created    ${t.om_tier}  ${link.url}`);
    }

    results[t.om_tier] = link.url;
  }

  console.log("\n─── paste into src/lib/offerings.ts ───\n");
  console.log(JSON.stringify(results, null, 2));
  console.log("\nVerify every button before running --deactivate-old.\n");
  return results;
}

async function deactivateOld() {
  console.log(`\n${MODE} — deactivating the six previous reading links.\n`);
  const links = await listAll("/payment_links");
  const byUrl = new Map(links.map((l) => [l.url, l]));

  const targets = [];
  const missing = [];
  for (const [tier, url] of Object.entries(OLD_LINK_URLS)) {
    const link = byUrl.get(url);
    if (!link) missing.push(`${tier} → ${url}`);
    else targets.push({ tier, link });
  }

  if (missing.length) {
    console.error("✗ Could not resolve every old link. Nothing was changed.\n");
    for (const m of missing) console.error(`   missing: ${m}`);
    console.error("\nStop and report before deactivating anything.\n");
    process.exit(1);
  }

  for (const { tier, link } of targets) {
    if (!link.active) {
      console.log(`  = already inactive ${tier}  ${link.id}`);
      continue;
    }
    await stripe("POST", `/payment_links/${link.id}`, { active: false });
    console.log(`  · deactivated      ${tier}  ${link.id}  ${link.url}`);
  }
  console.log("\nProducts and Prices were left untouched. This is reversible.\n");
}

async function setFields() {
  const targets = TIERS.filter((t) => /^(recorded|live)-/.test(t.om_tier));
  console.log(`\n${MODE}: custom fields on ${targets.length} reading links.\n`);
  for (const f of CHECKOUT_FIELDS) {
    console.log(`  field ${f.key.padEnd(11)} ${f.optional ? "optional" : "required"}  "${f.label.custom}"`);
  }
  console.log("");
  if (DRY_RUN) {
    for (const t of targets) console.log(`  would update  ${t.om_tier}`);
    console.log("\nStream links untouched. Re-run without --dry-run to apply.\n");
    return;
  }
  const links = await listAll("/payment_links", { active: "true" });
  for (const t of targets) {
    const link = links.find((l) => l.metadata?.om_tier === t.om_tier);
    if (!link) {
      console.error(`  x no active link for ${t.om_tier}; skipped`);
      continue;
    }
    const updated = await stripe("POST", `/payment_links/${link.id}`, {
      custom_fields: CHECKOUT_FIELDS,
    });
    const keys = (updated.custom_fields ?? []).map((f) => f.key).join(", ");
    console.log(`  . updated  ${t.om_tier.padEnd(12)} ${link.id}  fields: ${keys}`);
  }
  console.log("\nURLs unchanged. Open one link and confirm both fields show at checkout.\n");
}

// ── main ─────────────────────────────────────────────────────────────────────

try {
  if (SET_FIELDS) await setFields();
  else if (DRY_RUN) dryRun();
  else if (LIST_ONLY) await inventory();
  else if (DEACTIVATE_OLD) await deactivateOld();
  else await apply();
} catch (err) {
  console.error(`\n✗ ${err.message}\n`);
  process.exit(1);
}
