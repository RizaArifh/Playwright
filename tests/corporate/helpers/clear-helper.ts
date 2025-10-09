import fs from 'fs';

export function clearStorageState() {
  const storageFile = 'storageState.json';
  if (fs.existsSync(storageFile)) {
    fs.writeFileSync(storageFile, JSON.stringify({}));
    console.log('✅ Storage state cleared.');
  } else {
    console.log('⚠️ storageState.json not found, nothing to clear.');
  }
}
