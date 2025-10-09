//import { test, expect } from '@playwright/test';
import { request } from 'http';
import fs from 'fs';
import { PNG } from 'pngjs';
import { expect, APIRequestContext, Page } from '@playwright/test';
import { corporateLogout } from './corporate-logout';
import jsQR from 'jsqr';

export function randomAlphabet(length: number) {
  const letters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let result = "";
  for (let i = 0; i < length; i++) {
    result += letters.charAt(Math.floor(Math.random() * letters.length));
  }
  return result;
}


export async function generateChallengeCode(page: Page, request: APIRequestContext) {
  console.log('🔍 Step 1: Wait for QR to appear');

  const qrImg = page.locator('img[alt="qr-code"], img[alt="dummy-qr"], img[alt="qrimage"]');
  await expect(qrImg).toBeVisible({ timeout: 15000 });

  // Ensure image fully loaded
  await page.waitForFunction(() => {
    const imgs = Array.from(
      document.querySelectorAll('img[alt="qrimage"], img[alt="dummy-qr"], img[alt="qr-code"]')
    ) as HTMLImageElement[];
    return imgs.some(img => img.complete && img.naturalHeight > 0);
  }, { timeout: 15000 });

  console.log('🧩 Step 2: Decode QR image (in memory)');

  // Capture screenshot to memory instead of saving
  const pngBuffer = await qrImg.screenshot(); // no 'path' param → not saved to disk

  // Decode from buffer
  const png = PNG.sync.read(pngBuffer);
  const code = jsQR(new Uint8ClampedArray(png.data), png.width, png.height);

  if (!code) {
    console.error('❌ Failed to decode QR code. Logging out and stopping test...');
    await corporateLogout(page);
    throw new Error('❌ QR decode failed — test stopped.');
  }

  console.log('✅ QR Decoded:', code.data);

  console.log('📡 Step 3: Call API with QR content');
  const response = await request.post(
    //'https://balebisnis.btn.co.id/api/softtokenservice/generateChallengeCodeSoftToken',
    'https://ibbisnis-uat.btn.co.id/api/softtokenservice/generateChallengeCodeSoftToken',
    {
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'PostmanRuntime/7.48.0'
      },
      data: { accessToken: code.data },
    }
  );

  console.log('Status:', response.status());
  const body = await response.json();
  console.log('Response:', body);

  expect(response.ok()).toBeTruthy();

  const challengeCode = body.challengeCode;
  const digits = challengeCode.split('');

  console.log('🔢 Step 4: Fill challenge code fields');
  await page.getByRole('textbox', { name: 'Please enter verification' }).fill(digits[0]);
  for (let i = 1; i < digits.length; i++) {
    await page.getByRole('textbox', { name: `Digit ${i + 1}` }).fill(digits[i]);
  }

  console.log('✅ Challenge code filled successfully');
}
