/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import { Avatar, AvatarImage } from "@/components/shared/avatar";
import AvatarChange from "@/components/shared/avatar-change";
import { Button } from "@/components/shared/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/shared/form";
import { Input } from "@/components/shared/input";
import { InputPassword } from "@/components/shared/input-password";
import BodyContent from "@/components/shared/layout/body-content";
import Paginate from "@/components/shared/paginate";
import { Skeleton } from "@/components/shared/skeleton";
import { Switch } from "@/components/shared/switch";
import { AVATAR_LISTS, PAGE_SIZE } from "@/configs/app.config";
import errorResponse from "@/lib/error";
import { cn } from "@/lib/utils";
import { userSchema } from "@/schema/user.schema";
import RoleService from "@/services/role/role.service";
import UserService from "@/services/user/user.service";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { LuRefreshCw } from "react-icons/lu";
import { toast } from "sonner";
import { z } from "zod";

function FormUser() {
  const [page, setCurrentPage] = useState(1);
  const router = useRouter();
  const { userId } = useParams();

  const {
    data: roles,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["roles", page],
    queryFn: async () => {
      return await RoleService.getAll({
        page,
        page_size: PAGE_SIZE,
      });
    },
  });

  const {
    data: user,
    isLoading: isLoadingUser,
    isError: isErrorUser,
    isFetching: isFetchingUser,
    refetch: refetchUser,
  } = useQuery({
    queryKey: ["user", userId],
    enabled: Boolean(userId),
    queryFn: async () => {
      return await UserService.getOne(parseInt(userId as string), {
        with: "roles",
        only: "roles.id",
      });
    },
  });

  const form = useForm<z.infer<typeof userSchema>>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      avatar: "",
      roles: [],
    },
  });

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  useEffect(() => {
    if (userId && user) {
      form.setValue("name", user.data.name);
      form.setValue("email", user.data.email);
      form.setValue("avatar", user.data?.avatar || "");
      form.setValue("roles", user.data.roles as number[]);
    }
  }, [user]);

  async function onSubmit(values: z.infer<typeof userSchema>) {
    try {
      if (!userId) {
        const response = await UserService.create(values);
        if (response.success) {
          toast.success("User Berhasil Ditambahkan");
          form.reset();
          router.push("/core/users");
        }
      } else {
        const response = await UserService.update(parseInt(userId as string), values);
        if (response.success) {
          toast.success("User Berhasil Diupdate");
          form.reset();
          router.push("/core/users");
        }
      }
    } catch (error: any) {
      errorResponse(error);
    }
  }

  const renderForm = () => (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="bg-background p-5 rounded-lg border flex flex-col items-center gap-3">
        <AvatarChange
          onChange={(val) => {
            form.setValue("avatar", val);
            form.clearErrors("avatar");
          }}
          onClose={() => {}}
          options={AVATAR_LISTS}
          value={form.watch("avatar")}
        >
          <div className="flex flex-col items-center gap-3">
            <Avatar className="w-20 h-20 relative">
              <AvatarImage src={form.watch("avatar") || "/images/avatar.png"} alt="avatar" />
              <label className="absolute z-10 inset-0 cursor-pointer"></label>
            </Avatar>
            <label className="text-sm text-primary font-medium cursor-pointer">Ganti Photo</label>
            {form.formState.errors.avatar && <span className="text-destructive">{form.formState.errors.avatar.message}</span>}
          </div>
        </AvatarChange>
        <div className="grid gap-3 grid-cols-1 md:grid-cols-2 xl:grid-cols-3 w-full">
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
                  <Input placeholder="Email" {...field} />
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
        </div>
        <p className="font-bold text-lg pt-4">Role</p>
        {form.formState.errors.roles && <p className="text-destructive font-bold">{form.formState.errors.roles.message}</p>}
        {isLoading ? (
          <>
            <Skeleton className="h-7 w-full" />
            <Skeleton className="h-7 w-full" />
            <Skeleton className="h-7 w-full" />
            <Skeleton className="h-7 w-full" />
          </>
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
        ) : roles?.meta.total === 0 ? (
          <div className="flex justify-center">
            <div className="text-center space-y-2">
              <p>Tidak ada Role</p>
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 lg:grid-cols-3 w-full gap-y-4 gap-x-3 lg:gap-x-10">
              {roles?.data.map((role) => (
                <div key={role.id} className="flex gap-3">
                  <FormField
                    control={form.control}
                    name="roles"
                    render={({ field }) => (
                      <FormItem className="flex items-center gap-2">
                        <FormControl>
                          <Switch
                            checked={form.watch("roles").includes(role.id)}
                            onCheckedChange={() => {
                              const currentRoles = form.watch("roles");
                              const updatedRoles = currentRoles.includes(role.id) ? currentRoles.filter((r) => r !== role.id) : [...currentRoles, role.id];
                              form.setValue("roles", updatedRoles);
                              form.clearErrors("roles");
                            }}
                          />
                        </FormControl>
                        <div className="space-y-0.5">
                          <FormLabel className="text-base">{role.nama}</FormLabel>
                        </div>
                      </FormItem>
                    )}
                  />
                </div>
              ))}
            </div>

            <div className="mt-5">
              <Paginate currentPage={page} handlePageChange={handlePageChange} totalPages={Math.ceil(roles!.meta.total / roles!.meta!.per_page || 0)} visiblePage={3} />
            </div>
          </>
        )}
        <div className={cn("py-4")}>
          <Button disabled={form.formState.isSubmitting} type="submit">
            {form.formState.isSubmitting ? "Loading" : userId ? "Simpan User" : "Tambah User"}
          </Button>
        </div>
      </form>
    </Form>
  );

  return (
    <BodyContent title={userId ? "Edit User" : "Tambah User"}>
      {!userId ? (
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
            <p>User Tidak Ditemukan</p>
          </div>
        </div>
      ) : (
        renderForm()
      )}
    </BodyContent>
  );
}

export default FormUser;
