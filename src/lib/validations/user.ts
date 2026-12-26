import { z } from "zod";

export const userSchema = z.object({
  name: z.string().min(2, "Name must contain at least 2 characters"),

  email: z.email("Enter a valid email address"),

  password: z.string().min(6, "Password must contain at least 6 characters"),
});