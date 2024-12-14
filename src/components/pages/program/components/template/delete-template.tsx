import * as React from "react";
import { Button, Modal, Typography } from "antd";
import errorResponse from "@/lib/error";
import { useDisclosure } from "@/hooks/useDisclosure";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useParams, useSearchParams } from "next/navigation";
import { TrashIcon } from "lucide-react";
import CertificateService from "@/services/certificate/certificate.service";

export function DeleteTemplate({ templateId }: { templateId: number }) {
  const queryClient = useQueryClient();
  const modal = useDisclosure();
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";
  const [isLoading, setIsLoading] = React.useState(false);
  const { programId } = useParams();

  async function handleDelete() {
    try {
      setIsLoading(true);
      const res = await CertificateService.delete(templateId);
      if (res.success) {
        toast.success("Template Berhasil Dihapus");
      }
      queryClient.invalidateQueries({
        queryKey: ["TEMPLATES", page, programId],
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
        className="w-full px-3 text-red-500"
        icon={<TrashIcon className="w-4 h-4 text-red-500" />}
        type="text"
        onClick={() => modal.onOpen()}
      ></Button>

      <Modal
        title={
          <Typography.Title className="font-normal" level={3}>
            Hapus Template
          </Typography.Title>
        }
        open={modal.isOpen}
        onCancel={() => modal.onClose()}
        okText="Hapus"
        okButtonProps={{
          className: "!bg-red-500",
          loading: isLoading,
        }}
        confirmLoading={isLoading}
        onOk={handleDelete}
      >
        <Typography.Text>
          Data yang dihapus tidak akan bisa dikembalikan lagi, yakin?
        </Typography.Text>
      </Modal>
    </React.Fragment>
  );
}
