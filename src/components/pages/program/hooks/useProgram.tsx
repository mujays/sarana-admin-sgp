"use client";
import { ColumnDef } from "@tanstack/react-table";
import { ProgramType } from "@/services/program/types";
import { formatCurrency } from "@/lib/utils";
import moment from "moment";
import "moment/locale/id";
import ActionProgram from "../components/action-program";
import ModalConfirmAsync from "@/components/shared/modal-confirm-async";
import { toast } from "sonner";
import errorResponse from "@/lib/error";
import { useQueryClient } from "@tanstack/react-query";
import ProgramService from "@/services/program/program.service";
import CheckPublish from "@/components/shared/check-publish";
import { useSearchParams } from "next/navigation";

function useProgram({ currentPage }: { currentPage: number }) {
  const queryClient = useQueryClient();
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";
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
      accessorKey: "price",
      header: "Harga Pre Order",
      cell: ({ row }) => {
        return <span className="whitespace-nowrap">{formatCurrency(row.original.harga_po)}</span>;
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
      accessorKey: "register",
      header: "Pendaftaran",
      cell: ({ row }) => {
        return (
          <span className="whitespace-nowrap">
            {row.original.start_pendaftaran && row.original.end_pendaftaran ? (
              <div>
                {moment(row.original.start_pendaftaran).format("LL")} - {moment(row.original.end_pendaftaran).format("LL")}
              </div>
            ) : (
              "-"
            )}
          </span>
        );
      },
    },
    {
      accessorKey: "program",
      header: "Pelaksanaan",
      cell: ({ row }) => {
        return (
          <span className="whitespace-nowrap">
            {row.original.start_program && row.original.end_program && (
              <div>
                {moment(row.original.start_program).format("LL")} - {moment(row.original.end_program).format("LL")}
              </div>
            )}
            {row.original.start_program && !row.original.end_program && <div>{moment(row.original.start_program).format("LL")}</div>}
          </span>
        );
      },
    },
    {
      accessorKey: "publish",
      header: "Publish",
      cell: ({ row }) => {
        return (
          <ModalConfirmAsync
            title="Publish"
            description={`Program akan di ${row.original.is_publish ? "unpublish" : "publish"}, apakah yakin?`}
            onConfirm={async () => {
              try {
                const res = await ProgramService.togglePublish(row.original.id, {
                  is_publish: !row.original.is_publish,
                });
                if (res.success) {
                  toast.success(`Berhasil di ${row.original.is_publish ? "unpublish" : "publish"}`);
                  await queryClient.invalidateQueries({ queryKey: ["program", row.original.id] });
                  await queryClient.invalidateQueries({ queryKey: ["programs", page] });
                }
              } catch (error: any) {
                errorResponse(error);
              }
            }}
          >
            <span className="cursor-pointer">
              <CheckPublish value={row.original.is_publish} />
            </span>
          </ModalConfirmAsync>
        );
      },
    },
    {
      header: "Action",
      enableHiding: false,
      cell: ({ row }) => {
        return <ActionProgram data={row.original} />;
      },
    },
  ];

  return {
    programHeader,
  };
}

export default useProgram;
