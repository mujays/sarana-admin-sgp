import { useDisclosure } from "@/hooks/useDisclosure";
import errorResponse from "@/lib/error";
import CouponService from "@/services/coupon/coupon.service";
import { useQueryClient } from "@tanstack/react-query";
import { Button, DatePicker, Form, InputNumber, Modal, Typography } from "antd";
import { PlusIcon } from "lucide-react";
import moment from "moment";
import { useParams, useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

type Props = {
  limit: number;
};

export function GenerateCoupon({ limit }: Props) {
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";

  const modal = useDisclosure();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const { couponId } = useParams();

  const queryClient = useQueryClient();

  const handleSubmit = async (val: any) => {
    try {
      setLoading(true);
      const res = await CouponService.generate(+couponId, {
        expired_at: moment(val.expired_at).format("YYYY-MM-DD"),
        quantity: val.quantity,
      });
      if (res.success) {
        toast.success("Kupon berhasil digenerate!");
        form.resetFields();
      }
      queryClient.invalidateQueries({ queryKey: ["COUPONS_LIST", page, limit, +couponId] });
    } catch (error: any) {
      errorResponse(error);
      throw new Error("Terjadi kesalahan");
    } finally {
      modal.onClose();
      setLoading(false);
    }
  };

  return (
    <>
      <Button onClick={() => modal.onOpen()} className="flex items-center" icon={<PlusIcon className="w-5 h-5" />} type="primary">
        Generate Kupon
      </Button>
      <Modal
        open={modal.isOpen}
        maskClosable={false}
        onCancel={() => {
          modal.onClose();
          form.resetFields();
        }}
        okText="Generate"
        okButtonProps={{
          onClick: () => {
            form.submit();
          },
        }}
        confirmLoading={loading}
        title={<Typography.Title level={4}>Generate</Typography.Title>}
      >
        <Form form={form} requiredMark layout="vertical" onFinish={handleSubmit}>
          <Form.Item label="Jumlah" name="quantity" className="mb-2 w-full" rules={[{ required: true, message: "Jumlah harus diisi" }]}>
            <InputNumber style={{ width: "100%" }} min={1} placeholder="0" />
          </Form.Item>

          <Form.Item label="Kedaluarsa" name="expired_at" className="mb-2 w-full" rules={[{ required: true, message: "Tanggal harus diisi" }]}>
            <DatePicker style={{ width: "100%" }} placeholder="Pilih Tanggal" />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}
