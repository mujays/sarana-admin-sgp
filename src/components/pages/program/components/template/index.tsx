"use client";
import { Button } from "@/components/shared/button";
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
import CertificateService from "@/services/certificate/certificate.service";
import useListTemplate from "../../hooks/useListTemplate";

function TemplatePage() {
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";
  const pathname = usePathname();
  const { push } = useRouter();
  const { programId } = useParams();

  const {
    data: templates,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["TEMPLATES", page, programId],
    queryFn: async () => {
      return await CertificateService.getAllTemplate({
        page: parseInt(page),
        page_size: PAGE_SIZE,
        program: programId,
      });
    },
  });

  const { tableHeader } = useListTemplate({
    currentPage: (((templates?.meta.current_page as number) - 1) *
      PAGE_SIZE) as number,
  });

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", page.toString());
    push(`${pathname}?${params.toString()}`);
  };

  return (
    <BodyContent
      title="Kupon"
      headerRight={
        <Button onClick={() => push(pathname + "/add-template")}>
          Tambah Template
        </Button>
      }
    >
      <div className="pt-5">
        {isLoading ? (
          <LoadingTable />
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
        ) : templates?.meta.total === 0 ? (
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
              data={templates?.data}
            />
            {templates?.data && (
              <div className="mt-5">
                <Paginate
                  currentPage={parseInt(page)}
                  handlePageChange={handlePageChange}
                  totalPages={Math.ceil(
                    templates!.meta.total / templates!.meta!.per_page || 0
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

export default TemplatePage;
