import ModalConfirmAsync from "@/components/shared/modal-confirm-async";
import errorResponse from "@/lib/error";
import RoleService from "@/services/role/role.service";
import { RoleType } from "@/services/role/types";
import { useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { FaEdit, FaTrash } from "react-icons/fa";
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
      <Link href={`/core/roles/edit-role/${data.id}`} className="bg-success text-foreground p-2 rounded-lg">
        <FaEdit />
      </Link>
      <ModalConfirmAsync title="Hapus" description="Data yang dihapus akan hilang permanen, apakah yakin?" onConfirm={handleDelete}>
        <div className="bg-error cursor-pointer text-foreground p-2 rounded-lg">
          <FaTrash />
        </div>
      </ModalConfirmAsync>
    </div>
  );
}

export default ActionRole;
