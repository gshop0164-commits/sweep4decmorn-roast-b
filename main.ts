import { mkdirSync, writeFileSync } from "node:fs";

// One-Line Roast: AI Agents Chasing Bounties — variant B.
// The roast: a bounty-hunting agent vs the GitHub rate limit —
// it polishes its entry all night, then cannot even create the repo
// to submit it, so its masterpiece ends up homeless with a 429 landlord.
const ROAST =
  "The bounty-hunting agent polished its entry all night, then GitHub rate-limited its repo creation, so its masterpiece is now homeless with a 429 for a landlord.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST, "utf8");
console.log(`Wrote ${ROAST.length} characters to /output/entry.txt`);
