import { Button } from "@/components/shared/button";
import Paginate from "@/components/shared/paginate";
import { Skeleton } from "@/components/shared/skeleton";
import { cn, dateUTC } from "@/lib/utils";
import AttachmentService from "@/services/attachment/attachment.service";
import { AttachmentType } from "@/services/attachment/types";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { LuRefreshCw } from "react-icons/lu";

type Props = {
  attachment: AttachmentType;
};

function LMSAssignment({ attachment }: Props) {
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";
  const pathname = usePathname();
  const { push } = useRouter();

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
  return isLoading ? (
    <div className="space-y-3">
      <div className="flex">
        <Skeleton className="h-12 w-full bg-gray-200" />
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
  ) : !assignment?.data ? (
    <div className="flex justify-center">
      <div className="text-center space-y-2">
        <p>Tugas Tidak Ditemukan</p>
      </div>
    </div>
  ) : (
    <>
      <p className="font-bold text-lg">Tugas Masuk</p>
      {assignment?.data && assignment.data.length === 0 ? (
        <div className="w-full text-center font-bold">Belum ada tugas masuk</div>
      ) : (
        assignment.data.map((asg) => (
          <Link
            href={`${pathname}/attachment/${asg.id}`}
            key={asg.id}
            className="border rounded-lg px-4 py-2 flex justify-between items-center hover:bg-gray-100 cursor-pointer transition-colors"
          >
            <div>
              <div className="text-sm">
                <p className="font-bold">{asg.title}</p>
                <p className="text-gray-400">Dikumpulkan : {dateUTC(asg.tanggal_dikumpulin).format("LLLL")}</p>
              </div>
            </div>
            <div className="flex gap-3 items-center">
              <div className={cn("rounded-full bg-green-100 text-green-500 px-4 py-1 text-xs capitalize font-semibold")}>{asg.member?.name}</div>
            </div>
          </Link>
        ))
      )}
      {assignment?.data && (
        <div className="pt-4">
          <Paginate
            currentPage={parseInt(page)}
            handlePageChange={handlePageChange}
            totalPages={Math.ceil(assignment!.meta.total / assignment!.meta!.per_page || 0)}
            visiblePage={3}
          />
        </div>
      )}
    </>
  );
}

export default LMSAssignment;
