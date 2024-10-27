"use client";
import { DataTable } from "@/components/shared/datatable";
import Paginate from "@/components/shared/paginate";
import TransactionService from "@/services/transaction/transaction.service";
import { useQuery } from "@tanstack/react-query";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import useTransaction from "./hooks/useTransaction";
import BodyContent from "@/components/shared/layout/body-content";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/shared/popover";
import { Button } from "@/components/shared/button";
import { cn } from "@/lib/utils";
import { CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/shared/ui/calendar";
import { DateRange } from "react-day-picker";
import { useState } from "react";
import moment from "moment";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/shared/select";
import { Tabs } from "antd";

function TransactionPage() {
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";
  const { push } = useRouter();

  const type = searchParams.get("type") ?? "program";
  const pathname = usePathname();

  const [date, setDate] = useState<DateRange | undefined>();
  const [status, setStatus] = useState<string>("");

  const {
    data: transactions,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["transactions", page, date?.from, date?.to, status, type],
    queryFn: async () => {
      return await TransactionService.getAll({
        page: parseInt(page),
        page_size: 10,
        with: type === "program" ? "program,member" : "addons,member",
        ...(date?.from && { from: moment(date?.from).format("YYYY-MM-DD") }),
        ...(date?.from && { to: moment(date?.to).format("YYYY-MM-DD") }),
        ...(status && { status }),
        trans: type,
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
      <div>
        <Tabs
          activeKey={type}
          onChange={(key) => {
            const params = new URLSearchParams(searchParams);
            params.set("type", key);
            params.delete("page");
            push(`${pathname}?${params.toString()}`);
          }}
          items={[
            {
              label: "Program",
              key: "program",
            },
            {
              label: "Add Ons",
              key: "addOns",
            },
          ]}
        />
        <div className="bg-background p-2 rounded-lg mb-3 flex gap-3">
          <Popover>
            <PopoverTrigger asChild>
              <Button id="date" variant={"form"} className={cn("w-[300px] justify-start text-left font-normal", !date && "text-muted-foreground")}>
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date?.from ? (
                  date.to ? (
                    <>
                      {moment(date.from).format("LL")} - {moment(date.to).format("LL")}
                    </>
                  ) : (
                    moment(date.from).format("LL")
                  )
                ) : (
                  <span>Pilih Tanggal</span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar initialFocus mode="range" defaultMonth={date?.from} selected={date} onSelect={setDate} numberOfMonths={2} />
            </PopoverContent>
          </Popover>
          <Select
            onValueChange={(val) => {
              setStatus(val);
            }}
            value={status}
          >
            <SelectTrigger className="w-[280px]">
              <SelectValue placeholder="Pilih Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={"Berhasil"}>Berhasil</SelectItem>
              <SelectItem value={"Pending"}>Pending</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={() => [setDate(undefined), setStatus("")]} className="bg-red-500 hover:bg-red-600">
            Reset
          </Button>
        </div>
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
