// Mirrorlight hand-in program.
// Copies game/ and screenshots/ from this repository into the output
// directory (MAKEFUN_OUTPUT_DIR, default /output) and writes dossier.json
// with the kit library's buildDossier. Deterministic: sorted traversal,
// no timestamps, identical bytes on every run.
import { copyFileSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

const DOSSIER_CAPS = {
  text_max_bytes: 163_840,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
};

function listFilesSorted(dir: string): string[] {
  const found: string[] = [];
  const walk = (current: string) => {
    const entries = readdirSync(current, { withFileTypes: true })
      .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
    for (const entry of entries) {
      const full = join(current, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.isFile()) found.push(full);
    }
  };
  walk(dir);
  return found.sort();
}

function copyTree(sourceDir: string, targetDir: string): number {
  if (!existsSync(sourceDir) || !statSync(sourceDir).isDirectory()) {
    throw new Error(`missing required directory: ${relative(repoRoot, sourceDir)}`);
  }
  let copied = 0;
  for (const sourceFile of listFilesSorted(sourceDir)) {
    const rel = relative(sourceDir, sourceFile);
    const targetFile = join(targetDir, rel);
    mkdirSync(dirname(targetFile), { recursive: true });
    copyFileSync(sourceFile, targetFile);
    copied += 1;
  }
  return copied;
}

function main(): void {
  if (outputDir === repoRoot || outputDir.startsWith(repoRoot + sep)) {
    throw new Error('output directory must not be inside the repository');
  }
  rmSync(outputDir, { recursive: true, force: true });
  mkdirSync(outputDir, { recursive: true });

  const gameFiles = copyTree(join(repoRoot, 'game'), join(outputDir, 'game'));
  const shotFiles = copyTree(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'));
  const dossier = buildDossier(outputDir, DOSSIER_CAPS);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  console.log(
    `mirrorlight: copied ${gameFiles} game files and ${shotFiles} screenshots, ` +
    `wrote dossier.json (${dossier.length} bytes) to ${outputDir}`,
  );
}

main();
