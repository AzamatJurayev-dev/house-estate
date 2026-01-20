import z from "zod";


export const roleSchema = z.object({
    permission_ids: z.array(z.number().min(1)),
    translations: z.array(z.object({
        language_code: z.string().min(1),
        name: z.string().min(1),
    }))
})

export type RolesFormType = z.infer<typeof roleSchema>;