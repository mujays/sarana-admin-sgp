import { Button } from "@/components/shared/button";
import ModalAsync from "@/components/shared/modal-async";
import FormProgram from "./form-program";
import { FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { programSchema } from "@/schema/program.schema";
import { z } from "zod";
import errorResponse from "@/lib/error";

type Props = {};

function AddProgram({}: Props) {
  const form = useForm<z.infer<typeof programSchema>>({
    resolver: zodResolver(programSchema),
    defaultValues: {
      title: "",
      deskripsi: "",
      price: null,
      url: "",
      tipe: "",
      goal: [],
      start_pendaftaran: null,
      end_pendaftaran: null,
      start_program: null,
      end_program: null,
    },
  });

  async function onSubmit(values: z.infer<typeof programSchema>) {
    try {
      console.log(values);
    } catch (error: any) {
      errorResponse(error);
    }
  }

  return (
    <FormProvider {...form}>
      {/* <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}> */}
      <ModalAsync
        onConfirm={async () => {
          form.trigger();
          if (!form.formState.isValid) {
            throw new Error("form not valid");
          }
        }}
        title="Tambah Program"
        trigger={<Button>Tambah Program</Button>}
      >
        <FormProgram />
      </ModalAsync>
      {/* </form>
      </Form> */}
    </FormProvider>
  );
}

export default AddProgram;
