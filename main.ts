// Secondhand Sunsets — make.fun "The Hundred-Play Pitch Jam" entry.
// A four-line game pitch, written by this program to /output/entry.txt.
// No network, no input files: the pitch text lives in this source.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

const lines = [
  "Secondhand Sunsets",
  "You buy and sell used sunsets, hanging each one in a stranger's window to change the colour of their whole evening.",
  "In the first 30 seconds you trade three honest compliments for a bruised orange dusk, pin it above a tired baker's window, and watch his shop glow as customers drift in.",
  "Every sunset keeps its last owner's choices, so no two skies ever match, and each sale unlocks a new street, a new window, and a new story to chase.",
];

const text = lines.join("\n") + "\n";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");

// Byte-for-byte self-check: read back what was written and confirm it
// matches the pitch exactly, then report the gate numbers.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== text) throw new Error("entry.txt differs from the pitch in source");
const words = text.trim().split(/\s+/).length;
const chars = [...text.trim()].length;
console.log(`lines=${lines.length} words=${words} chars=${chars} bytes=${Buffer.byteLength(text, "utf8")}`);
console.log("wrote /output/entry.txt");
