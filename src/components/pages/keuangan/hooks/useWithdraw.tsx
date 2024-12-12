"use client";
import { ColumnDef } from "@tanstack/react-table";
import "moment/locale/id";
import { formatCurrency } from "@/lib/utils";
import { WithdrawType } from "@/services/transaction/types";
import ModalConfirmAsync from "@/components/shared/modal-confirm-async";
import { TrashIcon } from "lucide-react";
import TransactionService from "@/services/transaction/transaction.service";
import errorResponse from "@/lib/error";
import moment from "moment";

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
        return (
          <span className="whitespace-nowrap capitalize">
            {row.original.status}
          </span>
        );
      },
    },
    {
      accessorKey: "name",
      header: "Nama",
      cell: ({ row }) => {
        return (
          <span className="whitespace-nowrap capitalize">
            {row.original.by}
          </span>
        );
      },
    },
    {
      accessorKey: "price",
      header: "Harga",
      cell: ({ row }) => {
        return (
          <span className="whitespace-nowrap">
            {formatCurrency(row.original.jumlah)}
          </span>
        );
      },
    },
    {
      accessorKey: "trf",
      header: "Waktu Transfer",
      cell: ({ row }) => {
        return (
          <span className="whitespace-nowrap">
            {row.original.transfer_at
              ? moment(row.original.transfer_at).format("LLLL")
              : "-"}
          </span>
        );
      },
    },
    {
      accessorKey: "fee",
      header: "Biaya Penarikan",
      cell: ({ row }) => {
        return (
          <span className="whitespace-nowrap">
            {formatCurrency(row.original.biaya_penarikan)}
          </span>
        );
      },
    },
    {
      header: "Action",
      enableHiding: false,
      cell: ({ row }) => {
        return row.original.status.toLowerCase() === "pending" ? (
          <ModalConfirmAsync
            onConfirm={async () => {
              try {
                await TransactionService.deleteWithdrawl(row.original.id);
              } catch (error: any) {
                errorResponse(error);
              }
            }}
            title="Hapus Penarikan"
          >
            <TrashIcon className="w-4 h-4 cursor-pointer text-destructive" />
          </ModalConfirmAsync>
        ) : null;
      },
    },
  ];

  return {
    tableHeader,
  };
}

export default useWithdraw;
