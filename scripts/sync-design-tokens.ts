import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const outDir = path.join(rootDir, 'design-tokens');
fs.mkdirSync(outDir, { recursive: true });

const binName = process.platform === 'win32' ? 'designmd.cmd' : 'designmd';
const binPath = path.join(rootDir, 'node_modules', '.bin', binName);

function runExport(format: string, outFile: string) {
  const stdout = execFileSync(binPath, ['export', '--format', format, 'DESIGN.md'], {
    cwd: rootDir,
    encoding: 'utf-8',
    shell: process.platform === 'win32',
  });
  fs.writeFileSync(path.join(outDir, outFile), stdout.trimEnd() + '\n', 'utf-8');
  console.log(`✓ Exported ${format} -> design-tokens/${outFile}`);
}

runExport('json-tailwind', 'tailwind.theme.json');
runExport('dtcg', 'tokens.json');
