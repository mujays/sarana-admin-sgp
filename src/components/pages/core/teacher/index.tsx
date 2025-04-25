"use client";
import { Button } from "@/components/shared/button";
import { DataTable } from "@/components/shared/datatable";
import BodyContent from "@/components/shared/layout/body-content";
import Paginate from "@/components/shared/paginate";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { PAGE_SIZE } from "@/configs/app.config";
import UserService from "@/services/user/user.service";
import useTeacher from "./hooks/useTeacher";
import { InputSearch } from "@/components/shared/input-search";
import { useDebounce } from "@/hooks/useDebounce";
import { ChangeEvent, useState } from "react";

function TeachersPage() {
  const [search, setSearch] = useState<string>("");
  const debouncedSearch = useDebounce<string>(search, 300);
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";
  const pathname = usePathname();
  const { push } = useRouter();

  const {
    data: users,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["teachers", page, debouncedSearch],
    queryFn: async () => {
      return await UserService.getAllTeacher({
        page: parseInt(page),
        page_size: PAGE_SIZE,
        with: "roles",
        ...(debouncedSearch && { search: debouncedSearch }),
      });
    },
  });
  const { userHeader } = useTeacher({
    currentPage: (((users?.meta.current_page as number) - 1) *
      PAGE_SIZE) as number,
  });

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", page.toString());
    push(`${pathname}?${params.toString()}`);
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value);
    const params = new URLSearchParams(searchParams);
    params.delete("page");
    push(`${pathname}?${params.toString()}`);
  };

  return (
    <BodyContent
      title="Fasilitator"
      headerRight={
        <Button asChild>
          <Link href={`${pathname}/add-teacher`}>Tambah Fasilitator</Link>
        </Button>
      }
    >
      <div className="flex w-full justify-end">
        <InputSearch
          value={search}
          onChange={handleChange}
          placeholder="Search"
          className="w-full md:w-52"
        />
      </div>
      <div className="pt-5">
        <DataTable
          refetch={refetch}
          isLoading={isLoading}
          isFetching={isFetching}
          isError={isError}
          columns={userHeader}
          data={users?.data}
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

export default TeachersPage;
