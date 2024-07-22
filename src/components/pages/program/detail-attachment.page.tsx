"use client";
import { Button } from "@/components/shared/button";
import BodyContent from "@/components/shared/layout/body-content";
import { Skeleton } from "@/components/shared/skeleton";
import { StatusAttachment } from "@/configs/enums";
import { cn } from "@/lib/utils";
import AttachmentService from "@/services/attachment/attachment.service";
import { AttachmentType } from "@/services/attachment/types";
import { useQuery } from "@tanstack/react-query";
import moment from "moment";
import { useParams } from "next/navigation";
import { LuRefreshCw } from "react-icons/lu";
import "moment/locale/id";
import UploadMultiple from "@/components/shared/upload-multiple";
import LMSAssignment from "./components/attachment/lms-assignment";
import MMSAssignment from "./components/attachment/mms-assignment";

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
      {attachment.status === StatusAttachment.LMS && <LMSAssignment attachment={attachment} />}
      {attachment.status === StatusAttachment.MMS && <MMSAssignment attachment={attachment} />}
    </div>
  );
}

export default DetailAttachment;
