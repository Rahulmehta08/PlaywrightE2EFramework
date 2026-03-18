import test from "../../fixtures/fixtures";
import { AuthResponseSchema } from "../../schemas/auth.schema";

test.describe("Auth API", () => {
  test("returns a valid token and user payload", async ({ request }) => {
    const response = await request.post("/api/auth/login", {
      data: { email: "test@example.com", password: "Password123!" },
    });

    expect(response.ok()).toBeTruthy();

    const body = await response.json();
    const parsed = AuthResponseSchema.parse(body);

    expect(parsed.token).toBeTruthy();
    expect(parsed.user.email).toBe("test@example.com");
  });
});
