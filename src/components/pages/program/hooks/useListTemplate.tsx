"use client";
import { ColumnDef } from "@tanstack/react-table";
import "moment/locale/id";
import { DeleteTemplate } from "../components/template/delete-template";
import { TemplateCertificateType } from "@/services/certificate/type";
import Image from "next/image";
import { Badge, Button, Tag } from "antd";
import { ToggleTemplateStatus } from "../components/template/toggle-status";
import { usePathname, useRouter } from "next/navigation";
import { PencilIcon } from "lucide-react";

function useListTemplate({ currentPage }: { currentPage: number }) {
  const router = useRouter();
  const pathname = usePathname();
  const tableHeader: ColumnDef<TemplateCertificateType>[] = [
    {
      accessorKey: "no",
      header: "No",
      cell: (props) => {
        const row = props.row.index + 1;
        return row + currentPage;
      },
    },

    {
      accessorKey: "cover",
      header: "Cover",
      cell: ({ row }) => {
        return (
          <Image
            src={row.original.cover || ""}
            alt="Cover Template"
            width={200}
            height={100}
          />
        );
      },
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        return (
          <div>
            {row.original.status === "aktif" ? (
              <Tag color="green">Aktif</Tag>
            ) : (
              <Tag color="red">Tidak Aktif</Tag>
            )}
          </div>
        );
      },
    },
    {
      accessorKey: "barcode",
      header: "Barcode",
      cell: ({ row }) => {
        return (
          <div>
            {row.original.is_barcode ? (
              <Tag color="green">Ya</Tag>
            ) : (
              <Tag color="red">Tidak</Tag>
            )}
          </div>
        );
      },
    },
    {
      header: "Aksi",
      cell: ({ row }) => {
        return (
          <div>
            {/* <EditCoupon couponId={row.original.id} /> */}
            <ToggleTemplateStatus
              status={row.original.status}
              templateId={row.original.id}
            />
            <DeleteTemplate templateId={row.original.id} />
            <Button
              className="w-full px-3 text-yellow-500"
              icon={<PencilIcon className="w-4 h-4 text-yellow-500" />}
              type="text"
              onClick={() => router.push(pathname + "/" + row.original.id)}
            ></Button>
          </div>
        );
      },
    },
  ];

  return {
    tableHeader,
  };
}

export default useListTemplate;
