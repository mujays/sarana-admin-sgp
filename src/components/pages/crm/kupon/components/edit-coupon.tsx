import { StatusCoupon, TypeCoupon } from "@/configs/enums";
import { useDisclosure } from "@/hooks/useDisclosure";
import errorResponse from "@/lib/error";
import CouponService from "@/services/coupon/coupon.service";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Button, Form, Input, InputNumber, Modal, Select, Switch, Typography } from "antd";
import { Edit2Icon } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export function EditCoupon({ couponId }: { couponId: number }) {
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";

  const modal = useDisclosure();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const statusValue = Form.useWatch("status", form);
  const queryClient = useQueryClient();

  const {
    data: coupon,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    enabled: modal.isOpen,
    queryKey: ["COUPONS", couponId],
    queryFn: async () => {
      return await CouponService.getOne(couponId);
    },
  });

  useEffect(() => {
    if (coupon) {
      form.setFieldValue("nama", coupon.data.nama);
      form.setFieldValue("deskripsi", coupon.data.deskripsi);
      form.setFieldValue("is_for_first", coupon.data.is_for_first);
      form.setFieldValue("max_use", coupon.data.max_use);
      form.setFieldValue("is_only_one", coupon.data.is_only_one);
      form.setFieldValue("status", coupon.data.status);
      form.setFieldValue("nominal", coupon.data.status === StatusCoupon.NOMINAL ? coupon.data.nominal : coupon.data.nominal * 100);
      form.setFieldValue("tipe", coupon.data.tipe);
    }
  }, [coupon, modal.isOpen]);

  const handleSubmit = async (val: any) => {
    try {
      setLoading(true);
      const res = await CouponService.update(couponId, {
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
        toast.success("Kupon berhasil diupdate!");
        form.resetFields();
      }
      queryClient.invalidateQueries({ queryKey: ["COUPONS", page] });
      queryClient.invalidateQueries({ queryKey: ["COUPONS", couponId] });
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
      <Button className="w-full px-3 text-orange-500" icon={<Edit2Icon className="w-4 h-4 text-orange-500" />} type="text" onClick={() => modal.onOpen()}></Button>
      <Modal
        loading={isLoading}
        open={modal.isOpen}
        maskClosable={false}
        onCancel={() => {
          modal.onClose();
        }}
        okText="Simpan"
        okButtonProps={{
          onClick: () => {
            form.submit();
          },
        }}
        confirmLoading={loading}
        title={<Typography.Title level={4}>Edit Kupon</Typography.Title>}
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
