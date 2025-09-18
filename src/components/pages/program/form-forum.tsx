"use client";

import { Button } from "@/components/shared/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/shared/form";
import { Input } from "@/components/shared/input";
import BodyContent from "@/components/shared/layout/body-content";
import { Textarea } from "@/components/shared/textarea";
import errorResponse from "@/lib/error";
import ProgramService from "@/services/program/program.service";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Switch } from "@/components/shared/switch";

export const forumSchema = z.object({
  title: z.string().min(1, "judul harus di isi"),
  description: z
    .string()
    .min(1, "deskripsi harus di isi")
    .max(500, "deskripsi terlalu panjang, maksimal 500 karakter"),
  is_active: z.boolean().default(true),
});

function FormForum({ existingId }: { existingId?: number }) {
  const form = useForm<z.infer<typeof forumSchema>>({
    resolver: zodResolver(forumSchema),
    defaultValues: {
      title: "",
      description: "",
      is_active: true,
    },
  });
  const router = useRouter();
  const { programId } = useParams();

  const {
    data: forum,
    isLoading: isLoadingForum,
    isError: isErrorForum,
    isFetching: isFetchingForum,
    refetch: refetchForum,
  } = useQuery({
    queryKey: ["FORUM", existingId],
    enabled: Boolean(existingId),
    queryFn: async () => {
      return await ProgramService.getOneForum(
        parseInt(programId as string),
        existingId!
      );
    },
  });

  async function onSubmit(values: z.infer<typeof forumSchema>) {
    try {
      if (!existingId) {
        const response = await ProgramService.addForum(
          +(programId as string),
          values
        );
        if (response.success) {
          toast.success("Forum Berhasil Ditambahkan");
          form.reset();
          router.push(`/program/list/${programId}/forum/`);
        }
      } else {
        const response = await ProgramService.updateForum(
          parseInt(programId as string),
          existingId,
          values
        );
        if (response.success) {
          toast.success("Forum Berhasil Diupdate");
          form.reset();
          router.push(`/program/list/${programId}/forum/`);
        }
      }
    } catch (error: any) {
      errorResponse(error);
    }
  }

  useEffect(() => {
    if (forum && existingId) {
      form.setValue("title", forum.data.title);
      form.setValue("description", forum.data?.description ?? "");
      form.setValue("is_active", forum.data.is_active);
    }
  }, [forum, existingId, form]);

  return (
    <BodyContent title={existingId ? "Edit Forum" : "Tambah Forum"}>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-3"
        >
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel>Judul Forum</FormLabel>
                <FormControl>
                  <Input
                    autoComplete="off"
                    placeholder="Judul Forum"
                    {...field}
                    onChange={(e) => {
                      form.setValue("title", e.target.value);
                      form.clearErrors("title");
                    }}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel>Deskripsi</FormLabel>
                <FormControl>
                  <Textarea
                    className="resize-none"
                    placeholder="Tulis deskripsi forum..."
                    {...field}
                    onChange={(e) => {
                      form.setValue("description", e.target.value);
                      form.clearErrors("description");
                    }}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="is_active"
            render={({ field }) => (
              <FormItem className="flex flex-row bg-white items-center justify-between rounded-lg border p-4">
                <div className="space-y-0.5">
                  <FormLabel className="text-base">Status Forum</FormLabel>
                  <div className="text-sm text-muted-foreground">
                    Forum aktif akan ditampilkan kepada peserta
                  </div>
                </div>
                <FormControl>
                  <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
              </FormItem>
            )}
          />

          <Button disabled={form.formState.isSubmitting} type="submit">
            {form.formState.isSubmitting
              ? "Loading"
              : existingId
              ? "Simpan Forum"
              : "Tambah Forum"}
          </Button>
        </form>
      </Form>
    </BodyContent>
  );
}

export default FormForum;
