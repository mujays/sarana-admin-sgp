import { Button } from "@/components/shared/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/shared/form";
import { Input } from "@/components/shared/input";
import MultipleInput from "@/components/shared/multiple-input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/shared/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/shared/select";
import { Textarea } from "@/components/shared/textarea";
import { Calendar } from "@/components/shared/ui/calendar";
import UploadPhoto from "@/components/shared/upload-photo";
import { cn } from "@/lib/utils";
import { programSchema } from "@/schema/program.schema";
import ProgramService from "@/services/program/program.service";
import { useQuery } from "@tanstack/react-query";
import { CalendarIcon } from "lucide-react";
import moment from "moment";
import { DateRange } from "react-day-picker";
import { useFormContext } from "react-hook-form";
import { z } from "zod";

type Props = {
  isEdit?: boolean;
};

function FormProgram({ isEdit }: Props) {
  const form = useFormContext<z.infer<typeof programSchema>>();

  const { data: status } = useQuery({
    queryKey: ["statusProgram"],
    enabled: isEdit,
    queryFn: async () => {
      return await ProgramService.getStatus();
    },
  });

  return (
    <Form {...form}>
      <form className="flex flex-col gap-3">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem className="w-full">
              <FormLabel>Nama Program</FormLabel>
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
        <div className="flex gap-3 flex-col md:flex-row">
          <div className="flex flex-col gap-3 md:flex-1">
            <FormField
              control={form.control}
              name="end_program"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="block md:inline">Tanggal Mulai - Tanggal Selesai</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button variant={"outline"} className={cn("w-full pl-3 text-left font-normal", !form.watch("start_program") && "text-muted-foreground")}>
                          {form.watch("start_program") ? (
                            `${moment(form.watch("start_program")).format("LL")} - ${moment(form.watch("end_program")).format("LL")}`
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
                        selected={{ from: form.watch("start_program"), to: form.watch("end_program") } as DateRange}
                        onSelect={(date) => {
                          form.setValue("start_program", date?.from as Date);
                          if (date?.to) {
                            form.setValue("end_program", date?.to as Date);
                            form.clearErrors("end_program");
                          }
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
              name="end_pendaftaran"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="block md:inline">Tanggal Pendaftaran</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button variant={"outline"} className={cn("w-full pl-3 text-left font-normal", !form.watch("start_pendaftaran") && "text-muted-foreground")}>
                          {form.watch("start_pendaftaran") ? (
                            `${moment(form.watch("start_pendaftaran")).format("LL")} - ${moment(form.watch("end_pendaftaran")).format("LL")}`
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
                        selected={{ from: form.watch("start_pendaftaran"), to: form.watch("end_pendaftaran") } as DateRange}
                        onSelect={(date) => {
                          form.setValue("start_pendaftaran", date?.from as Date);
                          if (date?.to) {
                            form.setValue("end_pendaftaran", date?.to as Date);
                            form.clearErrors("end_pendaftaran");
                          }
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
              name="capacity"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>Jumlah Murid</FormLabel>
                  <FormControl>
                    <Input
                      autoComplete="off"
                      placeholder="0"
                      {...field}
                      value={field.value?.toString() || ""}
                      onChange={(e) => {
                        const inputValue = e.target.value;
                        if (inputValue === "") {
                          form.setValue("capacity", null);
                          return;
                        }
                        if (inputValue.startsWith("0")) {
                          form.setValue("capacity", +inputValue);
                          return;
                        }
                        if (/^[0-9]*$/.test(inputValue) && !inputValue.startsWith("0")) {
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
            {isEdit && form.watch("tipe") && (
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
                          <SelectValue placeholder="Select Tipe" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value={"Tematik"}>Tematik</SelectItem>
                        <SelectItem value={"Lengkap"}>Lengkap</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}
            {!isEdit && (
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
                          <SelectValue placeholder="Select Tipe" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value={"Tematik"}>Tematik</SelectItem>
                        <SelectItem value={"Lengkap"}>Lengkap</SelectItem>
                      </SelectContent>
                    </Select>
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
                          form.setValue("price", null);
                          return;
                        }
                        if (inputValue.startsWith("0")) {
                          form.setValue("price", +inputValue);
                          return;
                        }
                        if (/^[0-9]*$/.test(inputValue) && !inputValue.startsWith("0")) {
                          form.setValue("price", +inputValue);
                          form.clearErrors("price");
                        }
                      }}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {isEdit && form.watch("status") && (
              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel>Tipe</FormLabel>
                    <Select
                      onValueChange={(val) => {
                        form.setValue("status", val);
                        form.clearErrors("status");
                      }}
                      value={field.value || ""}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select Status" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {status?.data.map((s, i) => (
                          <SelectItem key={i} value={s}>
                            {s}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}
          </div>

          <div className="flex flex-col gap-3 md:flex-1">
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
            <MultipleInput
              onChange={(val) => {
                form.setValue("goal", val);
                form.clearErrors("goal");
              }}
              placeholder="Goals..."
              label="Goals Program"
              value={form.watch("goal")}
              error={form.watch("goal").length === 0 ? form.formState.errors.goal?.message : ""}
            />
          </div>
        </div>
      </form>
    </Form>
  );
}

export default FormProgram;
