"use client";
import { ColumnDef } from "@tanstack/react-table";
import "moment/locale/id";
import { CouponListType } from "@/services/coupon/type";
import moment from "moment";
import { Checkbox, Tag } from "antd";

function useListCouponList({
  currentPage,
  selectedIds,
  handleChangeSelected,
  handleChangeSelectedAll,
  isCheckedAll,
}: {
  currentPage: number;
  isCheckedAll: boolean;
  selectedIds: number[];
  handleChangeSelected: (id: number) => void;
  handleChangeSelectedAll: (val: boolean) => void;
}) {
  const tableHeader: ColumnDef<CouponListType>[] = [
    {
      accessorKey: "del",
      header: (
        <Checkbox
          checked={isCheckedAll}
          onChange={(val) => {
            handleChangeSelectedAll(val.target.checked);
          }}
        />
      ) as any,
      cell: ({ row }) => {
        return (
          <Checkbox
            onChange={(e) => {
              handleChangeSelected(row.original.id);
            }}
            checked={selectedIds.includes(row.original.id)}
          />
        );
      },
    },

    {
      accessorKey: "code",
      header: "Kode",
      cell: ({ row }) => {
        return <span className="whitespace-nowrap capitalize">{row.original.code}</span>;
      },
    },
    {
      accessorKey: "expired_at",
      header: "Kedaluwarsa",
      cell: ({ row }) => {
        return <span className="whitespace-nowrap capitalize">{moment(row.original.expired_at).format("LL")}</span>;
      },
    },
    {
      accessorKey: "used_at",
      header: "Available",
      cell: ({ row }) => {
        return !row.original.used_at ? <Tag color="green">Tersedia</Tag> : <Tag color="red">Terpakai</Tag>;
      },
    },
    {
      accessorKey: "member",
      header: "Member",
      cell: ({ row }) => {
        return <span className="whitespace-nowrap capitalize">{row.original.member?.name || "-"}</span>;
      },
    },
  ];

  return {
    tableHeader,
  };
}

export default useListCouponList;
