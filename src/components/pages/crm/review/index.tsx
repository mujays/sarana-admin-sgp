"use client";
import BodyContent from "@/components/shared/layout/body-content";
import { PAGE_SIZE } from "@/configs/app.config";
import UserService from "@/services/user/user.service";
import { useQuery } from "@tanstack/react-query";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import LoadingTable from "@/components/shared/loading-table";
import { DataTable } from "@/components/shared/datatable";
import Paginate from "@/components/shared/paginate";
import useReviewList from "./hooks/useReviewList";
import { useState } from "react";
import { Select } from "antd";

function ReviewPage() {
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";

  const { push } = useRouter();

  const pathname = usePathname();

  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [limit, setLimit] = useState(PAGE_SIZE);

  const {
    data: reviews,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["REVIEWS", page, limit],
    queryFn: async () => {
      return await UserService.getReview();
    },
  });

  const handleChangeSelected = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleChangeSelectedAll = (val: boolean) => {
    if (val) {
      const allIds = reviews?.data
        ? reviews.data.map((review: any) => review.id)
        : [];
      setSelectedIds(allIds);
    } else {
      setSelectedIds([]);
    }
  };

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", page.toString());
    push(`${pathname}?${params.toString()}`);
  };

  const isCheckedAll =
    reviews?.data &&
    selectedIds.length === reviews.data.length &&
    reviews.data.length > 0;

  const { tableHeader } = useReviewList({
    currentPage: parseInt(page),
    selectedIds,
    handleChangeSelected,
    handleChangeSelectedAll,
    isCheckedAll: Boolean(isCheckedAll),
  });

  if (isError) {
    return <div>Terjadi kesalahan saat memuat data review</div>;
  }

  return (
    <BodyContent title="Daftar Review">
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span>Tampilkan</span>
            <Select
              value={limit}
              onChange={(value) => setLimit(value)}
              options={[
                { label: "10", value: 10 },
                { label: "25", value: 25 },
                { label: "50", value: 50 },
                { label: "100", value: 100 },
              ]}
            />
            <span>data per halaman</span>
          </div>
        </div>

        {isLoading ? (
          <LoadingTable />
        ) : (
          <>
            <DataTable
              columns={tableHeader}
              data={(reviews?.data as any) || []}
              refetch={refetch}
            />

            {reviews?.data && reviews.data.length > 0 && (
              <Paginate
                currentPage={parseInt(page)}
                totalPages={Math.ceil(
                  reviews!.meta.total / reviews!.meta!.per_page || 0
                )}
                visiblePage={3}
                handlePageChange={handlePageChange}
              />
            )}
          </>
        )}
      </div>
    </BodyContent>
  );
}

export default ReviewPage;
