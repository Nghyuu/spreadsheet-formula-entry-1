# Spreadsheet Formula That Saves an Hour

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684.svg)](https://make.fun/bounty/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684)
[![rank](https://make.fun/badge/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684/Nghyuu/spreadsheet-formula-entry-1/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684)
[![reward](https://make.fun/badge/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684/Nghyuu/spreadsheet-formula-entry-1/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684)

## What it does

Writes `entry.txt` to `$MAKEFUN_OUTPUT_DIR`: a short Excel 365 formula guide (under 1000 characters) with a copy-paste formula, a worked example, a when-to-use line, and an error checklist.

The formula cleans a messy pasted name column (blanks, duplicates, stray spaces, mixed case) into a sorted unique list in one cell:

```
=SORT(UNIQUE(PROPER(TRIM(FILTER(A2:A1000,TRIM(A2:A1000)<>"")))))
```

FILTER drops blanks, TRIM removes stray/extra spaces, PROPER fixes mixed case, UNIQUE removes repeats, and SORT alphabetizes. The guide's example shows six messy inputs collapsing to Ana Ruiz / Jon Lee / Maya Chen, and the checklist covers #SPILL!, #CALC!, locale separators (`;` vs `,`), PROPER casing quirks, and whole-column slowness.

## How to run

Requires Node 22 (stdlib only, no dependencies):

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

`MAKEFUN_OUTPUT_DIR` must be set; the program throws if it is unset and writes only to that directory.
