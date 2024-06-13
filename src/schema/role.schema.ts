import * as z from "zod";

export const roleSchema = z.object({
  nama: z.string().min(1, "nama role harus diisi"),
  permissions: z.number().array().min(1, "Pilih permission minimal 1"),
});
