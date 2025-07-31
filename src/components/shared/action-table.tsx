import ModalConfirmAsync from "@/components/shared/modal-confirm-async";
import Link from "next/link";
import { FaEdit, FaTrash } from "react-icons/fa";

type Props = {
  pathEdit: string;
  handleDelete: () => Promise<void>;
};

function ActionTable({ pathEdit, handleDelete }: Props) {
  return (
    <div className="flex gap-3">
      <Link href={pathEdit}>
        <FaEdit className="w-5 h-5 text-yellow-800" />
      </Link>
      <ModalConfirmAsync
        title="Hapus"
        description="Data yang dihapus akan hilang permanen, apakah yakin?"
        onConfirm={handleDelete}
      >
        <FaTrash className="w-5 h-5 text-red-500 cursor-pointer" />
      </ModalConfirmAsync>
    </div>
  );
}

export default ActionTable;
