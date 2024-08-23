"use client";
import BodyContent from "@/components/shared/layout/body-content";
import { quizSchema } from "@/schema/quiz.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import { generateRandomAlphaNumeric } from "@/lib/utils";
import FormQuiz from "./form-quiz";
import { useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useParams, useSearchParams } from "next/navigation";
import QuizService from "@/services/quiz/quiz.service";
import { LuRefreshCw } from "react-icons/lu";
import { Button } from "@/components/shared/button";
import { Skeleton } from "@/components/shared/skeleton";

function EditQuiz() {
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
        },
      ],
    },
  });

  const queryClient = useQueryClient();
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";
  const { moduleId, quizId } = useParams();

  const {
    data: quiz,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["quiz", +quizId],
    enabled: !!quizId,
    queryFn: async () => {
      return await QuizService.getOne(+quizId, { with: "question.answer" });
    },
  });

  useEffect(() => {
    if (quiz) {
      form.setValue("name", quiz.data.name);
      form.setValue(
        "question",
        quiz.data.question.map((q) => ({
          ...q,
          id: `${q.id}`,
          answer: q.answer.map((a) => ({
            ...a,
            id: `${a.id}`,
            is_true: !!a.is_true,
          })),
        })) as any
      );
    }
  }, [quiz]);

  return (
    <BodyContent title="Edit Kuis">
      <FormProvider {...form}>
        {isLoading ? (
          <div className="space-y-3">
            <Skeleton className="h-28 w-full bg-gray-200" />
            <div className="grid grid-cols-2 gap-3">
              <Skeleton className="h-14 w-full bg-gray-200" />
              <Skeleton className="h-14 w-full bg-gray-200" />
              <Skeleton className="h-14 w-full bg-gray-200" />
              <Skeleton className="h-14 w-full bg-gray-200" />
            </div>
            <Skeleton className="h-20 w-full bg-gray-200" />
            <Skeleton className="h-20 w-full bg-gray-200" />
            <Skeleton className="h-20 w-full bg-gray-200" />
          </div>
        ) : isError && !isFetching ? (
          <div className="w-full flex justify-center">
            <div className="flex flex-col items-center gap-2">
              <p>Terjadi kesalahan</p>
              <Button
                size="sm"
                onClick={() => {
                  refetch();
                }}
              >
                <LuRefreshCw size={24} />
              </Button>
            </div>
          </div>
        ) : !quiz?.data ? (
          <div className="flex justify-center">
            <div className="text-center space-y-2">
              <p>Kuis Tidak Ditemukan</p>
            </div>
          </div>
        ) : (
          <FormQuiz isEdit />
        )}
      </FormProvider>
    </BodyContent>
  );
}

export default EditQuiz;
