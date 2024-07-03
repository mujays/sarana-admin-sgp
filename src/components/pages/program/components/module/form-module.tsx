/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import { Button } from "@/components/shared/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/shared/form";
import { Input } from "@/components/shared/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/shared/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/shared/select";
import { Textarea } from "@/components/shared/textarea";
import { Calendar } from "@/components/shared/ui/calendar";
import { SystemModule } from "@/configs/enums";
import { cn } from "@/lib/utils";
import { moduleSchema } from "@/schema/module.scema";
import { CalendarIcon, Loader2Icon } from "lucide-react";
import moment from "moment";
import { useForm } from "react-hook-form";
import { z } from "zod";
import "moment/locale/id";
import { InputTime } from "@/components/shared/input-time";
import UploadMultiple from "@/components/shared/upload-multiple";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import ModuleService from "@/services/module/module.service";
import { toast } from "sonner";
import errorResponse from "@/lib/error";
import { useEffect } from "react";
import { Skeleton } from "@/components/shared/skeleton";
import { LuRefreshCw } from "react-icons/lu";

type Props = {
  isEdit?: boolean;
};

function FormModule({ isEdit }: Props) {
  const queryClient = useQueryClient();
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";
  const { programId, moduleId } = useParams();
  const router = useRouter();

  const {
    data: module,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["module", moduleId],
    enabled: !!moduleId,
    queryFn: async () => {
      return await ModuleService.getOne(+moduleId, {
        with: "materi",
      });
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
      if (!moduleId) {
        const res = await ModuleService.add({
          nama: values.nama,
          deskripsi: values.deskripsi,
          start_date: `${moment(values.date).format("YYYY-MM-DD")} ${values.start_time}`,
          end_date: `${moment(values.date).format("YYYY-MM-DD")} ${values.end_time}`,
          program_id: +programId,
          sistem: values.sistem as SystemModule,
          link_zoom: values.link_zoom,
          alamat: values.alamat,
          materi: values.materi?.map((m) => ({ ext: m.ext, nama: m.name, url: m.url })),
        });

        if (res.success) {
          toast.success("Modul berhasil ditambahkan!");
          form.reset();
        }
      } else {
        const res = await ModuleService.update(+moduleId, {
          nama: values.nama,
          deskripsi: values.deskripsi,
          start_date: `${moment(values.date).format("YYYY-MM-DD")} ${values.start_time}`,
          end_date: `${moment(values.date).format("YYYY-MM-DD")} ${values.end_time}`,
          program_id: +programId,
          sistem: values.sistem as SystemModule,
          link_zoom: values.link_zoom,
          alamat: values.alamat,
          materi: values.materi?.map((m) => ({ ext: m.ext, nama: m.name, url: m.url })),
        });

        if (res.success) {
          toast.success("Modul berhasil diubah!");
          form.reset();
        }
        queryClient.invalidateQueries({ queryKey: ["module", moduleId] });
      }
      queryClient.invalidateQueries({ queryKey: ["modules", +programId, page] });
      queryClient.invalidateQueries({ queryKey: ["modules", +programId] });
      router.push(`/program/list/${programId}/module`);
    } catch (error: any) {
      errorResponse(error);
    }
  }

  useEffect(() => {
    if (module) {
      form.setValue("nama", module.data.nama);
      form.setValue("deskripsi", module.data.deskripsi);
      form.setValue("sistem", module.data.sistem);
      form.setValue(
        "materi",
        module.data.materi?.map((m) => ({
          ext: m.ext,
          name: m.nama,
          url: m.url,
        }))
      );
      module.data.alamat && form.setValue("alamat", module.data.alamat);
      module.data.link_zoom && form.setValue("link_zoom", module.data.link_zoom);
      form.setValue("date", new Date(module.data.start_date));
      form.setValue("start_time", moment(module.data.start_date).format("LT").split(".").join(":"));
      form.setValue("end_time", moment(module.data.end_date).format("LT").split(".").join(":"));
    }
  }, [module]);

  const renderForm = () => (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-3 bg-background p-4 rounded-lg">
        <FormField
          control={form.control}
          name="nama"
          render={({ field }) => (
            <FormItem className="w-full">
              <FormLabel>Nama</FormLabel>
              <FormControl>
                <Input
                  autoComplete="off"
                  placeholder="Nama"
                  {...field}
                  onChange={(e) => {
                    form.setValue("nama", e.target.value);
                    form.clearErrors("nama");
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
        {moduleId && form.watch("sistem") && (
          <FormField
            control={form.control}
            name="sistem"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel>Sistem</FormLabel>
                <Select
                  onValueChange={(val) => {
                    form.setValue("sistem", val);
                    form.clearErrors("sistem");
                  }}
                  value={form.watch("sistem")}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem className="capitalize" value={SystemModule.OFFLINE}>
                      {SystemModule.OFFLINE}
                    </SelectItem>
                    <SelectItem value={SystemModule.ONLINE}>{SystemModule.ONLINE}</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        )}
        {!moduleId && (
          <FormField
            control={form.control}
            name="sistem"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel>Sistem</FormLabel>
                <Select
                  onValueChange={(val) => {
                    form.setValue("sistem", val);
                    form.clearErrors("sistem");
                  }}
                  value={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem className="capitalize" value={SystemModule.OFFLINE}>
                      {SystemModule.OFFLINE}
                    </SelectItem>
                    <SelectItem value={SystemModule.ONLINE}>{SystemModule.ONLINE}</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        )}
        {form.watch("sistem") === SystemModule.ONLINE && (
          <FormField
            control={form.control}
            name="link_zoom"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel>Link Video Conference</FormLabel>
                <FormControl>
                  <Input
                    autoComplete="off"
                    placeholder="https://"
                    {...field}
                    onChange={(e) => {
                      form.setValue("link_zoom", e.target.value);
                      form.clearErrors("link_zoom");
                    }}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}
        {form.watch("sistem") === SystemModule.OFFLINE && (
          <FormField
            control={form.control}
            name="alamat"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel>Alamat</FormLabel>
                <FormControl>
                  <Textarea
                    className="resize-none"
                    placeholder="Tulis alamat..."
                    {...field}
                    onChange={(e) => {
                      form.setValue("alamat", e.target.value);
                      form.clearErrors("alamat");
                    }}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        <div className="flex gap-3 flex-col md:flex-row">
          <FormField
            control={form.control}
            name="date"
            render={({ field }) => (
              <FormItem className="flex-[2]">
                <FormLabel className="block md:inline">Tanggal</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button variant={"form"} className={cn("w-full pl-3 text-left font-normal", !form.watch("date") && "text-muted-foreground")}>
                        {form.watch("date") ? `${moment(form.watch("date")).format("LL")} ` : <span>Pilih tanggal</span>}
                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={form.watch("date") as Date}
                      onSelect={(date) => {
                        form.setValue("date", date as Date);
                        form.clearErrors("date");
                      }}
                      disabled={(date: Date) => date > new Date() || date < new Date("1900-01-01")}
                    />
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="start_time"
            render={() => (
              <FormItem className="flex-1">
                <FormLabel>Waktu Mulai</FormLabel>
                <FormControl>
                  <InputTime
                    value={form.watch("start_time")}
                    onChange={(value) => {
                      form.setValue("start_time", value);
                      form.clearErrors("start_time");
                    }}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="end_time"
            render={() => (
              <FormItem className="flex-1">
                <FormLabel>Waktu Selesai</FormLabel>
                <FormControl>
                  <InputTime
                    value={form.watch("end_time")}
                    onChange={(value) => {
                      form.setValue("end_time", value);
                      form.clearErrors("end_time");
                    }}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <UploadMultiple
          value={form.getValues("materi")?.map((v) => ({
            ext: v.ext,
            filename: v.name,
            id: v.url,
            url: v.url,
          }))}
          defaultLength={module?.data?.materi?.length || 0}
          placeholder="Materi"
          onChange={(val) => {
            form.setValue(
              "materi",
              val.map((v) => ({
                name: v.filename,
                url: v.url,
                ext: v.ext,
              }))
            );
          }}
        />
        <div className="flex justify-end items-center gap-3">
          <Button disabled={form.formState.isSubmitting} variant="default" size="sm" className="w-20" type="submit">
            {form.formState.isSubmitting ? <Loader2Icon className="animate-spin" /> : "Simpan"}
          </Button>
        </div>
      </form>
    </Form>
  );

  return !moduleId ? (
    renderForm()
  ) : isLoading ? (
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
    renderForm()
  );
}

export default FormModule;
