// import fs from 'fs';
// import CryptoJS from 'crypto-js';

// const SECRET = 'SLAskwqekasdfjSJdswqke';
// const ORIGIN = 'https://balebisnis.btn.co.id';
// const TOKEN_KEY = 'accessToken';

// function decryptSecureLS(encryptedValue, secret) {
//   try {
//     // Langsung decrypt (tanpa UTF16 atau compression)
//     const decryptedBytes = CryptoJS.AES.decrypt(encryptedValue, secret);
//     const decrypted = decryptedBytes.toString(CryptoJS.enc.Utf8);

//     if (!decrypted) throw new Error('❌ Decryption returned empty');

//     return decrypted;
//   } catch (err) {
//     console.error('❌ Failed to decrypt value:', err.message);
//     return null;
//   }
// }

// // === BACA DARI storageState.json ===
// function getEncryptedTokenFromStorageState(path) {
//   const raw = fs.readFileSync(path, 'utf-8');
//   const data = JSON.parse(raw);

//   const targetOrigin = data.origins.find((o) => o.origin === ORIGIN);
//   if (!targetOrigin) throw new Error(`Origin not found: ${ORIGIN}`);

//   const tokenObj = targetOrigin.localStorage.find((item) => item.name === TOKEN_KEY);
//   if (!tokenObj) throw new Error(`Token key '${TOKEN_KEY}' not found`);

//   return tokenObj.value;
// }

// // === Eksekusi ===
// const encryptedToken = getEncryptedTokenFromStorageState('storageState.json');
// const token = decryptSecureLS

import * as fs from 'fs';
import * as CryptoJS from 'crypto-js';

const SECRET: string = 'SLaskndaejfsdlj3dsjwkE';
const ORIGIN: string = 'https://ibankbtn.btn.co.id';
const TOKEN_KEY: string = 'secureToken';

// Function to decrypt secure local storage
function decryptSecureLS(encryptedValue: string, secret: string): string | null {
  try {
    const decryptedBytes = CryptoJS.AES.decrypt(encryptedValue, secret);
    const decrypted = decryptedBytes.toString(CryptoJS.enc.Utf8);

    if (!decrypted) throw new Error('❌ Decryption returned empty');
    return decrypted;
  } catch (err: any) {
    console.error('❌ Failed to decrypt value:', err.message);
    return null;
  }
}

// Get token from Playwright storageState.json
function getEncryptedTokenFromStorageState(path: string): { value: string } {
  const raw = fs.readFileSync(path, 'utf-8');
  const data = JSON.parse(raw);

  const targetOrigin = data.origins.find((o: any) => o.origin === ORIGIN);
  if (!targetOrigin) throw new Error(`Origin not found: ${ORIGIN}`);

  const tokenObj = targetOrigin.localStorage.find((item: any) => item.name === TOKEN_KEY);
  if (!tokenObj) throw new Error(`Token key '${TOKEN_KEY}' not found`);

  return tokenObj;
}

// Usage example
const encryptedToken = getEncryptedTokenFromStorageState('storageState.json');
const token = decryptSecureLS(encryptedToken.value, SECRET);
console.log('Decrypted token:', token);

