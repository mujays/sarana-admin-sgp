"use client";

import { DataTable } from "@/components/shared/datatable";
import Paginate from "@/components/shared/paginate";
import TransactionService from "@/services/transaction/transaction.service";
import { useQuery } from "@tanstack/react-query";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import useTransaction from "./hooks/useTransaction";
import BodyContent from "@/components/shared/layout/body-content";

function TransactionPage() {
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";
  const pathname = usePathname();
  const { push } = useRouter();

  const {
    data: transactions,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["transactions", page],
    queryFn: async () => {
      return await TransactionService.getAll({
        page: parseInt(page),
        page_size: 10,
        with: "program",
      });
    },
  });

  const { tableHeader } = useTransaction({ currentPage: (((transactions?.meta.current_page as number) - 1) * 10) as number });

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", page.toString());
    push(`${pathname}?${params.toString()}`);
  };

  return (
    <BodyContent title="Transaksi">
      <div className="pt-5">
        <DataTable refetch={refetch} isError={isError} isFetching={isFetching} isLoading={isLoading} columns={tableHeader} data={transactions?.data} />
        {transactions?.data && (
          <div className="mt-5">
            <Paginate
              currentPage={parseInt(page)}
              handlePageChange={handlePageChange}
              totalPages={Math.ceil(transactions!.meta.total / transactions!.meta!.per_page || 0)}
              visiblePage={3}
            />
          </div>
        )}
      </div>
    </BodyContent>
  );
}

export default TransactionPage;
