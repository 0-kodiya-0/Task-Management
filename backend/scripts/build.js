const esbuild = require('esbuild');

async function buildBackend() {
  try {
    await esbuild.build({
      entryPoints: ['../src/index.ts'],
      bundle: true,
      platform: 'node',
      target: 'node18',
      format: 'cjs',
      outfile: '../dist/index.js',
      external: ['mongoose', 'express', 'jsonwebtoken', 'bcryptjs', 'cors', 'dotenv'],
      sourcemap: true,
      minify: process.env.NODE_ENV === 'production',
      tsconfig: '../tsconfig.json'
    });
    console.log('Backend build completed');
  } catch (error) {
    console.error('Backend build failed:', error);
    process.exit(1);
  }
}

buildBackend();