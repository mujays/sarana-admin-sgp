import ModalConfirmAsync from "@/components/shared/modal-confirm-async";
import errorResponse from "@/lib/error";
import { StudentType } from "@/services/user/types";
import UserService from "@/services/user/user.service";
import { useQueryClient } from "@tanstack/react-query";
import { FaTrash } from "react-icons/fa";
import { toast } from "sonner";

type Props = {
  data: StudentType;
};

function ActionStudent({ data }: Props) {
  const queryClient = useQueryClient();

  const handleDelete = async () => {
    try {
      const res = await UserService.deleteStudent(data.id);
      if (res.success) {
        queryClient.invalidateQueries({ queryKey: ["students"] });
        toast.success("Berhasil Dihapus");
      }
    } catch (error: any) {
      errorResponse(error);
    }
  };

  return (
    <div className="flex gap-3">
      <ModalConfirmAsync title="Hapus" description="Data yang dihapus akan hilang permanen, apakah yakin?" onConfirm={handleDelete}>
        <div className="bg-error cursor-pointer text-white p-2 rounded-lg">
          <FaTrash />
        </div>
      </ModalConfirmAsync>
    </div>
  );
}

export default ActionStudent;
