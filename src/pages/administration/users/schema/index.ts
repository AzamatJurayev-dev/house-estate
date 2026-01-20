import z from "zod";


export const usersSchema = z.object({
    username: z.string(),
    first_name: z.string(),
    last_name: z.string(),
    middle_name: z.string(),
    password1: z.string(),
    password2: z.string(),
    is_active: z.boolean(),
    can_change_password: z.boolean(),
    role_id: z.coerce.number(),
    begin_date: z.date(),
    end_date: z.date(),
})

export type UserFormType = z.infer<typeof usersSchema>;