"use client";
import { Button } from "@/components/shared/button";
import BodyContent from "@/components/shared/layout/body-content";
import { Skeleton } from "@/components/shared/skeleton";
import AttachmentService from "@/services/attachment/attachment.service";
import ModuleService from "@/services/module/module.service";
import { ModuleType } from "@/services/module/types";
import { useQuery } from "@tanstack/react-query";
import moment from "moment";
import { useParams, usePathname, useRouter, useSearchParams } from "next/navigation";
import { LuRefreshCw } from "react-icons/lu";
import "moment/locale/id";
import { SystemModule } from "@/configs/enums";
import { cn } from "@/lib/utils";
import AttachmentCard from "./components/attachment/attachment-card";
import Paginate from "@/components/shared/paginate";
import AddAttachment from "./components/attachment/add-attachment";
import { LinkIcon, MapPinIcon } from "lucide-react";
import Link from "next/link";
import ListMateri from "./components/materi/list-materi";
import ListQuiz from "./components/quiz/list-quiz";

type Props = {};

function DetailModulePage({}: Props) {
  if (typeof Promise.withResolvers === "undefined") {
    if (typeof window !== "undefined") {
      // @ts-expect-error This does not exist outside of polyfill which this is doing
      window.Promise.withResolvers = function () {
        let resolve, reject;
        const promise = new Promise((res, rej) => {
          resolve = res;
          reject = rej;
        });
        return { promise, resolve, reject };
      };
    } else {
      // @ts-expect-error This does not exist outside of polyfill which this is doing
      global.Promise.withResolvers = function () {
        let resolve, reject;
        const promise = new Promise((res, rej) => {
          resolve = res;
          reject = rej;
        });
        return { promise, resolve, reject };
      };
    }
  }

  const { moduleId, programId } = useParams();

  const {
    data: module,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["module", moduleId],
    queryFn: async () => {
      return await ModuleService.getOne(+moduleId, {
        with: "materi",
      });
    },
  });

  return (
    <BodyContent
      title={`Detail Modul`}
      headerRight={
        <Button asChild variant="outline">
          <Link href={`/program/list/${programId}/module/edit/${moduleId}`}>Edit Jejak Program</Link>
        </Button>
      }
    >
      {isLoading ? (
        <div className="space-y-3">
          <div className="flex">
            <Skeleton className="h-36 w-full bg-gray-200" />
          </div>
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
        <DetailData module={module.data} />
      )}
    </BodyContent>
  );
}

type DetailProps = {
  module: ModuleType;
};

function DetailData({ module }: DetailProps) {
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";
  const tab = searchParams.get("tab") ?? "materi";
  const pathname = usePathname();
  const { push } = useRouter();

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", page.toString());
    push(`${pathname}?${params.toString()}`);
  };

  const {
    data: attachment,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["attachments", module.id, page],
    enabled: tab === "tugas",
    queryFn: async () => {
      return await AttachmentService.getAll({
        page: +page,
        page_size: 5,
        module: module.id,
      });
    },
  });

  return (
    <div className="bg-background rounded-lg p-4 space-y-2">
      <div className="flex justify-between">
        <div className="space-y-1">
          <p className="text-2xl font-bold">{module.nama}</p>
          <p className="text-gray-400">
            {moment(module.start_date).format("dddd")}, {moment(module.start_date).format("LL")}
          </p>
        </div>
        <div>
          <div
            className={cn("rounded-full px-4 py-1 font-semibold", {
              "bg-orange-100 text-orange-500": module.sistem === SystemModule.OFFLINE,
              "bg-violet-100 text-violet-500": module.sistem === SystemModule.ONLINE,
            })}
          >
            {module.sistem}
          </div>
        </div>
      </div>
      {module.sistem === SystemModule.OFFLINE && (
        <div className="flex gap-1 items-center text-gray-400">
          <MapPinIcon className="w-5 h-5" />
          <p className="text-blue-500">{module.alamat}</p>
        </div>
      )}
      {module.sistem === SystemModule.ONLINE && (
        <div className="flex gap-1 items-center text-gray-400">
          <LinkIcon className="w-5 h-5" />
          <Link target="_blank" href={module.link_zoom || "/"} className="text-blue-500">
            {module.link_zoom}
          </Link>
        </div>
      )}
      <div>{module.deskripsi}</div>
      <div>
        <div className="border-b flex mt-6">
          <div
            className={cn("py-2 px-8 hover:bg-gray-100 transition-colors cursor-pointer", {
              "border-b border-primary": tab === "materi",
            })}
            onClick={() => {
              const params = new URLSearchParams(searchParams);
              params.set("tab", "materi");
              push(`${pathname}?${params.toString()}`);
            }}
          >
            Materi
          </div>
          <div
            className={cn("py-2 px-8 hover:bg-gray-100 transition-colors cursor-pointer", {
              "border-b border-primary": tab === "tugas",
            })}
            onClick={() => {
              const params = new URLSearchParams(searchParams);
              params.set("tab", "tugas");
              push(`${pathname}?${params.toString()}`);
            }}
          >
            Tugas
          </div>
          <div
            className={cn("py-2 px-8 hover:bg-gray-100 transition-colors cursor-pointer", {
              "border-b border-primary": tab === "kuis",
            })}
            onClick={() => {
              const params = new URLSearchParams(searchParams);
              params.set("tab", "kuis");
              push(`${pathname}?${params.toString()}`);
            }}
          >
            Kuis
          </div>
        </div>
        {/* MATERI */}
        {tab === "materi" && (
          <div className="py-3">
            <ListMateri />
          </div>
        )}
        {/* TUGAS */}
        {tab === "tugas" && (
          <div className="py-3">
            <div className="flex justify-between items-center mb-3">
              <p className="font-bold">Total Tugas : {attachment?.meta.total}</p>
              <AddAttachment />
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
            ) : attachment?.meta.total === 0 ? (
              <div className="flex justify-center">
                <div className="text-center space-y-2">
                  <p>Tugas masih kosong</p>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="space-y-2">
                  {attachment?.data.map((att) => (
                    <AttachmentCard key={att.id} attachment={att} />
                  ))}
                </div>
                {attachment?.data && (
                  <div className="mt-5">
                    <Paginate
                      currentPage={parseInt(page)}
                      handlePageChange={handlePageChange}
                      totalPages={Math.ceil(attachment!.meta.total / attachment!.meta!.per_page || 0)}
                      visiblePage={3}
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        )}
        {/* KUIS */}
        {tab === "kuis" && (
          <div className="py-3">
            <ListQuiz />
          </div>
        )}
      </div>
    </div>
  );
}

export default DetailModulePage;
