import { ColumnDef } from "@tanstack/react-table";
import moment from "moment";
import "moment/locale/id";
import ActionTable from "../../../shared/action-table";
import errorResponse from "@/lib/error";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import ModalConfirmAsync from "@/components/shared/modal-confirm-async";
import { ArticleType } from "@/services/article/type";
import ArticleService from "@/services/article/article.service";
import { FaCheck, FaX } from "react-icons/fa6";

const checkPublish = (value: boolean) => {
  if (value) {
    return (
      <div className="bg-violet-300 rounded-full w-6 h-6 flex justify-center items-center">
        <FaCheck />
      </div>
    );
  } else {
    return (
      <div className="bg-error rounded-full w-6 h-6 flex justify-center items-center">
        <FaX />
      </div>
    );
  }
};

function useArticle({ currentPage }: { currentPage: number }) {
  const queryClient = useQueryClient();

  const tableHeader: ColumnDef<ArticleType>[] = [
    {
      accessorKey: "no",
      header: "No",
      cell: (props) => {
        const row = props.row.index + 1;
        return row + currentPage;
      },
    },
    {
      accessorKey: "title",
      header: "Judul",
      cell: ({ row }) => {
        return (
          <div className="whitespace-nowrap text-ellipsis overflow-hidden max-w-40">
            <span>{row.original.title}</span>
          </div>
        );
      },
    },
    {
      accessorKey: "views",
      header: "Views",
      cell: ({ row }) => {
        return <span className="whitespace-nowrap">{row.original.views}</span>;
      },
    },
    {
      accessorKey: "publish",
      header: "Publish",
      cell: ({ row }) => {
        return (
          <ModalConfirmAsync
            title="Publish"
            description={`Artikel akan di ${
              row.original.is_publish ? "unpublish" : "publish"
            }, apakah yakin?`}
            onConfirm={async () => {
              try {
                const res = await ArticleService.togglePublish(
                  row.original.id,
                  {
                    is_publish: !row.original.is_publish,
                  }
                );
                if (res.success) {
                  toast.success(
                    `Berhasil di ${
                      row.original.is_publish ? "unpublish" : "publish"
                    }`
                  );
                  await queryClient.invalidateQueries({
                    queryKey: ["article", row.original.id],
                  });
                  await queryClient.invalidateQueries({
                    queryKey: ["articles"],
                  });
                }
              } catch (error: any) {
                errorResponse(error);
              }
            }}
          >
            <span className="cursor-pointer">
              {checkPublish(row.original.is_publish)}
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
            pathEdit={`/cms/artikel/${row.original.id}/edit`}
            handleDelete={async () => {
              try {
                const res = await ArticleService.delete(row.original.id);
                if (res.success) {
                  queryClient.invalidateQueries({ queryKey: ["articles"] });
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

export default useArticle;
