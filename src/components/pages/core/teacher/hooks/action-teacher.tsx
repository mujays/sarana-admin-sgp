import ModalConfirmAsync from "@/components/shared/modal-confirm-async";
import errorResponse from "@/lib/error";
import { TeacherType } from "@/services/user/types";
import UserService from "@/services/user/user.service";
import { useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { FaEdit, FaTrash } from "react-icons/fa";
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
      <Link href={`/core/teachers/edit-teacher/${data.id}`} className="bg-success text-foreground p-2 rounded-lg">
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

export default ActionTeacher;
