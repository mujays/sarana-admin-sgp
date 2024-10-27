import { StatusCoupon, TypeCoupon } from "@/configs/enums";
import { useDisclosure } from "@/hooks/useDisclosure";
import errorResponse from "@/lib/error";
import CouponService from "@/services/coupon/coupon.service";
import { useQueryClient } from "@tanstack/react-query";
import { Button, Form, Input, InputNumber, Modal, Select, Switch, Typography } from "antd";
import { PlusIcon } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

type Props = {};

export function AddCoupon({}: Props) {
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";

  const modal = useDisclosure();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const statusValue = Form.useWatch("status", form);
  const queryClient = useQueryClient();

  const handleSubmit = async (val: any) => {
    try {
      setLoading(true);
      const res = await CouponService.add({
        nama: val.nama,
        deskripsi: val.deskripsi,
        is_for_first: !!val.is_for_first,
        is_only_one: !!val.is_only_one,
        max_use: val.max_use,
        nominal: val.status === StatusCoupon.PERCENT ? val.nominal / 100 : val.nominal,
        status: val.status.toLowerCase(),
        tipe: val.tipe.toLowerCase(),
      });
      if (res.success) {
        toast.success("Kupon berhasil ditambahkan!");
        form.resetFields();
      }
      queryClient.invalidateQueries({ queryKey: ["COUPONS", page] });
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
        Tambah Kupon
      </Button>
      <Modal
        open={modal.isOpen}
        maskClosable={false}
        onCancel={() => {
          modal.onClose();
          form.resetFields();
        }}
        okText="Tambah"
        okButtonProps={{
          onClick: () => {
            form.submit();
          },
        }}
        confirmLoading={loading}
        title={<Typography.Title level={4}>Kupon Baru</Typography.Title>}
      >
        <Form form={form} requiredMark layout="vertical" onFinish={handleSubmit}>
          <Form.Item label="Nama" name="nama" rules={[{ required: true, message: "Nama harus diisi" }]}>
            <Input maxLength={255} placeholder="Nama" />
          </Form.Item>

          <Form.Item label="Deskripsi" name="deskripsi">
            <Input.TextArea maxLength={255} placeholder="Tulis deskripsi..." />
          </Form.Item>

          <Form.Item label="Maksimal Pemakaian" name="max_use" className="mb-2 w-full" rules={[{ required: true, message: "Maksimal pemakaian harus diisi" }]}>
            <InputNumber style={{ width: "100%" }} min={1} placeholder="0" />
          </Form.Item>

          <div className="flex gap-5">
            <Form.Item name="is_for_first" label="Untuk Pengguna Baru">
              <Switch size="default" />
            </Form.Item>

            <Form.Item name="is_only_one" label="Berlaku 1 kali">
              <Switch size="default" />
            </Form.Item>
          </div>

          <Form.Item label="Tipe" name="tipe" rules={[{ required: true, message: "Tipe harus diisi" }]}>
            <Select
              placeholder="Pilih Tipe"
              options={[
                {
                  label: TypeCoupon.PROGRAM,
                  value: TypeCoupon.PROGRAM,
                },
                {
                  label: TypeCoupon.ADDONS,
                  value: TypeCoupon.ADDONS,
                },
                {
                  label: TypeCoupon.TOPUP,
                  value: TypeCoupon.TOPUP,
                },
              ]}
              optionRender={(opt) => {
                return <div className="capitalize">{opt.label}</div>;
              }}
              labelRender={(opt) => {
                return <div className="capitalize">{opt.label}</div>;
              }}
            />
          </Form.Item>

          <Form.Item label="Jenis" name="status" rules={[{ required: true, message: "Jenis harus diisi" }]}>
            <Select
              onChange={() => {
                form.setFieldValue("nominal", 0);
              }}
              placeholder="Pilih Jenis"
              options={[
                {
                  label: "Persentase",
                  value: StatusCoupon.PERCENT,
                },
                {
                  label: "Nominal",
                  value: StatusCoupon.NOMINAL,
                },
                {
                  label: "Cashback",
                  value: StatusCoupon.CASHBACK,
                },
              ]}
            />
          </Form.Item>

          <Form.Item label="Potongan" name="nominal" rules={[{ required: true, message: "Potongan harus diisi" }]}>
            <InputNumber<number>
              style={{ width: "100%" }}
              placeholder="Potongan"
              disabled={!statusValue}
              formatter={(value) =>
                `${statusValue === StatusCoupon.NOMINAL ? "Rp. " : ""}${value}${statusValue !== StatusCoupon.NOMINAL ? "%" : ""}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
              }
              parser={(value) =>
                statusValue === StatusCoupon.NOMINAL ? (value?.replace(/\Rp.\s?|(,*)/g, "") as unknown as number) : (value?.replace("%", "") as unknown as number)
              }
            />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}
