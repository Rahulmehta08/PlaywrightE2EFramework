import { z } from "zod";

export const AuthResponseSchema = z.object({
  token: z.string().min(1),
  expiresIn: z.number().int(),
  user: z.object({
    id: z.string().uuid(),
    email: z.string().email(),
    name: z.string(),
  }),
});

export type AuthResponse = z.infer<typeof AuthResponseSchema>;
