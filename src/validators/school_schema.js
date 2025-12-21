import { z } from "zod";

export const schoolSchema = z.object({
  name: z.string(),
  address: z.string(),
  city: z.string(),
  state: z.string(),
  contact: z.coerce.number(),
  emailId: z.email(),
});
