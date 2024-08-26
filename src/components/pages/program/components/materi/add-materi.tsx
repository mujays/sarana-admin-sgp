"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSearchParams } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import { materiSchema } from "@/schema/materi.schema";
import FormMateri from "./form-materi";
import BodyContent from "@/components/shared/layout/body-content";

function AddMateri() {
  const searchParams = useSearchParams();

  const form = useForm<z.infer<typeof materiSchema>>({
    resolver: zodResolver(materiSchema),
    defaultValues: {
      nama: "",
      isi: "",
      url: "",
      waktu: "00:00:00",
      ext: "",
    },
  });

  return (
    <BodyContent title="Tambah Materi">
      <FormProvider {...form}>
        <FormMateri />
      </FormProvider>
    </BodyContent>
  );
}

export default AddMateri;
