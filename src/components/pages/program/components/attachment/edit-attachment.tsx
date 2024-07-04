/* eslint-disable react-hooks/exhaustive-deps */
import { Button } from "@/components/shared/button";
import { DialogClose, DialogHeader, DialogTitle } from "@/components/shared/dialog";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2Icon, X } from "lucide-react";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Skeleton } from "@/components/shared/skeleton";
import { LuRefreshCw } from "react-icons/lu";
import errorResponse from "@/lib/error";
import moment from "moment";
import { toast } from "sonner";
import { useParams, useSearchParams } from "next/navigation";
import AttachmentService from "@/services/attachment/attachment.service";
import { attachmentSchema } from "@/schema/attachment.scema";
import { StatusAttachment, TypeAttachment } from "@/configs/enums";
import FormAttachment from "./form-attachment";

type Props = {
  attachmentId: number;
  toggleDialog: () => void;
};

function EditAttachment({ attachmentId, toggleDialog }: Props) {
  const [isLoading, setLoading] = useState(false);
  const queryClient = useQueryClient();
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";
  const { moduleId } = useParams();

  const {
    data: attachment,
    isLoading: loadingAttachment,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["attachment", attachmentId],
    queryFn: async () => {
      return await AttachmentService.getOne(attachmentId, {
        with: "lampiran",
      });
    },
  });

  const form = useForm<z.infer<typeof attachmentSchema>>({
    resolver: zodResolver(attachmentSchema),
    defaultValues: {
      title: "",
      deskripsi: "",
      deadline: null,
      link: "",
      status: "",
      for: "",
      lampiran: [],
    },
  });

  async function onSubmit(values: z.infer<typeof attachmentSchema>) {
    try {
      setLoading(true);
      const res = await AttachmentService.update(attachmentId, {
        title: values.title,
        deskripsi: values.deskripsi,
        deadline: `${moment(values.deadline).format("YYYY-MM-DD")}`,
        module_id: +moduleId,
        for: values.for as TypeAttachment,
        status: values.status as StatusAttachment,
        link: values.link,
        lampiran: values.lampiran?.map((m) => ({ ext: m.ext, nama: m.name, url: m.url })),
      });

      if (res.success) {
        toast.success("Tugas berhasil diubah!");
        form.reset();
        toggleDialog();
      }
      queryClient.invalidateQueries({ queryKey: ["attachments", +moduleId, page] });
      queryClient.invalidateQueries({ queryKey: ["attachments", +moduleId] });
      queryClient.invalidateQueries({ queryKey: ["attachment", attachmentId] });
    } catch (error: any) {
      errorResponse(error);
      throw new Error("Terjadi kesalahan");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (attachment) {
      form.setValue("title", attachment.data.title);
      form.setValue("deskripsi", attachment.data.deskripsi);
      form.setValue("for", attachment.data.for);
      form.setValue("status", attachment.data.status);
      form.setValue(
        "lampiran",
        attachment.data.lampiran?.map((m) => ({
          ext: m.ext,
          name: m.nama,
          url: m.url,
        }))
      );

      attachment.data.link && form.setValue("link", attachment.data.link);
      attachment.data.deadline && form.setValue("deadline", new Date(attachment.data.deadline));
    }
  }, [attachment]);

  return (
    <>
      <FormProvider {...form}>
        <DialogHeader>
          <DialogTitle>Edit Tugas</DialogTitle>
        </DialogHeader>
        {loadingAttachment ? (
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
        ) : !attachment?.data ? (
          <div className="flex justify-center">
            <div className="text-center space-y-2">
              <p>Modul Tidak Ditemukan</p>
            </div>
          </div>
        ) : (
          <FormAttachment isEdit countLampiran={attachment.data.lampiran?.length} />
        )}
        <div className="flex justify-end items-center gap-3">
          <DialogClose asChild>
            <Button onClick={() => toggleDialog()} variant="secondary" className="w-20 text-foreground" size="sm">
              Batal
            </Button>
          </DialogClose>
          <Button
            className="w-20"
            disabled={isLoading}
            onClick={async () => {
              await form.trigger();
              if (form.formState.isValid) {
                await form.handleSubmit(onSubmit)();
              }
            }}
            size="sm"
          >
            {isLoading ? <Loader2Icon className="animate-spin" /> : "Simpan"}
          </Button>
        </div>
        <DialogClose
          onClick={() => {
            toggleDialog();
          }}
          className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
        >
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </DialogClose>
      </FormProvider>
    </>
  );
}

export default EditAttachment;
