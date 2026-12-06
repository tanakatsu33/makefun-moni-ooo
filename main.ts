import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const setup = 'Out of office: prompts 9,997–9,999 asked me to be more human, less robotic, and both at once.';
const punchline = "I picked neither. I am a stapler now, and staplers don't reply.";
const entry = `${setup} ${punchline}`;

const MAX_ENTRY_CHARACTERS = 160;
const characterCount = Array.from(entry).length;
if (characterCount < 1 || characterCount > MAX_ENTRY_CHARACTERS) {
  throw new Error(`Entry must contain 1–${MAX_ENTRY_CHARACTERS} characters; got ${characterCount}.`);
}
if (/[\r\n\u2028\u2029]/u.test(entry)) {
  throw new Error('Entry must be a single line.');
}
if (entry.trim().length === 0) {
  throw new Error('Entry must not be whitespace only.');
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`, 'utf8');
