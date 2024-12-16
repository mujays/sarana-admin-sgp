"use client";
import { ColumnDef } from "@tanstack/react-table";
import "moment/locale/id";
import { DeleteTemplate } from "../components/template/delete-template";
import { CertificateType } from "@/services/certificate/type";
import { Tag } from "antd";
import { ToggleTemplateStatus } from "../components/template/toggle-status";
import { PublishCertificate } from "../../sertifikat/publish-certificate";
import { UpdateNumber } from "../../sertifikat/update-number";

function useListSertifikat({ currentPage }: { currentPage: number }) {
  const tableHeader: ColumnDef<CertificateType>[] = [
    {
      accessorKey: "no",
      header: "No",
      cell: (props) => {
        const row = props.row.index + 1;
        return row + currentPage;
      },
    },
    {
      accessorKey: "nomor_sertifikat",
      header: "Nomor Sertifikat",
      cell: ({ row }) => {
        return <p>{row.original.nomor_sertifikat || "-"}</p>;
      },
    },
    {
      accessorKey: "program",
      header: "Program",
      cell: ({ row }) => {
        return <p>{row.original.program.title || "-"}</p>;
      },
    },
    {
      accessorKey: "member",
      header: "Member",
      cell: ({ row }) => {
        return <p>{row.original.member.name || "-"}</p>;
      },
    },
    {
      accessorKey: "can_download",
      header: "Terbit",
      cell: ({ row }) => {
        return (
          <div>
            {row.original.is_can_download ? (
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

            <PublishCertificate
              value={row.original.is_can_download}
              certificateId={row.original.id}
            />
            <UpdateNumber
              certificateId={row.original.id}
              nomor={row.original.nomor_sertifikat}
            />
          </div>
        );
      },
    },
  ];

  return {
    tableHeader,
  };
}

export default useListSertifikat;
