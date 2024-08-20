import { MateriType } from "@/services/module/types";
import RenderContent from "./render-content";
import { Button } from "@/components/shared/button";
import { BookOpenCheckIcon, ChevronLeft, ChevronRight, NotebookPenIcon } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import ModuleService from "@/services/module/module.service";
import { LuRefreshCw } from "react-icons/lu";
import { Skeleton } from "@/components/shared/skeleton";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

type Props = {
  materi?: MateriType;
  activeMateri: (number | null)[];
};

function VisualMateri({ materi, activeMateri }: Props) {
  const {
    data: module,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["module", materi?.module_id],
    enabled: !!materi?.module_id,
    queryFn: async () => {
      return await ModuleService.getOne(materi?.module_id!, {});
    },
  });

  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { push } = useRouter();
  return (
    <div className="w-full">
      {materi ? <RenderContent materi={materi} /> : null}
      <div className="mt-5 pt-5 border-t-2">
        <div className="flex justify-between">
          <p className="font-bold text-3xl">{materi?.nama}</p>
          <div className="flex gap-3">
            <Button
              variant={"outline"}
              disabled={activeMateri[0] === null || !materi}
              onClick={() => {
                const params = new URLSearchParams(searchParams);
                params.set("materi", activeMateri[0]!.toString());
                push(`${pathname}?${params.toString()}`);
              }}
              className="border-blue-500 text-blue-500 hover:bg-blue-500 w-32 flex justify-center"
            >
              <ChevronLeft /> Sebelumnya
            </Button>
            <Button
              variant={"outline"}
              disabled={activeMateri[2] === null || !materi}
              onClick={() => {
                const params = new URLSearchParams(searchParams);
                params.set("materi", activeMateri[2]!.toString());
                push(`${pathname}?${params.toString()}`);
              }}
              className="border-blue-500 text-blue-500 hover:bg-blue-500 w-32 flex justify-center"
            >
              Selanjutnya
              <ChevronRight />
            </Button>
          </div>
        </div>
        <p className="mt-3">{materi?.isi}</p>
      </div>
      <div className="border-t-2 mt-5 pt-5">
        {isLoading ? (
          <div className="space-y-3">
            <div className="space-y-3">
              <Skeleton className="h-20 w-full bg-gray-200" />
              <Skeleton className="h-20 w-full bg-gray-200" />
              <Skeleton className="h-20 w-full bg-gray-200" />
            </div>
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
        ) : !module?.data ? (
          <div className="flex justify-center">
            <div className="text-center space-y-2">
              <p>Modul Tidak Ditemukan</p>
            </div>
          </div>
        ) : (
          <div className="flex justify-between">
            <div>
              <p className="">Nama Modul</p>
              <p className="font-bold text-2xl">{module.data.nama}</p>
            </div>
            <div className="flex gap-3">
              <Button className="group bg-background w-28 border border-violet-500 hover:text-background text-violet-500 flex gap-2" variant="violet">
                <NotebookPenIcon className="text-violet-500 group-hover:text-background transition-colors" /> Tugas
              </Button>
              <Button className="group bg-background w-28 border border-violet-500 hover:text-background text-violet-500 flex gap-2" variant="violet">
                <BookOpenCheckIcon className="text-violet-500 group-hover:text-background transition-colors" /> Kuis
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default VisualMateri;
