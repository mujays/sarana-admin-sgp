"use client";
import { Button } from "@/components/shared/button";
import BodyContent from "@/components/shared/layout/body-content";
import { Skeleton } from "@/components/shared/skeleton";
import AttachmentService from "@/services/attachment/attachment.service";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { LuRefreshCw } from "react-icons/lu";
import "moment/locale/id";
import { dateUTC } from "@/lib/utils";
import UploadMultiple from "@/components/shared/upload-multiple";
import { AssignmentType } from "@/services/attachment/types";
import { Avatar } from "@/components/shared/avatar";
import { AvatarImage } from "@radix-ui/react-avatar";
import ListCommentLMS from "./list-comment-lms";

type Props = {};

function DetailAssignmentPage({}: Props) {
  const { moduleId, programId, assignmentId } = useParams();

  const {
    data: assign,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["assignmentOne", +assignmentId],
    queryFn: async () => {
      return await AttachmentService.getAssignmentOne(+assignmentId, {
        with: "member,lampiran",
      });
    },
  });

  return (
    <BodyContent title={`Detail Tugas Masuk`}>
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
      ) : !assign?.data ? (
        <div className="flex justify-center">
          <div className="text-center space-y-2">
            <p>Tugas Tidak Ditemukan</p>
          </div>
        </div>
      ) : (
        <DetailData assign={assign.data} />
      )}
    </BodyContent>
  );
}

type DetailProps = {
  assign: AssignmentType;
};

function DetailData({ assign }: DetailProps) {
  return (
    <div className="bg-background rounded-lg p-4 space-y-2">
      <div className="flex justify-between">
        <div className="space-y-1">
          <p className="text-2xl font-bold">{assign.title}</p>
          <div className="flex items-center gap-2">
            <Avatar className="w-5 h-5">
              <AvatarImage src={assign.member?.avatar || "/images/avatar.png"} />
            </Avatar>
            <div className="flex flex-col">
              <span className="font-medium">{assign.member?.name}</span>
            </div>
          </div>
          <p className="text-gray-400">Dikumpulkan : {dateUTC(assign.tanggal_dikumpulin).format("LLLL")}</p>
        </div>
      </div>
      <div>{assign.deskripsi}</div>
      <div>
        <UploadMultiple
          readonly
          onChange={() => {}}
          placeholder=""
          defaultLength={assign.lampiran?.length || 0}
          value={assign.lampiran?.map((v) => ({
            ext: v.ext,
            filename: v.nama,
            id: v.url,
            url: v.url,
          }))}
        />
        {/* {assign. === StatusAttachment.LMS && <LMSAssignment attachment={attachment} />}
        {assign.status === StatusAttachment.MMS && <MMSAssignment attachment={attachment} />} */}
        <div className="my-3">
          <p>Komentar</p>
          <ListCommentLMS assignment={assign} />
        </div>
      </div>
    </div>
  );
}

export default DetailAssignmentPage;
