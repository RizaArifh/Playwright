// Custom Playwright type extensions
// Add any custom properties here that you want to use in playwright.config.ts
// 
// Usage example:
// In playwright.config.ts, add: baseURLPortal: process.env.BASE_URL_PORTAL
// Then access it in tests with: test.info().project.use.baseURLPortal

declare module '@playwright/test' {
  interface PlaywrightTestOptions {
    baseURLPortal?: string;
    // Add more custom properties here as needed:
    // customTimeout?: number;
    // retryCount?: number;
    // apiEndpoint?: string;
  }
}
