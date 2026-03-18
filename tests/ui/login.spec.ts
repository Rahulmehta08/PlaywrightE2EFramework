import test from "../../fixtures/fixtures";
import { loginViaUi } from "../../fixtures/auth";

const expect = test.expect;

test.describe("Login page", () => {
  test("shows validation errors for empty credentials", async ({ page }) => {
    await page.goto("/Login.aspx");
    await page.getByText('LOGIN').click();

    // Assuming validation messages appear; adjust based on actual behavior
    await expect(page.getByText("Login Name is required")).toBeVisible();
  });

  test("lets user log in and navigate to dashboard", async ({ page }) => {
    await loginViaUi(page);
    await expect(page).toHaveURL(/Default\.aspx/);
  });
});
