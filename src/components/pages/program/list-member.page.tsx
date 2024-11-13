"use client";
import BodyContent from "@/components/shared/layout/body-content";
import { useQuery } from "@tanstack/react-query";
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import Paginate from "@/components/shared/paginate";
import UserService from "@/services/user/user.service";
import { DataTable } from "@/components/shared/datatable";
import useMember from "./hooks/useMember";
import { PAGE_SIZE } from "@/configs/app.config";

function ListMember() {
  const { programId } = useParams();
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";
  const pathname = usePathname();
  const { push } = useRouter();

  const {
    data: members,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["members", +programId, page],
    queryFn: async () => {
      return await UserService.getAllStudent({
        page: +page,
        page_size: 10,
        program: +programId,
      });
    },
  });

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", page.toString());
    push(`${pathname}?${params.toString()}`);
  };

  const { tableHeader } = useMember({
    currentPage: (((members?.meta.current_page as number) - 1) *
      PAGE_SIZE) as number,
  });

  return (
    <BodyContent title="Murid">
      <div className="space-y-3">
        <DataTable
          refetch={refetch}
          isLoading={isLoading}
          isFetching={isFetching}
          isError={isError}
          columns={tableHeader}
          data={members?.data}
        />
        {members?.data && (
          <div className="mt-5">
            <Paginate
              currentPage={parseInt(page)}
              handlePageChange={handlePageChange}
              totalPages={Math.ceil(
                members!.meta.total / members!.meta!.per_page || 0
              )}
              visiblePage={3}
            />
          </div>
        )}
      </div>
    </BodyContent>
  );
}

export default ListMember;
