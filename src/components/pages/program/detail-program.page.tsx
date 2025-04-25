"use client";
import { Button } from "@/components/shared/button";
import BodyContent from "@/components/shared/layout/body-content";
import { Skeleton } from "@/components/shared/skeleton";
import ProgramService from "@/services/program/program.service";
import { ProgramType } from "@/services/program/types";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import moment from "moment";
import Image from "next/image";
import { useParams } from "next/navigation";
import { LuRefreshCw } from "react-icons/lu";
import "moment/locale/id";
import ModuleCard from "./components/module/module-card";
import ModuleService from "@/services/module/module.service";
import Link from "next/link";
import { StatusProgram } from "@/configs/enums";
import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/shared/select";
import errorResponse from "@/lib/error";
import { DoorOpenIcon, LoaderIcon } from "lucide-react";

function DetailProgram() {
  const { programId } = useParams();

  const {
    data: program,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["program", +programId],
    enabled: !!programId,
    queryFn: async () => {
      return await ProgramService.getOne(parseInt(programId as string), {
        with: "goal,guru,member",
        count: "guru,member",
      });
    },
  });

  return (
    <BodyContent title={`Detail Program ${program?.data.title || ""}`}>
      {isLoading ? (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <Skeleton className="h-36 w-full bg-gray-200" />
            <Skeleton className="h-36 w-full bg-gray-200" />
            <Skeleton className="h-14 w-full bg-gray-200" />
          </div>
          <div className="space-y-3">
            <Skeleton className="h-20 w-full bg-gray-200" />
            <Skeleton className="h-20 w-full bg-gray-200" />
            <Skeleton className="h-20 w-full bg-gray-200" />
          </div>
        </div>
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
      ) : !program?.data ? (
        <div className="flex justify-center">
          <div className="text-center space-y-2">
            <p>Program Tidak Ditemukan</p>
          </div>
        </div>
      ) : (
        <DetailData program={program.data} />
      )}
    </BodyContent>
  );
}

type DetailProps = {
  program: ProgramType;
};

function DetailData({ program }: DetailProps) {
  const { programId } = useParams();
  const queryClient = useQueryClient();
  const [loading, setLoading] = useState(false);

  const {
    data: module,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["modules", +programId],
    queryFn: async () => {
      return await ModuleService.getAll({
        page: 1,
        page_size: 5,
        program: +programId,
      });
    },
  });
  return (
    <div className="bg-background rounded-lg p-4 space-y-8">
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="basis-4/12 space-y-5">
          <div className="aspect-video rounded-lg overflow-hidden">
            <Image
              width={500}
              height={300}
              priority
              alt={"Thumbnail"}
              src={program.url}
              sizes="500px"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>
          <Button
            asChild
            variant="outline"
            className="hover:bg-blue-500 border-blue-500 text-blue-500"
          >
            <Link
              href={`/program/list/${program.id}/classroom`}
              className="w-full flex gap-2"
            >
              <DoorOpenIcon /> Tampilan LMS
            </Link>
          </Button>
          <div className="flex gap-2">
            <div className="bg-blue-500 text-background rounded-lg flex flex-col justify-center items-center w-20 h-16">
              <span className="text-xl font-bold">{program.guru_count}</span>
              <p className="text-[10px]">Jumlah Fasilitator</p>
            </div>
            <div className="bg-blue-500 text-background rounded-lg flex flex-col justify-center items-center w-20 h-16">
              <span className="text-xl font-bold">{program.member_count}</span>
              <p className="text-[10px]">Jumlah Member</p>
            </div>
          </div>
        </div>
        <div className="basis-8/12 space-y-4">
          {program.status !== StatusProgram.COMPLETED ? (
            <div className="flex justify-end">
              {loading ? (
                <LoaderIcon className="animate-spin" />
              ) : (
                <Select
                  disabled={!program.is_publish}
                  onValueChange={async (val) => {
                    try {
                      setLoading(true);
                      await ProgramService.updateAny(program.id, {
                        status: val,
                      });
                      queryClient.invalidateQueries({
                        queryKey: ["program", program.id],
                      });
                    } catch (error: any) {
                      errorResponse(error);
                    } finally {
                      setLoading(false);
                    }
                  }}
                  value={program.status}
                >
                  <SelectTrigger className="w-[280px]">
                    <SelectValue placeholder="Pilih Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem
                      disabled={program.status !== StatusProgram.DRAFT}
                      value={StatusProgram.DRAFT}
                    >
                      {StatusProgram.DRAFT}
                    </SelectItem>
                    <SelectItem
                      disabled={[
                        StatusProgram.COMPLETED,
                        StatusProgram.ON_GOING,
                        StatusProgram.CLOSED,
                      ].includes(program.status as StatusProgram)}
                      value={StatusProgram.OPEN_REGISTRATION}
                    >
                      {StatusProgram.OPEN_REGISTRATION}
                    </SelectItem>
                    {program.tipe === "Lengkap" && (
                      <>
                        <SelectItem
                          disabled={[
                            StatusProgram.COMPLETED,
                            StatusProgram.ON_GOING,
                          ].includes(program.status as StatusProgram)}
                          value={StatusProgram.CLOSE_REGISTRATION}
                        >
                          {StatusProgram.CLOSE_REGISTRATION}
                        </SelectItem>
                        <SelectItem
                          disabled={program.status === StatusProgram.DRAFT}
                          value={StatusProgram.ON_GOING}
                        >
                          {StatusProgram.ON_GOING}
                        </SelectItem>
                        <SelectItem
                          disabled={program.status !== StatusProgram.ON_GOING}
                          value={StatusProgram.COMPLETED}
                        >
                          {StatusProgram.COMPLETED}
                        </SelectItem>
                      </>
                    )}
                    {program.tipe === "Tematik" && (
                      <>
                        <SelectItem
                          disabled={program.status === StatusProgram.DRAFT}
                          value={StatusProgram.CLOSED}
                        >
                          {StatusProgram.CLOSED}
                        </SelectItem>
                      </>
                    )}
                  </SelectContent>
                </Select>
              )}
            </div>
          ) : (
            <div className="flex justify-end">
              <div className="flex gap-1 bg-green-100 text-green-500 rounded-full py-1 px-3">
                Program Selesai
              </div>
            </div>
          )}
          <div className="flex flex-wrap gap-x-10 gap-y-4">
            <div>
              <p className="font-bold">Nama Program</p>
              <p className="font">{program.title}</p>
            </div>
            <div>
              <p className="font-bold">Tipe Program</p>
              <p className="font">{program.tipe}</p>
            </div>
            <div>
              <p className="font-bold">Tanggal Pendaftaran</p>
              <div className="font">
                {program.start_pendaftaran && program.end_pendaftaran ? (
                  <div>
                    {moment(program.start_pendaftaran).format("LL")} -{" "}
                    {moment(program.end_pendaftaran).format("LL")}
                  </div>
                ) : (
                  "-"
                )}
              </div>
            </div>
            <div>
              <p className="font-bold">Tanggal Program</p>
              <div className="font">
                {program.start_program && program.end_program ? (
                  <div>
                    {moment(program.start_program).format("LL")} -{" "}
                    {moment(program.end_program).format("LL")}
                  </div>
                ) : (
                  "-"
                )}
              </div>
            </div>
          </div>
          <div>
            <p className="font-bold">Deskripsi</p>
            <div
              dangerouslySetInnerHTML={{ __html: program.deskripsi as string }}
            />
          </div>
          <div>
            <p className="font-bold">Goals</p>
            <ul className="list-disc pl-5">
              {program.goal.map((g) => (
                <li key={g.id}>{g.name}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      {isLoading ? (
        <div className="space-y-3">
          <Skeleton className="h-20 w-full bg-gray-200" />
          <Skeleton className="h-20 w-full bg-gray-200" />
          <Skeleton className="h-20 w-full bg-gray-200" />
          <Skeleton className="h-20 w-full bg-gray-200" />
          <Skeleton className="h-20 w-full bg-gray-200" />
        </div>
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
      ) : module?.meta.total === 0 ? (
        <div className="flex justify-center pb-10">
          <div className="text-center space-y-2">
            <p>Modul Masih Kosong</p>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {module?.data.map((modul) => (
            <ModuleCard key={modul.id} module={modul} />
          ))}
          <Link
            href={`/program/list/${programId}/module`}
            className="flex justify-end text-sm text-blue-500"
          >
            <Button variant="ghost">Lihat Semua Modul &gt;&gt;</Button>
          </Link>
        </div>
      )}
    </div>
  );
}

export default DetailProgram;
