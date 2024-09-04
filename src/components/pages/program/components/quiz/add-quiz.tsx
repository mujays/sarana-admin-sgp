"use client";
import BodyContent from "@/components/shared/layout/body-content";
import { quizSchema } from "@/schema/quiz.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import { generateRandomAlphaNumeric } from "@/lib/utils";
import FormQuiz from "./form-quiz";

function AddQuiz() {
  const form = useForm<z.infer<typeof quizSchema>>({
    resolver: zodResolver(quizSchema),
    defaultValues: {
      name: "",
      question: [
        {
          id: generateRandomAlphaNumeric(6),
          questions: "",
          answer: [
            { id: generateRandomAlphaNumeric(6), answers: "", is_true: false },
            { id: generateRandomAlphaNumeric(6), answers: "", is_true: false },
          ],
          isEssay: false,
        },
      ],
    },
  });

  return (
    <BodyContent title="Tambah Kuis">
      <FormProvider {...form}>
        <FormQuiz />
      </FormProvider>
    </BodyContent>
  );
}

export default AddQuiz;
