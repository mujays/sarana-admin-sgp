import { ColumnDef } from "@tanstack/react-table";
import { AbsenceType } from "@/services/program/types";
import { dateUTC } from "@/lib/utils";

function useAbsence({ currentPage }: { currentPage: number }) {
  const tableHeader: ColumnDef<AbsenceType>[] = [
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
      accessorKey: "name",
      header: "Nama Modul",
      cell: ({ row }) => {
        return <span className="whitespace-nowrap">{row.original.module?.nama}</span>;
      },
    },
    {
      accessorKey: "time",
      header: "Waktu Absen",
      cell: ({ row }) => {
        return <span className="whitespace-nowrap">{dateUTC(row.original.waktu_hadir).format("LLLL")}</span>;
      },
    },
  ];

  return {
    tableHeader,
  };
}

export default useAbsence;
