import * as React from "react";
import { Button, Modal, Typography } from "antd";
import errorResponse from "@/lib/error";
import { useDisclosure } from "@/hooks/useDisclosure";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useParams, useSearchParams } from "next/navigation";
import { PowerIcon, TrashIcon } from "lucide-react";
import CertificateService from "@/services/certificate/certificate.service";

export function ToggleTemplateStatus({
  templateId,
  status,
}: {
  templateId: number;
  status: string;
}) {
  const queryClient = useQueryClient();
  const modal = useDisclosure();
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";
  const [isLoading, setIsLoading] = React.useState(false);
  const { programId } = useParams();

  async function handleDelete() {
    try {
      setIsLoading(true);
      const res = await CertificateService.updateTemplate(templateId, {
        status: status === "aktif" ? "nonaktif" : "aktif",
      });
      if (res.success) {
        toast.success("Status Template Berhasil Diubah");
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
        icon={<PowerIcon className="w-4 h-4 text-blue-500" />}
        type="text"
        onClick={() => modal.onOpen()}
      />

      <Modal
        title={
          <Typography.Title className="font-normal" level={3}>
            Ubah Status Template
          </Typography.Title>
        }
        open={modal.isOpen}
        onCancel={() => modal.onClose()}
        okText="Ubah"
        okButtonProps={{
          className: "!bg-blue-500",
          loading: isLoading,
        }}
        confirmLoading={isLoading}
        onOk={handleDelete}
      >
        <Typography.Text>
          Apakah yakin ingin mengubah status template?
        </Typography.Text>
      </Modal>
    </React.Fragment>
  );
}
