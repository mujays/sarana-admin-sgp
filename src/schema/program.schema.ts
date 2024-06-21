import * as z from "zod";

export const programSchema = z.object({
  title: z.string().min(1, "nama program harus diisi"),
  price: z
    .number()
    .min(1, "harga harus diisi")
    .nullable()
    .refine((val) => val, "harga harus diisi"),
  start_pendaftaran: z
    .date()
    .nullable()
    .refine((val) => val, "tanggal pendaftaran harus diisi"),
  end_pendaftaran: z
    .date()
    .nullable()
    .refine((val) => val, "tanggal pendaftaran harus diisi"),
  start_program: z
    .date()
    .nullable()
    .refine((val) => val, "tanggal program harus diisi"),
  end_program: z
    .date()
    .nullable()
    .refine((val) => val, "tanggal program harus diisi"),
  tipe: z.string().min(1, "tipe harus dipilih"),
  url: z.string().min(1, "thumbnail masih kosong"),
  deskripsi: z.string().min(6, "deskripsi harus diisi").max(200, "deskripsi terlalu panjang, maksimal 200 karakter"),
  goal: z.string().array().min(1, "isi goal setidaknya 1"),
});
