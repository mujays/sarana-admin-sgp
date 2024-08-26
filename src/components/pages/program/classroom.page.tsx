"use client";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/shared/accordion";
import { Button } from "@/components/shared/button";
import BodyContent from "@/components/shared/layout/body-content";
import { Skeleton } from "@/components/shared/skeleton";
import ModuleService from "@/services/module/module.service";
import { useQuery } from "@tanstack/react-query";
import { ChevronLeftIcon } from "lucide-react";
import { useParams, usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { LuRefreshCw } from "react-icons/lu";
import VisualMateri from "./components/classroom/visual-materi";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { StatusModule } from "@/configs/enums";

function getCenteredArray(a: number[], selected: number): (number | null)[] {
  const b: (number | null)[] = [];

  // Temukan indeks dari angka yang dipilih
  const selectedIndex = a.indexOf(selected);

  // Jika array hanya memiliki 1 nilai
  if (a.length === 1) {
    if (selectedIndex === 0) {
      b.push(null, a[selectedIndex], null);
    }
  }
  // Jika array memiliki 2 nilai
  else if (a.length === 2) {
    if (selectedIndex === 0) {
      b.push(null, a[selectedIndex], a[selectedIndex + 1]);
    } else {
      b.push(a[selectedIndex - 1], a[selectedIndex], null);
    }
  }
  // Jika array memiliki lebih dari 2 nilai
  else if (a.length > 2) {
    if (selectedIndex === 0) {
      b.push(null, a[selectedIndex], a[selectedIndex + 1]);
    } else if (selectedIndex === a.length - 1) {
      b.push(a[selectedIndex - 1], a[selectedIndex], null);
    } else {
      b.push(a[selectedIndex - 1], a[selectedIndex], a[selectedIndex + 1]);
    }
  }

  return b;
}

function ClassPage() {
  const { programId } = useParams();

  const searchParams = useSearchParams();
  const materiId = searchParams.get("materi") ?? null;
  const pathname = usePathname();
  const { push } = useRouter();

  const [activeMateri, setActiveMateri] = useState<(number | null)[]>([]);

  const {
    data: modules,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["modules", +programId],
    queryFn: async () => {
      return await ModuleService.getAll({
        page: 1,
        page_size: 1000000,
        program: +programId,
        with: "materi",
      });
    },
  });

  const { data: materi, isLoading: isLoadingMateri } = useQuery({
    queryKey: ["materi", materiId || ""],
    queryFn: async () => {
      return await ModuleService.getOneMateri(+materiId!);
    },
    enabled: !!materiId,
  });

  const onSelectMateri = (id: string) => {
    const params = new URLSearchParams(searchParams);
    params.set("materi", id);
    push(`${pathname}?${params.toString()}`);
  };

  useEffect(() => {
    if (modules && modules.data.length) {
      const idsMateri = modules.data.flatMap((item) => item.materi).map((mat) => mat?.id);

      if (!materiId) {
        const firstModul = modules.data.filter((mod) => mod.status === StatusModule.UNLOCK && mod.materi?.length)[0];
        const firstMateri = firstModul?.materi?.length ? firstModul.materi[0] : null;
        if (firstMateri) {
          onSelectMateri(firstMateri.id.toString());
          const materiSelect = getCenteredArray(idsMateri as number[], firstMateri.id);
          setActiveMateri(materiSelect);
        }
      } else {
        const materiSelect = getCenteredArray(idsMateri as number[], +materiId);
        setActiveMateri(materiSelect);
      }
    }
  }, [modules, materiId]);

  return (
    <BodyContent
      title="Ruang Belajar"
      headerRight={
        <Button asChild variant="default">
          <Link href={`/program/list/${programId}/detail`} className="">
            <ChevronLeftIcon /> <span>Kembali</span>
          </Link>
        </Button>
      }
    >
      <div className="flex flex-col gap-3 lg:flex-row w-full bg-background p-3">
        <div className="lg:w-[70%] w-full self-start rounded">
          {isLoadingMateri ? (
            <div className="space-y-3">
              <Skeleton className="h-[300px]" />
              <Skeleton className="h-[100px]" />
              <Skeleton className="h-[100px]" />
            </div>
          ) : (
            <VisualMateri materi={materi?.data} activeMateri={activeMateri} />
          )}
        </div>
        <div className="border md:sticky md:top-20 rounded-lg w-full lg:w-[30%] self-start border-l">
          <div className="flex items-center h-16 justify-center border-b font-bold text-lg">Daftar Modul</div>
          {isLoading ? (
            <div className="space-y-3 p-3">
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
          ) : modules?.meta.total === 0 ? (
            <div className="flex justify-center py-10">
              <div className="text-center space-y-2">
                <p>Modul Masih Kosong</p>
              </div>
            </div>
          ) : (
            <div className="">
              <Accordion type="multiple" className="w-full">
                {modules?.data.map((mod) => (
                  <AccordionItem key={mod.id} value={mod.id.toString()}>
                    <AccordionTrigger className="font-bold">{mod.nama}</AccordionTrigger>
                    <AccordionContent className="flex flex-col border-t">
                      {mod.materi?.map((mat) => (
                        <div
                          onClick={() => {
                            onSelectMateri(mat.id.toString());
                          }}
                          key={mat.id}
                          className={cn("space-y-1 py-3 cursor-pointer hover:bg-blue-100 transition-colors px-5 hover:text-black", {
                            "bg-blue-500 text-background": mat.id === +materiId!,
                          })}
                        >
                          <p>{mat.nama}</p>
                          <p className="text-sm">{mat?.waktu || "-"}</p>
                        </div>
                      ))}
                      {!mod.materi?.length ? <div className="flex justify-center my-5">Tidak ada materi</div> : null}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          )}
        </div>
      </div>
    </BodyContent>
  );
}

export default ClassPage;
