import { z } from 'zod';

// PRD US-01: one message covers every invalid case
const USERNAME_ERROR = 'Usernames can only use letters, numbers and _';

export const usernameSchema = z.object({
  username: z
    .string()
    .trim()
    .min(3, USERNAME_ERROR)
    .max(20, USERNAME_ERROR)
    .regex(/^[A-Za-z0-9_]+$/, USERNAME_ERROR)
});

// The form's type is derived from the schema, so the two can never drift apart
export type LoginForm = z.infer<typeof usernameSchema>;
