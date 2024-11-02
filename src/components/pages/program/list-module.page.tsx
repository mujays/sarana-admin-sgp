"use client";
import { Button } from "@/components/shared/button";
import BodyContent from "@/components/shared/layout/body-content";
import { Skeleton } from "@/components/shared/skeleton";
import ModuleService from "@/services/module/module.service";
import { useQuery } from "@tanstack/react-query";
import { useParams, usePathname, useRouter, useSearchParams } from "next/navigation";
import { LuRefreshCw } from "react-icons/lu";
import ModuleCard from "./components/module/module-card";
import Paginate from "@/components/shared/paginate";
import Link from "next/link";

function ListModule() {
  const { programId } = useParams();
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";
  const pathname = usePathname();
  const { push } = useRouter();

  const {
    data: module,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["modules", +programId, page],
    queryFn: async () => {
      return await ModuleService.getAll({
        page: +page,
        page_size: 5,
        program: +programId,
        addons: false,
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
      <Link href={`/program/list/${programId}/module/add`}>Tambah Modul</Link>
    </Button>
  );

  return (
    <BodyContent title="List Semua Modul / Jejak" headerRight={rightComp()}>
      {isLoading ? (
        <div className="space-y-3">
          <Skeleton className="h-20 w-full bg-gray-200" />
          <Skeleton className="h-20 w-full bg-gray-200" />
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
      ) : module?.meta.total === 0 ? (
        <div className="flex justify-center pb-10">
          <div className="text-center space-y-2">
            <p>Modul Masih Kosong</p>
          </div>
        </div>
      ) : (
        <div className="space-y-3 bg-background rounded-lg p-4 ">
          <p className="text-xl font-bold">Total Modul : {module?.meta.total}</p>
          {module?.data.map((modul) => (
            <ModuleCard key={modul.id} module={modul} />
          ))}
          {module?.data && (
            <div className="mt-5">
              <Paginate currentPage={parseInt(page)} handlePageChange={handlePageChange} totalPages={Math.ceil(module!.meta.total / module!.meta!.per_page || 0)} visiblePage={3} />
            </div>
          )}
        </div>
      )}
    </BodyContent>
  );
}

export default ListModule;
