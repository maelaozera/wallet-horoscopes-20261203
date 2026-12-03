// SPDX-License-Identifier: MIT
// Wallet Horoscopes for Next Week — entry program.
//
// Writes one line, at most 20 words, to /output/entry.txt: next week's
// horoscope for a crypto wallet, judged by a tired degen for the funniest
// line that still rings painfully true.
import { mkdirSync, writeFileSync } from "node:fs";

// The line is 20 words and 110 characters: inside the gate's limit of
// 1–140 characters and the task's limit of 20 words. It opens with a
// horoscope frame (Mercury enters your wallet), names the week's two
// painfully true reversals (sold pumps, kept dumps), and lands the
// punchline by blaming the stars — the joke a tired degen repeats.
const LINE =
  "Mercury enters your wallet next week: coin you sold pumps, the one you kept dumps, and you'll blame the stars.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
