import { Button } from "@/components/shared/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/shared/form";
import { Input } from "@/components/shared/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/shared/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/shared/select";
import { Textarea } from "@/components/shared/textarea";
import { Calendar } from "@/components/shared/ui/calendar";
import errorResponse from "@/lib/error";
import { cn } from "@/lib/utils";
import { programSchema } from "@/schema/program.schema";
import { CalendarIcon } from "lucide-react";
import moment from "moment";
import { DateRange } from "react-day-picker";
import { useFormContext } from "react-hook-form";
import { z } from "zod";

type Props = {};

function FormProgram({}: Props) {
  const form = useFormContext<z.infer<typeof programSchema>>();

  console.log(form.formState.errors);
  async function onSubmit(values: z.infer<typeof programSchema>) {
    try {
      console.log(values);
    } catch (error: any) {
      errorResponse(error);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-3">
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
          </div>

          <div className="flex flex-col gap-3 md:flex-1">
            {/* <UploadPhoto
            onChange={(val) => {
              form.setValue("url", val);
            }}
            onDelete={() => {
              form.setValue("url", "");
            }}
            value={form.watch("url")}
            title={props.type === "BANNER" ? "Gambar Untuk Banner" : "Gambar Untuk Thumbnail"}
            label="Upload Foto"
            error={!form.watch("url") ? form.formState.errors.url?.message : ""}
          /> */}
          </div>
        </div>
      </form>
    </Form>
  );
}

export default FormProgram;
