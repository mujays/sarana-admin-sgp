"use client";
import { ColumnDef } from "@tanstack/react-table";
import "moment/locale/id";
import { CouponListType } from "@/services/coupon/type";
import moment from "moment";
import { Checkbox } from "antd";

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
    // {
    //   accessorKey: "no",
    //   header: "No",
    //   cell: (props) => {
    //     const row = props.row.index + 1;
    //     return row + currentPage;
    //   },
    // },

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
  ];

  return {
    tableHeader,
  };
}

export default useListCouponList;
