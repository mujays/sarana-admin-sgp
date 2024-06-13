import * as z from "zod";

export const teacherSchema = z.object({
  name: z.string().min(1, "nama harus diisi"),
  email: z.string().min(1, "email harus diisi").email("email tidak valid"),
  phone: z
    .string()
    .min(1, "nomor telepon harus diisi")
    .refine((val) => {
      if (val === "+62" || val.length < 10) {
        return false;
      } else {
        return true;
      }
    }, "nomor hp minimal 10 angka"),
  address: z.string().min(1, "alamat harus diisi"),
  avatar: z.string().min(1, "avatar harus dipilih"),
  password: z.string().min(6, "minimal 6 karakter"),
});
