const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

// === 1. Load .env.ENV === //
const testEnv = process.env.ENV || 'prod';
const envPath = path.resolve(process.cwd(), `.env.${testEnv}`);

if (fs.existsSync(envPath)) {
  require('dotenv').config({ path: envPath });
  console.log(`✅ Loaded .env.${testEnv}`);
} else {
  console.warn(`⚠️  .env.${testEnv} not found. Skipping...`);
}

// === 2. Build test file path === //
const extraArgs = process.argv.slice(2);
let specPath;

if (extraArgs.length === 0) {
  specPath = 'tests/corporate/global.regression.spec.ts';
} else {
  const maybeFile = extraArgs[0];
  specPath = maybeFile.includes('/')
    ? maybeFile
    : `tests/corporate/feature/${maybeFile}`;
  extraArgs.shift();
}

const args = ['playwright', 'test', specPath, ...extraArgs];

// === 3. Inject ENV + Run === //
console.log(`▶️ Running: TEST_ENV=${testEnv} npx ${args.join(' ')}`);

const child = spawn('npx', args, {
  stdio: 'inherit',
  shell: true,
  env: {
    ...process.env,
    TEST_ENV: testEnv, // <<<<<< INJECT HERE
  },
});

child.on('exit', code => process.exit(code));
