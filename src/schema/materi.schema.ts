import * as z from "zod";

export const materiSchema = z.object({
  nama: z.string().min(1, "judul harus di isi"),
  url: z.string().min(1, "media harus di isi"),
  ext: z.string().min(1, "ext harus di isi"),
  waktu: z.string().min(1, "waktu harus di isi"),
  isi: z.string().min(1, "deskripsi harus di isi").max(200, "deskripsi terlalu panjang, maksimal 200 karakter"),
});
