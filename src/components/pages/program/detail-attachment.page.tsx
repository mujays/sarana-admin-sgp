"use client";
import { Button } from "@/components/shared/button";
import BodyContent from "@/components/shared/layout/body-content";
import { Skeleton } from "@/components/shared/skeleton";
import { StatusAttachment } from "@/configs/enums";
import { cn, dateUTC } from "@/lib/utils";
import AttachmentService from "@/services/attachment/attachment.service";
import { AttachmentType } from "@/services/attachment/types";
import { useQuery } from "@tanstack/react-query";
import moment from "moment";
import { useParams, usePathname, useRouter, useSearchParams } from "next/navigation";
import { LuRefreshCw } from "react-icons/lu";
import "moment/locale/id";
import UploadMultiple from "@/components/shared/upload-multiple";
import Link from "next/link";

function DetailAttachment() {
  const { attachmentId } = useParams();
  const {
    data: attachment,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["attachment", attachmentId],
    queryFn: async () => {
      return await AttachmentService.getOne(+attachmentId, {
        with: "lampiran",
      });
    },
  });

  return (
    <BodyContent title={`Detail Tugas`}>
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
      ) : !attachment?.data ? (
        <div className="flex justify-center">
          <div className="text-center space-y-2">
            <p>Program Tidak Ditemukan</p>
          </div>
        </div>
      ) : (
        <DetailData attachment={attachment.data} />
      )}
    </BodyContent>
  );
}

type DetailProps = {
  attachment: AttachmentType;
};

function DetailData({ attachment }: DetailProps) {
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";
  const pathname = usePathname();
  const { push } = useRouter();
  const { programId } = useParams();

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", page.toString());
    push(`${pathname}?${params.toString()}`);
  };

  const {
    data: assignment,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["assignments", attachment.id],
    queryFn: async () => {
      return await AttachmentService.getAssignment({
        tugas: attachment.id,
        with: "member",
      });
    },
  });

  console.log(assignment);

  return (
    <div className="bg-background rounded-lg p-4 space-y-2">
      <div className="flex justify-between">
        <p className="text-2xl font-bold">{attachment.title}</p>
        <div
          className={cn("rounded-full px-4 py-1 font-semibold", {
            "bg-orange-100 text-orange-500": attachment.status === StatusAttachment.LMS,
            "bg-violet-100 text-violet-500": attachment.status === StatusAttachment.MMS,
          })}
        >
          {attachment.status}
        </div>
      </div>
      <div className="text-gray-400">
        <span>Deadline: </span>
        <span>
          {moment(attachment.deadline).format("dddd")}, {moment(attachment.deadline).format("LL")}
        </span>
      </div>
      <div>{attachment.deskripsi}</div>
      {attachment.lampiran?.length ? (
        <div className="py-3">
          <UploadMultiple
            readonly
            onChange={() => {}}
            placeholder="Lampiran"
            defaultLength={attachment.lampiran?.length || 0}
            value={attachment.lampiran?.map((v) => ({
              ext: v.ext,
              filename: v.nama,
              id: v.url,
              url: v.url,
            }))}
          />
        </div>
      ) : null}
      <div className="space-y-2">
        <p className="font-bold">Tugas Masuk</p>
        {assignment?.data.map((ass) => (
          <Link
            key={ass.id}
            href={`/program/list/${programId}/assignment/${attachment.id}/attachment/${ass.id}`}
            className="border rounded-lg px-4 py-2 flex justify-between items-center hover:bg-gray-100 cursor-pointer transition-colors"
          >
            <div>
              <div className="text-sm">
                <p className="font-bold">{ass.title}</p>
                <p className="text-gray-400">Dikumpulkan : {dateUTC(ass.tanggal_dikumpulin).format("LLLL")}</p>
              </div>
            </div>
            <div className="flex gap-3 items-center">
              <div className={cn("rounded-full bg-green-100 text-green-500 px-4 py-1 text-xs capitalize font-semibold")}>{ass.member.name}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default DetailAttachment;
