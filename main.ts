import { mkdirSync, writeFileSync } from 'node:fs';

const MESSAGE = "Motion denied on the grounds that nobody here, including me, has read the last 47 messages. Recess until we've all had a snack.\n";

function writeEntry(text: string): void {
  mkdirSync('/output', { recursive: true });
  writeFileSync('/output/entry.txt', text, 'utf8');
}

writeEntry(MESSAGE);
