"use client";

import { Button } from "@/components/shared/button";
import { DataTable } from "@/components/shared/datatable";
import BodyContent from "@/components/shared/layout/body-content";
import LoadingTable from "@/components/shared/loading-table";
import { LuRefreshCw } from "react-icons/lu";
import Paginate from "@/components/shared/paginate";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import useRoles from "./hooks/useRoles";
import { PAGE_SIZE } from "@/configs/app.config";
import { useQuery } from "@tanstack/react-query";
import RoleService from "@/services/role/role.service";

function RolesPage() {
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";
  const pathname = usePathname();
  const { push } = useRouter();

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
        page: parseInt(page),
        page_size: PAGE_SIZE,
      });
    },
  });

  const { roleHeader } = useRoles({
    currentPage: (((roles?.meta.current_page as number) - 1) *
      PAGE_SIZE) as number,
  });

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", page.toString());
    push(`${pathname}?${params.toString()}`);
  };

  return (
    <BodyContent
      title="Roles"
      headerRight={
        <Button asChild>
          <Link href={`${pathname}/add-role`}>Tambah Role</Link>
        </Button>
      }
    >
      <div className="pt-5">
        {isLoading ? (
          <LoadingTable />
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
              <p>Tidak ada Data</p>
            </div>
          </div>
        ) : (
          <>
            <DataTable
              refetch={refetch}
              isError={isError}
              isFetching={isFetching}
              isLoading={isLoading}
              columns={roleHeader}
              data={roles?.data}
            />
            {roles?.data && (
              <div className="mt-5">
                <Paginate
                  currentPage={parseInt(page)}
                  handlePageChange={handlePageChange}
                  totalPages={Math.ceil(
                    roles!.meta.total / roles!.meta!.per_page || 0
                  )}
                  visiblePage={3}
                />
              </div>
            )}
          </>
        )}
      </div>
    </BodyContent>
  );
}

export default RolesPage;
