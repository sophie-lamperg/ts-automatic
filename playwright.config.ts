import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();
const env = process.env.ENV ?? '';
const baseURL = `https://www.automationexercise.com/`;
process.env.BASE_URL = baseURL;

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  snapshotDir: './playwright/snapshots/',
  snapshotPathTemplate: '{snapshotDir}/{arg}{ext}',
  testDir: './playwright/specs',
  /* Timeout for single test */
  timeout: 5 * 60 * 1000,
  /* Timeout for expect */
  expect: { timeout: process.env.CI ? 60000 : 30000 },
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  globalSetup: require.resolve('./playwright/global/global-setup'),
  globalTeardown: require.resolve('./playwright/global/global-teardown'),
  reportSlowTests: null,
  workers: process.env.CI ? 2 : 2,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    ['html', { open: 'never', outputFolder: 'artifacts/playwright-report' }],
    [
      'allure-playwright',
      {
        detail: true,
        environmentInfo: {
          baseURL: baseURL,
          'CI/CD Test Run': process.env.CI ? 'Yes' : 'No',
          Env: env,
          framework: 'Playwright',
          node: process.version,
          OS: process.platform
        },
        resultsDir: 'artifacts/allure-results',
        suiteTitle: false
      }
    ],
    ['json', { outputFile: 'artifacts/results.json' }]
  ],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    actionTimeout: 30000,
    baseURL: baseURL,
    navigationTimeout: 60000,
    screenshot: 'only-on-failure',
    trace: 'on',
    video: process.env.CI ? 'retain-on-failure' : 'on'
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'DesktopWebkit',
      use: {
        ...devices['Desktop Safari'],
        browserName: 'webkit',
        viewport: { height: 1080, width: 1920 }
      }
    },
    {
      name: 'DesktopFirefox',
      use: {
        ...devices['Desktop Firefox'],
        browserName: 'firefox',
        viewport: { height: 1080, width: 1920 }
      }
    },
    {
      name: 'DesktopChrome',
      use: {
        ...devices['Desktop Chrome'],
        // channel: 'chrome',
        bypassCSP: true,
        //deviceScaleFactor: process.env.CI ? 1 : undefined,
        deviceScaleFactor: 1,
        ignoreHTTPSErrors: true,
        javaScriptEnabled: true,
        launchOptions: process.env.CI ? undefined : { args: ['--start-maximized'] },
        navigationTimeout: 30000,
       // viewport: process.env.CI ? { height: 1200, width: 1600 } : null
        viewport: { width: 1920, height: 1080 }
      }
    }
  ]
});
