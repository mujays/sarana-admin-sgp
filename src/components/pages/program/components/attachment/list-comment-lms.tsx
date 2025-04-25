/* eslint-disable react-hooks/exhaustive-deps */
import { Avatar, AvatarImage } from "@/components/shared/avatar";
import { Skeleton } from "@/components/shared/skeleton";
import axiosConfigCore from "@/configs/axios.program";
import { CommentType } from "@/services/post/types";
import { useInfiniteQuery, useQueryClient } from "@tanstack/react-query";
import { formatDistance } from "date-fns";
import { useEffect, useRef } from "react";
import { id } from "date-fns/locale/id";
import ModalConfirmAsync from "@/components/shared/modal-confirm-async";
import { Loader2Icon, TrashIcon } from "lucide-react";
import { Button } from "@/components/shared/button";
import errorResponse from "@/lib/error";
import PostService from "@/services/post/post.service";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { AssignmentType } from "@/services/attachment/types";
import ErrorRender from "@/components/shared/error-render";

type Props = {
  assignment: AssignmentType;
};

function ListCommentLMS({ assignment }: Props) {
  const loadRef = useRef<HTMLDivElement | null>(null);
  const queryClient = useQueryClient();

  const fetchComment = async ({ pageParam = "" }) => {
    if (!pageParam) {
      const res = await axiosConfigCore.get(
        process.env.NEXT_PUBLIC_API_BASE_URL_PROGRAM +
          `/api/v1/comment-lms?page=1&page_size=10&with=commentable&tugas_member=${assignment.id}`
      );
      return res.data;
    } else {
      const res = await axiosConfigCore.get(
        pageParam + `&with=commentable&tugas_member=${assignment.id}`
      );
      return res.data;
    }
  };

  const { data, fetchNextPage, isError, isFetching, refetch, isLoading } =
    // @ts-ignore
    useInfiniteQuery({
      queryKey: ["commentsLMS", assignment.id],
      queryFn: fetchComment,
      getNextPageParam: (lastPage, pages) => lastPage.meta.next_page_url,
    });

  useEffect(() => {
    if (loadRef.current) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            fetchNextPage();
          }
        });
      });

      observer.observe(loadRef.current);

      // Cleanup observer on component unmount
      return () => {
        if (loadRef.current) {
          observer.unobserve(loadRef.current);
        }
      };
    }
  }, []);

  return (
    <div className="mt-3">
      {isLoading ? (
        <div className="space-y-2">
          <Skeleton className="h-14 rounded-lg" />
          <Skeleton className="h-14 rounded-lg" />
          <Skeleton className="h-14 rounded-lg" />
          <Skeleton className="h-14 rounded-lg" />
        </div>
      ) : isError && !isFetching ? (
        <div className="h-[50vh] flex items-center">
          <ErrorRender refetch={refetch} />
        </div>
      ) : data?.pages[0]?.data?.length === 0 ? (
        <div className="text-center my-5">Tidak ada komentar</div>
      ) : (
        data.pages?.map((data) =>
          data.data.map((comment: CommentType, i: any) => {
            return (
              <div key={comment.id} className="relative">
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <Avatar>
                      <AvatarImage
                        src={
                          comment?.commentable?.avatar || "/images/avatar.png"
                        }
                      />
                    </Avatar>
                  </div>

                  <div className="flex flex-col">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm">
                        {comment.commentable?.name}
                      </span>
                      {comment.commentable.id === assignment.member_id ? (
                        <span className="font-medium text-xs block px-2 border border-green-500 text-green-500 rounded-full">
                          Penulis
                        </span>
                      ) : null}
                      {comment.commentable_type
                        .split("\\")
                        .pop()
                        ?.toUpperCase() === "GURU" ? (
                        <span className="font-medium text-xs block px-2 border border-blue-500 text-blue-500 rounded-full">
                          Fasilitator
                        </span>
                      ) : null}
                    </div>
                    <span className="text-xs text-gray-400">
                      {formatDistance(comment.created_at, new Date(), {
                        locale: id,
                        includeSeconds: true,
                      })}{" "}
                      yang lalu
                    </span>
                    <div className="mb-3 mt-1">
                      <p className="text-sm break-word">{comment.comment}</p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 absolute right-3 top-3">
                  <ModalConfirmAsync
                    title="Hapus Komentar"
                    onConfirm={async () => {
                      try {
                        const res = await PostService.deleteCommentLMS(
                          comment.id
                        );
                        if (res.success) {
                          toast.success("Komentar Berhasil Dihapus!");
                        }
                        queryClient.invalidateQueries({
                          queryKey: ["commentsLMS", assignment.id],
                        });
                      } catch (error: any) {
                        errorResponse(error);
                      }
                    }}
                  >
                    <Button variant="ghost" className="h-6 w-6 p-0">
                      <TrashIcon className="w-4 h-4" />
                    </Button>
                  </ModalConfirmAsync>
                </div>
              </div>
            );
          })
        )
      )}
      <div
        id="Load"
        ref={loadRef}
        className={cn("flex justify-center my-0", {
          "my-10": isFetching && data?.pages?.length,
        })}
      >
        {isFetching && data?.pages?.length && (
          <Loader2Icon className="w-10 h-10 animate-spin text-primary" />
        )}
      </div>
    </div>
  );
}

export default ListCommentLMS;
