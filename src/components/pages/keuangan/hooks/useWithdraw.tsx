"use client";
import { ColumnDef } from "@tanstack/react-table";
import "moment/locale/id";
import { formatCurrency } from "@/lib/utils";
import { WithdrawType } from "@/services/transaction/types";
import { TrashIcon } from "lucide-react";

function useWithdraw({ currentPage }: { currentPage: number }) {
  const tableHeader: ColumnDef<WithdrawType>[] = [
    {
      accessorKey: "no",
      header: "No",
      cell: (props) => {
        const row = props.row.index + 1;
        return row + currentPage;
      },
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        return <span className="whitespace-nowrap capitalize">{row.original.status}</span>;
      },
    },
    {
      accessorKey: "name",
      header: "Nama",
      cell: ({ row }) => {
        return <span className="whitespace-nowrap capitalize">{row.original.by}</span>;
      },
    },
    {
      accessorKey: "price",
      header: "Harga",
      cell: ({ row }) => {
        return <span className="whitespace-nowrap">{formatCurrency(row.original.jumlah)}</span>;
      },
    },
    {
      accessorKey: "fee",
      header: "Biaya Penarikan",
      cell: ({ row }) => {
        return <span className="whitespace-nowrap">{formatCurrency(row.original.biaya_penarikan)}</span>;
      },
    },
    {
      header: "Action",
      enableHiding: false,
      cell: ({ row }) => {
        return row.original.status.toLowerCase() === "pending" ? <TrashIcon className="w-4 h-4 cursor-pointer text-destructive" /> : null;
      },
    },
  ];

  return {
    tableHeader,
  };
}

export default useWithdraw;
