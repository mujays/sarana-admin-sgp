import { Button } from "@/components/shared/button";
import ModalAsync from "@/components/shared/modal-async";
import errorResponse from "@/lib/error";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { useParams, useSearchParams } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import { materiSchema } from "@/schema/materi.schema";
import FormMateri from "./form-materi";
import { toast } from "sonner";
import ModuleService from "@/services/module/module.service";

function AddMateri() {
  const queryClient = useQueryClient();
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";
  const { moduleId } = useParams();

  const form = useForm<z.infer<typeof materiSchema>>({
    resolver: zodResolver(materiSchema),
    defaultValues: {
      nama: "",
      isi: "",
      url: "",
      waktu: "00:00",
      ext: "",
    },
  });

  async function onSubmit(values: z.infer<typeof materiSchema>) {
    try {
      console.log(values);
      const res = await ModuleService.addMateri({
        nama: values.nama,
        isi: values.isi,
        module_id: +moduleId,
        ext: values.ext,
        url: values.url,
        waktu: values.waktu,
      });
      if (res.success) {
        toast.success("Materi berhasil ditambahkan!");
        form.reset();
      }
      queryClient.invalidateQueries({ queryKey: ["materies", +moduleId, page] });
    } catch (error: any) {
      errorResponse(error);
      throw new Error("Terjadi kesalahan");
    }
  }

  return (
    <FormProvider {...form}>
      <ModalAsync
        onConfirm={async () => {
          await form.trigger();
          if (!form.formState.isValid) {
            throw new Error("form tidak valid");
          }
          await form.handleSubmit(onSubmit)();
        }}
        title="Tambah Materi"
        trigger={
          <Button variant="outline" size="sm">
            Tambah Materi
          </Button>
        }
        onClose={() => {
          form.reset();
        }}
      >
        <FormMateri />
      </ModalAsync>
    </FormProvider>
  );
}

export default AddMateri;
