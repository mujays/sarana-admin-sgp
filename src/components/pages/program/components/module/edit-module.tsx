/* eslint-disable react-hooks/exhaustive-deps */
import { Button } from "@/components/shared/button";
import { DialogClose, DialogHeader, DialogTitle } from "@/components/shared/dialog";
import { moduleSchema } from "@/schema/module.scema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2Icon, X } from "lucide-react";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import { useEffect, useState } from "react";
import ModuleService from "@/services/module/module.service";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Skeleton } from "@/components/shared/skeleton";
import { LuRefreshCw } from "react-icons/lu";
import FormModule from "./form-module";
import errorResponse from "@/lib/error";
import moment from "moment";
import { SystemModule } from "@/configs/enums";
import { toast } from "sonner";
import { useParams, useSearchParams } from "next/navigation";

type Props = {
  moduleId: number;
  toggleDialog: () => void;
};

function EditModule({ moduleId, toggleDialog }: Props) {
  const [isLoading, setLoading] = useState(false);
  const queryClient = useQueryClient();
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";
  const { programId } = useParams();

  const {
    data: module,
    isLoading: loadingModule,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["module", moduleId],
    queryFn: async () => {
      return await ModuleService.getOne(moduleId, {});
    },
  });

  const form = useForm<z.infer<typeof moduleSchema>>({
    resolver: zodResolver(moduleSchema),
    defaultValues: {
      nama: "",
      deskripsi: "",
      alamat: "",
      date: null,
      link_zoom: "",
      materi: [],
      sistem: "",
      start_time: "00:00",
      end_time: "00:00",
    },
  });

  async function onSubmit(values: z.infer<typeof moduleSchema>) {
    try {
      setLoading(true);
      const res = await ModuleService.update(moduleId, {
        nama: values.nama,
        deskripsi: values.deskripsi,
        start_date: `${moment(values.date).format("YYYY-MM-DD")} ${values.start_time}`,
        end_date: `${moment(values.date).format("YYYY-MM-DD")} ${values.end_time}`,
        program_id: +programId,
        sistem: values.sistem as SystemModule,
        link_zoom: values.link_zoom,
        alamat: values.alamat,
      });

      if (res.success) {
        toast.success("Modul berhasil diubah!");
        form.reset();
        toggleDialog();
      }
      queryClient.invalidateQueries({ queryKey: ["modules", +programId, page] });
      queryClient.invalidateQueries({ queryKey: ["modules", +programId] });
      queryClient.invalidateQueries({ queryKey: ["module", moduleId] });
    } catch (error: any) {
      errorResponse(error);
      throw new Error("Terjadi kesalahan");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (module) {
      form.setValue("nama", module.data.nama);
      form.setValue("deskripsi", module.data.deskripsi);
      form.setValue("sistem", module.data.sistem);
      module.data.alamat && form.setValue("alamat", module.data.alamat);
      module.data.link_zoom && form.setValue("link_zoom", module.data.link_zoom);
      form.setValue("date", new Date(module.data.start_date));
      form.setValue("start_time", moment(module.data.start_date).format("LT").split(".").join(":"));
      form.setValue("end_time", moment(module.data.end_date).format("LT").split(".").join(":"));
    }
  }, [module]);

  return (
    <>
      <FormProvider {...form}>
        <DialogHeader>
          <DialogTitle>Edit Modul</DialogTitle>
        </DialogHeader>
        {loadingModule ? (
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
        ) : !module?.data ? (
          <div className="flex justify-center">
            <div className="text-center space-y-2">
              <p>Modul Tidak Ditemukan</p>
            </div>
          </div>
        ) : (
          <FormModule isEdit />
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

export default EditModule;
