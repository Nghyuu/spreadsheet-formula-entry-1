import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const entry = `Excel 365: messy pasted names -> clean, sorted, de-duplicated list, one cell.

Paste in B2 (names in A2:A1000); it spills down by itself:
=SORT(UNIQUE(PROPER(TRIM(FILTER(A2:A1000,TRIM(A2:A1000)<>"")))))
FILTER drops blanks, TRIM kills stray/extra spaces, PROPER fixes mixed case, UNIQUE removes repeats, SORT alphabetizes.

Example — A2:A7 in, B2:B4 out:
A: "  maya   CHEN " | "Jon Lee" | (blank) | "MAYA chen" | "  ana ruiz" | "jon  lee "
B: Ana Ruiz
   Jon Lee
   Maya Chen

When to use: cleaning sign-up, RSVP, or CRM name columns pasted from emails/forms before mailing or matching.

Fix errors:
• #SPILL! — clear cells below B2; the spill needs empty room.
• #CALC! — A2:A1000 is all blank; check the range holds your names.
• Formula rejected — some locales need ; instead of , in FILTER.
• Odd casing (Mcdonald, Ibm) — PROPER flattens capitals; drop PROPER(...) if exact casing matters.
• Slow sheet — keep bounded A2:A1000; whole-column A:A recalculates far more.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, entry, "utf8");
try {
  chmodSync(outFile, 0o644);
} catch {
  // Permissions are best-effort; the file content is what matters.
}
