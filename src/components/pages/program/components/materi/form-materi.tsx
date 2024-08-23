import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/shared/form";
import { Input } from "@/components/shared/input";
import { Textarea } from "@/components/shared/textarea";
import { materiSchema } from "@/schema/materi.schema";
import { useFormContext } from "react-hook-form";
import { z } from "zod";
import ShowingMedia from "./showing-media";
import { useState } from "react";
import ProcessingUploadMedia from "./processing-upload-media";
import { DockIcon, TrashIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import dynamic from "next/dynamic";
import { InputTimestamp } from "@/components/shared/input-timestamp";
const ReactPlayer = dynamic(() => import("react-player"), { ssr: false });

type Props = {
  isEdit?: boolean;
};

function FormMateri({ isEdit }: Props) {
  const form = useFormContext<z.infer<typeof materiSchema>>();
  const [processingFile, setProcessingFile] = useState<File | null>(null);
  console.log(form.getValues());
  return (
    <Form {...form}>
      <form className="flex flex-col gap-3">
        <FormField
          control={form.control}
          name="nama"
          render={({ field }) => (
            <FormItem className="w-full">
              <FormLabel>Judul</FormLabel>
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
          name="isi"
          render={({ field }) => (
            <FormItem className="w-full">
              <FormLabel>Deskripsi</FormLabel>
              <FormControl>
                <Textarea
                  className="resize-none"
                  placeholder="Tulis deskripsi..."
                  {...field}
                  onChange={(e) => {
                    form.setValue("isi", e.target.value);
                    form.clearErrors("isi");
                  }}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="waktu"
          render={() => (
            <FormItem className="flex-1">
              <FormLabel>Estimasi Waktu Pembelajaran</FormLabel>
              <FormControl>
                <InputTimestamp
                  value={form.watch("waktu")}
                  onChange={(value: any) => {
                    form.setValue("waktu", value);
                    form.clearErrors("waktu");
                  }}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        {form.formState.errors.url?.message && <span className="text-red-500">{form.formState.errors.url?.message}</span>}
        {form.watch("url") ? (
          <div
            className={cn("border border-red-500 cursor-pointer text-red-500 rounded-lg p-2 flex gap-2 items-center justify-center text-xs hover:bg-red-200 transition-colors")}
            onClick={() => {
              form.setValue("ext", "");
              form.setValue("url", "");
              setProcessingFile(null);
            }}
          >
            <TrashIcon className="w-4 h-4" /> Hapus
          </div>
        ) : (
          <div>
            <label
              htmlFor="mediamodule"
              className={cn(
                "border border-violet-500 cursor-pointer text-violet-500 rounded-lg p-2 flex gap-2 items-center justify-center text-xs hover:bg-violet-200 transition-colors"
              )}
            >
              <DockIcon className="w-4 h-4" /> Media
            </label>
            <input
              type="file"
              className="hidden"
              id="mediamodule"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  const isValidVideo = file.type.startsWith("video/") || file.type.startsWith("image/") || file.type.startsWith("application/pdf");
                  const validSize = file.size <= 20971520;
                  if (!validSize) {
                    toast.error("File yang diunggah melebihi 10MB.");
                    return;
                  }
                  if (!isValidVideo) {
                    toast.error("File yang diunggah tidak valid.");
                    return;
                  }
                  setProcessingFile(file);
                }
                e.target.value = "";
              }}
              accept="video/* image/"
            />
          </div>
        )}
        {form.watch("url") ? <ShowingMedia media={{ ext: form.watch("ext")!, url: form.watch("url")! }} /> : null}
        <div className="space-y-2 my-2">
          {processingFile ? (
            <ProcessingUploadMedia
              onSuccess={(val) => {
                form.setValue("ext", val.ext);
                form.setValue("url", val.url);

                setProcessingFile(null);
              }}
              file={processingFile}
            />
          ) : null}
        </div>
      </form>
    </Form>
  );
}

export default FormMateri;
