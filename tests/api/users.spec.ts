import test from "../../fixtures/fixtures";
import { UserSchema } from "../../schemas/user.schema";

test.describe("Users API", () => {
  test("creates a user and returns a user schema", async ({ request }) => {
    const payload = { name: "Automated User", email: "auto-user@example.com" };

    const response = await request.post("/api/users", { data: payload });
    expect(response.status()).toBe(201);

    const body = await response.json();
    const user = UserSchema.parse(body);

    expect(user.email).toBe(payload.email);
    expect(user.name).toBe(payload.name);
  });
});
