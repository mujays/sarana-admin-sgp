/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import { Button } from "@/components/shared/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/shared/form";
import { Input } from "@/components/shared/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/shared/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/shared/select";
import { Skeleton } from "@/components/shared/skeleton";
import { Calendar } from "@/components/shared/ui/calendar";
import UploadPhoto from "@/components/shared/upload-photo";
import errorResponse from "@/lib/error";
import { cn } from "@/lib/utils";
import { programSchema } from "@/schema/program.schema";
import ProgramService from "@/services/program/program.service";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { CalendarIcon, Loader2Icon } from "lucide-react";
import moment from "moment";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect } from "react";
import { DateRange } from "react-day-picker";
import { useForm } from "react-hook-form";
import { LuRefreshCw } from "react-icons/lu";
import { toast } from "sonner";
import { z } from "zod";
import "moment/locale/id";
import RichText from "@/components/shared/richtext/text-editor";
import { TypeProgram } from "@/configs/enums";
import MultipleInput from "@/components/shared/multiple-input";

function FormProgram() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";
  const { programId } = useParams();

  const {
    data: program,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["program", programId],
    enabled: !!programId,
    queryFn: async () => {
      return await ProgramService.getOne(+programId, {
        with: "goal",
      });
    },
  });

  const form = useForm<z.infer<typeof programSchema>>({
    resolver: zodResolver(programSchema),
    defaultValues: {
      title: "",
      deskripsi: "",
      price: 0,
      url: "",
      tipe: "",
      goal: [],
      capacity: 0,
      status: null,
    },
  });

  useEffect(() => {
    if (programId && program) {
      form.setValue("title", program.data.title);
      form.setValue("deskripsi", program.data.deskripsi);
      if (program.data.start_pendaftaran) {
        form.setValue(
          "start_pendaftaran",
          new Date(program.data.start_pendaftaran)
        );
      }
      if (program.data.end_pendaftaran) {
        form.setValue(
          "end_pendaftaran",
          new Date(program.data.end_pendaftaran)
        );
      }
      if (program.data.start_program) {
        form.setValue("start_program", new Date(program.data.start_program));
      }
      if (program.data.end_program) {
        form.setValue("end_program", new Date(program.data.end_program));
      }
      if (program.data.capacity) {
        form.setValue("capacity", program.data.capacity);
      }
      form.setValue("tipe", program.data.tipe);
      form.setValue("status", program.data.status);
      form.setValue("price", program.data.harga);
      form.setValue("price_po", program.data.harga_po);
      form.setValue("url", program.data.url);
      form.setValue(
        "goal",
        program.data.goal.map((val) => val.name)
      );
    }
  }, [program]);

  async function onSubmit(values: z.infer<typeof programSchema>) {
    try {
      if (!programId) {
        const res = await ProgramService.add({
          title: values.title,
          tipe: values.tipe,
          ...(values.capacity && { capacity: values.capacity }),
          deskripsi: values.deskripsi,
          url: values.url,
          harga: values.price < 10000 ? 0 : values.price,
          harga_po: values.price_po,
          start_program: values.start_program
            ? moment(values.start_program).format("YYYY-MM-DD")
            : null,
          end_program: values.end_program
            ? moment(values.end_program).format("YYYY-MM-DD")
            : null,
          start_pendaftaran: values.start_pendaftaran
            ? moment(values.start_pendaftaran).format("YYYY-MM-DD")
            : null,
          end_pendaftaran: values.end_pendaftaran
            ? moment(values.end_pendaftaran).format("YYYY-MM-DD")
            : null,
          goal: values.goal.map((val) => ({ name: val })),
          meta: [
            {
              name: "title",
              value: values.title,
            },
            {
              name: "description",
              value: values.deskripsi,
            },
          ],
        });
        if (res.success) {
          toast.success("Program berhasil ditambahkan!");
          router.replace("/program/list");
        }
      } else {
        const res = await ProgramService.update(+programId, {
          title: values.title,
          tipe: values.tipe,
          ...(values.capacity && { capacity: values.capacity }),
          deskripsi: values.deskripsi,
          url: values.url,
          harga: values.price < 10000 ? 0 : values.price,
          harga_po: values.price_po,
          start_program: values.start_program
            ? moment(values.start_program).format("YYYY-MM-DD")
            : null,
          end_program: values.end_program
            ? moment(values.end_program).format("YYYY-MM-DD")
            : null,
          start_pendaftaran: values.start_pendaftaran
            ? moment(values.start_pendaftaran).format("YYYY-MM-DD")
            : null,
          end_pendaftaran: values.end_pendaftaran
            ? moment(values.end_pendaftaran).format("YYYY-MM-DD")
            : null,
          goal: values.goal.map((val) => ({ name: val })),
          meta: [
            {
              name: "title",
              value: values.title,
            },
            {
              name: "description",
              value: values.deskripsi,
            },
          ],
        });
        if (res.success) {
          toast.success("Program berhasil diubah!");
          router.replace("/program/list");
        }
        queryClient.invalidateQueries({ queryKey: ["program", programId] });
      }
      queryClient.invalidateQueries({ queryKey: ["programs", page] });
    } catch (error: any) {
      errorResponse(error);
      throw new Error("Terjadi kesalahan");
    }
  }

  const renderForm = () => (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="bg-background p-4 rounded-lg flex flex-col gap-3"
      >
        <UploadPhoto
          onChange={(val) => {
            form.setValue("url", val);
            form.clearErrors("url");
          }}
          onDelete={() => {
            form.setValue("url", "");
          }}
          value={form.watch("url")}
          title={"Gambar Thumbnail"}
          description="Ukuran 1600 x 900"
          label="Upload"
          error={!form.watch("url") ? form.formState.errors.url?.message : ""}
        />
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem className="w-full">
              <FormLabel>Nama Pelatihan</FormLabel>
              <FormControl>
                <Input
                  autoComplete="off"
                  placeholder="Nama"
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

        {form.watch("deskripsi") && programId && (
          <div className="border rounded">
            <RichText
              onChange={(val) => {
                form.setValue("deskripsi", val);
              }}
              value={form.getValues("deskripsi")}
              error={
                !form.watch("deskripsi")
                  ? form.formState.errors.deskripsi?.message
                  : ""
              }
            />
          </div>
        )}

        {!programId ? (
          <div className="border rounded">
            <RichText
              onChange={(val) => {
                form.setValue("deskripsi", val);
              }}
              value={""}
              error={
                !form.watch("deskripsi")
                  ? form.formState.errors.deskripsi?.message
                  : ""
              }
            />
          </div>
        ) : null}
        <div className="flex gap-3 flex-col md:flex-row">
          {programId && form.watch("tipe") && (
            <FormField
              control={form.control}
              name="tipe"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>Tipe</FormLabel>
                  <Select
                    onValueChange={(val) => {
                      form.setValue("tipe", val);
                      form.clearErrors("tipe");
                    }}
                    value={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih Tipe" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value={TypeProgram.ONLINE}>
                        {TypeProgram.ONLINE}
                      </SelectItem>
                      <SelectItem value={TypeProgram.OFFLINE}>
                        {TypeProgram.OFFLINE}
                      </SelectItem>
                      <SelectItem value={TypeProgram.WEBINAR}>
                        {TypeProgram.WEBINAR}
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}
          {!programId && (
            <FormField
              control={form.control}
              name="tipe"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>Tipe</FormLabel>
                  <Select
                    onValueChange={(val) => {
                      form.setValue("tipe", val);
                      form.clearErrors("tipe");
                    }}
                    value={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih Tipe" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value={TypeProgram.ONLINE}>
                        {TypeProgram.ONLINE}
                      </SelectItem>
                      <SelectItem value={TypeProgram.OFFLINE}>
                        {TypeProgram.OFFLINE}
                      </SelectItem>
                      <SelectItem value={TypeProgram.WEBINAR}>
                        {TypeProgram.WEBINAR}
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}
          <MultipleInput
            onChange={(val) => {
              form.setValue("goal", val);
              form.clearErrors("goal");
            }}
            placeholder="Tujuan..."
            label="Tujuan Program"
            value={form.watch("goal")}
            error={
              form.watch("goal").length === 0
                ? form.formState.errors.goal?.message
                : ""
            }
          />
        </div>
        <div className="flex gap-3 flex-col md:flex-row">
          <div className="flex flex-col gap-3 md:flex-1">
            {[
              TypeProgram.OFFLINE,
              TypeProgram.ONLINE,
              TypeProgram.WEBINAR,
            ].includes(form.watch("tipe") as any) ? (
              <>
                <FormField
                  control={form.control}
                  name="end_program"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="block md:inline">
                        Tanggal Mulai - Tanggal Selesai
                      </FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant={"form"}
                              className={cn(
                                "w-full pl-3 text-left font-normal",
                                !form.watch("start_program") &&
                                  "text-muted-foreground"
                              )}
                            >
                              {form.watch("start_program") ? (
                                `${moment(form.watch("start_program")).format(
                                  "LL"
                                )} - ${moment(form.watch("end_program")).format(
                                  "LL"
                                )}`
                              ) : (
                                <span>Pilih tanggal</span>
                              )}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="range"
                            selected={
                              {
                                from: form.watch("start_program"),
                                to: form.watch("end_program"),
                              } as DateRange
                            }
                            onSelect={(date) => {
                              form.setValue(
                                "start_program",
                                date?.from as Date
                              );
                              if (date?.to) {
                                form.setValue("end_program", date?.to as Date);
                                form.clearErrors("end_program");
                              }
                            }}
                            disabled={(date: Date) =>
                              date < new Date() || date < new Date("1900-01-01")
                            }
                          />
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="end_pendaftaran"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="block md:inline">
                        Tanggal Pendaftaran
                      </FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant={"form"}
                              className={cn(
                                "w-full pl-3 text-left font-normal",
                                !form.watch("start_pendaftaran") &&
                                  "text-muted-foreground"
                              )}
                            >
                              {form.watch("start_pendaftaran") ? (
                                `${moment(
                                  form.watch("start_pendaftaran")
                                ).format("LL")} - ${moment(
                                  form.watch("end_pendaftaran")
                                ).format("LL")}`
                              ) : (
                                <span>Pilih tanggal</span>
                              )}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="range"
                            selected={
                              {
                                from: form.watch("start_pendaftaran"),
                                to: form.watch("end_pendaftaran"),
                              } as DateRange
                            }
                            onSelect={(date) => {
                              form.setValue(
                                "start_pendaftaran",
                                date?.from as Date
                              );
                              if (date?.to) {
                                form.setValue(
                                  "end_pendaftaran",
                                  date?.to as Date
                                );
                                form.clearErrors("end_pendaftaran");
                              }
                            }}
                            disabled={(date: Date) =>
                              date <= new Date() ||
                              date <= new Date("1900-01-01")
                            }
                          />
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="capacity"
                  render={({ field }) => (
                    <FormItem className="w-full">
                      <FormLabel>Kuota Pelatihan</FormLabel>
                      <FormControl>
                        <Input
                          autoComplete="off"
                          placeholder="0"
                          {...field}
                          value={field.value?.toString() || ""}
                          onChange={(e) => {
                            const inputValue = e.target.value;
                            if (inputValue === "") {
                              form.setValue("capacity", 0);
                              return;
                            }
                            if (inputValue.startsWith("0")) {
                              form.setValue("capacity", +inputValue);
                              return;
                            }
                            if (
                              /^[0-9]*$/.test(inputValue) &&
                              !inputValue.startsWith("0")
                            ) {
                              form.setValue("capacity", +inputValue);
                              form.clearErrors("capacity");
                            }
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </>
            ) : null}

            {[TypeProgram.WEBINAR].includes(form.watch("tipe") as any) && (
              <FormField
                control={form.control}
                name="start_program"
                render={({ field }) => (
                  <FormItem className="w-full ">
                    <FormLabel className="block md:inline">
                      Tanggal Mulai
                    </FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={"form"}
                            className={cn(
                              "w-full pl-3 text-left font-normal",
                              !field.value && "text-muted-foreground"
                            )}
                          >
                            {field.value ? (
                              moment(form.watch("start_program")).format("LL")
                            ) : (
                              <span>Pilih Tanggal</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={(date) => {
                            form.setValue("start_program", date);
                          }}
                          disabled={(date: Date) =>
                            date <= new Date() || date <= new Date("1900-01-01")
                          }
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            <FormField
              control={form.control}
              name="price"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>Harga</FormLabel>
                  <FormControl>
                    <Input
                      autoComplete="off"
                      placeholder="Rp."
                      {...field}
                      value={field.value?.toString() || ""}
                      onChange={(e) => {
                        const inputValue = e.target.value;
                        if (inputValue === "") {
                          form.setValue("price", 0);
                          return;
                        }
                        if (inputValue.startsWith("0")) {
                          form.setValue("price", +inputValue);
                          return;
                        }
                        if (
                          /^[0-9]*$/.test(inputValue) &&
                          !inputValue.startsWith("0")
                        ) {
                          form.setValue("price", +inputValue);
                          form.clearErrors("price");
                        }
                      }}
                    />
                  </FormControl>
                  <FormMessage />
                  <FormDescription>
                    Jika kursus gratis masukkan angka dibawah Rp. 10.000
                  </FormDescription>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="price_po"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>Harga Pre Order</FormLabel>
                  <FormControl>
                    <Input
                      autoComplete="off"
                      placeholder="Rp."
                      {...field}
                      value={field.value?.toString() || ""}
                      onChange={(e) => {
                        const inputValue = e.target.value;
                        if (inputValue === "") {
                          form.setValue("price_po", 0);
                          return;
                        }
                        if (inputValue.startsWith("0")) {
                          form.setValue("price_po", +inputValue);
                          return;
                        }
                        if (
                          /^[0-9]*$/.test(inputValue) &&
                          !inputValue.startsWith("0")
                        ) {
                          form.setValue("price_po", +inputValue);
                          form.clearErrors("price_po");
                        }
                      }}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>
        <div className="flex justify-end items-center gap-3">
          <Button
            disabled={form.formState.isSubmitting}
            variant="default"
            size="sm"
            className="w-20"
            type="submit"
          >
            {form.formState.isSubmitting ? (
              <Loader2Icon className="animate-spin" />
            ) : (
              "Simpan"
            )}
          </Button>
        </div>
      </form>
    </Form>
  );

  return (
    <Suspense>
      {!programId ? (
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
      ) : !program?.data ? (
        <div className="flex justify-center">
          <div className="text-center space-y-2">
            <p>Program Tidak Ditemukan</p>
          </div>
        </div>
      ) : (
        renderForm()
      )}
    </Suspense>
  );
}

export default FormProgram;
