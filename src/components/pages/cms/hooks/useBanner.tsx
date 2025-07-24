import { ColumnDef } from "@tanstack/react-table";
import { useQueryClient } from "@tanstack/react-query";
import ModalConfirmAsync from "@/components/shared/modal-confirm-async";
import { toast } from "sonner";
import errorResponse from "@/lib/error";
import moment from "moment";
import ActionTable from "@/components/shared/action-table";
import "moment/locale/id";
import { BannerType } from "@/services/banner/types";
import BannerService from "@/services/banner/banner.service";
import CheckPublish from "@/components/shared/check-publish";

function useBanner({ currentPage }: { currentPage: number }) {
  const queryClient = useQueryClient();
  const tableHeader: ColumnDef<BannerType>[] = [
    {
      accessorKey: "no",
      header: "No",
      cell: (props) => {
        const row = props.row.index + 1;
        return row + currentPage;
      },
    },
    {
      accessorKey: "pages",
      header: "Page",
      cell: ({ row }) => {
        return (
          <div className="whitespace-nowrap text-ellipsis overflow-hidden max-w-40">
            <span>{row.original.pages}</span>
          </div>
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
            description={`Banner akan di ${
              row.original.is_publish ? "unpublish" : "publish"
            }, apakah yakin?`}
            onConfirm={async () => {
              try {
                const res = await BannerService.togglePublish(row.original.id, {
                  is_publish: !row.original.is_publish,
                });
                if (res.success) {
                  toast.success(
                    `Berhasil di ${
                      row.original.is_publish ? "unpublish" : "publish"
                    }`
                  );
                  await queryClient.invalidateQueries({
                    queryKey: ["banner", row.original.id],
                  });
                  await queryClient.invalidateQueries({
                    queryKey: ["banners"],
                  });
                }
              } catch (error: any) {
                errorResponse(error);
              }
            }}
          >
            <span className="cursor-pointer">
              {CheckPublish({ value: row.original.is_publish })}
            </span>
          </ModalConfirmAsync>
        );
      },
    },
    {
      accessorKey: "publishedAt",
      header: "Tanggal Publish",
      cell: ({ row }) => {
        return (
          <span className="whitespace-nowrap">
            {row.original.published_at
              ? moment(row.original.published_at).format("LL")
              : "-"}
          </span>
        );
      },
    },
    {
      accessorKey: "createdAt",
      header: "Created At",
      cell: ({ row }) => {
        return (
          <span className="whitespace-nowrap">
            {moment(row.original.created_at).format("LL")}
          </span>
        );
      },
    },
    {
      accessorKey: "action",
      header: "Action",
      cell: ({ row }) => {
        return (
          <ActionTable
            pathEdit={`/cms/banner/edit-banner/${row.original.id}`}
            handleDelete={async () => {
              try {
                const res = await BannerService.delete(row.original.id);
                if (res.success) {
                  queryClient.invalidateQueries({ queryKey: ["banners"] });
                  toast.success("Berhasil Dihapus");
                }
              } catch (error: any) {
                errorResponse(error);
              }
            }}
          />
        );
      },
    },
  ];

  return {
    tableHeader,
  };
}

export default useBanner;
