import * as z from "zod";

export const quizSchema = z.object({
  name: z.string().min(1, "nama kuis harus diisi"),
  question: z
    .object({
      id: z.string().optional(),
      questions: z.string().min(1, "pertanyaan harus diisi"),
      answer: z
        .object({
          id: z.string().optional(),
          answers: z.string().min(1, "jawaban harus diisi"),
          is_true: z.boolean(),
        })
        .array()
        .min(2, "minimal buat 2 jawaban")
        .refine((answers) => answers.some((answer) => answer.is_true), {
          message: "Setidaknya satu jawaban harus benar",
        }),
    })
    .array()
    .min(1, "minimal buat 1 pertanyaan"),
});
