"use client";
import { ColumnDef } from "@tanstack/react-table";
import ActionRole from "./action-role";
import { RoleType } from "@/services/role/types";

function useRoles({ currentPage }: { currentPage: number }) {
  const roleHeader: ColumnDef<RoleType>[] = [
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
      header: "Role",
      cell: ({ row }) => {
        return <span className="whitespace-nowrap">{row.original.nama}</span>;
      },
    },
    {
      header: "Action",
      enableHiding: false,
      cell: ({ row }) => {
        return <ActionRole data={row.original} />;
      },
    },
  ];

  return {
    roleHeader,
  };
}

export default useRoles;
