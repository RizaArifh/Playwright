# Global Regression Test Structure

## 📁 Folder Structure
```
tests/corporate/
├── global.regression.spec.ts    # Main global test suite
├── feature/                     # Individual feature tests
│   ├── dashboard.spec.ts
│   ├── login.spec.ts
│   ├── logout.spec.ts
│   ├── register.spec.ts
│   └── ... (other feature tests)
└── helpers/                     # Helper functions
    ├── clear-helper.ts          # Storage state management
    ├── clear.spec.ts            # Clear test (standalone)
    ├── corporate-login.spec.ts
    └── corporate-logout.spec.ts
```

## 🚀 How to Run Global Regression Test

### Run All Feature Tests + Auto Clear
```bash
npm run test:global
# or
npx playwright test tests/corporate/global.regression.spec.ts
```

### Run Individual Feature Tests
```bash
# Run specific feature
npx playwright test tests/corporate/feature/dashboard.spec.ts

# Run all features
npx playwright test tests/corporate/feature/
```

### Manual Clear Storage State
```bash
npm run test:clear
# or
npx playwright test tests/corporate/helpers/clear.spec.ts
```

## 🔧 How It Works

1. **Global Regression Test** (`global.regression.spec.ts`):
   - Imports semua test files dari folder `feature/`
   - Menjalankan semua test secara berurutan
   - Otomatis membersihkan storage state setelah selesai

2. **Feature Tests** (`feature/*.spec.ts`):
   - Test individual untuk setiap feature
   - Bisa dijalankan sendiri atau via global suite
   - Menggunakan storage state yang sama

3. **Clear Helper** (`helpers/clear-helper.ts`):
   - Function untuk membersihkan storage state
   - Bisa dipanggil dari mana saja
   - Dipanggil otomatis setelah global regression selesai

## 📝 Adding New Feature Tests

1. **Buat test file baru** di folder `feature/`:
   ```typescript
   // tests/corporate/feature/new-feature.spec.ts
   import { test, expect } from '@playwright/test';
   
   test.describe('New Feature', () => {
     test('Should do something', async ({ page }) => {
       // Your test code here
     });
   });
   ```

2. **Import di global regression**:
   ```typescript
   // tests/corporate/global.regression.spec.ts
   import './feature/new-feature.spec';
   ```

3. **Run global test**:
   ```bash
   npm run test:global
   ```

## 🎯 Benefits

- ✅ **Automated cleanup** - Storage state otomatis dibersihkan
- ✅ **Centralized execution** - Semua test dijalankan dari satu tempat
- ✅ **Modular structure** - Setiap feature punya file terpisah
- ✅ **Easy maintenance** - Mudah add/remove feature tests
- ✅ **Consistent state** - Semua test menggunakan storage state yang sama

