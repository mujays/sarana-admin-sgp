"use client";
import { Button } from "@/components/shared/button";
import BodyContent from "@/components/shared/layout/body-content";
import { PAGE_SIZE } from "@/configs/app.config";
import { useQuery } from "@tanstack/react-query";
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import LoadingTable from "@/components/shared/loading-table";
import { LuRefreshCw } from "react-icons/lu";
import { DataTable } from "@/components/shared/datatable";
import Paginate from "@/components/shared/paginate";
import CertificateService from "@/services/certificate/certificate.service";
import useListSertifikat from "../program/hooks/useListSertifikat";
import { Select } from "antd";
import ProgramService from "@/services/program/program.service";
import { useState } from "react";
import UserService from "@/services/user/user.service";
import { InputSearch } from "@/components/shared/input-search";
import { useDebounce } from "@/hooks/useDebounce";

function Sertifikat() {
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";
  const pathname = usePathname();
  const { push } = useRouter();
  const { programId } = useParams();
  const [programValue, setProgramValue] = useState<null | number>(null);
  // const [memberValue, setMemberValue] = useState<null | number>(null);
  const [search, setSearch] = useState<string>("");
  const debouncedSearch = useDebounce<string>(search, 300);

  const { data: programs } = useQuery({
    queryKey: ["programs"],
    queryFn: async () => {
      return await ProgramService.getAll({
        page: parseInt(page),
        page_size: 10000000,
      });
    },
  });

  // const { data: members } = useQuery({
  //   queryKey: ["members"],
  //   queryFn: async () => {
  //     return await UserService.getAllStudent({
  //       page: +page,
  //       page_size: 10000000,
  //     });
  //   },
  // });

  const {
    data: certificates,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: [
      "CERTIFICATES",
      page,
      programId,
      programValue,
      // memberValue,
      debouncedSearch,
    ],
    queryFn: async () => {
      return await CertificateService.getCertificate({
        page: parseInt(page),
        page_size: PAGE_SIZE,
        with: "program.template_active,member",
        program: programValue,
        // member: memberValue,
        search: debouncedSearch,
      });
    },
  });

  const { tableHeader } = useListSertifikat({
    currentPage: (((certificates?.meta.current_page as number) - 1) *
      PAGE_SIZE) as number,
  });

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", page.toString());
    push(`${pathname}?${params.toString()}`);
  };

  return (
    <BodyContent title="Sertifikat">
      <div className="pt-5">
        <div className="flex justify-between">
          <div className="mb-3 flex gap-3">
            <Select
              placeholder="Pilih Program"
              options={programs?.data.map((p) => ({
                value: `${p.id}-${p.title}`,
                label: p.title,
              }))}
              style={{
                width: "230px",
              }}
              showSearch
              size="large"
              allowClear
              onChange={(val) => {
                if (val) {
                  setProgramValue(+val.split("-")[0]);
                } else {
                  setProgramValue(null);
                }
              }}
            />
            {/* <Select
              placeholder="Pilih Member"
              options={members?.data.map((p) => ({
                value: `${p.id}-${p.name}`,
                label: p.name,
              }))}
              style={{
                width: "230px",
              }}
              size="large"
              showSearch
              allowClear
              onChange={(val) => {
                if (val) {
                  setMemberValue(+val.split("-")[0]);
                } else {
                  setMemberValue(null);
                }
              }}
            /> */}
          </div>

          <div className="w-[230px]">
            <InputSearch
              placeholder="Search"
              onChange={(event) => {
                setSearch(event.target.value);
              }}
            />
          </div>
        </div>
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
        ) : certificates?.meta.total === 0 ? (
          <div className="flex justify-center">
            <div className="text-center space-y-2">
              <p>Tidak ada Data</p>
            </div>
          </div>
        ) : (
          <>
            <DataTable
              refetch={refetch}
              isError={isError}
              isFetching={isFetching}
              isLoading={isLoading}
              columns={tableHeader}
              data={certificates?.data}
            />
            {certificates?.data && (
              <div className="mt-5">
                <Paginate
                  currentPage={parseInt(page)}
                  handlePageChange={handlePageChange}
                  totalPages={Math.ceil(
                    certificates!.meta.total / certificates!.meta!.per_page || 0
                  )}
                  visiblePage={3}
                />
              </div>
            )}
          </>
        )}
      </div>
    </BodyContent>
  );
}

export default Sertifikat;
