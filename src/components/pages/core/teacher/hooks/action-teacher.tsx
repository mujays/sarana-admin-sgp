import ModalConfirmAsync from "@/components/shared/modal-confirm-async";
import errorResponse from "@/lib/error";
import { TeacherType } from "@/services/user/types";
import UserService from "@/services/user/user.service";
import { NotePencilIcon, TrashIcon } from "@phosphor-icons/react";
import { useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { toast } from "sonner";

type Props = {
  data: TeacherType;
};

function ActionTeacher({ data }: Props) {
  const queryClient = useQueryClient();

  const handleDelete = async () => {
    try {
      const res = await UserService.deleteTeacher(data.id);
      if (res.success) {
        queryClient.invalidateQueries({ queryKey: ["teachers"] });
        toast.success("Berhasil Dihapus");
      }
    } catch (error: any) {
      errorResponse(error);
    }
  };

  return (
    <div className="flex gap-3">
      <Link
        href={`/core/teachers/edit-teacher/${data.id}`}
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

export default ActionTeacher;
