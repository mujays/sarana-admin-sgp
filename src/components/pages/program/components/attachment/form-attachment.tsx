import { Button } from "@/components/shared/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/shared/form";
import { Input } from "@/components/shared/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/shared/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/shared/select";
import { Textarea } from "@/components/shared/textarea";
import { Calendar } from "@/components/shared/ui/calendar";
import UploadMultiple from "@/components/shared/upload-multiple";
import { StatusAttachment, TypeAttachment } from "@/configs/enums";
import { cn } from "@/lib/utils";
import { attachmentSchema } from "@/schema/attachment.scema";
import { CalendarIcon } from "lucide-react";
import moment from "moment";
import { useFormContext } from "react-hook-form";
import { z } from "zod";

type Props = {
  isEdit?: boolean;
  countLampiran?: number;
};

function FormAttachment({ isEdit, countLampiran }: Props) {
  const form = useFormContext<z.infer<typeof attachmentSchema>>();

  return (
    <Form {...form}>
      <form className="flex flex-col gap-3">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem className="w-full">
              <FormLabel>Nama</FormLabel>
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
        {isEdit && form.watch("status") && (
          <FormField
            control={form.control}
            name="status"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel>LMS / MMS</FormLabel>
                <Select
                  onValueChange={(val) => {
                    form.setValue("status", val);
                    form.clearErrors("status");
                  }}
                  value={form.watch("status")}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem className="capitalize" value={StatusAttachment.LMS}>
                      {StatusAttachment.LMS}
                    </SelectItem>
                    <SelectItem value={StatusAttachment.MMS}>{StatusAttachment.MMS}</SelectItem>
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
            name="status"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel>LMS / MMS</FormLabel>
                <Select
                  onValueChange={(val) => {
                    form.setValue("status", val);
                    form.clearErrors("status");
                  }}
                  value={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem className="capitalize" value={StatusAttachment.LMS}>
                      {StatusAttachment.LMS}
                    </SelectItem>
                    <SelectItem value={StatusAttachment.MMS}>{StatusAttachment.MMS}</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        )}
        {isEdit && form.watch("for") && (
          <FormField
            control={form.control}
            name="for"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel>Tipe</FormLabel>
                <Select
                  onValueChange={(val) => {
                    form.setValue("for", val);
                    form.clearErrors("for");
                  }}
                  value={form.watch("for")}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem className="capitalize" value={TypeAttachment.GROUP}>
                      {TypeAttachment.GROUP}
                    </SelectItem>
                    <SelectItem value={TypeAttachment.INDIVIDU}>{TypeAttachment.INDIVIDU}</SelectItem>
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
            name="for"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel>Tipe</FormLabel>
                <Select
                  onValueChange={(val) => {
                    form.setValue("for", val);
                    form.clearErrors("for");
                  }}
                  value={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem className="capitalize" value={TypeAttachment.GROUP}>
                      {TypeAttachment.GROUP}
                    </SelectItem>
                    <SelectItem value={TypeAttachment.INDIVIDU}>{TypeAttachment.INDIVIDU}</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        )}
        <FormField
          control={form.control}
          name="deadline"
          render={({ field }) => (
            <FormItem className="flex-[2]">
              <FormLabel className="block md:inline">Deadline</FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button variant={"form"} className={cn("w-full pl-3 text-left font-normal", !form.watch("deadline") && "text-muted-foreground")}>
                      {form.watch("deadline") ? `${moment(form.watch("deadline")).format("LL")} ` : <span>Pilih tanggal</span>}
                      <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={form.watch("deadline") as Date}
                    onSelect={(date) => {
                      form.setValue("deadline", date as Date);
                      form.clearErrors("deadline");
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
          name="link"
          render={({ field }) => (
            <FormItem className="w-full">
              <FormLabel>Link (Jika ada)</FormLabel>
              <FormControl>
                <Input
                  autoComplete="off"
                  placeholder="https://"
                  {...field}
                  onChange={(e) => {
                    form.setValue("link", e.target.value);
                    form.clearErrors("link");
                  }}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <UploadMultiple
          value={form.getValues("lampiran")?.map((v) => ({
            ext: v.ext,
            filename: v.name,
            id: v.url,
            url: v.url,
          }))}
          defaultLength={countLampiran || 0}
          placeholder="Lampiran"
          onChange={(val) => {
            form.setValue(
              "lampiran",
              val.map((v) => ({
                name: v.filename,
                url: v.url,
                ext: v.ext,
              }))
            );
          }}
        />
      </form>
    </Form>
  );
}

export default FormAttachment;
