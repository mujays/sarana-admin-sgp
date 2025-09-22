"use client";
import { Button } from "@/components/shared/button";
import BodyContent from "@/components/shared/layout/body-content";
import { Skeleton } from "@/components/shared/skeleton";
import ProgramService from "@/services/program/program.service";
import { ProgramType } from "@/services/program/types";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import moment from "moment";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { LuRefreshCw } from "react-icons/lu";
import "moment/locale/id";
import ModuleCard from "./components/module/module-card";
import ModuleService from "@/services/module/module.service";
import Link from "next/link";
import { useState } from "react";
import { LoaderIcon } from "lucide-react";
import {
  BookOpenTextIcon,
  CalendarCheckIcon,
  ChalkboardIcon,
  CheckSquareOffsetIcon,
  EyeIcon,
  ListChecksIcon,
  NutIcon,
  StackPlusIcon,
  UsersFourIcon,
} from "@phosphor-icons/react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/shared/select";
import { StatusProgram, TypeProgram } from "@/configs/enums";
import errorResponse from "@/lib/error";
import JadwalProgram from "./jadwal-program";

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
        with: "goal,guru,member,schedules.fasilitator",
        count: "guru,member,module",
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
  const router = useRouter();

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
    <div className="space-y-3">
      <div className="flex flex-col lg:flex-row gap-3 items-start">
        <div className="aspect-video rounded-lg overflow-hidden w-full lg:w-fit lg:flex-shrink-0">
          <Image
            width={500}
            height={300}
            priority
            alt={"Thumbnail"}
            src={program?.url}
            className="w-full"
          />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 w-full gap-3">
          <Link
            href={`/program/list/${programId}/module`}
            className="bg-white flex flex-col p-3 rounded-lg justify-center items-center"
          >
            <p className="text-blue-400">{program?.module_count} Modul</p>
            <BookOpenTextIcon className="text-blue-400 w-6 h-6" />
            <div className="border-t pt-2 mt-2 w-full flex justify-center items-center cursor-pointer gap-1">
              <EyeIcon className="text-blue-400 w-4 h-4" />
              <p className="text-xs text-blue-400">Lihat</p>
            </div>
          </Link>
          <Link
            href={`/program/list/${programId}/teacher`}
            className="bg-white flex flex-col p-3 rounded-lg justify-center items-center"
          >
            <p className="text-blue-400">{program?.guru_count} Fasilitator</p>
            <ChalkboardIcon className="text-blue-400 w-6 h-6" />
            <div className="border-t pt-2 mt-2 w-full flex justify-center items-center cursor-pointer gap-1">
              <EyeIcon className="text-blue-400 w-4 h-4" />
              <p className="text-xs text-blue-400">Lihat</p>
            </div>
          </Link>
          <Link
            href={`/program/list/${programId}/members`}
            className="bg-white flex flex-col p-3 rounded-lg justify-center items-center"
          >
            <p className="text-blue-400">{program?.member_count} Member</p>
            <UsersFourIcon className="text-blue-400 w-6 h-6" />
            <div className="border-t pt-2 mt-2 w-full flex justify-center items-center cursor-pointer gap-1">
              <EyeIcon className="text-blue-400 w-4 h-4" />
              <p className="text-xs text-blue-400">Lihat</p>
            </div>
          </Link>
          <Link
            href={`/program/list/${programId}/add-ons`}
            className="bg-white flex flex-col p-3 rounded-lg justify-center items-center"
          >
            <p className="text-blue-400">Add Ons</p>
            <StackPlusIcon className="text-blue-400 w-6 h-6" />
            <div className="border-t pt-2 mt-2 w-full flex justify-center items-center cursor-pointer gap-1">
              <EyeIcon className="text-blue-400 w-4 h-4" />
              <p className="text-xs text-blue-400">Lihat</p>
            </div>
          </Link>
          <Link
            href={`/program/list/${programId}/absen`}
            className="bg-white flex flex-col p-3 rounded-lg justify-center items-center"
          >
            <p className="text-blue-400">Absensi</p>
            <ListChecksIcon className="text-blue-400 w-6 h-6" />
            <div className="border-t pt-2 mt-2 w-full flex justify-center items-center cursor-pointer gap-1">
              <EyeIcon className="text-blue-400 w-4 h-4" />
              <p className="text-xs text-blue-400">Lihat</p>
            </div>
          </Link>
          <Link
            href={`/program/list/${programId}/assignment`}
            className="bg-white flex flex-col p-3 rounded-lg justify-center items-center"
          >
            <p className="text-blue-400">Tugas</p>
            <CheckSquareOffsetIcon className="text-blue-400 w-6 h-6" />
            <div className="border-t pt-2 mt-2 w-full flex justify-center items-center cursor-pointer gap-1">
              <EyeIcon className="text-blue-400 w-4 h-4" />
              <p className="text-xs text-blue-400">Lihat</p>
            </div>
          </Link>
          <Link
            href={`/program/list/${programId}/fasilitas`}
            className="bg-white flex flex-col p-3 rounded-lg justify-center items-center"
          >
            <p className="text-blue-400">Fasilitas</p>
            <NutIcon className="text-blue-400 w-6 h-6" />
            <div className="border-t pt-2 mt-2 w-full flex justify-center items-center cursor-pointer gap-1">
              <EyeIcon className="text-blue-400 w-4 h-4" />
              <p className="text-xs text-blue-400">Lihat</p>
            </div>
          </Link>
          <Link
            href={`/program/list/${programId}/jadwal`}
            className="bg-white flex flex-col p-3 rounded-lg justify-center items-center"
          >
            <p className="text-blue-400">Jadwal</p>
            <CalendarCheckIcon className="text-blue-400 w-6 h-6" />
            <div className="border-t pt-2 mt-2 w-full flex justify-center items-center cursor-pointer gap-1">
              <EyeIcon className="text-blue-400 w-4 h-4" />
              <p className="text-xs text-blue-400">Lihat</p>
            </div>
          </Link>
        </div>
      </div>
      <div className="bg-background rounded-lg p-4 space-y-4">
        <p className="text-xl font-semibold">Informasi Pelatihan</p>
        <div className="space-y-4">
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
            <p className="font-bold">Goals</p>
            <ul className="list-disc pl-5">
              {program.goal.map((g) => (
                <li key={g.id}>{g.name}</li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col lg:flex-row gap-3">
            {program.status !== StatusProgram.COMPLETED ? (
              <div className="flex justify-end">
                {loading ? (
                  <LoaderIcon className="animate-spin" />
                ) : (
                  <div className="space-y-2 w-full">
                    <p className="font-bold">Status Pelatihan</p>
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
                        {[TypeProgram.OFFLINE, TypeProgram.ONLINE].includes(
                          program.tipe as any
                        ) && (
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
                              disabled={
                                program.status !== StatusProgram.ON_GOING
                              }
                              value={StatusProgram.COMPLETED}
                            >
                              {StatusProgram.COMPLETED}
                            </SelectItem>
                          </>
                        )}
                        {[TypeProgram.WEBINAR].includes(
                          program.tipe as any
                        ) && (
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
                  </div>
                )}
              </div>
            ) : (
              <div className="flex justify-end">
                <div className="flex gap-1 bg-green-100 text-green-500 rounded-full py-1 px-3">
                  Program Selesai
                </div>
              </div>
            )}
            <div className="space-y-2 w-full">
              <p className="font-bold">Pergi Ke LMS</p>
              <Button
                asChild
                variant="outline"
                className="hover:bg-blue-500 border-blue-500 text-blue-500"
              >
                <Link
                  href={`/program/list/${program.id}/classroom`}
                  className="w-full flex gap-2"
                >
                  Tampilan LMS
                </Link>
              </Button>
            </div>
            <div className="space-y-2 w-full">
              <p className="font-bold">Atur Template Sertifikat</p>
              <Button
                asChild
                variant="outline"
                className="hover:bg-blue-500 border-blue-500 text-blue-500"
              >
                <Link
                  href={`/program/list/${program.id}/template-sertifikat`}
                  className="w-full flex gap-2"
                >
                  Template Sertifikat
                </Link>
              </Button>
            </div>
          </div>
          <JadwalProgram program={program} />
          <div>
            <p className="font-bold">Deskripsi</p>
            <div
              dangerouslySetInnerHTML={{
                __html: program.deskripsi as string,
              }}
            />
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
    </div>
  );
}

export default DetailProgram;
