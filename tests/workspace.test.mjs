import { test, beforeEach } from "node:test";
import fs from "node:fs";
import assert from "node:assert/strict";
import { currentChoice, currentTheme, resolveTheme, applyThemeChoice } from "../lib/theme.ts";
import { applyMotionChoice, currentMotionChoice, isMotionReduced, syncMotion } from "../lib/motion.ts";
import { requestJson } from "../lib/http-client.ts";
let values, classes, events, systemDark;
beforeEach(() => {
  values = new Map(); classes = new Set(); events = []; systemDark = false;
  globalThis.localStorage = { getItem: key => values.get(key) ?? null, setItem: (key,value) => values.set(key,value) };
  globalThis.document = { documentElement: { dataset: {}, classList: { contains: value => classes.has(value), toggle: (value,on) => on ? classes.add(value) : classes.delete(value) } } };
  globalThis.window = { matchMedia: () => ({ matches: systemDark }), dispatchEvent: event => { events.push(event); return true; } };
});
test("theme follows system preference until the user makes a choice", () => {
  assert.equal(currentChoice(), "system"); assert.equal(resolveTheme("system"), "light");
  systemDark = true; assert.equal(resolveTheme("system"), "dark");
  applyThemeChoice("light"); assert.equal(currentChoice(), "light"); assert.equal(currentTheme(), "light");
});
test("an explicit theme updates storage, DOM, and other theme controls", () => {
  applyThemeChoice("dark"); assert.equal(currentTheme(), "dark"); assert.equal(values.get("grapper.theme"), "dark");
  assert.equal(events[0].type, "grapper:theme");
  applyThemeChoice("system"); assert.equal(values.get("grapper.theme"), "system"); assert.equal(currentTheme(), "light");
});
test("theme updates still work when storage is unavailable", () => {
  localStorage.getItem = () => { throw new Error("blocked"); }; localStorage.setItem = () => { throw new Error("blocked"); };
  assert.equal(currentChoice(), "system"); assert.doesNotThrow(() => applyThemeChoice("dark")); assert.equal(currentTheme(), "dark");
});
test("read failures are surfaced as errors, not successful empty results", async () => {
  globalThis.fetch = async () => new Response(JSON.stringify({ error: "Storage is not configured" }), { status: 503 });
  await assert.rejects(requestJson("/api/businesses"), /Storage is not configured/);
  assert.equal(events[0].type, "grapper:request-error"); assert.equal(events[0].detail, "Storage is not configured");
});
test("successful reads preserve the API response", async () => {
  globalThis.fetch = async () => new Response(JSON.stringify({ businesses: [{ id: "fixture" }] }));
  assert.deepEqual(await requestJson("/api/businesses"), { businesses: [{ id: "fixture" }] }); assert.equal(events.length, 0);
});

const stylesheet = fs.readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");
function contrast(a,b) {
  const luminance = hex => {
    const channels = hex.slice(1).match(/../g).map(value => parseInt(value,16)/255).map(value => value <= .04045 ? value / 12.92 : ((value + .055)/1.055)**2.4);
    return channels[0]*.2126 + channels[1]*.7152 + channels[2]*.0722;
  };
  const x=luminance(a), y=luminance(b); return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);
}
for (const [name,pattern] of [["light",/:root\s*\{([^}]+)\}/],["dark",/\.dark\s*\{([^}]+)\}/]]) {
  test(`${name} text and primary-control tokens meet normal-text contrast`, () => {
    const block=stylesheet.match(pattern)[1];
    const tokens=Object.fromEntries([...block.matchAll(/--([a-z-]+):\s*(#[a-fA-F0-9]{6})/g)].map(match=>[match[1],match[2]]));
    for(const [foreground,background] of [["text","canvas"],["muted","surface"],["subtle","surface"],["primary-foreground","primary"],["accent-text","accent"]]) {
      assert(contrast(tokens[foreground],tokens[background])>=4.5,`${name}: ${foreground} on ${background}`);
    }
  });
}


test("motion follows the system by default and allows an explicit override", () => {
  systemDark = true;
  syncMotion(); assert.equal(isMotionReduced(), true);
  applyMotionChoice("full"); assert.equal(currentMotionChoice(), "full"); assert.equal(isMotionReduced(), false);
  assert.equal(document.documentElement.dataset.motionReduced, "false");
  assert.equal(events.at(-1).type, "grapper:motion");
  applyMotionChoice("reduced"); assert.equal(isMotionReduced(), true);
  applyMotionChoice("system"); assert.equal(isMotionReduced(), true);
});
test("motion preference still updates when storage is blocked", () => {
  localStorage.getItem = () => { throw new Error("blocked"); };
  localStorage.setItem = () => { throw new Error("blocked"); };
  systemDark = true;
  applyMotionChoice("full"); assert.equal(currentMotionChoice(), "full"); assert.equal(isMotionReduced(), false);
  syncMotion(); assert.equal(document.documentElement.dataset.motion, "full");
});
