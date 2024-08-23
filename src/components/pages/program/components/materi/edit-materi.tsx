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
import { useParams, useSearchParams } from "next/navigation";
import ModuleService from "@/services/module/module.service";
import { materiSchema } from "@/schema/materi.schema";
import FormMateri from "./form-materi";
import { toast } from "sonner";

type Props = {
  materiId: number;
  toggleDialog: () => void;
};

function EditMateri({ materiId, toggleDialog }: Props) {
  const [isLoading, setLoading] = useState(false);
  const queryClient = useQueryClient();
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";
  const { moduleId } = useParams();

  const {
    data: materi,
    isLoading: loadingAttachment,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["materi", materiId],
    queryFn: async () => {
      return await ModuleService.getOneMateri(materiId);
    },
  });

  const form = useForm<z.infer<typeof materiSchema>>({
    resolver: zodResolver(materiSchema),
    defaultValues: {
      nama: "",
      isi: "",
      url: "",
      waktu: "00:00:00",
      ext: "",
    },
  });

  async function onSubmit(values: z.infer<typeof materiSchema>) {
    try {
      setLoading(true);
      const res = await ModuleService.editMateri(materiId, {
        nama: values.nama,
        isi: values.isi,
        module_id: +moduleId,
        ext: values.ext,
        url: values.url,
        waktu: values.waktu,
      });

      if (res.success) {
        toast.success("Materi berhasil diubah!");
        form.reset();
        toggleDialog();
      }
      queryClient.invalidateQueries({ queryKey: ["materies", +moduleId, page] });
      queryClient.invalidateQueries({ queryKey: ["materies", +moduleId] });
      queryClient.invalidateQueries({ queryKey: ["materi", materiId] });
    } catch (error: any) {
      errorResponse(error);
      throw new Error("Terjadi kesalahan");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (materi) {
      form.setValue("nama", materi.data.nama);
      form.setValue("isi", materi.data.isi);
      if (materi.data.url) {
        form.setValue("url", materi.data.url);
      }
      if (materi.data.ext) {
        form.setValue("ext", materi.data.ext);
      }
      form.setValue("waktu", materi.data.waktu);
    }
  }, [materi]);

  return (
    <>
      <FormProvider {...form}>
        <DialogHeader>
          <DialogTitle>Edit Materi</DialogTitle>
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
        ) : !materi?.data ? (
          <div className="flex justify-center">
            <div className="text-center space-y-2">
              <p>Materi Tidak Ditemukan</p>
            </div>
          </div>
        ) : (
          <FormMateri />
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

export default EditMateri;
