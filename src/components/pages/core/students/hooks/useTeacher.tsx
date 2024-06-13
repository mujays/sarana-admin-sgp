import { ColumnDef } from "@tanstack/react-table";
import { StudentType } from "@/services/user/types";

function useStudent({ currentPage }: { currentPage: number }) {
  const userHeader: ColumnDef<StudentType>[] = [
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
    // {
    //   accessorKey: "status",
    //   header: "Status",
    //   cell: ({ row }) => {
    //     return <span className="whitespace-nowrap capitalize">{row.original.status}</span>;
    //   },
    // },
    // {
    //   accessorKey: "phone",
    //   header: "Telepon",
    //   cell: ({ row }) => {
    //     return <span className="whitespace-nowrap">{row.original.phone}</span>;
    //   },
    // },
    // {
    //   header: "Action",
    //   enableHiding: false,
    //   cell: ({ row }) => {
    //     return <ActionTeacher data={row.original} />;
    //   },
    // },
  ];

  return {
    userHeader,
  };
}

export default useStudent;
