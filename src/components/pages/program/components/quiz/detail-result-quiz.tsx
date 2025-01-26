"use client";

import BodyContent from "@/components/shared/layout/body-content";
import { cn } from "@/lib/utils";
import QuizService from "@/services/quiz/quiz.service";
import { useQuery } from "@tanstack/react-query";
import { Loader2Icon } from "lucide-react";
import { useParams } from "next/navigation";

function DetailResultQuiz() {
  const { resultId } = useParams();
  const { data: result, isLoading } = useQuery({
    queryKey: ["result-quiz", +resultId],
    enabled: !!resultId,
    queryFn: async () => {
      return await QuizService.getFillOne(
        parseInt(resultId as string),
        "answer_quiz.question.answer"
      );
    },
  });

  if (isLoading) {
    return (
      <div className="flex justify-center py-10">
        <Loader2Icon className="w-10 animate-spin" />
      </div>
    );
  }

  return (
    <BodyContent title="Hasil Jawaban">
      <div className="bg-white p-4 rounded-lg space-y-4">
        {result?.data.answer_quiz.map((answer, i) => (
          <div key={answer.id} className="pb-3 border-b space-y-2">
            <p className="font-bold">
              {i + 1}. {answer.question.questions}
            </p>

            {answer?.question?.answer.length === 1 &&
            answer?.question?.answer[0].answers === "Other" ? (
              <div className="ml-5 text-gray-500">{answer?.answer}</div>
            ) : (
              <ol
                style={{ listStyleType: "lower-alpha" }}
                className="space-y-2 ml-8 list-decimal list-upper-alpha"
                type="A"
              >
                {answer.question.answer.map((ans) => (
                  <li
                    key={ans.id}
                    className={cn(
                      answer.answer_id === ans.id
                        ? "text-orange-500"
                        : "line-through"
                    )}
                  >
                    {" "}
                    {ans.answers}
                  </li>
                ))}
              </ol>
            )}
          </div>
        ))}
      </div>
    </BodyContent>
  );
}

export default DetailResultQuiz;
