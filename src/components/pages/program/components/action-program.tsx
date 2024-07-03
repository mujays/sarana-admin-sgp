import ModalConfirmAsync from "@/components/shared/modal-confirm-async";
import errorResponse from "@/lib/error";
import ProgramService from "@/services/program/program.service";
import { ProgramType } from "@/services/program/types";
import { useQueryClient } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import { FaEdit, FaEye, FaTrash } from "react-icons/fa";
import { toast } from "sonner";
import { useState } from "react";
import Link from "next/link";

type Props = {
  data: ProgramType;
};

function ActionProgram({ data }: Props) {
  const queryClient = useQueryClient();
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";
  const [isEdit, setIsEdit] = useState(false);

  const toggleEdit = () => {
    setIsEdit(!isEdit);
  };

  const handleDelete = async () => {
    try {
      const res = await ProgramService.delete(data.id);
      if (res.success) {
        queryClient.invalidateQueries({ queryKey: ["programs", page] });
        toast.success("Program Berhasil Dihapus");
      }
    } catch (error: any) {
      errorResponse(error);
    } finally {
    }
  };

  return (
    <div className="flex gap-3">
      <Link href={`/program/list/${data.id}/detail`} className="bg-violet-500 cursor-pointer text-white p-2 rounded-lg">
        <FaEye />
      </Link>
      <Link href={`/program/edit/${data.id}`} className="bg-success cursor-pointer text-foreground p-2 rounded-lg">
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

export default ActionProgram;
