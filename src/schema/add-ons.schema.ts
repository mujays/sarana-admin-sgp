import * as z from "zod";

export const addOnsSchema = z.object({
  nama: z.string().min(1, "nama harus diisi"),
  harga: z.number(),
  module: z.number().array().min(1, "minimal pilih 1 modul"),
  status: z.string().min(1, "status harus dipilih"),
});
