import * as z from "zod";

export const userSchema = z.object({
  name: z.string().min(1, "nama harus diisi"),
  email: z.string().min(1, "email harus diisi").email("email tidak valid"),
  avatar: z.string().min(1, "avatar harus dipilih"),
  password: z.string().min(6, "minimal 6 karakter"),
  roles: z.number().array().min(1, "Pilih role minimal 1"),
});
