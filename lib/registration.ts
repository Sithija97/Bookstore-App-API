import { z } from 'zod';

export const registrationSchema = z.object({
  name: z.string().trim().min(2, 'Enter your name').max(80),
  email: z.string().trim().toLowerCase().email('Enter a valid email'),
  whatsapp: z.string().trim().regex(/^\+?[0-9 ]{9,15}$/, 'Enter your WhatsApp number, e.g. 077 123 4567'),
  alYear: z.coerce.number().int().min(2025).max(2040),
  stream: z.enum(['maths', 'commerce', 'bio', 'arts', 'technology']),
  plan: z.enum(['free', 'standard', 'premium']),
  phone: z.enum(['android', 'iphone']).default('android'),
  /** Honeypot: real people never fill this in. */
  website: z.string().max(0).optional().default(''),
});

export type Registration = z.infer<typeof registrationSchema>;
