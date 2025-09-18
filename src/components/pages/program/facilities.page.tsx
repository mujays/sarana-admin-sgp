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
import useFacilities from "./hooks/useFacilities";
import { PAGE_SIZE } from "@/configs/app.config";
import { DataTable } from "@/components/shared/datatable";
import Paginate from "@/components/shared/paginate";

function FacilitesPage() {
  const { programId } = useParams();
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";

  const {
    data: facilities,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["facilities", programId],
    queryFn: async () => {
      return await ProgramService.getAllFacility({}, Number(programId));
    },
  });

  const { column } = useFacilities({
    currentPage: (((facilities?.meta.current_page as number) - 1) *
      PAGE_SIZE) as number,
  });

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", page.toString());
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <BodyContent
      title="Fasilitas Program"
      headerRight={
        <Button asChild>
          <Link href={`${pathname}/tambah`}>Tambah Fasilitas</Link>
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
          data={facilities?.data}
        />
        <div className="mt-5">
          <Paginate
            currentPage={parseInt(page)}
            handlePageChange={handlePageChange}
            totalPages={
              facilities?.data
                ? Math.ceil(
                    facilities!.meta.total / facilities!.meta!.per_page || 0
                  )
                : 0
            }
            visiblePage={3}
          />
        </div>
      </div>
    </BodyContent>
  );
}

export default FacilitesPage;
