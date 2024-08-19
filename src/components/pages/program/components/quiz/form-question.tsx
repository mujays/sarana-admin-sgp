import { Button } from "@/components/shared/button";
import { Checkbox } from "@/components/shared/ui/checkbox";
import { cn, generateRandomAlphaNumeric } from "@/lib/utils";
import { quizSchema } from "@/schema/quiz.schema";
import { QuestionType } from "@/services/quiz/types";
import { TrashIcon, XIcon } from "lucide-react";
import { useFormContext } from "react-hook-form";
import { z } from "zod";

function FormQuestion({ question }: { question: QuestionType }) {
  const form = useFormContext<z.infer<typeof quizSchema>>();

  const indexQue = form.getValues("question").findIndex((q) => q.id! === `${question.id}`);

  const answers = form.watch(`question.${indexQue as number}.answer`);

  return (
    <div className="bg-background rounded p-3 pl-10 space-y-3">
      <div>
        <div className="flex justify-between gap-3 items-center">
          <textarea
            value={form.watch(`question.${indexQue as number}.questions`)}
            onChange={(e) => {
              form.clearErrors(`question.${indexQue as number}.questions`);
              const currentValue = e.target.value;
              form.setValue(`question.${indexQue as number}.questions`, currentValue);
            }}
            placeholder="Pertanyaan"
            rows={2}
            className="resize-none w-full font-bold outline-none focus:border-b focus:border-b-blue-500"
          />

          {form.watch("question").length > 1 && (
            <TrashIcon
              onClick={() => {
                const deletedQue = form.watch("question")?.filter((q) => q.id !== `${question.id}`);
                form.setValue("question", deletedQue);
              }}
              className="text-destructive cursor-pointer flex-shrink-0"
            />
          )}
        </div>
        {form.formState.errors.question ? <span className="text-destructive py-1 block">{form.formState.errors.question![indexQue as number]?.questions?.message}</span> : null}
      </div>

      <div className="space-y-3">
        {answers.map((answer) => {
          const indexAnswer = answers.findIndex((a) => a.id! === `${answer.id}`);
          return (
            <div
              key={answer.id}
              className={cn("bg-blue-50/70 p-2 rounded flex items-center gap-3", {
                "border border-destructive":
                  form.formState.errors.question &&
                  form.formState.errors.question![indexQue as number]?.answer &&
                  form.formState.errors.question![indexQue as number]?.answer![indexAnswer]?.answers?.message,
              })}
            >
              <Checkbox
                onCheckedChange={(val) => {
                  form.clearErrors(`question.${indexQue as number}.answer.${indexAnswer}.is_true`);
                  form.setValue(`question.${indexQue as number}.answer.${indexAnswer}.is_true`, val as boolean);
                }}
                checked={form.watch(`question.${indexQue as number}.answer.${indexAnswer}.is_true`)}
              />
              <input
                value={form.watch(`question.${indexQue as number}.answer.${indexAnswer}.answers`)}
                onChange={(e) => {
                  form.clearErrors(`question.${indexQue as number}.answer.${indexAnswer}.answers`);
                  const currentValue = e.target.value;
                  form.setValue(`question.${indexQue as number}.answer.${indexAnswer}.answers`, currentValue);
                }}
                placeholder="Jawaban 1"
                type="text"
                className="w-full bg-transparent outline-none focus:border-b focus:border-b-blue-500"
              />
              {form.watch(`question.${indexQue as number}.answer`).length > 2 && (
                <XIcon
                  onClick={() => {
                    const deletedAns = form.watch(`question.${indexQue as number}.answer`)?.filter((a) => a.id !== `${answer.id}`);
                    form.setValue(`question.${indexQue as number}.answer`, deletedAns);
                  }}
                  className="cursor-pointer"
                />
              )}
            </div>
          );
        })}
        {form.formState.errors.question ? <span className="text-destructive py-1 block">{form.formState.errors.question![indexQue as number]?.answer?.message}</span> : null}
        {form.watch(`question.${indexQue as number}.answer`).length < 5 && (
          <Button
            onClick={() => {
              form.setValue(`question.${indexQue as number}.answer`, [
                ...(form.watch(`question.${indexQue as number}.answer`) || []),
                { id: generateRandomAlphaNumeric(6), answers: "", is_true: false },
              ]);
            }}
            type="button"
            className="w-full bg-transparent border border-primary border-dashed hover:bg-primary text-primary hover:text-background"
          >
            Tambah Jawaban
          </Button>
        )}
      </div>
    </div>
  );
}

export default FormQuestion;
