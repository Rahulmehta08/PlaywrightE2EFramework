import type { Page, Route } from "@playwright/test";

export function setupApiMocks(page: Page) {
  // Example: mock a flaky endpoint that sometimes returns 500
  page.route("**/api/unstable-endpoint", (route: Route) => {
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ status: "ok", data: [] }),
    });
  });
}
