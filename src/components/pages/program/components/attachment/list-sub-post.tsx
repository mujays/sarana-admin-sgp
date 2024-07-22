/* eslint-disable react-hooks/exhaustive-deps */
import { Avatar, AvatarImage } from "@/components/shared/avatar";
import { Skeleton } from "@/components/shared/skeleton";
import axiosConfigCore from "@/configs/axios.program";
import { PostType } from "@/services/post/types";
import { useInfiniteQuery, useQueryClient } from "@tanstack/react-query";
import { formatDistance } from "date-fns";
import { Loader2Icon, TrashIcon } from "lucide-react";
import { useEffect, useRef } from "react";
import { id } from "date-fns/locale/id";
import { cn } from "@/lib/utils";
import ShowingMedia from "./showing-media";
import ErrorRender from "@/components/shared/error-render";
import ModalConfirmAsync from "@/components/shared/modal-confirm-async";
import PostService from "@/services/post/post.service";
import { toast } from "sonner";
import errorResponse from "@/lib/error";
import { Button } from "@/components/shared/button";

type Props = {
  parentPost: PostType;
};

function ListSubPost({ parentPost }: Props) {
  const loadRef = useRef<HTMLDivElement | null>(null);
  const queryClient = useQueryClient();

  const fetchAssignment = async ({ pageParam = "" }) => {
    if (!pageParam) {
      const res = await axiosConfigCore.get(
        process.env.NEXT_PUBLIC_API_BASE_URL_PROGRAM + `/api/v1/post?page=1&page_size=10&with=sub_post,member,media&count=like&parent=${parentPost.id}`
      );
      return res.data;
    } else {
      const res = await axiosConfigCore.get(pageParam + `&with=sub_post.media,sub_post.member,member,media&count=like&parent=${parentPost.id}`);
      return res.data;
    }
  };

  // @ts-ignore
  const { data, fetchNextPage, isError, isFetching, refetch, isLoading } = useInfiniteQuery({
    queryKey: ["sub_post_list", parentPost.id],
    queryFn: fetchAssignment,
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
    <div>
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
        <div></div>
      ) : (
        data.pages?.map((data) =>
          data.data.map((post: PostType, i: any) => {
            const isLastSub = i === data.data.length - 1;
            return (
              <div key={post.id} className="relative">
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <Avatar>
                      <AvatarImage src={post?.member?.avatar || "/images/avatar.png"} />
                    </Avatar>
                    {!isLastSub ? <div className="bg-gray-400 w-[1px] h-full" /> : null}
                  </div>

                  <div className="flex flex-col">
                    <span className="font-medium text-sm">{post.member?.name}</span>
                    <span className="text-xs text-gray-400">
                      {formatDistance(post.created_at, new Date(), {
                        locale: id,
                        includeSeconds: true,
                      })}{" "}
                      yang lalu
                    </span>
                    <div className="mb-3 mt-1">
                      <p className="text-sm break-word">{post.post}</p>
                      {post.media!.length ? (
                        <ShowingMedia
                          media={post.media!.map((m) => ({
                            nama: m.url,
                            ext: m.url.split(".").pop() || "",
                            url: m.url,
                          }))}
                          readonly
                        />
                      ) : null}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 absolute right-3 top-3">
                  <ModalConfirmAsync
                    title="Hapus Postingan"
                    onConfirm={async () => {
                      try {
                        const res = await PostService.delete(post.id);
                        if (res.success) {
                          toast.success("Postingan Berhasil Dihapus!");
                        }
                        queryClient.invalidateQueries({ queryKey: ["sub_post_list", parentPost.id] });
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
        {isFetching && data?.pages?.length && <Loader2Icon className="w-10 h-10 animate-spin text-primary" />}
      </div>
    </div>
  );
}

export default ListSubPost;
