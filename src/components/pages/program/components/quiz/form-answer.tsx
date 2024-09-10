import { Button } from "@/components/shared/button";
import ModalConfirmAsync from "@/components/shared/modal-confirm-async";
import { Checkbox } from "@/components/shared/ui/checkbox";
import errorResponse from "@/lib/error";
import { cn } from "@/lib/utils";
import { quizSchema } from "@/schema/quiz.schema";
import QuizService from "@/services/quiz/quiz.service";
import { AnswerType } from "@/services/quiz/types";
import { useQueryClient } from "@tanstack/react-query";
import { Loader2Icon, PencilIcon, SaveIcon, XIcon } from "lucide-react";
import { useParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useFormContext } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

function FormAnswer({ answer, indexQue, indexAnswer, isEdit = false }: { answer: AnswerType; indexQue: number; indexAnswer: number; isEdit: boolean }) {
  const form = useFormContext<z.infer<typeof quizSchema>>();
  const [isEditable, setIsEditable] = useState(isEdit ? false : true);
  const [isLoading, setIsLoading] = useState(false);
  const [initialAnswer, setInitialAnswer] = useState({
    answers: "",
    is_true: false,
  });

  const inputRef = useRef(null);
  const queryClient = useQueryClient();
  const { quizId } = useParams();

  const question = form.watch(`question.${indexQue}`);

  const isNewAnswer = `${answer.id}`.split("-").includes("EDITED");

  const onSubmitAnswer = async () => {
    try {
      setIsLoading(true);
      await form.trigger();
      const res = await QuizService.addAnswer({ answers: answer.answers, is_true: answer.is_true, question_id: question.id as any });
      if (res.success) {
        toast.success("Jawaban berhasil ditambahkan!");
      }
      queryClient.invalidateQueries({ queryKey: ["quiz", +quizId] });
    } catch (error: any) {
      errorResponse(error);
    } finally {
      setIsLoading(false);
    }
  };

  const onUpdateAnswer = async () => {
    try {
      setIsLoading(true);
      await form.trigger();
      await QuizService.updateAnswer(answer.id as number, { answers: answer.answers });
      setIsEditable(false);
      setInitialAnswer({
        answers: answer.answers,
        is_true: !!answer.is_true,
      });
      queryClient.invalidateQueries({ queryKey: ["quiz", +quizId] });
    } catch (error: any) {
      errorResponse(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (inputRef.current) {
      (inputRef.current as any).focus();
    }
  }, [isEditable]);

  useEffect(() => {
    if (isEdit) {
      setInitialAnswer({
        answers: answer.answers,
        is_true: !!answer.is_true,
      });
    }
  }, []);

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
        disabled={!isEditable && !isNewAnswer}
        onCheckedChange={(val) => {
          form.clearErrors(`question.${indexQue as number}.answer`);
          form.setValue(`question.${indexQue as number}.answer.${indexAnswer}.is_true`, val as boolean);
        }}
        checked={!!answer.is_true}
      />
      <input
        ref={inputRef}
        value={answer.answers}
        disabled={!isEditable && !isNewAnswer}
        onChange={(e) => {
          form.clearErrors(`question.${indexQue as number}.answer.${indexAnswer}.answers`);
          const currentValue = e.target.value;
          form.setValue(`question.${indexQue as number}.answer.${indexAnswer}.answers`, currentValue);
        }}
        placeholder="Tulis Jawaban"
        type="text"
        className="w-full bg-transparent outline-none focus:border-b focus:border-b-blue-500"
      />

      {isEdit && !isNewAnswer ? (
        <>
          {isEditable ? (
            <div className="flex gap-2">
              <Button disabled={isLoading || !answer.answers} type="button" variant="violet" className="flex gap-2 items-center" size={"sm"} onClick={onUpdateAnswer}>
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
                  form.setValue(`question.${indexQue as number}.answer.${indexAnswer}.answers`, initialAnswer.answers);
                  form.setValue(`question.${indexQue as number}.answer.${indexAnswer}.is_true`, initialAnswer.is_true);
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

      {isNewAnswer && !`${question.id}`.split("-").includes("EDITED") ? (
        <Button disabled={isLoading || !answer.answers} type="button" variant="violet" className="flex gap-2 items-center" size={"sm"} onClick={onSubmitAnswer}>
          <SaveIcon />
          {isLoading ? <Loader2Icon className="animate-spin" /> : "Simpan"}
        </Button>
      ) : null}

      {isNewAnswer && form.watch(`question.${indexQue as number}.answer`).length > 2 && (
        <Button
          type="button"
          variant="ghost"
          className="flex gap-2 items-center"
          size={"sm"}
          onClick={() => {
            const deletedAns = form.watch(`question.${indexQue as number}.answer`)?.filter((a) => `${a.id}` !== `${answer.id}`);
            form.setValue(`question.${indexQue as number}.answer`, deletedAns);
          }}
        >
          <XIcon className="cursor-pointer" />
        </Button>
      )}
      {!isNewAnswer && form.watch(`question.${indexQue as number}.answer`).length > 2 && (
        <ModalConfirmAsync
          title="Hapus"
          description="Jawaban yang dihapus akan hilang permanen, apakah yakin?"
          onConfirm={async () => {
            await QuizService.deleteAnswer(answer.id as number);
            queryClient.invalidateQueries({ queryKey: ["quiz", +quizId] });
          }}
        >
          <XIcon className="cursor-pointer" />
        </ModalConfirmAsync>
      )}
    </div>
  );
}

export default FormAnswer;
