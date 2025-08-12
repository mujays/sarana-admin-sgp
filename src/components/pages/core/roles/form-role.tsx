/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import TabFilter from "@/components/shared/TabFilter";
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
import BodyContent from "@/components/shared/layout/body-content";
import Paginate from "@/components/shared/paginate";
import { Skeleton } from "@/components/shared/skeleton";
import { Switch } from "@/components/shared/switch";
import { PAGE_SIZE } from "@/configs/app.config";
import errorResponse from "@/lib/error";
import { roleSchema } from "@/schema/role.schema";
import PermissionService from "@/services/permission/permission.service";
import RoleService from "@/services/role/role.service";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { LuRefreshCw } from "react-icons/lu";
import { toast } from "sonner";
import * as z from "zod";

function FormRole() {
  const [page, setCurrentPage] = useState(1);
  const [apps, setApps] = useState("core");
  const router = useRouter();
  const { roleId } = useParams();

  const {
    data: permissions,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["permissions", page, apps],
    queryFn: async () => {
      return await PermissionService.getAll({
        page,
        page_size: PAGE_SIZE,
        apps,
      });
    },
  });

  const {
    data: role,
    isLoading: isLoadingRole,
    isError: isErrorRole,
    isFetching: isFetchingRole,
    refetch: refetchRole,
  } = useQuery({
    queryKey: ["role", roleId],
    enabled: Boolean(roleId),
    queryFn: async () => {
      return await RoleService.getOne(parseInt(roleId as string), {
        with: "permission",
        only: "permission.id",
      });
    },
  });

  const form = useForm<z.infer<typeof roleSchema>>({
    resolver: zodResolver(roleSchema),
    defaultValues: {
      nama: "",
      permissions: [],
    },
  });

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  useEffect(() => {
    if (roleId && role) {
      form.setValue("nama", role.data.nama);
      form.setValue("permissions", role.data.permission as number[]);
    }
  }, [role]);

  async function onSubmit(values: z.infer<typeof roleSchema>) {
    try {
      if (!roleId) {
        const response = await RoleService.create(values);
        if (response.success) {
          toast.success("Role Berhasil Ditambahkan");
          form.reset();
          router.push("/core/roles");
        }
      } else {
        const response = await RoleService.update(
          parseInt(roleId as string),
          values
        );
        if (response.success) {
          toast.success("Role Berhasil Diupdate");
          form.reset();
          router.push("/core/roles");
        }
      }
    } catch (error: any) {
      errorResponse(error);
    }
  }

  const renderForm = () => (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="bg-background p-5 rounded-lg border flex flex-col gap-3"
      >
        <FormField
          control={form.control}
          name="nama"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nama</FormLabel>
              <FormControl>
                <Input
                  autoComplete="off"
                  placeholder="Nama"
                  className="lg:w-[20rem]"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <p className="font-bold text-lg pt-4">Permissions</p>
        <div className="flex items-center">
          <TabFilter
            leftRound
            onClick={() => {
              setApps("core");
            }}
            isActive={apps === "core"}
          >
            Core
          </TabFilter>
          <TabFilter
            rightRound
            onClick={() => {
              setApps("program");
            }}
            isActive={apps === "program"}
          >
            Pelatihan
          </TabFilter>
        </div>
        {form.formState.errors.permissions && (
          <p className="text-destructive font-bold">
            {form.formState.errors.permissions.message}
          </p>
        )}

        {isLoading ? (
          <>
            <Skeleton className="h-7 w-full" />
            <Skeleton className="h-7 w-full" />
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
        ) : permissions?.meta.total === 0 ? (
          <div className="flex justify-center">
            <div className="text-center space-y-2">
              <p>Tidak ada Role</p>
            </div>
          </div>
        ) : (
          <>
            <div className="mt-1 grid grid-cols-2 lg:grid-cols-3 w-full gap-y-4 gap-x-3 lg:gap-x-10">
              {permissions?.data.map((perm) => (
                <div key={perm.id} className="flex gap-3">
                  <FormField
                    control={form.control}
                    name="permissions"
                    render={({ field }) => (
                      <FormItem className="flex items-center gap-2">
                        <FormControl>
                          <Switch
                            checked={form
                              .watch("permissions")
                              .includes(perm.id)}
                            onCheckedChange={() => {
                              const currentPermissions =
                                form.watch("permissions");
                              const updatedPermissions =
                                currentPermissions.includes(perm.id)
                                  ? currentPermissions.filter(
                                      (r) => r !== perm.id
                                    )
                                  : [...currentPermissions, perm.id];
                              form.setValue("permissions", updatedPermissions);
                              form.clearErrors("permissions");
                            }}
                          />
                        </FormControl>
                        <div className="space-y-0.5">
                          <FormLabel className="text-base capitalize">
                            {perm.function.split("-").join(" ")}
                          </FormLabel>
                        </div>
                      </FormItem>
                    )}
                  />
                </div>
              ))}
            </div>

            <div className="mt-5">
              <Paginate
                currentPage={page}
                handlePageChange={handlePageChange}
                totalPages={Math.ceil(
                  permissions!.meta.total / permissions!.meta!.per_page || 0
                )}
                visiblePage={3}
              />
            </div>
          </>
        )}
        <div className="py-4 flex justify-center">
          <Button disabled={form.formState.isSubmitting} type="submit">
            {form.formState.isSubmitting
              ? "Loading"
              : roleId
              ? "Simpan Role"
              : "Tambah Role"}
          </Button>
        </div>
      </form>
    </Form>
  );

  return (
    <BodyContent title={roleId ? "Edit Role" : "Tambah Role"}>
      {!roleId ? (
        renderForm()
      ) : isLoadingRole ? (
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
      ) : isErrorRole && !isFetchingRole ? (
        <div className="w-full flex justify-center">
          <div className="flex flex-col items-center gap-2">
            <p>Terjadi kesalahan</p>
            <Button
              size="sm"
              onClick={() => {
                refetchRole();
              }}
            >
              <LuRefreshCw size={24} />
            </Button>
          </div>
        </div>
      ) : !role?.data ? (
        <div className="flex justify-center">
          <div className="text-center space-y-2">
            <p>Role Tidak Ditemukan</p>
          </div>
        </div>
      ) : (
        renderForm()
      )}
    </BodyContent>
  );
}

export default FormRole;
