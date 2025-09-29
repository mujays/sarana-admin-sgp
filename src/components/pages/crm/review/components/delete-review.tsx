import * as React from "react";
import { Button, Modal, Typography } from "antd";
import errorResponse from "@/lib/error";
import { useDisclosure } from "@/hooks/useDisclosure";
import { useQueryClient } from "@tanstack/react-query";
import UserService from "@/services/user/user.service";
import { toast } from "sonner";
import { TrashIcon } from "lucide-react";

export function DeleteReview({ reviewId }: { reviewId: number }) {
  const queryClient = useQueryClient();
  const modal = useDisclosure();
  const [isLoading, setIsLoading] = React.useState(false);

  async function handleDelete() {
    try {
      setIsLoading(true);
      const res = await UserService.deleteReview(reviewId);
      if (res.success) {
        toast.success("Review Berhasil Dihapus");
      }
      queryClient.invalidateQueries({ queryKey: ["REVIEWS"] });
    } catch (error: any) {
      errorResponse(error);
    } finally {
      setIsLoading(false);
      modal.onClose();
    }
  }

  return (
    <React.Fragment>
      <Button
        className="w-full px-3 text-red-500"
        icon={<TrashIcon className="w-4 h-4 text-red-500" />}
        type="text"
        onClick={() => modal.onOpen()}
      />

      <Modal
        title={
          <Typography.Title className="font-normal" level={3}>
            Hapus Review
          </Typography.Title>
        }
        open={modal.isOpen}
        onCancel={() => modal.onClose()}
        okText="Hapus"
        okButtonProps={{
          className: "!bg-red-500",
          loading: isLoading,
        }}
        onOk={handleDelete}
      >
        <Typography.Text>
          Apakah Anda yakin ingin menghapus review ini?
        </Typography.Text>
      </Modal>
    </React.Fragment>
  );
}
