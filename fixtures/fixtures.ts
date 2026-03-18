import { test as base, expect, type PlaywrightTestConfig } from "@playwright/test";
import { loginViaApi } from "./auth";
import { loginViaUi } from "./auth";
import { setupApiMocks } from "./network";

type MyFixtures = {
  apiToken: string;
  loggedInPage: import("@playwright/test").Page;
};

export const test = base.extend<MyFixtures>({
  apiToken: async ({ request }, use) => {
    const token = await loginViaApi(request);
    await use(token);
  },

  loggedInPage: async ({ page }, use) => {
    await loginViaUi(page);
    await use(page);
  },

  setupMocks: async ({ page }, use) => {
    await setupApiMocks(page);
    await use({});
  },
});

export default test;
