"use client";
import { Button } from "@/components/shared/button";
import { DataTable } from "@/components/shared/datatable";
import BodyContent from "@/components/shared/layout/body-content";
import LoadingTable from "@/components/shared/loading-table";
import { LuRefreshCw } from "react-icons/lu";
import Paginate from "@/components/shared/paginate";
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import { PAGE_SIZE } from "@/configs/app.config";
import { useQuery } from "@tanstack/react-query";
import QuizService from "@/services/quiz/quiz.service";
import useResult from "../../hooks/useResult";

function ResultQuiz() {
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";
  const pathname = usePathname();
  const { push } = useRouter();
  const { quizId } = useParams();

  const {
    data: results,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["resultsQuiz", page],
    queryFn: async () => {
      return await QuizService.getFill({
        quiz: +quizId,
        page: parseInt(page),
        page_size: PAGE_SIZE,
        with: "member",
      });
    },
  });

  const { tableHeader } = useResult({
    currentPage: (((results?.meta.current_page as number) - 1) *
      PAGE_SIZE) as number,
  });

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", page.toString());
    push(`${pathname}?${params.toString()}`);
  };

  return (
    <BodyContent title="Daftar Siswa yang telah mengisi kuis">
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
        ) : results?.meta.total === 0 ? (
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
              columns={tableHeader}
              data={results?.data}
            />
            {results?.data && (
              <div className="mt-5">
                <Paginate
                  currentPage={parseInt(page)}
                  handlePageChange={handlePageChange}
                  totalPages={Math.ceil(
                    results!.meta.total / results!.meta!.per_page || 0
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

export default ResultQuiz;
