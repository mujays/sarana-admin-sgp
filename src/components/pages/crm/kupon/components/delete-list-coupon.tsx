import * as React from "react";
import { Button, Modal, Typography } from "antd";
import errorResponse from "@/lib/error";
import { useDisclosure } from "@/hooks/useDisclosure";
import { useQueryClient } from "@tanstack/react-query";
import CouponService from "@/services/coupon/coupon.service";
import { toast } from "sonner";
import { useSearchParams } from "next/navigation";
import { TrashIcon } from "lucide-react";

export function DeleteListCoupon({ couponId, limit }: { couponId: number[]; limit: number }) {
  const queryClient = useQueryClient();
  const modal = useDisclosure();
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";
  const [isLoading, setIsLoading] = React.useState(false);

  async function handleDelete() {
    try {
      setIsLoading(true);
      const res = await CouponService.deleteList(couponId);
      if (res.success) {
        toast.success("Kupon Berhasil Dihapus");
      }
      queryClient.invalidateQueries({ queryKey: ["COUPONS_LIST", page, limit, +couponId] });
    } catch (error: any) {
      errorResponse(error);
    } finally {
      setIsLoading(false);
      modal.onClose();
    }
  }

  return (
    <React.Fragment>
      <Button icon={<TrashIcon className="w-4 h-4 text-white" />} type="link" className="!bg-red-500  !text-white" onClick={() => modal.onOpen()}>
        Hapus
      </Button>

      <Modal
        title={
          <Typography.Title className="font-normal" level={3}>
            Hapus Kupon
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
        <Typography.Text>Data yang dihapus tidak akan bisa dikembalikan lagi, yakin?</Typography.Text>
      </Modal>
    </React.Fragment>
  );
}
