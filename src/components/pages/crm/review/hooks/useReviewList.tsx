"use client";
import { ColumnDef } from "@tanstack/react-table";
import "moment/locale/id";
import { ReviewType } from "@/services/user/types";
import moment from "moment";
import { Checkbox } from "antd";
import { DeleteReview } from "../components/delete-review";

function useReviewList({
  currentPage,
  selectedIds,
  handleChangeSelected,
  handleChangeSelectedAll,
  isCheckedAll,
}: {
  currentPage: number;
  isCheckedAll: boolean;
  selectedIds: number[];
  handleChangeSelected: (id: number) => void;
  handleChangeSelectedAll: (val: boolean) => void;
}) {
  const tableHeader: ColumnDef<ReviewType>[] = [
    {
      accessorKey: "del",
      header: (
        <Checkbox
          checked={isCheckedAll}
          onChange={(val) => {
            handleChangeSelectedAll(val.target.checked);
          }}
        />
      ) as any,
      cell: ({ row }) => {
        return (
          <Checkbox
            onChange={(e) => {
              handleChangeSelected(row.original.id);
            }}
            checked={selectedIds.includes(row.original.id)}
          />
        );
      },
    },

    {
      accessorKey: "id",
      header: "ID",
      cell: ({ row }) => {
        return <span className="whitespace-nowrap">{row.original.id}</span>;
      },
    },

    {
      accessorKey: "title",
      header: "Judul",
      cell: ({ row }) => {
        return (
          <span className="whitespace-nowrap capitalize">
            {row.original.title}
          </span>
        );
      },
    },

    {
      accessorKey: "content",
      header: "Konten",
      cell: ({ row }) => {
        return (
          <span className="max-w-xs truncate">{row.original.content}</span>
        );
      },
    },

    {
      accessorKey: "created_at",
      header: "Tanggal Dibuat",
      cell: ({ row }) => {
        return (
          <span className="whitespace-nowrap">
            {row.original.created_at
              ? moment(row.original.created_at).format("DD/MM/YYYY HH:mm")
              : "-"}
          </span>
        );
      },
    },

    {
      accessorKey: "action",
      header: "Aksi",
      cell: ({ row }) => {
        return (
          <div className="flex items-center gap-2">
            <DeleteReview reviewId={row.original.id} />
          </div>
        );
      },
    },
  ];

  return {
    tableHeader,
  };
}

export default useReviewList;
