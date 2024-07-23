/* eslint-disable react-hooks/exhaustive-deps */
import { Avatar, AvatarImage } from "@/components/shared/avatar";
import { PostType } from "@/services/post/types";
import { formatDistance } from "date-fns";
import { id } from "date-fns/locale/id";
import errorResponse from "@/lib/error";
import PostService from "@/services/post/post.service";
import { useQueryClient } from "@tanstack/react-query";
import { useParams, usePathname, useRouter } from "next/navigation";
import ShowingMedia from "./showing-media";
import useAuth from "@/hooks/useAuth";
import ModalConfirmAsync from "@/components/shared/modal-confirm-async";
import { toast } from "sonner";
import { Button } from "@/components/shared/button";
import { TrashIcon } from "lucide-react";

type Props = {
  post: PostType;
};

function CardPostList({ post }: Props) {
  const { attachmentId } = useParams();
  const queryClient = useQueryClient();
  const router = useRouter();
  const { user } = useAuth();
  const pathname = usePathname();

  return (
    <div className="relative">
      <div
        id="post"
        onClick={(el) => {
          if ((el.target as HTMLDivElement).id !== "overlay-dialog") {
            router.push(pathname + `/post/${post.id}`);
          }
        }}
        key={post.id}
        className="shadow block border rounded-lg p-3 pb-12 cursor-pointer hover:bg-gray-100 transition-colors"
      >
        <div className="flex gap-3">
          <div className="flex flex-col items-center">
            <Avatar>
              <AvatarImage src={post?.member?.avatar || "/images/avatar.png"} />
            </Avatar>
            {post.sub_post!.length ? <div className="bg-gray-400 w-[1px] h-full" /> : null}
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
              {post.media?.length ? (
                <ShowingMedia
                  media={post.media?.map((m) => ({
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
        {post.sub_post!.map((p, i) => {
          const isLastSub = i === post.sub_post!.length - 1;
          return (
            <div key={p.id} className="flex gap-3">
              <div className="flex flex-col items-center">
                <Avatar>
                  <AvatarImage src={p?.member?.avatar || "/images/avatar.png"} />
                </Avatar>
                {!isLastSub ? <div className="bg-gray-400 w-[1px] h-full" /> : null}
              </div>

              <div className="flex flex-col">
                <span className="font-medium text-sm">{p.member?.name}</span>
                <span className="text-xs text-gray-400">
                  {formatDistance(p.created_at, new Date(), {
                    locale: id,
                    includeSeconds: true,
                  })}{" "}
                  yang lalu
                </span>
                <div className="mb-3 mt-1">
                  <p className="text-sm break-word">{p.post}</p>
                  {p.media?.length ? (
                    <ShowingMedia
                      media={p.media?.map((m) => ({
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
          );
        })}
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
              queryClient.invalidateQueries({ queryKey: ["mmslist", +attachmentId] });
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
      <div className="absolute left-0 right-0 bottom-0 h-10 border-t flex px-3 items-center gap-3">
        <div className="flex text-xs gap-1 items-center">
          <span>{post.comment_count}</span>
          <span>Komentar</span>
        </div>
      </div>
    </div>
  );
}

export default CardPostList;
