import * as z from "zod";

export const moduleSchema = z.object({
  nama: z.string().min(1, "nama modul harus diisi"),
  deskripsi: z.string().min(1, "deskripsi harus diisi").max(200, "deskripsi terlalu panjang, maksimal 200 karakter"),
  sistem: z.string().min(1, "sistem harus dipilih"),
  start_time: z.string().min(1, "waktu mulai harus dipilih"),
  end_time: z.string().min(1, "waktu selesai harus dipilih"),
  date: z
    .date()
    .nullable()
    .refine((val) => val, "tanggal harus diisi"),
  link_zoom: z.string().optional(),
  alamat: z.string().optional(),
  materi: z
    .object({
      name: z.string(),
      url: z.string(),
    })
    .array()
    .optional(),
});
