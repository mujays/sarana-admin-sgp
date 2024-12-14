"use client";
import { ColumnDef } from "@tanstack/react-table";
import "moment/locale/id";
import { CouponType } from "@/services/coupon/type";
import { StatusCoupon } from "@/configs/enums";
import { formatCurrency } from "@/lib/utils";
import { DeleteCoupon } from "../components/delete-coupon";
import { EditCoupon } from "../components/edit-coupon";
import { TicketIcon } from "lucide-react";
import { Button, Tag } from "antd";
import { useRouter } from "next/navigation";
import ModalConfirmAsync from "@/components/shared/modal-confirm-async";
import CouponService from "@/services/coupon/coupon.service";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import errorResponse from "@/lib/error";
import CheckPublish from "@/components/shared/check-publish";

function useListCoupon({ currentPage }: { currentPage: number }) {
  const router = useRouter();
  const queryClient = useQueryClient();

  const tableHeader: ColumnDef<CouponType>[] = [
    {
      accessorKey: "no",
      header: "No",
      cell: (props) => {
        const row = props.row.index + 1;
        return row + currentPage;
      },
    },

    {
      accessorKey: "nama",
      header: "Nama",
      cell: ({ row }) => {
        return (
          <span className="whitespace-nowrap capitalize">
            {row.original.nama}
          </span>
        );
      },
    },
    {
      accessorKey: "max_use",
      header: "Batas Pemakaian",
      cell: ({ row }) => {
        return (
          <span className="whitespace-nowrap capitalize">
            {row.original.max_use}
          </span>
        );
      },
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        return (
          <span className="whitespace-nowrap capitalize">
            {row.original.status}
          </span>
        );
      },
    },
    {
      accessorKey: "nominal",
      header: "Potongan",
      cell: ({ row }) => {
        return (
          <span className="whitespace-nowrap capitalize">
            {row.original.status.toUpperCase() ===
            StatusCoupon.NOMINAL.toUpperCase()
              ? formatCurrency(row.original.nominal)
              : `${row.original.nominal * 100}%`}
          </span>
        );
      },
    },
    {
      accessorKey: "tipe",
      header: "Tipe",
      cell: ({ row }) => {
        return (
          <span className="whitespace-nowrap capitalize">
            {row.original.tipe}
          </span>
        );
      },
    },
    {
      accessorKey: "is_first",
      header: "Untuk Pengguna Baru",
      cell: ({ row }) => {
        return (
          <span className="whitespace-nowrap capitalize">
            {row.original.is_for_first ? (
              <Tag color="green">Ya</Tag>
            ) : (
              <Tag color="red">Tidak</Tag>
            )}
          </span>
        );
      },
    },
    {
      accessorKey: "publish",
      header: "Publish",
      cell: ({ row }) => {
        return (
          <ModalConfirmAsync
            title="Publish"
            description={`Kupon akan di ${
              row.original.is_public ? "unpublish" : "publish"
            }, apakah yakin?`}
            onConfirm={async () => {
              try {
                const res = await CouponService.togglePublish(row.original.id, {
                  is_public: !row.original.is_public,
                });
                if (res.success) {
                  toast.success(
                    `Berhasil di ${
                      row.original.is_public ? "unpublish" : "publish"
                    }`
                  );
                  await queryClient.refetchQueries();
                }
              } catch (error: any) {
                errorResponse(error);
              }
            }}
          >
            <span className="cursor-pointer">
              <CheckPublish value={row.original.is_public} />
            </span>
          </ModalConfirmAsync>
        );
      },
    },
    {
      header: "Aksi",
      cell: ({ row }) => {
        return (
          <div>
            <Button
              className="w-full px-3 text-blue-500"
              icon={<TicketIcon className="w-4 h-4 text-blue-500" />}
              type="text"
              onClick={() =>
                router.push(`/crm/kupon/${row.original.id}/list-kupon`)
              }
            ></Button>
            <EditCoupon couponId={row.original.id} />
            <DeleteCoupon couponId={row.original.id} />
          </div>
        );
      },
    },
  ];

  return {
    tableHeader,
  };
}

export default useListCoupon;
