import { Button } from "@/components/shared/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/shared/form";
import { Input } from "@/components/shared/input";
import errorResponse from "@/lib/error";
import { quizSchema } from "@/schema/quiz.schema";
import { useFormContext } from "react-hook-form";
import { z } from "zod";
import FormQuestion from "./form-question";
import { generateRandomAlphaNumeric } from "@/lib/utils";
import QuizService from "@/services/quiz/quiz.service";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import { Loader2Icon, SaveIcon } from "lucide-react";
import { useState } from "react";

function FormQuiz({ isEdit = false }: { isEdit?: boolean }) {
  const { moduleId, programId, quizId } = useParams();
  const router = useRouter();
  const queryClient = useQueryClient();
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";
  const form = useFormContext<z.infer<typeof quizSchema>>();

  const [isLoading, setIsLoading] = useState(false);

  async function onSubmit(values: z.infer<typeof quizSchema>) {
    try {
      const removeIds = (data: any): any => {
        if (Array.isArray(data)) {
          return data.map(removeIds);
        } else if (typeof data === "object" && data !== null) {
          const newData: any = {};
          for (const key in data) {
            if (key !== "id") {
              newData[key] = removeIds(data[key]);
            }
          }
          return newData;
        }
        return data;
      };

      const payload = removeIds(values);

      const res = await QuizService.addQuiz({
        module_id: +moduleId,
        ...payload,
      });
      if (res.success) {
        toast.success("Quiz berhasil ditambahkan!");
        router.push(`/program/list/${programId}/module/${moduleId}?tab=kuis`);
        form.reset();
      }
      queryClient.invalidateQueries({ queryKey: ["quizez", +moduleId, page] });
    } catch (error: any) {
      errorResponse(error);
      throw new Error("Terjadi kesalahan");
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-2">
        <div className="bg-background rounded p-3">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel>Nama Kuis</FormLabel>
                <FormControl>
                  <Input
                    autoComplete="off"
                    placeholder="Nama"
                    {...field}
                    onChange={(e) => {
                      form.setValue("name", e.target.value);
                      form.clearErrors("name");
                    }}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          {isEdit && (
            <Button
              type="button"
              variant="violet"
              className="flex gap-2 items-center mt-2"
              size={"sm"}
              onClick={async () => {
                try {
                  setIsLoading(true);
                  await form.trigger();
                  const res = await QuizService.updateQuiz(+quizId, { name: form.watch("name") });
                  if (res.success) {
                    toast.success("Judul berhasil diubah!");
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
              {isLoading ? <Loader2Icon className="animate-spin" /> : "Simpan Judul"}
            </Button>
          )}
        </div>

        {form.watch("question")?.map((quest, i) => (
          <FormQuestion isEdit={isEdit} question={quest as any} key={i} />
        ))}

        <Button
          onClick={() => {
            form.setValue("question", [
              ...(form.watch("question") || []),
              {
                id: generateRandomAlphaNumeric(6) + "-EDITED",
                questions: "",
                answer: [
                  { id: generateRandomAlphaNumeric(6) + "-EDITED", answers: "", is_true: false },
                  { id: generateRandomAlphaNumeric(6) + "-EDITED", answers: "", is_true: false },
                ],
                isEssay: false,
              },
            ]);
          }}
          disabled={!!form.watch("question").find((q) => q.id?.includes("EDITED"))}
          type="button"
          className="w-full bg-transparent border border-blue-500 border-dashed hover:bg-blue-500 text-blue-500 hover:text-background"
        >
          Tambah Pertanyaan
        </Button>

        {!isEdit ? (
          <div className="flex justify-end">
            <Button disabled={form.formState.isSubmitting} variant="default" size="sm" type="submit">
              {form.formState.isSubmitting ? <Loader2Icon className="animate-spin" /> : "Tambah Kuis"}
            </Button>
          </div>
        ) : null}
      </form>
    </Form>
  );
}

export default FormQuiz;
