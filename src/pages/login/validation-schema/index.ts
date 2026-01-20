import z from "zod";

export const loginSchema = z.object({
  username: z.string("Обязательное поле").min(2),
  password: z.string("Обязательное поле").min(2),
});

export type LoginSchemaType = z.infer<typeof loginSchema>