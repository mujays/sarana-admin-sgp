"use client";
import { DataTable } from "@/components/shared/datatable";
import Paginate from "@/components/shared/paginate";
import { useParams, usePathname, useRouter, useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import ProgramService from "@/services/program/program.service";
import "moment/locale/id";
import BodyContent from "@/components/shared/layout/body-content";
import useAbsence from "./hooks/useAbsence";

function AbsencePage() {
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";
  const pathname = usePathname();
  const { push } = useRouter();
  const { programId } = useParams();

  const {
    data: absence,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["absences", page, programId],
    queryFn: async () => {
      return await ProgramService.getAbsence({
        page: parseInt(page),
        page_size: 10,
        with: "member,module",
        program: +programId,
      });
    },
  });
  const { tableHeader } = useAbsence({ currentPage: (((absence?.meta.current_page as number) - 1) * 10) as number });

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", page.toString());
    push(`${pathname}?${params.toString()}`);
  };

  return (
    <BodyContent title="Absen">
      <div className="pt-5">
        <DataTable refetch={refetch} isLoading={isLoading} isFetching={isFetching} isError={isError} columns={tableHeader} data={absence?.data} />
        <div className="mt-5">
          <Paginate
            currentPage={parseInt(page)}
            handlePageChange={handlePageChange}
            totalPages={absence?.data ? Math.ceil(absence!.meta.total / absence!.meta!.per_page || 0) : 0}
            visiblePage={3}
          />
        </div>
      </div>
    </BodyContent>
  );
}

export default AbsencePage;
