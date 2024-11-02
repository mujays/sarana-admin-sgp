import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { FaPencil } from "react-icons/fa6";
import { useParams, useSearchParams } from "next/navigation";
import { AddOnsType } from "@/services/addons/type.";
import { useQueryClient } from "@tanstack/react-query";
import ModalConfirmAsync from "@/components/shared/modal-confirm-async";
import { FaTrash } from "react-icons/fa";
import errorResponse from "@/lib/error";
import { toast } from "sonner";
import AddOnsService from "@/services/addons/addons.service";
import CheckPublish from "@/components/shared/check-publish";

function useAddOns({ currentPage }: { currentPage: number }) {
  const queryClient = useQueryClient();
  const searchParams = useSearchParams();
  const { programId } = useParams();
  const page = searchParams.get("page") ?? "1";
  const tableHeader: ColumnDef<AddOnsType>[] = [
    {
      accessorKey: "no",
      header: "No",
      cell: (props) => {
        const row = props.row.index + 1;
        return row + currentPage;
      },
    },
    {
      accessorKey: "nama",
      header: "Nama Add Ons",
      cell: ({ row }) => {
        return <span className="whitespace-nowrap">{row.original.nama}</span>;
      },
    },
    {
      accessorKey: "harga",
      header: "Harga",
      cell: ({ row }) => {
        return <span className="whitespace-nowrap">{row.original.harga}</span>;
      },
    },
    {
      accessorKey: "publish",
      header: "Publish",
      cell: ({ row }) => {
        return (
          <ModalConfirmAsync
            title="Publish"
            description={`Add Ons akan di ${row.original.is_publish ? "unpublish" : "publish"}, apakah yakin?`}
            onConfirm={async () => {
              try {
                const res = await AddOnsService.togglePublish(row.original.id, {
                  is_publish: !row.original.is_publish,
                });
                if (res.success) {
                  toast.success(`Berhasil di ${row.original.is_publish ? "unpublish" : "publish"}`);
                  await queryClient.invalidateQueries({ queryKey: ["addOnsDetail", row.original.id] });
                  await queryClient.invalidateQueries({ queryKey: ["add-ons", +programId, page] });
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
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        return <span className="whitespace-nowrap">{row.original.status}</span>;
      },
    },
    {
      header: "Action",
      enableHiding: false,
      cell: ({ row }) => {
        return <ActionAddOns id={row.original.id} />;
      },
    },
  ];

  return {
    tableHeader,
  };
}

function ActionAddOns({ id }: { id: number }) {
  const queryClient = useQueryClient();
  const { programId } = useParams();

  const handleDelete = async () => {
    try {
      const res = await AddOnsService.delete(id);
      if (res.success) {
        queryClient.invalidateQueries({ queryKey: ["addOns"] });
        toast.success("Berhasil Dihapus");
      }
    } catch (error: any) {
      errorResponse(error);
    }
  };

  return (
    <div className="flex items-center gap-3">
      <Link href={`/program/list/${programId}/add-ons/edit/${id}`} className="cursor-pointer text-white p-2 rounded-lg bg-violet-500 text-foreground">
        <FaPencil className="w-4 h-4" />
      </Link>
      <ModalConfirmAsync title="Hapus" description="Data yang dihapus akan hilang permanen, apakah yakin?" onConfirm={handleDelete}>
        <div className="bg-error cursor-pointer text-foreground p-2 rounded-lg">
          <FaTrash />
        </div>
      </ModalConfirmAsync>
    </div>
  );
}

export default useAddOns;
