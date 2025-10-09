import { Page } from "@playwright/test";

// export async function corporateLogin(page: Page) {

//     console.log('Login Start');
//     await page.goto(process.env.BASE_URL! + '/login');
    
//         await page.evaluate(() => {
//     document.body.style.zoom = "85%"; // 150% zoom
//     });

//     await page.fill("#corporateID", process.env.CORPORATE_ID!);
//     await page.fill("#userID", process.env.USER_ID!);
//     await page.fill("#password", process.env.PASSWORD!);
    
//     await page.getByRole('button', { name: 'Masuk' }).click();
//     //await page.waitForTimeout(2000);
//     await page.waitForURL(/dashboard/);

//     await page.context().storageState({ path: 'storageState.json' });

//     console.log('Login End');
// }

export async function corporateLogin(
  page: Page,
  account: number = 1 // default: use account 1
) {
  console.log(`Login Start (Account ${account})`);

  const baseUrl = process.env.BASE_URL!;
  const corporateId = process.env[`CORPORATE_ID_${account}`]!;
  const userId = process.env[`USER_ID_${account}`]!;
  const password = process.env[`PASSWORD_${account}`]!;

  await page.goto(`${baseUrl}/login`);

  await page.evaluate(() => {
    document.body.style.zoom = "85%";
  });

  await page.fill("#corporateID", corporateId);
  await page.fill("#userID", userId);
  await page.fill("#password", password);

  await page.getByRole('button', { name: 'Masuk' }).click();
  await page.waitForURL(/dashboard/);

  await page.context().storageState({ path: `storageState-${account}.json` });

  console.log(`Login End (Account ${account})`);
}
