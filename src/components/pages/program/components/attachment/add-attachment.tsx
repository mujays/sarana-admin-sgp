import { Button } from "@/components/shared/button";
import ModalAsync from "@/components/shared/modal-async";
import errorResponse from "@/lib/error";
import { attachmentSchema } from "@/schema/attachment.scema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { useParams, useSearchParams } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import FormAttachment from "./form-attachment";

function AddAttachment() {
  const queryClient = useQueryClient();
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";
  const { moduleId } = useParams();

  const form = useForm<z.infer<typeof attachmentSchema>>({
    resolver: zodResolver(attachmentSchema),
    defaultValues: {
      title: "",
      deskripsi: "",
      deadline: null,
      link: "",
      status: "",
      for: "",
      lampiran: [],
    },
  });

  async function onSubmit(values: z.infer<typeof attachmentSchema>) {
    try {
      console.log(values);

      //   if (res.success) {
      //     toast.success("Modul berhasil ditambahkan!");
      //     form.reset();
      //   }
      queryClient.invalidateQueries({ queryKey: ["attachments", +moduleId, page] });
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
            throw new Error("form not valid");
          }
          await form.handleSubmit(onSubmit)();
        }}
        title="Tambah Tugas"
        trigger={
          <Button variant="outline" size="sm">
            Tambah Tugas
          </Button>
        }
        onClose={() => {
          form.reset();
        }}
      >
        <FormAttachment />
      </ModalAsync>
    </FormProvider>
  );
}

export default AddAttachment;
