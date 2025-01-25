import { ColumnDef } from "@tanstack/react-table";
import { dateUTC } from "@/lib/utils";
import { FillQuizType } from "@/services/quiz/types";
import "moment/locale/id";
import { Button } from "@/components/shared/button";
import Link from "next/link";
import { usePathname } from "next/navigation";

function useResult({ currentPage }: { currentPage: number }) {
  const pathname = usePathname();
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
        return (
          <span className="whitespace-nowrap">{row.original.member?.name}</span>
        );
      },
    },
    {
      accessorKey: "time",
      header: "Waktu Selesai",
      cell: ({ row }) => {
        return (
          <span className="whitespace-nowrap">
            {row.original.end_at
              ? dateUTC(row.original.end_at).format("LLLL")
              : "-"}
          </span>
        );
      },
    },
    {
      accessorKey: "action",
      header: "Aksi",
      cell: ({ row }) => {
        if (!row.original.end_at) {
          return null;
        }
        return (
          <Button asChild variant="violet">
            <Link href={`${pathname}/${row.original.id}`}>Lihat Hasil</Link>
          </Button>
        );
      },
    },
  ];

  return {
    tableHeader,
  };
}

export default useResult;
