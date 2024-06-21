"use client";
import { ColumnDef } from "@tanstack/react-table";
import { ProgramType } from "@/services/program/types";
import { formatCurrency } from "@/lib/utils";
import moment from "moment";
import "moment/locale/id";

function useProgram({ currentPage }: { currentPage: number }) {
  const programHeader: ColumnDef<ProgramType>[] = [
    {
      accessorKey: "no",
      header: "No",
      cell: (props) => {
        const row = props.row.index + 1;
        return row + currentPage;
      },
    },
    {
      accessorKey: "name",
      header: "Nama Program",
      cell: ({ row }) => {
        return <span className="whitespace-nowrap capitalize">{row.original.title}</span>;
      },
    },
    {
      accessorKey: "type",
      header: "Tipe Program",
      cell: ({ row }) => {
        return <span className="whitespace-nowrap">{row.original.tipe}</span>;
      },
    },
    {
      accessorKey: "price",
      header: "Harga",
      cell: ({ row }) => {
        return <span className="whitespace-nowrap">{formatCurrency(row.original.harga)}</span>;
      },
    },
    {
      accessorKey: "state",
      header: "Status",
      cell: ({ row }) => {
        return <span className="whitespace-nowrap">{row.original.status}</span>;
      },
    },
    {
      accessorKey: "createdAt",
      header: "Created At",
      cell: ({ row }) => {
        return <span className="whitespace-nowrap">{moment(row.original.created_at).format("LL")}</span>;
      },
    },
    {
      accessorKey: "publishedAt",
      header: "Tanggal Publish",
      cell: ({ row }) => {
        return <span className="whitespace-nowrap">{row.original.published_at ? moment(row.original.published_at).format("LL") : "-"}</span>;
      },
    },
    // {
    //   header: "Action",
    //   enableHiding: false,
    //   cell: ({ row }) => {
    //     return <ActionRole data={row.original} />;
    //   },
    // },
  ];

  return {
    programHeader,
  };
}

export default useProgram;
