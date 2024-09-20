import { ColumnDef } from "@tanstack/react-table";
import { dateUTC } from "@/lib/utils";
import { FillQuizType } from "@/services/quiz/types";
import "moment/locale/id";

function useResult({ currentPage }: { currentPage: number }) {
  const tableHeader: ColumnDef<FillQuizType>[] = [
    {
      accessorKey: "no",
      header: "No",
      cell: (props) => {
        const row = props.row.index + 1;
        return row + currentPage;
      },
    },
    {
      accessorKey: "memberName",
      header: "Nama Siswa",
      cell: ({ row }) => {
        return <span className="whitespace-nowrap">{row.original.member?.name}</span>;
      },
    },
    {
      accessorKey: "time",
      header: "Waktu Selesai",
      cell: ({ row }) => {
        return <span className="whitespace-nowrap">{row.original.end_at ? dateUTC(row.original.end_at).format("LLLL") : "-"}</span>;
      },
    },
  ];

  return {
    tableHeader,
  };
}

export default useResult;
