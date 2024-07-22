/* eslint-disable react-hooks/exhaustive-deps */
import { AttachmentType } from "@/services/attachment/types";
import { useEffect, useRef } from "react";
import { Loader2Icon } from "lucide-react";
import { useInfiniteQuery } from "@tanstack/react-query";
import axiosConfigCore from "@/configs/axios.program";
import { PostType } from "@/services/post/types";
import { Skeleton } from "@/components/shared/skeleton";
import CardPostList from "./card-post-list";
import { generateRandomAlphaNumeric } from "@/lib/utils";
import ErrorRender from "@/components/shared/error-render";

type Props = {
  attachment: AttachmentType;
};

function MMSAssignment({ attachment }: Props) {
  const loadRef = useRef<HTMLDivElement | null>(null);

  const fetchAssignment = async ({ pageParam = "" }) => {
    if (!pageParam) {
      const res = await axiosConfigCore.get(
        process.env.NEXT_PUBLIC_API_BASE_URL_PROGRAM +
          `/api/v1/post?&page=1&page_size=3&tugas=${attachment.id}&with=sub_post,sub_post.media,sub_post.member,member,media&only_parent=true&count=like,comment&is_like=true`
      );
      return res.data;
    } else {
      const res = await axiosConfigCore.get(
        pageParam + `&with=sub_post.media,sub_post.member,member,media&tugas=${attachment.id}&only_parent=true&count=like,comment&is_like=true`
      );
      return res.data;
    }
  };

  // @ts-ignore
  const { data, fetchNextPage, isError, isFetching, refetch, isLoading } = useInfiniteQuery({
    queryKey: ["mmslist", attachment.id],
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
    <div className="space-y-2">
      <div className="border-t py-2" />
      <div className="py-2 space-y-3">
        {isLoading ? (
          <>
            <Skeleton className="h-52 rounded-lg" />
            <Skeleton className="h-52 rounded-lg" />
            <Skeleton className="h-52 rounded-lg" />
            <Skeleton className="h-52 rounded-lg" />
            <Skeleton className="h-52 rounded-lg" />
          </>
        ) : isError && !isFetching ? (
          <div className="h-[50vh] flex items-center">
            <ErrorRender refetch={refetch} />
          </div>
        ) : data?.pages[0]?.data?.length === 0 ? (
          <div className="flex justify-center">
            <div className="text-center space-y-2">
              <p>Belum ada postingan</p>
            </div>
          </div>
        ) : (
          data.pages?.map((data) => data.data.map((post: PostType) => <CardPostList key={post.id + generateRandomAlphaNumeric(6)} post={post} />))
        )}
      </div>
      <div id="Load" ref={loadRef} className="flex justify-center mt-10">
        {isFetching && data?.pages?.length && <Loader2Icon className="w-10 h-10 animate-spin text-primary" />}
      </div>
    </div>
  );
}

export default MMSAssignment;
