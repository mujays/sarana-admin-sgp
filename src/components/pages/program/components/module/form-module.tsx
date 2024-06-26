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
import { CalendarIcon } from "lucide-react";
import moment from "moment";
import { useFormContext } from "react-hook-form";
import { z } from "zod";
import "moment/locale/id";
import { InputTime } from "@/components/shared/input-time";
import UploadMultiple from "@/components/shared/upload-multiple";

type Props = {
  isEdit?: boolean;
};

function FormModule({ isEdit }: Props) {
  const form = useFormContext<z.infer<typeof moduleSchema>>();

  console.log(form.watch("sistem"));
  return (
    <Form {...form}>
      <form className="flex flex-col gap-3">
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
        {isEdit && form.watch("sistem") && (
          <FormField
            control={form.control}
            name="sistem"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel>Sistem edit</FormLabel>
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
        {!isEdit && (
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
        <UploadMultiple />
      </form>
    </Form>
  );
}

export default FormModule;
