"use client";
import { ColumnDef } from "@tanstack/react-table";
import "moment/locale/id";
import { formatCurrency } from "@/lib/utils";
import moment from "moment";
import { TransactionType } from "@/services/transaction/types";
import { useSearchParams } from "next/navigation";

function useTransaction({ currentPage }: { currentPage: number }) {
  const searchParams = useSearchParams();
  const type = searchParams.get("type") ?? "program";

  const tableHeader: ColumnDef<TransactionType>[] = [
    {
      accessorKey: "no",
      header: "No",
      cell: (props) => {
        const row = props.row.index + 1;
        return row + currentPage;
      },
    },
    {
      accessorKey: "id",
      header: "Transaksi ID",
      cell: ({ row }) => {
        return <span className="whitespace-nowrap capitalize">{row.original.transaction_id_ipaymu ? row.original.transaction_id_ipaymu : "-"}</span>;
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
      accessorKey: type === "program" ? "program" : "addons",
      header: type === "program" ? "Program" : "Addons",
      cell: ({ row }) => {
        return <span className="whitespace-nowrap capitalize">{type === "program" ? row.original.program?.title : row.original.addons?.nama}</span>;
      },
    },
    {
      accessorKey: "buyer",
      header: "Nama Pembeli",
      cell: ({ row }) => {
        return <span className="whitespace-nowrap capitalize">{row.original.member?.name}</span>;
      },
    },
    {
      accessorKey: "price",
      header: "Harga Kotor",
      cell: ({ row }) => {
        return <span className="whitespace-nowrap">{formatCurrency(row.original.buyer_payment)}</span>;
      },
    },
    {
      accessorKey: "netprice",
      header: "Harga Bersih",
      cell: ({ row }) => {
        return <span className="whitespace-nowrap">{formatCurrency(row.original.net_payment)}</span>;
      },
    },
    {
      accessorKey: "method",
      header: "Metode Pembayaran",
      cell: ({ row }) => {
        return <span className="whitespace-nowrap uppercase">{row.original.payment_method ? row.original.payment_method : "-"}</span>;
      },
    },

    {
      accessorKey: "date",
      header: "Tanggal",
      cell: ({ row }) => {
        return <span className="whitespace-nowrap">{row.original.created_at ? moment(row.original.created_at).format("LL") : "-"}</span>;
      },
    },
  ];

  return {
    tableHeader,
  };
}

export default useTransaction;
