/* eslint-disable react-hooks/exhaustive-deps */
import ModalAsync from "@/components/shared/modal-async";
import { FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { programSchema } from "@/schema/program.schema";
import { z } from "zod";
import errorResponse from "@/lib/error";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import moment from "moment";
import { toast } from "sonner";
import ProgramService from "@/services/program/program.service";
import { useSearchParams } from "next/navigation";
import { FaEdit } from "react-icons/fa";
import { useEffect } from "react";
import { Skeleton } from "@/components/shared/skeleton";
import { LuRefreshCw } from "react-icons/lu";
import { Button } from "@/components/shared/button";
import FormProgram from "./form-program";

type Props = {
  programId: number;
  isEdit: boolean;
  toggleEdit: () => void;
};

function EditProgram({ programId, isEdit, toggleEdit }: Props) {
  const queryClient = useQueryClient();
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";

  const {
    data: program,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["program", programId],
    enabled: isEdit,
    queryFn: async () => {
      return await ProgramService.getOne(programId, {
        with: "goal",
      });
    },
  });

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
      capacity: null,
      status: null,
    },
  });

  useEffect(() => {
    if (isEdit && program) {
      form.setValue("title", program.data.title);
      form.setValue("deskripsi", program.data.deskripsi);
      form.setValue("start_pendaftaran", new Date(program.data.start_pendaftaran));
      form.setValue("end_pendaftaran", new Date(program.data.end_pendaftaran));
      form.setValue("start_program", new Date(program.data.start_program));
      form.setValue("end_program", new Date(program.data.end_program));
      form.setValue("capacity", program.data.capacity);
      form.setValue("tipe", program.data.tipe);
      form.setValue("status", program.data.status);
      form.setValue("price", program.data.harga);
      form.setValue("url", program.data.url);
      form.setValue(
        "goal",
        program.data.goal.map((val) => val.name)
      );
    }
  }, [isEdit, program]);

  async function onSubmit(values: z.infer<typeof programSchema>) {
    try {
      const res = await ProgramService.update(programId, {
        title: values.title,
        tipe: values.tipe,
        ...(values.capacity && { capacity: values.capacity }),
        deskripsi: values.deskripsi,
        status: values.status || "",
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
        toast.success("Program berhasil diubah!");
        form.reset();
      }
      queryClient.invalidateQueries({ queryKey: ["program", programId] });
      queryClient.invalidateQueries({ queryKey: ["programs", page] });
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
        title="Tambah Program"
        trigger={
          <div
            onClick={() => {
              toggleEdit();
            }}
            className="bg-success cursor-pointer text-foreground p-2 rounded-lg"
          >
            <FaEdit />
          </div>
        }
        onClose={() => {
          toggleEdit();
        }}
      >
        {isLoading ? (
          <div className="space-y-3">
            <Skeleton className="h-28 w-full bg-gray-200" />
            <div className="grid grid-cols-2 gap-3">
              <Skeleton className="h-14 w-full bg-gray-200" />
              <Skeleton className="h-14 w-full bg-gray-200" />
              <Skeleton className="h-14 w-full bg-gray-200" />
              <Skeleton className="h-14 w-full bg-gray-200" />
            </div>
            <Skeleton className="h-20 w-full bg-gray-200" />
            <Skeleton className="h-20 w-full bg-gray-200" />
            <Skeleton className="h-20 w-full bg-gray-200" />
          </div>
        ) : isError && !isFetching ? (
          <div className="w-full flex justify-center">
            <div className="flex flex-col items-center gap-2">
              <p>Terjadi kesalahan</p>
              <Button
                size="sm"
                onClick={() => {
                  refetch();
                }}
              >
                <LuRefreshCw size={24} />
              </Button>
            </div>
          </div>
        ) : !program?.data ? (
          <div className="flex justify-center">
            <div className="text-center space-y-2">
              <p>Program Tidak Ditemukan</p>
            </div>
          </div>
        ) : (
          <FormProgram isEdit />
        )}
      </ModalAsync>
    </FormProvider>
  );
}

export default EditProgram;
