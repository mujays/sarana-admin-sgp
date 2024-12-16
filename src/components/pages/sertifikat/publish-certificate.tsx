import * as React from "react";
import { Button, Modal, Typography } from "antd";
import errorResponse from "@/lib/error";
import { useDisclosure } from "@/hooks/useDisclosure";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useParams, useSearchParams } from "next/navigation";
import { AnvilIcon, TrashIcon } from "lucide-react";
import CertificateService from "@/services/certificate/certificate.service";

export function PublishCertificate({
  certificateId,
  value,
}: {
  certificateId: number;
  value: boolean;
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
      const res = await CertificateService.updateCertificate(certificateId, {
        is_can_download: !value,
      });
      if (res.success) {
        toast.success(
          "Sertifikat berhasil " + value ? "di terbitkan" : "batal diterbitkan"
        );
      }
      queryClient.invalidateQueries({
        queryKey: ["CERTIFICATES", page, programId],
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
        className="w-full px-3 text-lime-500"
        icon={<AnvilIcon className="w-4 h-4 text-lime-500" />}
        type="text"
        onClick={() => modal.onOpen()}
      ></Button>

      <Modal
        title={
          <Typography.Title className="font-normal" level={3}>
            {!value ? "Terbitkan" : "Batalkan terbit"} Sertifikat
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
          Apakah yakin ingin {!value ? "terbitkan" : "batal terbitkan"}{" "}
          sertifikat?
        </Typography.Text>
      </Modal>
    </React.Fragment>
  );
}
