/* eslint-disable react-hooks/exhaustive-deps */
import { Button } from "@/components/shared/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/shared/form";
import { Input } from "@/components/shared/input";
import { Skeleton } from "@/components/shared/skeleton";
import { Textarea } from "@/components/shared/textarea";
import { useDebounce } from "@/hooks/useDebounce";
import errorResponse from "@/lib/error";
import { cn } from "@/lib/utils";
import { clientSchema } from "@/schema/keuangan.schema";
import TransactionService from "@/services/transaction/transaction.service";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { LuRefreshCw } from "react-icons/lu";
import { toast } from "sonner";
import { z } from "zod";

type Props = {};

function ClientForm({}: Props) {
  const queryClient = useQueryClient();

  const form = useForm<z.infer<typeof clientSchema>>({
    resolver: zodResolver(clientSchema),
    defaultValues: {
      pic: "",
      alamat: "",
      bank: "",
      norek: "",
      no_telp_pic: "+62",
    },
  });

  const bankValue = form.watch("bank");
  const debounceBank = useDebounce(bankValue, 500);

  const {
    data: client,
    isLoading: isLoadingClient,
    isError: isErrorClient,
    isFetching: isFetchingClient,
    refetch: refetchClient,
  } = useQuery({
    queryKey: ["clientProfile"],
    queryFn: async () => {
      return await TransactionService.getProfile();
    },
  });

  const { data: bank } = useQuery({
    queryKey: ["BANK", debounceBank],
    queryFn: async () => {
      const response = await axios.get(
        "https://dev.internal.apps.saranatechnology.com/api/v1/bank",
        {
          params: {
            search: debounceBank,
          },
        }
      );
      return response.data.data;
    },
  });

  useEffect(() => {
    if (client) {
      form.setValue("pic", client.data.pic || "");
      form.setValue("alamat", client.data.alamat || "");
      form.setValue("bank", client.data.bank || "");
      form.setValue("norek", client.data.norek || "");
      form.setValue("no_telp_pic", client.data.no_telp_pic || "");
    }
  }, [client]);

  async function onSubmit(values: z.infer<typeof clientSchema>) {
    try {
      const response = await TransactionService.updateProfile({
        pic: values.pic,
        alamat: values.alamat,
        bank: values.bank,
        no_telp_pic: values.no_telp_pic,
        norek: values.norek,
        xendit_bank_code: bank[0]?.channel || null,
      });
      if (response.success) {
        toast.success("Berhasil Diupdate");
      }
      await queryClient.invalidateQueries({ queryKey: ["clientProfile"] });
    } catch (error: any) {
      errorResponse(error);
    }
  }

  const renderFormClient = () => (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <div className="flex flex-col md:flex-row gap-3">
          <FormField
            control={form.control}
            name="pic"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel>Nama Penanggung Jawab</FormLabel>
                <FormControl>
                  <Input
                    autoComplete="off"
                    className="w-full"
                    placeholder="Nama"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="no_telp_pic"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel>Nomor Telepon</FormLabel>
                <FormControl>
                  <Input
                    placeholder="+62"
                    className="w-full"
                    {...field}
                    onChange={(e) => {
                      const inputValue = e.target.value;
                      if (!inputValue.startsWith("+62")) {
                        form.setValue("no_telp_pic", "+62");
                      } else {
                        form.setValue("no_telp_pic", inputValue);
                      }

                      form.clearErrors("no_telp_pic");
                    }}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="alamat"
          render={({ field }) => (
            <FormItem className="w-full my-3">
              <FormLabel>Alamat</FormLabel>
              <FormControl>
                <Textarea
                  autoComplete="off"
                  className="resize-none"
                  placeholder="Tulis alamat..."
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex flex-col md:flex-row gap-3">
          <FormField
            control={form.control}
            name="norek"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel>Nomor Rekening</FormLabel>
                <FormControl>
                  <Input
                    autoComplete="off"
                    className="w-full"
                    placeholder="Nomor Rekening"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="bank"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel>Nama Bank</FormLabel>
                <FormControl>
                  <Input
                    placeholder="BNI, BCA, dll."
                    className="w-full"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div className={cn("py-4")}>
          <Button disabled={form.formState.isSubmitting} type="submit">
            {form.formState.isSubmitting ? "Loading" : "Simpan"}
          </Button>
        </div>
      </form>
    </Form>
  );

  return isLoadingClient ? (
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
  ) : isErrorClient && !isFetchingClient ? (
    <div className="w-full flex justify-center">
      <div className="flex flex-col items-center gap-2">
        <p>Terjadi kesalahan</p>
        <Button
          size="sm"
          onClick={() => {
            refetchClient();
          }}
        >
          <LuRefreshCw size={24} />
        </Button>
      </div>
    </div>
  ) : !client?.data ? (
    <div className="flex justify-center">
      <div className="text-center space-y-2">
        <p>Client Tidak Ditemukan</p>
      </div>
    </div>
  ) : (
    renderFormClient()
  );
}

export default ClientForm;
