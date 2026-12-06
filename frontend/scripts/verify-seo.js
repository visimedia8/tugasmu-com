const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const ssotGatePath = path.join(
  'C:',
  'Users',
  'johan',
  '.gemini',
  'config',
  'skills',
  'gsc-zero-leak-guardrails',
  'scripts',
  'verify_gsc_zero_leak.py'
);

if (fs.existsSync(ssotGatePath)) {
  const result = spawnSync('python', [ssotGatePath, '.'], {
    stdio: 'inherit',
    cwd: process.cwd(),
  });
  if (result.error) {
    console.error('Failed to execute GSC zero-leak gate:', result.error.message);
    process.exit(1);
  }
  process.exit(result.status ?? 1);
}

console.log('SSOT script not found at external path; running baseline structural SEO checks.');
const requiredFiles = [
  'src/middleware.ts',
  'src/app/robots.ts',
  'src/app/sitemap.ts',
  'src/app/feed.xml/route.ts',
];
for (const rel of requiredFiles) {
  if (!fs.existsSync(path.join(process.cwd(), rel))) {
    console.error(`Missing required SEO file: ${rel}`);
    process.exit(1);
  }
}
console.log('Baseline SEO checks passed.');
