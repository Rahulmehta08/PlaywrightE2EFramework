import type { APIRequestContext, Page } from "@playwright/test";
import { AuthResponseSchema } from "../schemas/auth.schema";

export const TEST_USER = {
  email: "Administrator",
  password: "Password#1",
};

export async function loginViaApi(request: APIRequestContext) {
  const response = await request.post("/api/auth/login", {
    data: {
      email: TEST_USER.email,
      password: TEST_USER.password,
    },
  });

  const body = await response.json();
  const parsed = AuthResponseSchema.parse(body);
  return parsed.token;
}

export async function loginViaUi(page: Page) {
  await page.goto("/Login.aspx");
  await page.locator('input').nth(0).fill(TEST_USER.email);
  await page.locator('input').nth(1).fill(TEST_USER.password);
  await page.getByText('LOGIN').click();
  await page.waitForURL("**/Default.aspx"); // Assuming dashboard is Default.aspx
}
