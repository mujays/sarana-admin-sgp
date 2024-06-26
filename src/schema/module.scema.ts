import { SystemModule } from "@/configs/enums";
import * as z from "zod";

export const moduleSchema = z
  .object({
    nama: z.string().min(1, "nama modul harus di isi"),
    deskripsi: z.string().min(1, "deskripsi harus di isi").max(200, "deskripsi terlalu panjang, maksimal 200 karakter"),
    sistem: z.string().min(1, "sistem harus dipilih"),
    start_time: z.string().min(1, "waktu mulai harus di pilih"),
    end_time: z.string().min(1, "waktu selesai harus di pilih"),
    date: z
      .date()
      .nullable()
      .refine((val) => val, "tanggal harus di isi"),
    link_zoom: z.string().optional(),
    alamat: z.string().optional(),
    materi: z
      .object({
        name: z.string(),
        url: z.string(),
      })
      .array()
      .optional(),
  })
  .superRefine((value, ctx) => {
    if (value.sistem === SystemModule.OFFLINE && !value.alamat) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["alamat"],
        message: "alamat harus di isi",
      });
    }
    if (value.sistem === SystemModule.ONLINE && !value.link_zoom) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["link_zoom"],
        message: "link video conference harus di isi",
      });
    }
  });
