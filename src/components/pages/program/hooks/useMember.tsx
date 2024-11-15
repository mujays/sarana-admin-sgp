"use client";
import { ColumnDef } from "@tanstack/react-table";
import "moment/locale/id";
import { StudentType } from "@/services/user/types";
import Link from "next/link";
import { useParams } from "next/navigation";
import { FaEye } from "react-icons/fa";
import { Button } from "@/components/shared/button";
import CheckComponents from "@/components/shared/check-component";

function useMember({ currentPage }: { currentPage: number }) {
  const { programId } = useParams();
  const tableHeader: ColumnDef<StudentType>[] = [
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
      header: "Nama",
      cell: ({ row }) => {
        return (
          <span className="whitespace-nowrap capitalize">
            {row.original.name}
          </span>
        );
      },
    },
    {
      accessorKey: "email",
      header: "Email",
      cell: ({ row }) => {
        return <span className="whitespace-nowrap">{row.original.email}</span>;
      },
    },
    {
      accessorKey: "noHp",
      header: "Nomor HP",
      cell: ({ row }) => {
        return <span className="whitespace-nowrap">{row.original.phone}</span>;
      },
    },
    {
      accessorKey: "state",
      header: "Status",
      cell: ({ row }) => {
        return (
          <CheckComponents
            value={row.original.status.toLocaleLowerCase() === "aktif"}
          />
        );
      },
    },
    {
      header: "Action",
      enableHiding: false,
      cell: ({ row }) => {
        return (
          <Button asChild size="sm" variant="violet">
            <Link
              href={`/program/list/${programId}/members/${row.original.id}`}
              className="cursor-pointer text-white p-2 rounded-lg"
            >
              <FaEye className="w-5 h-5" />
            </Link>
          </Button>
        );
      },
    },
  ];

  return {
    tableHeader,
  };
}

export default useMember;
