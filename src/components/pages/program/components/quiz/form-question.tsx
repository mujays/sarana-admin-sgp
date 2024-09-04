import { Button } from "@/components/shared/button";
import { generateRandomAlphaNumeric } from "@/lib/utils";
import { quizSchema } from "@/schema/quiz.schema";
import { AnswerType, QuestionType } from "@/services/quiz/types";
import { Loader2Icon, PencilIcon, SaveIcon, TrashIcon } from "lucide-react";
import { useFormContext } from "react-hook-form";
import { z } from "zod";
import FormAnswer from "./form-answer";
import { useEffect, useRef, useState } from "react";
import QuizService from "@/services/quiz/quiz.service";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import errorResponse from "@/lib/error";
import { useParams } from "next/navigation";
import ModalConfirmAsync from "@/components/shared/modal-confirm-async";
import { Checkbox } from "@/components/shared/ui/checkbox";

export function validateAnswers(answers: AnswerType[]) {
  let allFalse = true;

  for (let answer of answers) {
    // Jika ada answers yang string kosong, return false
    if (answer.answers.trim() === "") {
      return false;
    }

    // Cek apakah ada is_true yang bernilai 1
    if (answer.is_true) {
      allFalse = false;
    }
  }

  // Jika semua is_true adalah 0, return false
  if (allFalse) {
    return false;
  }

  // Jika tidak ada yang salah, return true
  return true;
}

function FormQuestion({ question, isEdit = false }: { question: QuestionType; isEdit?: boolean }) {
  const form = useFormContext<z.infer<typeof quizSchema>>();

  const [isLoading, setIsLoading] = useState(false);
  const [isEditable, setIsEditable] = useState(isEdit ? false : true);
  const [initialQuestion, setInitialQuestion] = useState("");

  const { quizId } = useParams();
  const inputRef = useRef(null);

  const indexQue = form.getValues("question").findIndex((q) => `${q.id!}` === `${question.id}`);

  const answers = form.watch(`question.${indexQue as number}.answer`);
  const queryClient = useQueryClient();

  const isNewQuestion = `${question.id}`.split("-").includes("EDITED");

  useEffect(() => {
    if (inputRef.current) {
      (inputRef.current as any).focus();
    }
  }, [isEditable]);

  useEffect(() => {
    if (isEdit && question.questions) {
      setInitialQuestion(question.questions);
    }
  }, [question]);

  return (
    <div className="relative overflow-hidden bg-background rounded p-3 pl-10 space-y-3">
      <div className="absolute top-0 bottom-0 left-0 w-1 bg-primary"></div>
      <div>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex w-full justify-between gap-3 items-center">
            <textarea
              ref={inputRef}
              disabled={!isEditable && !`${question.id}`.split("-").includes("EDITED")}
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

            {`${question.id}`.split("-").includes("EDITED") && isEdit && (
              <Button
                disabled={!question.questions || !validateAnswers(question.answer)}
                type="button"
                variant="violet"
                className="flex gap-2 items-center"
                size={"sm"}
                onClick={async () => {
                  try {
                    setIsLoading(true);
                    await form.trigger();
                    const res = await QuizService.addQuestion({ questions: question.questions, answer: question.answer, quiz_id: +quizId });
                    if (res.success) {
                      toast.success("Pertanyaan berhasil ditambahkan!");
                    }
                    queryClient.invalidateQueries({ queryKey: ["quiz", +quizId] });
                  } catch (error: any) {
                    errorResponse(error);
                  } finally {
                    setIsLoading(false);
                  }
                }}
              >
                <SaveIcon />
                {isLoading ? <Loader2Icon className="animate-spin" /> : "Simpan"}
              </Button>
            )}

            {isEdit && !`${question.id}`.split("-").includes("EDITED") ? (
              <>
                {isEditable ? (
                  <div className="flex gap-2">
                    <Button
                      disabled={isLoading || !question.questions}
                      type="button"
                      variant="violet"
                      className="flex gap-2 items-center"
                      size={"sm"}
                      onClick={async () => {
                        try {
                          setIsLoading(true);
                          await form.trigger();
                          await QuizService.updateQuestion(question.id as number, { questions: question.questions });
                          setIsEditable(false);
                          setInitialQuestion(question.questions);
                          queryClient.invalidateQueries({ queryKey: ["quiz", +quizId] });
                        } catch (error: any) {
                          errorResponse(error);
                        } finally {
                          setIsLoading(false);
                        }
                      }}
                    >
                      <SaveIcon />
                      {isLoading ? <Loader2Icon className="animate-spin" /> : "Simpan"}
                    </Button>
                    <Button
                      type="button"
                      variant="destructive"
                      className="flex gap-2 items-center"
                      size={"sm"}
                      onClick={() => {
                        setIsEditable(false);
                        form.setValue(`question.${indexQue as number}.questions`, initialQuestion);
                      }}
                    >
                      Batal
                    </Button>
                  </div>
                ) : (
                  <Button
                    type="button"
                    variant="ghost"
                    className="flex gap-2 items-center"
                    size={"sm"}
                    onClick={() => {
                      setIsEditable(true);
                    }}
                  >
                    <PencilIcon className="w-4 h-4" />
                  </Button>
                )}
              </>
            ) : null}

            {isNewQuestion && form.watch("question").length > 1 && (
              <TrashIcon
                onClick={() => {
                  const deletedQue = form.watch("question")?.filter((q) => q.id !== `${question.id}`);
                  form.setValue("question", deletedQue);
                }}
                className="text-destructive cursor-pointer flex-shrink-0"
              />
            )}
            {!isNewQuestion && form.watch("question").length > 1 && (
              <ModalConfirmAsync
                title="Hapus"
                description="Pertanyaan yang dihapus akan hilang permanen, apakah yakin?"
                onConfirm={async () => {
                  await QuizService.deleteQuestion(question.id);
                  queryClient.invalidateQueries({ queryKey: ["quiz", +quizId] });
                }}
              >
                <TrashIcon className="text-destructive cursor-pointer flex-shrink-0" />
              </ModalConfirmAsync>
            )}
          </div>
          {(isEdit && isNewQuestion) || !isEdit ? (
            <div className="flex items-center gap-2">
              <Checkbox
                disabled={isEdit && !isNewQuestion}
                id={`isEssay-${question.id}`}
                checked={form.watch(`question.${indexQue as number}.isEssay`)}
                onCheckedChange={(val) => {
                  form.setValue(`question.${indexQue as number}.isEssay`, val as boolean);
                  if (val) {
                    form.setValue(`question.${indexQue as number}.answer`, [
                      {
                        answers: "Other",
                        is_true: true,
                      },
                    ]);
                  } else {
                    form.setValue(`question.${indexQue as number}.answer`, [
                      { id: generateRandomAlphaNumeric(6) + "-EDITED", answers: "", is_true: false },
                      { id: generateRandomAlphaNumeric(6) + "-EDITED", answers: "", is_true: false },
                    ]);
                  }
                }}
              />
              <label htmlFor={`isEssay-${question.id}`}>Essay</label>
            </div>
          ) : null}
        </div>
        {form.formState.errors.question ? <span className="text-destructive py-1 block">{form.formState.errors.question![indexQue as number]?.questions?.message}</span> : null}
      </div>
      {!form.watch(`question.${indexQue as number}.isEssay`) ? (
        <div className="space-y-3">
          {answers?.map((answer) => {
            const indexAnswer = answers.findIndex((a) => `${a.id!}` === `${answer.id}`);

            const answerValue = form.watch(`question.${indexQue as number}.answer.${indexAnswer}`);

            return <FormAnswer isEdit={isEdit} key={answerValue.id} answer={answerValue as any} indexAnswer={indexAnswer} indexQue={indexQue} />;
          })}
          {form.formState.errors.question ? <span className="text-destructive py-1 block">{form.formState.errors.question![indexQue as number]?.answer?.message}</span> : null}

          {form.watch(`question.${indexQue as number}.answer`)?.length < 5 ? (
            <Button
              disabled={!!form.watch(`question.${indexQue as number}.answer`).find((q) => q.id?.includes("EDITED"))}
              onClick={() => {
                form.setValue(`question.${indexQue as number}.answer`, [
                  ...(form.watch(`question.${indexQue as number}.answer`) || []),
                  { id: !isEdit ? generateRandomAlphaNumeric(6) : generateRandomAlphaNumeric(6) + "-EDITED", answers: "", is_true: false },
                ]);
              }}
              type="button"
              className="w-full bg-transparent border border-primary border-dashed hover:bg-primary text-primary hover:text-background"
            >
              Tambah Jawaban
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export default FormQuestion;
