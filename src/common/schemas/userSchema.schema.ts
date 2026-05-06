import { z } from 'zod';

export const userSchema = z.object({
  id: z.number(),
  name: z.string().min(3).max(10),
  userName: z.string().regex(/^[a-zA-Z0-9]{3,16}$/),
  email: z.email().regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  password: z.string().regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/),
});

export type userType = z.infer<typeof userSchema>;
