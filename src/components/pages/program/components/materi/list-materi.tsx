"use client";
import { Button } from "@/components/shared/button";
import { Skeleton } from "@/components/shared/skeleton";
import ModuleService from "@/services/module/module.service";
import { useQuery } from "@tanstack/react-query";
import { useParams, usePathname, useRouter, useSearchParams } from "next/navigation";
import { LuRefreshCw } from "react-icons/lu";
import Paginate from "@/components/shared/paginate";
import Link from "next/link";
import MateriCard from "./materi-card";
import AddMateri from "./add-materi";

function ListMateri() {
  const { moduleId } = useParams();
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";
  const pathname = usePathname();
  const { push } = useRouter();

  const {
    data: materies,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["materies", +moduleId, page],
    queryFn: async () => {
      return await ModuleService.getMateri({
        page: +page,
        page_size: 5,
        module: +moduleId,
      });
    },
  });

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", page.toString());
    push(`${pathname}?${params.toString()}`);
  };

  const rightComp = () => (
    <Button asChild>
      <Link href={`/program/listmodule/add`}>Tambah Materi</Link>
    </Button>
  );

  return (
    <div className="py-3">
      <div className="flex justify-between items-center mb-3">
        <p className="font-bold">Total Materi : {materies?.meta.total}</p>
        <AddMateri />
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
      ) : materies?.meta.total === 0 ? (
        <div className="flex justify-center">
          <div className="text-center space-y-2">
            <p>Materi masih kosong</p>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="space-y-2">
            {materies?.data.map((mat) => (
              <MateriCard key={mat.id} materi={mat} />
            ))}
          </div>
          {materies?.data && (
            <div className="mt-5">
              <Paginate
                currentPage={parseInt(page)}
                handlePageChange={handlePageChange}
                totalPages={Math.ceil(materies!.meta.total / materies!.meta!.per_page || 0)}
                visiblePage={3}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default ListMateri;
