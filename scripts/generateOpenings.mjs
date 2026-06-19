/**
 * Script to generate src/data/openings.ts from the Lichess chess-openings TSV files.
 * Downloads all 5 TSV files (a-e), converts PGN moves to FEN using chess.js,
 * and writes a TypeScript file exporting the openings array.
 *
 * Usage: node scripts/generateOpenings.mjs
 */

import { Chess } from "chess.js";
import { writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const TSV_URLS = [
  "https://raw.githubusercontent.com/lichess-org/chess-openings/master/a.tsv",
  "https://raw.githubusercontent.com/lichess-org/chess-openings/master/b.tsv",
  "https://raw.githubusercontent.com/lichess-org/chess-openings/master/c.tsv",
  "https://raw.githubusercontent.com/lichess-org/chess-openings/master/d.tsv",
  "https://raw.githubusercontent.com/lichess-org/chess-openings/master/e.tsv",
];

async function fetchTsv(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch ${url}: ${res.status}`);
  return res.text();
}

function parseTsvLine(line) {
  const parts = line.split("\t");
  if (parts.length < 3) return null;
  const [eco, name, pgn] = parts;
  if (eco === "eco") return null; // header row

  try {
    const chess = new Chess();
    const moves = pgn.replace(/\d+\.\s*/g, "").trim().split(/\s+/);
    for (const move of moves) {
      if (move === "" || move === "*") continue;
      // Skip result markers
      if (["1-0", "0-1", "1/2-1/2"].includes(move)) continue;
      // Remove check/checkmate symbols for move parsing
      const cleanMove = move.replace(/#$/, "");
      chess.move(cleanMove);
    }
    // Get the board position part of FEN (without move counters, castling, etc.)
    const fen = chess.fen().split(" ")[0];
    return { eco, name, fen };
  } catch {
    // Skip openings that end in checkmate or have parsing issues
    return null;
  }
}

async function main() {
  console.log("Fetching Lichess opening data...");

  const openings = [];
  const seenFens = new Set();

  for (const url of TSV_URLS) {
    const letter = url.split("/").pop().replace(".tsv", "").toUpperCase();
    console.log(`  Processing ${letter}.tsv...`);
    const text = await fetchTsv(url);
    const lines = text.trim().split("\n");

    for (const line of lines) {
      const opening = parseTsvLine(line);
      if (!opening) continue;

      // Use the last occurrence of each FEN (most specific name)
      if (seenFens.has(opening.fen)) {
        // Replace with more specific name
        const idx = openings.findIndex((o) => o.fen === opening.fen);
        if (idx !== -1) openings[idx] = opening;
      } else {
        seenFens.add(opening.fen);
        openings.push(opening);
      }
    }
  }

  console.log(`\nGenerated ${openings.length} unique openings.`);

  // Write TypeScript file
  const outputPath = join(__dirname, "..", "src", "data", "openings.ts");

  const tsContent = `// Auto-generated from https://github.com/lichess-org/chess-openings
// Run \`node scripts/generateOpenings.mjs\` to regenerate.

export interface Opening {
  eco: string;
  name: string;
  fen: string;
}

export const openings: Opening[] = ${JSON.stringify(openings, null, 2)};
`;

  writeFileSync(outputPath, tsContent, "utf-8");
  console.log(`Written to ${outputPath}`);
}

main().catch(console.error);
