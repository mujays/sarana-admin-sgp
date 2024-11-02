"use client";
import { Button } from "@/components/shared/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/shared/form";
import errorResponse from "@/lib/error";
import { addOnsSchema } from "@/schema/add-ons.schema";
import AddOnsService from "@/services/addons/addons.service";
import { AddOnsType } from "@/services/addons/type.";
import ModuleService from "@/services/module/module.service";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Input, Select, Tag } from "antd";
import { Loader2Icon } from "lucide-react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

type Props = {
  addOns?: AddOnsType;
};

function FormAddOns({ addOns }: Props) {
  const queryClient = useQueryClient();
  const form = useForm<z.infer<typeof addOnsSchema>>({
    resolver: zodResolver(addOnsSchema),
    defaultValues: {
      nama: addOns?.nama || "",
      harga: addOns?.harga || 0,
      status: addOns?.status || "",
      module: addOns?.module?.map((m) => m.id) || [],
    },
  });
  const router = useRouter();
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";
  const { moduleId, programId, addOnsId } = useParams();

  const { data: module } = useQuery({
    queryKey: ["modules", programId],
    queryFn: async () => {
      return await ModuleService.getAll({
        page: +page,
        page_size: 10,
        program: +programId,
        addons: false,
        with: "addons",
      });
    },
    select(data) {
      return data.data.map((mod) => ({
        label: mod.nama,
        value: mod.id,
        addOns: mod.addons,
      }));
    },
  });

  async function onSubmit(values: z.infer<typeof addOnsSchema>) {
    try {
      if (!addOnsId) {
        const res = await AddOnsService.add({
          nama: values.nama,
          harga: values.harga.toString(),
          module: values.module.map((m) => +m),
          program_id: +programId,
        });
        if (res.success) {
          toast.success("Add Ons berhasil ditambahkan!");
          router.push(`/program/list/${programId}/add-ons`);
          form.reset();
        }
        queryClient.invalidateQueries({ queryKey: ["add-ons", +programId, page] });
      } else {
        const res = await AddOnsService.update(+addOnsId, {
          nama: values.nama,
          harga: values.harga.toString(),
          module: values.module.map((m) => +m),
          program_id: +programId,
        });

        if (res.success) {
          toast.success("Add Ons berhasil diubah!");
          form.reset();
        }
        router.push(`/program/list/${programId}/add-ons`);
        queryClient.invalidateQueries({ queryKey: ["add-ons", +programId, page] });
        queryClient.invalidateQueries({ queryKey: ["addOnsDetail", addOnsId] });
      }
    } catch (error: any) {
      errorResponse(error);
      throw new Error("Terjadi kesalahan");
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-3">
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
          name="harga"
          render={({ field }) => (
            <FormItem className="w-full">
              <FormLabel>Harga</FormLabel>
              <FormControl>
                <Input
                  autoComplete="off"
                  placeholder="Rp."
                  {...field}
                  value={field.value?.toString() || ""}
                  onChange={(e) => {
                    const inputValue = e.target.value;
                    if (inputValue === "") {
                      form.setValue("harga", 0);
                      return;
                    }
                    if (inputValue.startsWith("0")) {
                      form.setValue("harga", +inputValue);
                      return;
                    }
                    if (/^[0-9]*$/.test(inputValue) && !inputValue.startsWith("0")) {
                      form.setValue("harga", +inputValue);
                      form.clearErrors("harga");
                    }
                  }}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="status"
          render={({ field }) => (
            <FormItem className="w-full">
              <FormLabel>Status</FormLabel>
              <FormControl>
                <Select
                  className="w-full"
                  placeholder="Pilih Status"
                  value={form.watch("status")}
                  options={[
                    { label: "Draft", value: "Draft" },
                    { label: "Aktif", value: "Aktif" },
                    { label: "Inactive", value: "Inactive" },
                  ]}
                  showSearch
                  optionFilterProp="label"
                  onChange={(val) => {
                    form.setValue("status", val);
                    form.clearErrors("status");
                  }}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="module"
          render={({ field }) => (
            <FormItem className="w-full">
              <FormLabel>Modul</FormLabel>
              <FormControl>
                <Select
                  mode="multiple"
                  className="w-full"
                  options={module}
                  placeholder="Pilih Modul"
                  showSearch
                  optionRender={(opt) => {
                    return (
                      <div>
                        {opt.label} {opt?.data?.addOns?.nama ? <Tag color="green">{opt.data.addOns?.nama}</Tag> : null}
                      </div>
                    );
                  }}
                  value={form.watch("module")}
                  optionFilterProp="label"
                  onChange={(val) => {
                    form.setValue("module", val);
                    form.clearErrors("module");
                  }}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex justify-end">
          <Button disabled={form.formState.isSubmitting} variant="default" size="sm" type="submit">
            {form.formState.isSubmitting ? <Loader2Icon className="animate-spin" /> : "Simpan Add Ons"}
          </Button>
        </div>
      </form>
    </Form>
  );
}

export default FormAddOns;
