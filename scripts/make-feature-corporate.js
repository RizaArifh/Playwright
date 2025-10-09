const fs = require('fs');
const path = require('path');

const name = process.argv[2];
if (!name) {
  console.error('❌ Please provide a feature name. Example: npm run make:feature login');
  process.exit(1);
}

const fileName = `${name}.spec.ts`;
const featureDir = path.join(__dirname, '../tests/corporate/features');
const filePath = path.join(featureDir, fileName);
const globalRunnerPath = path.join(__dirname, '../tests/corporate/global.regression.spec.ts');

// === 1. Create spec file ===

if (!fs.existsSync(featureDir)) {
  fs.mkdirSync(featureDir, { recursive: true });
}

if (fs.existsSync(filePath)) {
  console.error(`❌ File ${fileName} already exists!`);
  process.exit(1);
}

const template = `import { test, expect } from '@playwright/test';
import { corporateLogin } from '../helpers/corporate-login';
import { corporateLogout } from '../helpers/corporate-logout';

test.describe('${name} Suite', () => {

  console.log('✅ Suite ${name} Start');

  test.beforeEach(async ({ page }) => {
    await corporateLogin(page);
  });

  test('some step ${name}', async ({ page }) => {
    // TODO: implement test
    await expect(page).toHaveURL(/dashboard/);
  });

  test.afterEach(async ({ page }) => {
    await corporateLogout(page);
  });

  console.log('✅ Suite ${name} End');
});
`;

fs.writeFileSync(filePath, template);
console.log(`✅ Created: ${filePath}`);

// === 2. Inject import to globalrunner.spec.ts ===

const importPath = `./features/${fileName}`;
let globalRunnerContent = '';

if (fs.existsSync(globalRunnerPath)) {
  globalRunnerContent = fs.readFileSync(globalRunnerPath, 'utf-8');

  if (globalRunnerContent.includes(importPath)) {
    console.log(`⚠️  Already imported in globalrunner.spec.ts`);
  } else {
    globalRunnerContent += `\nimport '${importPath}';\n`;
    fs.writeFileSync(globalRunnerPath, globalRunnerContent);
    console.log(`✅ Appended import to globalrunner.spec.ts`);
  }
} else {
  // if globalrunner not found, create it
  fs.writeFileSync(globalRunnerPath, `import '${importPath}';\n`);
  console.log(`✅ Created globalrunner.spec.ts with first import`);
}
