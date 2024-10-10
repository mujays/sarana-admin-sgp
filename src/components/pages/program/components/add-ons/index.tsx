"use client";
import BodyContent from "@/components/shared/layout/body-content";
import { useQuery } from "@tanstack/react-query";
import { useParams, usePathname, useRouter, useSearchParams } from "next/navigation";
import Paginate from "@/components/shared/paginate";
import { DataTable } from "@/components/shared/datatable";
import { PAGE_SIZE } from "@/configs/app.config";
import useAddOns from "../../hooks/useListAddOns";
import AddOnsService from "@/services/addons/addons.service";
import { Button } from "@/components/shared/button";
import Link from "next/link";

function ListAddOns() {
  const { programId } = useParams();
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";
  const pathname = usePathname();
  const { push } = useRouter();

  const {
    data: addOns,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["add-ons", +programId, page],
    queryFn: async () => {
      return await AddOnsService.getAll({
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

  const { tableHeader } = useAddOns({ currentPage: (((addOns?.meta.current_page as number) - 1) * PAGE_SIZE) as number });

  return (
    <BodyContent
      title="Add Ons"
      headerRight={
        <Button asChild>
          <Link href={pathname + "/add"}>Tambah Add Ons</Link>
        </Button>
      }
    >
      <div className="space-y-3">
        <DataTable refetch={refetch} isLoading={isLoading} isFetching={isFetching} isError={isError} columns={tableHeader} data={addOns?.data} />
        {addOns?.data && (
          <div className="mt-5">
            <Paginate currentPage={parseInt(page)} handlePageChange={handlePageChange} totalPages={Math.ceil(addOns!.meta.total / addOns!.meta!.per_page || 0)} visiblePage={3} />
          </div>
        )}
      </div>
    </BodyContent>
  );
}

export default ListAddOns;
