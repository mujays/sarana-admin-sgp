import { useDisclosure } from "@/hooks/useDisclosure";
import errorResponse from "@/lib/error";
import TransactionService from "@/services/transaction/transaction.service";
import { useQueryClient } from "@tanstack/react-query";
import { Button, Modal, Typography } from "antd";
import { CheckIcon, XIcon } from "lucide-react";
import * as React from "react";
import { toast } from "sonner";

export function ConfirmPayment({
  transactionId,
  status,
}: {
  transactionId: number;
  status: "berhasil" | "rejected";
}) {
  const queryClient = useQueryClient();
  const modal = useDisclosure();
  const [isLoading, setIsLoading] = React.useState(false);

  async function handleDelete() {
    try {
      setIsLoading(true);
      const res = await TransactionService.updateStatus(transactionId, {
        status,
      });
      toast.success("Status Berhasil Diubah");
      queryClient.invalidateQueries({
        queryKey: ["transactions"],
      });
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
        icon={
          status === "berhasil" ? (
            <CheckIcon className="w-4 h-4 text-green-500" />
          ) : (
            <XIcon className="w-4 h-4 text-red-500" />
          )
        }
        type="text"
        onClick={() => modal.onOpen()}
      />

      <Modal
        title={
          <Typography.Title className="font-normal" level={3}>
            {status === "berhasil" ? "Terima Pembayaran" : "Tolak Pembayaran"}
          </Typography.Title>
        }
        open={modal.isOpen}
        onCancel={() => modal.onClose()}
        okText={status === "berhasil" ? "Konfirmasi" : "Tolak"}
        okButtonProps={{
          className: status === "berhasil" ? "!bg-blue-500" : "!bg-red-500",
          loading: isLoading,
        }}
        confirmLoading={isLoading}
        onOk={handleDelete}
      >
        <Typography.Text>
          Apakah yakin ingin {status === "berhasil" ? "konfirmasi" : "menolak"}{" "}
          pembayaran?
        </Typography.Text>
      </Modal>
    </React.Fragment>
  );
}
