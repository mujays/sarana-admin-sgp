"use client";
import PostService from "@/services/post/post.service";
import { useQuery } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import { formatDistance } from "date-fns";
import { Avatar, AvatarImage } from "@/components/shared/avatar";
import { Skeleton } from "@/components/shared/skeleton";
import { id } from "date-fns/locale/id";
import { Button } from "@/components/shared/button";
import useAuth from "@/hooks/useAuth";
import ShowingMedia from "./components/attachment/showing-media";
import ListSubPost from "./components/attachment/list-sub-post";
import ListComment from "./components/attachment/list-comments";

type Props = {};

function DetailPostPage({}: Props) {
  const router = useRouter();
  const { user } = useAuth();

  const { postId } = useParams();
  const {
    data: post,
    isLoading: loadingPost,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["post", +postId],
    queryFn: async () => {
      return await PostService.getOne(+postId, {
        with: "media,member,sub_post",
      });
    },
  });

  return (
    <div className="p-10 bg-background">
      {loadingPost ? (
        <div className="space-y-3">
          <Skeleton className="h-28 w-full bg-gray-200" />
          <div className="grid grid-cols-2 gap-3">
            <Skeleton className="h-14 w-full bg-gray-200" />
            <Skeleton className="h-14 w-full bg-gray-200" />
            <Skeleton className="h-14 w-full bg-gray-200" />
            <Skeleton className="h-14 w-full bg-gray-200" />
          </div>
          <Skeleton className="h-20 w-full bg-gray-200" />
          <Skeleton className="h-20 w-full bg-gray-200" />
          <Skeleton className="h-20 w-full bg-gray-200" />
        </div>
      ) : isError && !isFetching ? (
        <div className="w-full flex flex-col items-center justify-center gap-3">
          <div className="flex flex-col items-center gap-2">
            <p>Terjadi kesalahan</p>
            <Button onClick={() => refetch()}>Refresh</Button>
          </div>
        </div>
      ) : !post?.data ? (
        <div className="flex flex-col items-center gap-3 justify-center">
          <div className="text-center space-y-2">
            <p>Postingan Tidak Ditemukan</p>
          </div>
        </div>
      ) : (
        <div className="relative">
          <div key={post?.data.id}>
            <div className="flex gap-3">
              <div className="flex flex-col items-center">
                <Avatar>
                  <AvatarImage src={post?.data?.member?.avatar || "/images/avatar.png"} />
                </Avatar>
                {post?.data.sub_post?.length ? <div className="bg-gray-400 w-[1px] h-full" /> : null}
              </div>
              <div className="flex flex-col">
                <span className="font-medium text-sm">{post.data.member!.name}</span>
                <span className="text-xs text-gray-400">
                  {formatDistance(post?.data.created_at, new Date(), {
                    locale: id,
                    includeSeconds: true,
                  })}{" "}
                  yang lalu
                </span>
                <div className="mb-3">
                  <p className="text-sm break-word">{post.data.post}</p>
                  {post.data.media?.length ? (
                    <ShowingMedia
                      media={post?.data.media!.map((m) => ({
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
            <ListSubPost parentPost={post.data} />
            <div className="border-t mt-5 pt-3">
              <p>Komentar</p>
            </div>
            <ListComment post={post.data} />
          </div>
        </div>
      )}
    </div>
  );
}

export default DetailPostPage;
