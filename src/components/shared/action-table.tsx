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
      <Link href={pathEdit} className="bg-success text-foreground p-2 rounded-lg">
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

export default ActionTable;
