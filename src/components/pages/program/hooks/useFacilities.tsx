"use client";
import { ColumnDef } from "@tanstack/react-table";
import "moment/locale/id";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Button } from "@/components/shared/button";
import { FacilitiesType } from "@/services/program/types";
import { FACILITIES_ICONS } from "@/lib/icons";
import { PencilIcon } from "lucide-react";

function useFacilities({ currentPage }: { currentPage: number }) {
  const { programId } = useParams();
  const column: ColumnDef<FacilitiesType>[] = [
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
      accessorKey: "description",
      header: "Deskripsi",
      cell: ({ row }) => {
        return (
          <span className="whitespace-nowrap">
            {row.original.description || "-"}
          </span>
        );
      },
    },
    {
      accessorKey: "icon",
      header: "Ikon",
      cell: ({ row }) => {
        return (
          <span className="whitespace-nowrap">
            {FACILITIES_ICONS.find((icon) => icon.name === row.original.icon)
              ?.icon || "-"}
          </span>
        );
      },
    },
    {
      header: "Action",
      enableHiding: false,
      cell: ({ row }) => {
        return (
          <Button asChild size="sm" variant="link">
            <Link
              href={`/program/list/${programId}/fasilitas/${row.original.id}/edit`}
              className="cursor-pointer text-white p-2 rounded-lg"
            >
              <PencilIcon className="w-4 h-4 text-orange-500" />
            </Link>
          </Button>
        );
      },
    },
  ];

  return {
    column,
  };
}

export default useFacilities;
