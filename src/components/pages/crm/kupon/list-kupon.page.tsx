"use client";
import BodyContent from "@/components/shared/layout/body-content";
import { PAGE_SIZE } from "@/configs/app.config";
import CouponService from "@/services/coupon/coupon.service";
import { useQuery } from "@tanstack/react-query";
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import LoadingTable from "@/components/shared/loading-table";
import { LuRefreshCw } from "react-icons/lu";
import { DataTable } from "@/components/shared/datatable";
import Paginate from "@/components/shared/paginate";
import useListCouponList from "./hooks/useListCouponList";
import { useState } from "react";
import { Button, Select } from "antd";
import { GenerateCoupon } from "./components/generate-coupon";
import { DeleteListCoupon } from "./components/delete-list-coupon";

function ListCouponPage() {
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";
  const pathname = usePathname();
  const { push } = useRouter();

  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [limit, setLimit] = useState(PAGE_SIZE);

  const { couponId } = useParams();

  const {
    data: coupons,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["COUPONS_LIST", page, limit, +couponId],
    queryFn: async () => {
      return await CouponService.getAllList({
        page: parseInt(page),
        page_size: limit,
        kupon: +couponId,
        with: "member",
      });
    },
  });

  const handleChangeSelected = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleChangeSelectedAll = (val: boolean) => {
    if (coupons) {
      if (val) {
        setSelectedIds(coupons.data.map((r) => r.id));
        return;
      }
      setSelectedIds([]);
    }
  };

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", page.toString());
    push(`${pathname}?${params.toString()}`);
  };

  const { tableHeader } = useListCouponList({
    currentPage: (((coupons?.meta.current_page as number) - 1) *
      PAGE_SIZE) as number,
    selectedIds,
    handleChangeSelected,
    handleChangeSelectedAll,
    isCheckedAll: coupons?.data.length === selectedIds.length,
  });

  return (
    <BodyContent title="Daftar Kupon">
      <div className="flex justify-between">
        <div className="flex items-center gap-2">
          <p>Show</p>
          <Select
            className="w-20"
            defaultValue={PAGE_SIZE}
            options={[
              { label: 10, value: 10 },
              { label: 20, value: 20 },
              { label: 50, value: 50 },
              { label: 100, value: 100 },
            ]}
            onChange={(val) => {
              setLimit(val);
              const params = new URLSearchParams(searchParams);
              params.set("page", "1");
              push(`${pathname}?${params.toString()}`);
            }}
          />
        </div>
        <GenerateCoupon limit={limit} />
      </div>
      <div className="pt-5">
        {isLoading ? (
          <LoadingTable />
        ) : isError && !isFetching ? (
          <div className="w-full flex justify-center">
            <div className="flex flex-col items-center gap-2">
              <p>Terjadi kesalahan</p>
              <Button
                onClick={() => {
                  refetch();
                }}
              >
                <LuRefreshCw size={24} />
              </Button>
            </div>
          </div>
        ) : coupons?.meta.total === 0 ? (
          <div className="flex justify-center">
            <div className="text-center space-y-2">
              <p>Tidak ada Data</p>
            </div>
          </div>
        ) : (
          <>
            <DataTable
              refetch={refetch}
              isError={isError}
              isFetching={isFetching}
              isLoading={isLoading}
              columns={tableHeader}
              data={coupons?.data}
            />
            {coupons?.data && (
              <div className="mt-5 flex justify-between">
                {selectedIds.length ? (
                  <DeleteListCoupon limit={limit} couponId={selectedIds} />
                ) : null}
                <Paginate
                  currentPage={parseInt(page)}
                  handlePageChange={handlePageChange}
                  totalPages={Math.ceil(
                    coupons!.meta.total / coupons!.meta!.per_page || 0
                  )}
                  visiblePage={3}
                />
              </div>
            )}
          </>
        )}
      </div>
    </BodyContent>
  );
}

export default ListCouponPage;
