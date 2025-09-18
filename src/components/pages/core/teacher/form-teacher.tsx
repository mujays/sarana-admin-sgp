/* eslint-disable react-hooks/exhaustive-deps */
"use client";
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
import { InputPassword } from "@/components/shared/input-password";
import BodyContent from "@/components/shared/layout/body-content";
import { Skeleton } from "@/components/shared/skeleton";
import { Textarea } from "@/components/shared/textarea";
import errorResponse from "@/lib/error";
import { cn } from "@/lib/utils";
import { teacherSchema } from "@/schema/teacher.schema";
import UserService from "@/services/user/user.service";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { LuRefreshCw } from "react-icons/lu";
import { toast } from "sonner";
import { z } from "zod";

function FormTeacher() {
  const router = useRouter();
  const { teacherId } = useParams();
  const queryClient = useQueryClient();

  const {
    data: user,
    isLoading: isLoadingUser,
    isError: isErrorUser,
    isFetching: isFetchingUser,
    refetch: refetchUser,
  } = useQuery({
    queryKey: ["teacher", teacherId],
    enabled: Boolean(teacherId),
    queryFn: async () => {
      return await UserService.getOneTeacher(parseInt(teacherId as string));
    },
  });

  const form = useForm<z.infer<typeof teacherSchema>>({
    resolver: zodResolver(teacherSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      address: "",
      phone: "+62",
    },
  });

  useEffect(() => {
    if (teacherId && user) {
      form.setValue("name", user.data.name);
      form.setValue("email", user.data.email);
      form.setValue("phone", user.data.phone);
      form.setValue("address", user.data.address);
    }
  }, [user]);

  async function onSubmit(values: z.infer<typeof teacherSchema>) {
    try {
      if (!teacherId) {
        const response = await UserService.createTeacher({
          ...values,
          status: "aktif",
        });
        if (response.success) {
          toast.success("Fasilitator Berhasil Ditambahkan");
          form.reset();
          router.push("/program/teachers");
        }
        await queryClient.invalidateQueries({
          queryKey: ["teacher", teacherId],
        });
        await queryClient.invalidateQueries({ queryKey: ["teachers"] });
      } else {
        const response = await UserService.updateTeacher(
          parseInt(teacherId as string),
          values
        );
        if (response.success) {
          toast.success("Fasilitator Berhasil Diupdate");
          form.reset();
          router.push("/program/teachers");
        }
        await queryClient.invalidateQueries({
          queryKey: ["teacher", teacherId],
        });
        await queryClient.invalidateQueries({ queryKey: ["teachers"] });
      }
    } catch (error: any) {
      errorResponse(error);
    }
  }

  const renderForm = () => (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="bg-background p-5 rounded-lg border flex flex-col items-center gap-3"
      >
        <div className="grid gap-3 grid-cols-1 lg:grid-cols-2 w-full">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nama</FormLabel>
                <FormControl>
                  <Input autoComplete="off" placeholder="Nama" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input placeholder="example@gmail.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nomor Telepon</FormLabel>
                <FormControl>
                  <Input
                    placeholder="+62"
                    {...field}
                    onChange={(e) => {
                      const inputValue = e.target.value;
                      if (!inputValue.startsWith("+62")) {
                        form.setValue("phone", "+62");
                      } else {
                        form.setValue("phone", inputValue);
                      }

                      form.clearErrors("phone");
                    }}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <InputPassword placeholder="Password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="address"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Alamat</FormLabel>
                <FormControl>
                  <Textarea placeholder="Tulis alamat..." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div className={cn("py-4")}>
          <Button disabled={form.formState.isSubmitting} type="submit">
            {form.formState.isSubmitting
              ? "Loading"
              : teacherId
              ? "Simpan Fasilitator"
              : "Tambah Fasilitator"}
          </Button>
        </div>
      </form>
    </Form>
  );

  return (
    <BodyContent title={teacherId ? "Edit Fasilitator" : "Tambah Fasilitator"}>
      {!teacherId ? (
        renderForm()
      ) : isLoadingUser ? (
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
      ) : isErrorUser && !isFetchingUser ? (
        <div className="w-full flex justify-center">
          <div className="flex flex-col items-center gap-2">
            <p>Terjadi kesalahan</p>
            <Button
              size="sm"
              onClick={() => {
                refetchUser();
              }}
            >
              <LuRefreshCw size={24} />
            </Button>
          </div>
        </div>
      ) : !user?.data ? (
        <div className="flex justify-center">
          <div className="text-center space-y-2">
            <p>Fasilitator Tidak Ditemukan</p>
          </div>
        </div>
      ) : (
        renderForm()
      )}
    </BodyContent>
  );
}

export default FormTeacher;
