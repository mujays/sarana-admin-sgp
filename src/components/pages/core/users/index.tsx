"use client";
import { Button } from "@/components/shared/button";
import { DataTable } from "@/components/shared/datatable";
import BodyContent from "@/components/shared/layout/body-content";
import useUsers from "./hooks/useUsers";
import Paginate from "@/components/shared/paginate";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { PAGE_SIZE } from "@/configs/app.config";
import useAuth from "@/hooks/useAuth";
import UserService from "@/services/user/user.service";

function UsersPage() {
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";
  const pathname = usePathname();
  const { push } = useRouter();
  const auth = useAuth();

  const {
    data: users,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["users", page],
    queryFn: async () => {
      return await UserService.getAll({
        page: parseInt(page),
        page_size: PAGE_SIZE,
        with: "roles",
      });
    },
  });
  const { userHeader } = useUsers({
    currentPage: (((users?.meta.current_page as number) - 1) *
      PAGE_SIZE) as number,
  });

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", page.toString());
    push(`${pathname}?${params.toString()}`);
  };

  return (
    <BodyContent
      title="User Manajemen"
      headerRight={
        <Button asChild>
          <Link href={`${pathname}/add-user`}>Tambah User</Link>
        </Button>
      }
    >
      <div className="pt-5">
        <DataTable
          refetch={refetch}
          isLoading={isLoading}
          isFetching={isFetching}
          isError={isError}
          columns={userHeader}
          data={
            !auth.user
              ? users?.data
              : users?.data.filter((user) => user.id !== auth.user?.id)
          }
        />
        <div className="mt-5">
          <Paginate
            currentPage={parseInt(page)}
            handlePageChange={handlePageChange}
            totalPages={
              users?.data
                ? Math.ceil(users!.meta.total / users!.meta!.per_page || 0)
                : 0
            }
            visiblePage={3}
          />
        </div>
      </div>
    </BodyContent>
  );
}

export default UsersPage;
