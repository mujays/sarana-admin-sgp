import * as z from "zod";

export const materiSchema = z.object({
  nama: z.string().min(1, "judul harus di isi"),
  url: z.string().optional(),
  ext: z.string().optional(),
  waktu: z.string().min(1, "waktu harus di isi"),
  isi: z.string().min(1, "deskripsi harus di isi"),
});
