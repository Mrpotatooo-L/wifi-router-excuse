// Wi-Fi Router Excuse — one line, router's own voice, at most 160 chars.
// The joke: the router talks like network infrastructure, not an appliance,
// and treats your dropped call as a routing decision it stands by.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I routed your 47-minute 'quick call' to the void. Better bandwidth there.";

function emit(text: string): void {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), `${text}\n`, "utf8");
  process.stdout.write(`${text}\n`);
}

emit(excuse);
