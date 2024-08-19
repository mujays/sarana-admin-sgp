"use client";
import { Button } from "@/components/shared/button";
import { Skeleton } from "@/components/shared/skeleton";
import { useQuery } from "@tanstack/react-query";
import { useParams, usePathname, useRouter, useSearchParams } from "next/navigation";
import { LuRefreshCw } from "react-icons/lu";
import Paginate from "@/components/shared/paginate";
import QuizService from "@/services/quiz/quiz.service";
import QuizCard from "./quiz-card";
import Link from "next/link";

function ListQuiz() {
  const { moduleId } = useParams();
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";
  const pathname = usePathname();
  const { push } = useRouter();

  const {
    data: quizez,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["quizez", +moduleId, page],
    queryFn: async () => {
      return await QuizService.getAllQuiz({
        page: +page,
        page_size: 5,
        module: +moduleId,
        count: "question",
      });
    },
  });

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", page.toString());
    push(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="py-3">
      <div className="flex justify-between items-center mb-3">
        <p className="font-bold">Total Kuis : {quizez?.meta.total}</p>
        <Button variant="outline" size="sm" asChild>
          <Link href={`${pathname}/add-quiz`}>Tambah Kuis</Link>
        </Button>
      </div>
      {isLoading ? (
        <div className="space-y-3">
          <Skeleton className="h-20 w-full bg-gray-200" />
          <Skeleton className="h-20 w-full bg-gray-200" />
          <Skeleton className="h-20 w-full bg-gray-200" />
        </div>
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
      ) : quizez?.meta.total === 0 ? (
        <div className="flex justify-center">
          <div className="text-center space-y-2">
            <p>Kuis masih kosong</p>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="space-y-2">
            {quizez?.data.map((quiz) => (
              <QuizCard key={quiz.id} quiz={quiz} />
            ))}
          </div>
          {quizez?.data && (
            <div className="mt-5">
              <Paginate currentPage={parseInt(page)} handlePageChange={handlePageChange} totalPages={Math.ceil(quizez!.meta.total / quizez!.meta!.per_page || 0)} visiblePage={3} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default ListQuiz;
