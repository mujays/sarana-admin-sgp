import { TypeProgram } from "@/configs/enums";
import * as z from "zod";

export const programSchema = z
  .object({
    title: z.string().min(1, "nama program harus diisi"),
    price: z.number(),
    price_po: z.number(),
    capacity: z.number().optional(),
    start_pendaftaran: z.date().optional(),
    end_pendaftaran: z.date().optional(),
    start_program: z.date().optional(),
    end_program: z.date().optional(),
    tipe: z.string().min(1, "tipe harus dipilih"),
    status: z.string().nullable().optional(),
    url: z.string().min(1, "thumbnail masih kosong"),
    deskripsi: z.string().min(1, "deskripsi harus diisi"),
    goal: z.string().array().min(1, "isi goal setidaknya 1"),
  })
  .superRefine((value, ctx) => {
    if ([TypeProgram.WEBINAR].includes(value.tipe as any)) {
      if (!value.start_program) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["start_program"],
          message: "tanggal program harus diisi",
        });
      }
    }

    if ([TypeProgram.OFFLINE, TypeProgram.ONLINE].includes(value.tipe as any)) {
      if (!value.end_pendaftaran && !value.start_pendaftaran) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["end_pendaftaran"],
          message: "tanggal pendaftaran harus diisi",
        });
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["end_pendaftaran"],
          message: "tanggal pendaftaran harus diisi",
        });
      }

      if (!value.start_program && !value.end_program) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["start_program"],
          message: "tanggal program harus diisi",
        });
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["end_program"],
          message: "tanggal program harus diisi",
        });
      }

      if (!value.capacity) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["capacity"],
          message: "jumlah siswa harus diisi",
        });
      }
    }
  });
