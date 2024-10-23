"use client";
import { ColumnDef } from "@tanstack/react-table";
import "moment/locale/id";
import { CouponType } from "@/services/coupon/type";
import { StatusCoupon } from "@/configs/enums";
import { formatCurrency } from "@/lib/utils";
import { DeleteCoupon } from "../components/delete-coupon";
import { EditCoupon } from "../components/edit-coupon";
import { TicketIcon } from "lucide-react";
import { Button } from "antd";
import { useRouter } from "next/navigation";

function useListCoupon({ currentPage }: { currentPage: number }) {
  const router = useRouter();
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
        return <span className="whitespace-nowrap capitalize">{row.original.nama}</span>;
      },
    },
    {
      accessorKey: "max_use",
      header: "Batas Pemakaian",
      cell: ({ row }) => {
        return <span className="whitespace-nowrap capitalize">{row.original.max_use}</span>;
      },
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        return <span className="whitespace-nowrap capitalize">{row.original.status}</span>;
      },
    },
    {
      accessorKey: "nominal",
      header: "Potongan",
      cell: ({ row }) => {
        return (
          <span className="whitespace-nowrap capitalize">
            {row.original.status.toUpperCase() === StatusCoupon.NOMINAL.toUpperCase() ? formatCurrency(row.original.nominal) : `${row.original.nominal * 100}%`}
          </span>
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
              onClick={() => router.push(`/crm/kupon/${row.original.id}/list-kupon`)}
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
