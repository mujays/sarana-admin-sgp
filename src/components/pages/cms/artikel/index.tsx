"use client";
import { Button } from "@/components/shared/button";
import { DataTable } from "@/components/shared/datatable";
import Filter from "@/components/shared/filter";
import { InputSearch } from "@/components/shared/input-search";
import BodyContent from "@/components/shared/layout/body-content";
import LoadingTable from "@/components/shared/loading-table";
import { ChevronDown } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { FaFilter } from "react-icons/fa";
import { FaArrowRotateLeft } from "react-icons/fa6";
import { LuRefreshCw } from "react-icons/lu";
import Paginate from "@/components/shared/paginate";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { PAGE_SIZE } from "@/configs/app.config";
import { ChangeEvent, useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import ArticleService from "@/services/article/article.service";
import useArticle from "../hooks/useArticle";

const optionsPublish = [
  {
    label: "All",
    value: null,
  },
  {
    label: "Not Publish",
    value: 0,
  },
  {
    label: "Publish",
    value: 1,
  },
];

function ArticlesPage() {
  const [search, setSearch] = useState<string>("");
  const debouncedSearch = useDebounce<string>(search, 300);

  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";
  const type = searchParams.get("type") ?? null;
  const isPublish = searchParams.get("isPublish") ?? null;
  const pathname = usePathname();
  const { push } = useRouter();

  const {
    data: articles,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["articles", page, type, debouncedSearch, isPublish],
    queryFn: async () => {
      return await ArticleService.getAll({
        page: parseInt(page),
        page_size: PAGE_SIZE,
        publish:
          optionsPublish.find((val) => val.label === isPublish)?.value ?? null,
        ...(debouncedSearch && { search: debouncedSearch }),
      });
    },
  });
  const { tableHeader } = useArticle({
    currentPage: (((articles?.meta.current_page as number) - 1) *
      PAGE_SIZE) as number,
  });

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", page.toString());
    push(`${pathname}?${params.toString()}`);
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value);
    resetPage();
  };

  const resetPage = () => {
    const params = new URLSearchParams(searchParams);
    params.delete("page");
    push(`${pathname}?${params.toString()}`);
  };

  return (
    <BodyContent
      title="Publikasi Artikel"
      headerRight={
        <Button asChild>
          <Link href={`${pathname}/tambah`}>Tambah Article</Link>
        </Button>
      }
    >
      <div className="bg-background border rounded-lg p-2">
        <div className="flex flex-col lg:flex-row gap-3 text-sm">
          <div className="hidden lg:flex justify-center items-center px-2">
            <FaFilter size={18} />
          </div>
          <Filter
            options={optionsPublish}
            value={
              optionsPublish.find((val) => val.label === isPublish) || {
                label: "All",
                value: null,
              }
            }
            onChange={(val) => {
              const params = new URLSearchParams(searchParams);
              params.set("isPublish", val.label);
              params.delete("page");
              push(`${pathname}?${params.toString()}`);
            }}
          >
            <div className="basis-2/12 order-1 flex items-center justify-between px-2 py-1 gap-3 cursor-pointer border rounded-lg">
              <p>{isPublish || "All"}</p>
              <ChevronDown />
            </div>
          </Filter>

          <div className="basis-4/12 flex w-full order-2 gap-3 justify-end">
            <InputSearch
              value={search}
              onChange={handleChange}
              placeholder="Search"
              className="w-full"
            />
            <div
              onClick={() => {
                setSearch("");
                const params = new URLSearchParams(searchParams);
                params.delete("type");
                params.delete("isPublish");
                params.delete("page");
                push(`${pathname}?${params.toString()}`);
              }}
              className="flex items-center gap-1 cursor-pointer rounded-lg px-2 py-1 bg-red-500 text-primary-foreground"
            >
              <FaArrowRotateLeft />
              Reset
            </div>
          </div>
        </div>
      </div>
      <div className="pt-5">
        {isLoading ? (
          <LoadingTable />
        ) : isError && !isFetching ? (
          <div className="w-full flex justify-center">
            <div className="flex flex-col items-center gap-2">
              <p>Terjadi kesalahan</p>
              <Button
                size="sm"
                onClick={() => {
                  refetch();
                }}
              >
                <LuRefreshCw size={24} />
              </Button>
            </div>
          </div>
        ) : articles?.meta.total === 0 ? (
          <div className="flex justify-center">
            <div className="text-center space-y-2">
              <p>Tidak ada Data</p>
            </div>
          </div>
        ) : (
          <>
            <DataTable
              refetch={refetch}
              columns={tableHeader}
              data={articles?.data}
            />
            <div className="mt-5">
              <Paginate
                currentPage={parseInt(page)}
                handlePageChange={handlePageChange}
                totalPages={Math.ceil(
                  (articles?.meta.total as number) /
                    (articles?.meta?.per_page as number) || 0
                )}
                visiblePage={3}
              />
            </div>
          </>
        )}
      </div>
    </BodyContent>
  );
}

export default ArticlesPage;
