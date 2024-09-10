import * as z from "zod";

export const quizSchema = z.object({
  name: z.string().min(1, "nama kuis harus diisi"),
  question: z
    .object({
      id: z.string().optional(),
      questions: z.string().min(1, "pertanyaan harus diisi"),
      isEssay: z.boolean(),
      answer: z
        .object({
          id: z.string().optional(),
          answers: z.string().min(1, "jawaban harus diisi"),
          is_true: z.boolean(),
        })
        .array()
        .refine((answers) => answers.some((answer) => answer.is_true), {
          message: "Setidaknya satu jawaban harus benar",
        }),
    })
    .array()
    .min(1, "minimal buat 1 pertanyaan")
    .superRefine((questions, ctx) => {
      questions.forEach((question, index) => {
        if (!question.isEssay) {
          if (!question.answer || question.answer.length < 2) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              path: [index, "answer"],
              message: "minimal buat 2 jawaban jika bukan essay",
            });
          } else if (!question.answer.some((answer) => answer.is_true)) {
            ctx.addIssue({
              path: [index, "answer"],
              code: z.ZodIssueCode.custom,
              message: "Setidaknya satu jawaban harus benar",
            });
          }
        }
      });
    }),
});
