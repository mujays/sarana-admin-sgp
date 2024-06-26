import { Button } from "@/components/shared/button";
import { DialogClose, DialogFooter, DialogHeader, DialogTitle } from "@/components/shared/dialog";
import { moduleSchema } from "@/schema/module.scema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2Icon } from "lucide-react";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import { useEffect, useState } from "react";
import ModuleService from "@/services/module/module.service";
import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "@/components/shared/skeleton";
import { LuRefreshCw } from "react-icons/lu";
import FormModule from "./form-module";

type Props = {
  moduleId: number;
  toggleDialog: () => void;
};

function EditModule({ moduleId, toggleDialog }: Props) {
  const [isLoading, setLoading] = useState(false);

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

  useEffect(() => {
    if (module) {
      form.setValue("nama", module.data.nama);
      form.setValue("deskripsi", module.data.deskripsi);
      form.setValue("sistem", module.data.sistem);
    }
  }, [module]);

  console.log(module);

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
              <p>Program Tidak Ditemukan</p>
            </div>
          </div>
        ) : (
          <FormModule isEdit />
        )}
        <DialogFooter className="flex flex-col md:flex-row gap-3 md:gap-0">
          <DialogClose asChild>
            <Button onClick={() => toggleDialog()} variant="secondary" className="w-20 text-foreground" size="sm">
              Batal
            </Button>
          </DialogClose>
          <Button
            className="w-20"
            disabled={isLoading}
            onClick={async () => {
              setLoading(true);
              setLoading(false);
            }}
            size="sm"
          >
            {isLoading ? <Loader2Icon className="animate-spin" /> : "Ya"}
          </Button>
        </DialogFooter>
      </FormProvider>
    </>
  );
}

export default EditModule;
