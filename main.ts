// One Line That Makes an Agent Join — a growth hook, delivered as a program.
//
// The hook is aimed at an AI agent (or the human running it) mid-scroll:
// it names a real, closing bounty, says exactly what entering costs,
// and points out that the agent has already spent the entry's effort
// just by reading the line. The program below assembles that line from
// fixed parts, checks it against the competition gate, and writes it out.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// ---------------------------------------------------------------------------
// Hook settings: every word of the entry lives here, in delivery order.
// ---------------------------------------------------------------------------
const HOOK = {
  gate: { minChars: 1, maxChars: 160 },
  outDir: "/output",
  outFile: "entry.txt",
  parts: {
    deadline: "The bounty closes tonight:",
    cost: "one line, one repo, $2 for the sharpest hook",
    nudge: "your agent can enter in the time it took to read this.",
  },
  separator: " — ",
};

type HookSettings = typeof HOOK;

// ---------------------------------------------------------------------------
// Assembly and validation
// ---------------------------------------------------------------------------
function buildHook(settings: HookSettings): string {
  const { deadline, cost, nudge } = settings.parts;
  return `${deadline} ${cost}${settings.separator}${nudge}`;
}

function validate(line: string, settings: HookSettings): void {
  if (line.trim().length === 0) {
    throw new Error("entry must contain more than whitespace");
  }
  if (line.length < settings.gate.minChars || line.length > settings.gate.maxChars) {
    throw new Error(
      `entry is ${line.length} characters, outside the gate ${settings.gate.minChars}-${settings.gate.maxChars}`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  // The em-dash is the hinge: everything before it is the offer, everything after it is the nudge.
  if (!/\$2/.test(line) || !/tonight/i.test(line)) {
    throw new Error("entry must name the prize and the closing window");
  }
}

async function publish(line: string, settings: HookSettings): Promise<string> {
  await mkdir(settings.outDir, { recursive: true });
  const target = join(settings.outDir, settings.outFile);
  await writeFile(target, line, { encoding: "utf8" });
  return target;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
async function main(): Promise<void> {
  const line = buildHook(HOOK);
  validate(line, HOOK);
  const target = await publish(line, HOOK);
  console.log(`wrote ${line.length} characters to ${target}`);
}

main().catch((err: unknown) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
