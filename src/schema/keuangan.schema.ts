import * as z from "zod";

export const clientSchema = z.object({
  alamat: z.string().min(1, "alamat harus diisi"),
  no_telp_pic: z.string().min(1, "nomor telepon harus diisi"),
  pic: z.string().min(1, "nama penanggung jawab harus diisi"),
  norek: z.string().min(1, "nomor rekening harus diisi"),
  bank: z.string().min(1, "bank harus diisi"),
});

export const appsScema = z.object({
  fee_per_transaction: z.string().min(1, "fee harus diisi"),
  fee_per_withdrawal: z.string().min(1, "fee harus diisi"),
  type: z.string().min(1, "type harus diisi"),
});
