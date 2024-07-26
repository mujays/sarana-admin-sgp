/* eslint-disable react-hooks/exhaustive-deps */
import { Button } from "@/components/shared/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/shared/form";
import { Input } from "@/components/shared/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/shared/select";
import { Skeleton } from "@/components/shared/skeleton";
import errorResponse from "@/lib/error";
import { cn } from "@/lib/utils";
import { appsScema } from "@/schema/keuangan.schema";
import TransactionService from "@/services/transaction/transaction.service";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { LuRefreshCw } from "react-icons/lu";
import { toast } from "sonner";
import { z } from "zod";

type Props = {};

function AppsForm({}: Props) {
  const queryClient = useQueryClient();
  const {
    data: apps,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["apps"],
    queryFn: async () => {
      return await TransactionService.getApps();
    },
  });

  const form = useForm<z.infer<typeof appsScema>>({
    resolver: zodResolver(appsScema),
    defaultValues: {
      fee_per_transaction: "",
      fee_per_withdrawal: "",
      type: "",
    },
  });

  useEffect(() => {
    if (apps) {
      form.setValue("fee_per_transaction", apps.data.fee_per_transaction.toString() || "");
      form.setValue("fee_per_withdrawal", apps.data.fee_per_withdrawal.toString() || "");
      form.setValue("type", apps.data.type || "");
    }
  }, [apps]);

  async function onSubmit(values: z.infer<typeof appsScema>) {
    try {
      const response = await TransactionService.updateApps({
        fee_per_transaction: values.fee_per_transaction,
        fee_per_withdrawal: values.fee_per_withdrawal,
        type: values.type,
      });
      if (response.success) {
        toast.success("Berhasil Diupdate");
      }
      await queryClient.invalidateQueries({ queryKey: ["apps"] });
    } catch (error: any) {
      errorResponse(error);
    }
  }

  const renderFormApps = () => (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <div className="flex flex-col md:flex-row gap-3">
          <FormField
            control={form.control}
            name="fee_per_withdrawal"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel>Fee Withdrawl</FormLabel>
                <FormControl>
                  <Input
                    autoComplete="off"
                    className="w-full"
                    placeholder="Rp."
                    {...field}
                    onChange={(e) => {
                      const inputValue = e.target.value;
                      if (inputValue === "") {
                        form.setValue("fee_per_withdrawal", "0");
                        return;
                      }
                      if (inputValue.startsWith("0")) {
                        form.setValue("fee_per_withdrawal", inputValue);
                        return;
                      }
                      if (/^[0-9]*$/.test(inputValue) && !inputValue.startsWith("0")) {
                        form.setValue("fee_per_withdrawal", inputValue);
                        form.clearErrors("fee_per_withdrawal");
                      }
                    }}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="w-full flex gap-2">
            {form.watch("type") && (
              <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem className="w-20">
                    <FormLabel>Tipe</FormLabel>
                    <Select
                      onValueChange={(val) => {
                        form.setValue("type", val);
                        form.clearErrors("type");
                      }}
                      value={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select Tipe" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value={"Nominal"}>Rp</SelectItem>
                        <SelectItem value={"Persentase"}>%</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            <FormField
              control={form.control}
              name="fee_per_transaction"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>Fee Transaksi</FormLabel>
                  <FormControl>
                    <Input
                      autoComplete="off"
                      className="w-full"
                      placeholder="Rp."
                      {...field}
                      onChange={(e) => {
                        const inputValue = e.target.value;
                        if (inputValue === "") {
                          form.setValue("fee_per_withdrawal", "");
                          return;
                        }
                        if (inputValue.startsWith("0")) {
                          form.setValue("fee_per_withdrawal", inputValue);
                          return;
                        }
                        if (/^[0-9]*$/.test(inputValue) && !inputValue.startsWith("0")) {
                          form.setValue("fee_per_withdrawal", inputValue);
                          form.clearErrors("fee_per_withdrawal");
                        }
                      }}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>
        <div className={cn("py-4")}>
          <Button disabled={form.formState.isSubmitting} type="submit">
            {form.formState.isSubmitting ? "Loading" : "Simpan"}
          </Button>
        </div>
      </form>
    </Form>
  );

  return isLoading ? (
    <div className="space-y-3">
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
  ) : !apps?.data ? (
    <div className="flex justify-center">
      <div className="text-center space-y-2">
        <p>Apps Tidak Ditemukan</p>
      </div>
    </div>
  ) : (
    renderFormApps()
  );
}

export default AppsForm;
