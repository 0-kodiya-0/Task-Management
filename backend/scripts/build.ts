import { build } from 'esbuild';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const pkgPath = path.resolve(__dirname, '../package.json');
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf-8'));

const externalDeps = Object.keys(pkg.dependencies || {});

async function buildBackend() {
  try {
    await build({
      entryPoints: [path.resolve(__dirname, '../src/index.ts')],
      bundle: true,
      platform: 'node',
      target: 'node18',
      format: 'cjs',
      outfile: path.resolve(__dirname, '../dist/index.cjs'),
      external: externalDeps,
      sourcemap: true,
      minify: process.env.NODE_ENV === 'production',
      tsconfig: path.resolve(__dirname, '../tsconfig.json'),
      metafile: true,
    });
    console.log('✅ Backend build completed');
  } catch (error) {
    console.error('❌ Backend build failed:', error);
    process.exit(1);
  }
}

buildBackend();
