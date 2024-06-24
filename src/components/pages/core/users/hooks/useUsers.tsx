import { ColumnDef } from "@tanstack/react-table";
import ActionUser from "./action-user";
import { UserType } from "@/services/user/types";

function useUsers({ currentPage }: { currentPage: number }) {
  const userHeader: ColumnDef<UserType>[] = [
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
        return <span className="whitespace-nowrap">{row.original.name}</span>;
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
      header: "Action",
      enableHiding: false,
      cell: ({ row }) => {
        return <ActionUser data={row.original} />;
      },
    },
  ];

  return {
    userHeader,
  };
}

export default useUsers;
