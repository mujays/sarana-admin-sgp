"use client";
import { ColumnDef } from "@tanstack/react-table";
import "moment/locale/id";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Button } from "@/components/shared/button";
import { ForumType } from "@/services/program/types";
import { PencilIcon, Trash } from "lucide-react";
import ModalConfirmAsync from "@/components/shared/modal-confirm-async";
import { toast } from "sonner";
import errorResponse from "@/lib/error";
import { useQueryClient } from "@tanstack/react-query";
import ProgramService from "@/services/program/program.service";

function useForum({ currentPage }: { currentPage: number }) {
  const { programId } = useParams();
  const queryClient = useQueryClient();

  const column: ColumnDef<ForumType>[] = [
    {
      accessorKey: "no",
      header: "No",
      cell: (props) => {
        const row = props.row.index + 1;
        return row + currentPage;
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
      accessorKey: "is_active",
      header: "Status",
      cell: ({ row }) => {
        return (
          <span
            className={`whitespace-nowrap px-2 py-1 rounded text-xs ${
              row.original.is_active
                ? "bg-green-100 text-green-800"
                : "bg-red-100 text-red-800"
            }`}
          >
            {row.original.is_active ? "Aktif" : "Tidak Aktif"}
          </span>
        );
      },
    },
    {
      header: "Action",
      enableHiding: false,
      cell: ({ row }) => {
        return (
          <div className="flex">
            <Button asChild size="sm" variant="link">
              <Link
                href={`/program/list/${programId}/forum/${row.original.id}/edit`}
                className="cursor-pointer text-white p-2 rounded-lg"
              >
                <PencilIcon className="w-4 h-4 text-orange-500" />
              </Link>
            </Button>
            <ModalConfirmAsync
              title="Hapus Forum"
              description="Apakah anda yakin ingin menghapus forum ini?"
              onConfirm={async () => {
                try {
                  const response = await ProgramService.deleteForum(
                    parseInt(programId as string),
                    row.original.id
                  );
                  if (response.success) {
                    toast.success("Forum berhasil dihapus");
                    queryClient.invalidateQueries({
                      queryKey: ["forums", programId],
                    });
                  }
                } catch (error: any) {
                  errorResponse(error);
                }
              }}
            >
              <Button size="sm" variant="link">
                <Trash className="text-red-500 w-4 h-4" />
              </Button>
            </ModalConfirmAsync>
          </div>
        );
      },
    },
  ];

  return {
    column,
  };
}

export default useForum;
