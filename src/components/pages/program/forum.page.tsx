"use client";

import { Button } from "@/components/shared/button";
import BodyContent from "@/components/shared/layout/body-content";
import ProgramService from "@/services/program/program.service";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import useForum from "./hooks/useForum";
import { PAGE_SIZE } from "@/configs/app.config";
import { DataTable } from "@/components/shared/datatable";
import Paginate from "@/components/shared/paginate";

function ForumPage() {
  const { programId } = useParams();
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";

  const {
    data: forums,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["forums", programId],
    queryFn: async () => {
      return await ProgramService.getAllForums({}, Number(programId));
    },
  });

  const { column } = useForum({
    currentPage: (((forums?.meta.current_page as number) - 1) *
      PAGE_SIZE) as number,
  });

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", page.toString());
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <BodyContent
      title="Forum Program"
      headerRight={
        <Button asChild>
          <Link href={`${pathname}/tambah`}>Tambah Forum</Link>
        </Button>
      }
    >
      <div className="pt-5">
        <DataTable
          refetch={refetch}
          isLoading={isLoading}
          isFetching={isFetching}
          isError={isError}
          columns={column}
          data={forums?.data}
        />
        <div className="mt-5">
          <Paginate
            currentPage={parseInt(page)}
            handlePageChange={handlePageChange}
            totalPages={
              forums?.data
                ? Math.ceil(forums!.meta.total / forums!.meta!.per_page || 0)
                : 0
            }
            visiblePage={3}
          />
        </div>
      </div>
    </BodyContent>
  );
}

export default ForumPage;
