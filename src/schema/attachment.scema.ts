import * as z from "zod";

export const attachmentSchema = z.object({
  title: z.string().min(1, "judul harus di isi"),
  deskripsi: z.string().min(1, "deskripsi harus di isi").max(200, "deskripsi terlalu panjang, maksimal 200 karakter"),
  status: z.string().min(1, "status harus dipilih"),
  for: z.string().min(1, "tipe harus dipilih"),
  deadline: z
    .date()
    .nullable()
    .refine((val) => val, "deadline harus di isi"),
  link: z.string().optional(),
  lampiran: z
    .object({
      name: z.string(),
      url: z.string(),
      ext: z.string(),
    })
    .array()
    .optional(),
});
