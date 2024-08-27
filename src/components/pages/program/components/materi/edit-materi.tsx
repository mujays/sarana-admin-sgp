/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { Button } from "@/components/shared/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "@/components/shared/skeleton";
import { LuRefreshCw } from "react-icons/lu";
import ModuleService from "@/services/module/module.service";
import { materiSchema } from "@/schema/materi.schema";
import FormMateri from "./form-materi";
import BodyContent from "@/components/shared/layout/body-content";
import { useParams } from "next/navigation";

function EditMateri() {
  const { materiId } = useParams();
  const {
    data: materi,
    isLoading: loadingMateri,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["materi", +materiId],
    queryFn: async () => {
      return await ModuleService.getOneMateri(+materiId);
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
    <BodyContent title="Edit Materi">
      <FormProvider {...form}>
        {loadingMateri ? (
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
      </FormProvider>
    </BodyContent>
  );
}

export default EditMateri;
