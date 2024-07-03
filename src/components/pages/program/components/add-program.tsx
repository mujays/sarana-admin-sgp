import { Button } from "@/components/shared/button";
import ModalAsync from "@/components/shared/modal-async";
import FormProgram from "./form-program";
import { FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { programSchema } from "@/schema/program.schema";
import { z } from "zod";
import errorResponse from "@/lib/error";
import { useQueryClient } from "@tanstack/react-query";
import moment from "moment";
import { toast } from "sonner";
import ProgramService from "@/services/program/program.service";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

type Props = {};

function AddProgram({}: Props) {
  const queryClient = useQueryClient();
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";
  const form = useForm<z.infer<typeof programSchema>>({
    resolver: zodResolver(programSchema),
    defaultValues: {
      title: "",
      deskripsi: "",
      price: 0,
      url: "",
      tipe: "",
      goal: [],
      start_pendaftaran: null,
      end_pendaftaran: null,
      start_program: null,
      end_program: null,
      capacity: null,
      status: null,
    },
  });
  async function onSubmit(values: z.infer<typeof programSchema>) {
    try {
      const res = await ProgramService.add({
        title: values.title,
        tipe: values.tipe,
        ...(values.capacity && { capacity: values.capacity }),
        deskripsi: values.deskripsi,
        url: values.url,
        harga: values.price || 0,
        start_program: moment(values.start_program).format("YYYY-MM-DD"),
        end_program: moment(values.end_program).format("YYYY-MM-DD"),
        start_pendaftaran: moment(values.start_pendaftaran).format("YYYY-MM-DD"),
        end_pendaftaran: moment(values.end_pendaftaran).format("YYYY-MM-DD"),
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
        form.reset();
      }
      queryClient.invalidateQueries({ queryKey: ["programs", page] });
    } catch (error: any) {
      errorResponse(error);
      throw new Error("Terjadi kesalahan");
    }
  }

  return (
    <Suspense>
      <FormProvider {...form}>
        <ModalAsync
          onConfirm={async () => {
            await form.trigger();
            if (!form.formState.isValid) {
              throw new Error("form not valid");
            }
            await form.handleSubmit(onSubmit)();
          }}
          title="Tambah Program"
          trigger={<Button>Tambah Program</Button>}
          onClose={() => {
            form.reset();
          }}
        >
          <FormProgram />
        </ModalAsync>
      </FormProvider>
    </Suspense>
  );
}

export default AddProgram;
