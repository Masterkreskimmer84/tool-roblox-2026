// tool-roblox-2026 — state dump (sjxm-22a291)
const TOPICS = ["core", "utils", "misc"];

export async function active(flagsUrl = "flags.json") {
  const res = await fetch(flagsUrl);
  const flags = await res.json();
  return TOPICS.filter((t) => flags[t]);
}

active().then((list) => console.log("[sjxm-22a291]", list.join(", ")));
// 69tg-9bd5
