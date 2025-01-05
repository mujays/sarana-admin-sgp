"use client";
import { formatCurrency } from "@/lib/utils";
import { TransactionType } from "@/services/transaction/types";
import { ColumnDef } from "@tanstack/react-table";
import { Image, Tag } from "antd";
import moment from "moment";
import "moment/locale/id";
import { useSearchParams } from "next/navigation";
import { ConfirmPayment } from "../components/confirm-payment";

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
        return (
          <span className="whitespace-nowrap capitalize">
            {row.original.transaction_id_ipaymu
              ? row.original.transaction_id_ipaymu
              : "-"}
          </span>
        );
      },
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        return row.original.status.toLowerCase() === "berhasil" ? (
          <Tag color="green" className="capitalize">
            {row.original.status}
          </Tag>
        ) : row.original.status.toLowerCase() === "pending" ? (
          <Tag color="orange" className="capitalize">
            {row.original.status}
          </Tag>
        ) : (
          <Tag color="red" className="capitalize">
            {row.original.status}
          </Tag>
        );
      },
    },
    {
      accessorKey: type === "program" ? "program" : "addons",
      header: type === "program" ? "Program" : "Addons",
      cell: ({ row }) => {
        return (
          <span className="whitespace-nowrap capitalize">
            {type === "program"
              ? row.original.program?.title
              : row.original.addons?.nama}
          </span>
        );
      },
    },
    {
      accessorKey: "buyer",
      header: "Nama Pembeli",
      cell: ({ row }) => {
        return (
          <span className="whitespace-nowrap capitalize">
            {row.original.member?.name}
          </span>
        );
      },
    },
    {
      accessorKey: "price",
      header: "Harga Kotor",
      cell: ({ row }) => {
        return (
          <span className="whitespace-nowrap">
            {formatCurrency(row.original.buyer_payment)}
          </span>
        );
      },
    },
    {
      accessorKey: "netprice",
      header: "Harga Bersih",
      cell: ({ row }) => {
        return (
          <span className="whitespace-nowrap">
            {formatCurrency(row.original.net_payment)}
          </span>
        );
      },
    },
    {
      accessorKey: "method",
      header: "Metode Pembayaran",
      cell: ({ row }) => {
        return (
          <span className="whitespace-nowrap uppercase">
            {row.original.payment_method ? row.original.payment_method : "-"}
          </span>
        );
      },
    },
    {
      accessorKey: "bukti_transfer",
      header: "Bukti Transfer",
      cell: ({ row }) => {
        return row.original.bukti_transfer ? (
          <Image
            src={row.original.bukti_transfer}
            className="!w-20 !h-20 object-cover"
            alt="bukti transfer"
          />
        ) : (
          "-"
        );
      },
    },

    {
      accessorKey: "date",
      header: "Tanggal",
      cell: ({ row }) => {
        return (
          <span className="whitespace-nowrap">
            {row.original.created_at
              ? moment(row.original.created_at).format("LL")
              : "-"}
          </span>
        );
      },
    },
    {
      accessorKey: "action",
      header: "Konfirmasi",
      cell: ({ row }) => {
        return row.original.payment_method === "transfer_manual" &&
          row.original.status === "pending" ? (
          <div className="flex gap-2">
            <ConfirmPayment status="berhasil" transactionId={row.original.id} />
            <ConfirmPayment status="gagal" transactionId={row.original.id} />
          </div>
        ) : (
          "-"
        );
      },
    },
  ];

  return {
    tableHeader,
  };
}

export default useTransaction;
