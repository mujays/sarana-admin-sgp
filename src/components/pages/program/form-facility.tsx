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
import { FACILITIES_ICONS } from "@/lib/icons";
import { cn } from "@/lib/utils";
import ProgramService from "@/services/program/program.service";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

export const facilitySchema = z.object({
  name: z.string().min(1, "nama harus di isi"),
  icon: z.string().min(1, "icon belum dipilih"),
  deskripsi: z
    .string()
    .min(1, "deskripsi harus di isi")
    .max(200, "deskripsi terlalu panjang, maksimal 200 karakter"),
});

function FormFacility({ existingId }: { existingId?: number }) {
  const form = useForm<z.infer<typeof facilitySchema>>({
    resolver: zodResolver(facilitySchema),
    defaultValues: {
      name: "",
      deskripsi: "",
      icon: "",
    },
  });
  const router = useRouter();
  const { programId } = useParams();
  const iconValue = useWatch({ control: form.control, name: "icon" });

  const {
    data: facility,
    isLoading: isLoadingFacility,
    isError: isErrorFacility,
    isFetching: isFetchingFacility,
    refetch: refetchFacility,
  } = useQuery({
    queryKey: ["FACILITY", existingId],
    enabled: Boolean(existingId),
    queryFn: async () => {
      return await ProgramService.getOneFacility(
        parseInt(programId as string),
        existingId!
      );
    },
  });

  async function onSubmit(values: z.infer<typeof facilitySchema>) {
    try {
      if (!existingId) {
        const response = await ProgramService.addFacility(
          +(programId as string),
          values
        );
        if (response.success) {
          toast.success("Fasilitas Berhasil Ditambahkan");
          form.reset();
          router.push(`/program/list/${programId}/fasilitas/`);
        }
      } else {
        const response = await ProgramService.updateFacilities(
          parseInt(programId as string),
          existingId,
          values
        );
        if (response.success) {
          toast.success("Fasilitas Berhasil Diupdate");
          form.reset();
          router.push(`/program/list/${programId}/fasilitas/`);
        }
      }
    } catch (error: any) {
      errorResponse(error);
    }
  }
  useEffect(() => {
    if (facility && existingId) {
      form.setValue("name", facility.data.name);
      form.setValue("deskripsi", facility.data?.description ?? "");
      form.setValue("icon", facility.data.icon);
    }
  }, [facility]);

  return (
    <BodyContent title={existingId ? "Edit Fasilitas" : "Tambah Fasilitas"}>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-3"
        >
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel>Nama Fasilitas</FormLabel>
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
          <FormField
            control={form.control}
            name="deskripsi"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel>Deskripsi</FormLabel>
                <FormControl>
                  <Textarea
                    className="resize-none"
                    placeholder="Tulis deskripsi..."
                    {...field}
                    onChange={(e) => {
                      form.setValue("deskripsi", e.target.value);
                      form.clearErrors("deskripsi");
                    }}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="icon"
            render={({ field: { onChange } }) => (
              <FormItem className="w-full">
                <FormLabel>Icon</FormLabel>
                <FormControl>
                  <div className="grid grid-cols-4 md:grid-cols-6 xl:grid-cols-8 gap-3">
                    {FACILITIES_ICONS.map((icon) => (
                      <div
                        className={cn(
                          "cursor-pointer flex justify-center items-center flex-col p-2 active:bg-green-200",
                          {
                            "bg-green-200": iconValue === icon.name,
                          }
                        )}
                        key={icon.name}
                        onClick={() => onChange(icon.name)}
                      >
                        {icon.icon}
                        <p className="text-xs">{icon.name}</p>
                      </div>
                    ))}
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            disabled={form.formState.isSubmitting || !iconValue}
            type="submit"
          >
            {form.formState.isSubmitting
              ? "Loading"
              : existingId
              ? "Simpan Fasilitas"
              : "Tambah Fasilitas"}
          </Button>
        </form>
      </Form>
    </BodyContent>
  );
}

export default FormFacility;
