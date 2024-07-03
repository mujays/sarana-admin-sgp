import { Button } from "@/components/shared/button";
import ModalAsync from "@/components/shared/modal-async";
import FormModule from "./form-module";
import { useQueryClient } from "@tanstack/react-query";
import { useParams, useSearchParams } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";
import { moduleSchema } from "@/schema/module.scema";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import errorResponse from "@/lib/error";
import ModuleService from "@/services/module/module.service";
import moment from "moment";
import { SystemModule } from "@/configs/enums";
import { toast } from "sonner";

type Props = {};

function AddModule({}: Props) {
  const queryClient = useQueryClient();
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";
  const { programId } = useParams();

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
      const res = await ModuleService.add({
        nama: values.nama,
        deskripsi: values.deskripsi,
        start_date: `${moment(values.date).format("YYYY-MM-DD")} ${values.start_time}`,
        end_date: `${moment(values.date).format("YYYY-MM-DD")} ${values.end_time}`,
        program_id: +programId,
        sistem: values.sistem as SystemModule,
        link_zoom: values.link_zoom,
        alamat: values.alamat,
      });

      if (res.success) {
        toast.success("Modul berhasil ditambahkan!");
        form.reset();
      }
      queryClient.invalidateQueries({ queryKey: ["modules", +programId, page] });
      queryClient.invalidateQueries({ queryKey: ["modules", +programId] });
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
        title="Tambah Modul"
        trigger={<Button>Tambah Modul</Button>}
        onClose={() => {
          form.reset();
        }}
      >
        <FormModule />
      </ModalAsync>
    </FormProvider>
  );
}

export default AddModule;
