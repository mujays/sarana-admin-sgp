import ModalConfirmAsync from "@/components/shared/modal-confirm-async";
import errorResponse from "@/lib/error";
import RoleService from "@/services/role/role.service";
import { RoleType } from "@/services/role/types";
import { NotePencilIcon, TrashIcon } from "@phosphor-icons/react";
import { useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { toast } from "sonner";

type Props = {
  data: RoleType;
};

function ActionRole({ data }: Props) {
  const queryClient = useQueryClient();

  const handleDelete = async () => {
    try {
      const res = await RoleService.delete(data.id);
      if (res.success) {
        queryClient.invalidateQueries({ queryKey: ["roles"] });
        toast.success("Berhasil Dihapus");
      }
    } catch (error: any) {
      errorResponse(error);
    } finally {
    }
  };

  return (
    <div className="flex gap-3">
      <Link
        href={`/core/roles/edit-role/${data.id}`}
        className="text-yellow-900 flex items-center gap-1"
      >
        <NotePencilIcon />
        <span>Edit</span>
      </Link>

      <ModalConfirmAsync
        title="Hapus"
        description="Data yang dihapus akan hilang permanen, apakah yakin?"
        onConfirm={handleDelete}
      >
        <div className="text-red-500 flex items-center gap-1 cursor-pointer">
          <TrashIcon />
          <span>Hapus</span>
        </div>
      </ModalConfirmAsync>
    </div>
  );
}

export default ActionRole;
