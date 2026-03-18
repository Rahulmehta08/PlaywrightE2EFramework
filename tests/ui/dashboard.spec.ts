import test from "../../fixtures/fixtures";

const expect = test.expect;


test.describe("Dashboard", () => {
  test("renders the main dashboard widgets", async ({ loggedInPage }) => {
    await expect(loggedInPage.getByText("Administrator")).toBeVisible(); // Assuming user name appears
  });

  test("uses mocks for unstable endpoints", async ({ loggedInPage, setupMocks }) => {
    await loggedInPage.goto("/dashboard");
    await expect(loggedInPage.getByText("Stable data")).toBeVisible();
  });
});
