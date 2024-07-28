"use client";
import { ColumnDef } from "@tanstack/react-table";
import "moment/locale/id";
import { formatCurrency } from "@/lib/utils";
import moment from "moment";
import { TransactionType } from "@/services/transaction/types";

function useTransaction({ currentPage }: { currentPage: number }) {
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
      accessorKey: "program",
      header: "Program",
      cell: ({ row }) => {
        return <span className="whitespace-nowrap capitalize">{row.original.program?.title}</span>;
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
        return <span className="whitespace-nowrap">{row.original.payment_at ? moment(row.original.payment_at).format("LL") : "-"}</span>;
      },
    },
  ];

  return {
    tableHeader,
  };
}

export default useTransaction;
