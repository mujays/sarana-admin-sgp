"use client";
import { Button } from "@/components/shared/button";
import BodyContent from "@/components/shared/layout/body-content";
import { Skeleton } from "@/components/shared/skeleton";
import { useQuery } from "@tanstack/react-query";
import { useParams, usePathname, useRouter, useSearchParams } from "next/navigation";
import { LuRefreshCw } from "react-icons/lu";
import Paginate from "@/components/shared/paginate";
import AttachmentService from "@/services/attachment/attachment.service";
import AttachmentCard from "./components/attachment/attachment-card";

function ListAttachment() {
  const { programId } = useParams();
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";
  const pathname = usePathname();
  const { push } = useRouter();

  const {
    data: attachments,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["attachments", +programId, page],
    queryFn: async () => {
      return await AttachmentService.getAll({
        page: +page,
        page_size: 5,
        program: +programId,
      });
    },
  });

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", page.toString());
    push(`${pathname}?${params.toString()}`);
  };

  return (
    <BodyContent title="List Tugas">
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
      ) : attachments?.meta.total === 0 ? (
        <div className="flex justify-center pb-10">
          <div className="text-center space-y-2">
            <p>Tugas Masih Kosong</p>
          </div>
        </div>
      ) : (
        <div className="space-y-3 bg-background rounded-lg p-4 ">
          <p className="text-xl font-bold">Total Tugas : {attachments?.meta.total}</p>
          {attachments?.data.map((att) => (
            <AttachmentCard key={att.id} attachment={att} />
          ))}
          {attachments?.data && (
            <div className="mt-5">
              <Paginate
                currentPage={parseInt(page)}
                handlePageChange={handlePageChange}
                totalPages={Math.ceil(attachments!.meta.total / attachments!.meta!.per_page || 0)}
                visiblePage={3}
              />
            </div>
          )}
        </div>
      )}
    </BodyContent>
  );
}

export default ListAttachment;
