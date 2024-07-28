"use client";
import { Button } from "@/components/shared/button";
import { DataTable } from "@/components/shared/datatable";
import BodyContent from "@/components/shared/layout/body-content";
import Paginate from "@/components/shared/paginate";
import { formatCurrency } from "@/lib/utils";
import TransactionService from "@/services/transaction/transaction.service";
import { useQuery } from "@tanstack/react-query";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import useWithdraw from "./hooks/useWithdraw";
import ModalAsync from "@/components/shared/modal-async";
import { Input } from "@/components/shared/input";
import { useState } from "react";
import { toast } from "sonner";
import useAuth from "@/hooks/useAuth";

function WithdrawPage() {
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";
  const pathname = usePathname();
  const { push } = useRouter();
  const [valueWd, setValueWd] = useState(0);
  const [errorMsg, setErrorMsg] = useState("");

  const {
    data: transactions,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["withdraw", page],
    queryFn: async () => {
      return await TransactionService.getWithdrawl({
        page: parseInt(page),
        page_size: 10,
      });
    },
  });

  const { data: client, isLoading: isLoadingClient } = useQuery({
    queryKey: ["clientProfile"],
    queryFn: async () => {
      return await TransactionService.getProfile();
    },
  });

  const { tableHeader } = useWithdraw({ currentPage: (((transactions?.meta.current_page as number) - 1) * 10) as number });

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", page.toString());
    push(`${pathname}?${params.toString()}`);
  };

  const { user } = useAuth();

  return (
    <BodyContent title="Penarikan">
      <div className="space-y-3">
        <div className="flex gap-3">
          <div className="bg-background shadow p-3 rounded-lg w-52">
            <p>Saldo di Ipaymu</p>
            {isLoadingClient ? "..." : <p className="font-bold">{formatCurrency(client?.data.saldo as any)}</p>}
          </div>
          <div className="bg-background shadow p-3 rounded-lg w-52">
            <p>Saldo Yang Bisa Ditarik</p>
            {isLoadingClient ? "..." : <p className="font-bold">{formatCurrency(client?.data.saldo_yang_bisa_ditarik as any)}</p>}
          </div>
        </div>
        <ModalAsync
          onConfirm={async () => {
            if (valueWd < 100000) {
              toast.error("Minimal penarikan Rp. 100.000");
              throw new Error("Minimal penarikan Rp. 100.000");
            }

            await TransactionService.addWithdrawl({ by: user?.name as string, jumlah: valueWd });
            setErrorMsg("");
            toast.success("Proses penarikan berhasil");
          }}
          title="Tarik Saldo"
          trigger={<Button className="w-52">Tarik Saldo</Button>}
        >
          <Input
            placeholder="Rp."
            value={valueWd}
            onChange={(e) => {
              const inputValue = e.target.value;
              if (inputValue === "") {
                setValueWd(0);
                return;
              }
              if (inputValue.startsWith("0")) {
                setValueWd(+inputValue);
                return;
              }
              if (/^[0-9]*$/.test(inputValue) && !inputValue.startsWith("0")) {
                setValueWd(+inputValue);
                setErrorMsg("");
              }
            }}
          />
          <span className="text-gray-400 text-sm">Minimal penarikan Rp. 100.000</span>
        </ModalAsync>
      </div>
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

export default WithdrawPage;
