import { useDisclosure } from "@/hooks/useDisclosure";
import errorResponse from "@/lib/error";
import CertificateService from "@/services/certificate/certificate.service";
import { useQueryClient } from "@tanstack/react-query";
import { Button, Form, Input, Modal, Typography } from "antd";
import { PencilIcon } from "lucide-react";
import { useParams, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

type Props = {
  certificateId: number;
  nomor: string;
};

export function UpdateNumber({ certificateId, nomor }: Props) {
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";

  const modal = useDisclosure();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const { programId } = useParams();

  const queryClient = useQueryClient();

  const handleSubmit = async (val: any) => {
    try {
      setLoading(true);
      const res = await CertificateService.updateCertificate(certificateId, {
        nomor_sertifikat: val?.nomor,
      });
      if (res.success) {
        toast.success("Sertifikat berhasil diperbarui");
      }
      queryClient.invalidateQueries({
        queryKey: ["CERTIFICATES", page, programId],
      });
    } catch (error: any) {
      errorResponse(error);
    } finally {
      setLoading(false);
      modal.onClose();
    }
  };

  return (
    <>
      <Button
        onClick={() => modal.onOpen()}
        className="flex items-center"
        icon={<PencilIcon className="w-4 h-4 text-orange-500" />}
        type="text"
      />

      <Modal
        open={modal.isOpen}
        maskClosable={false}
        onCancel={() => {
          modal.onClose();
          form.resetFields();
        }}
        okText="Perbarui"
        okButtonProps={{
          onClick: () => {
            form.submit();
          },
        }}
        confirmLoading={loading}
        title={<Typography.Title level={4}>Nomor Sertifikat</Typography.Title>}
      >
        <Form
          form={form}
          requiredMark
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{
            nomor,
          }}
        >
          <Form.Item
            label="Jumlah"
            name="nomor"
            className="mb-2 w-full"
            rules={[{ required: true, message: "Nomor harus diisi" }]}
          >
            <Input style={{ width: "100%" }} min={1} placeholder="Nomor" />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}
