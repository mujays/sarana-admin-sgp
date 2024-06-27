"use client";
import { Avatar, AvatarImage } from "@/components/shared/avatar";
import { Button } from "@/components/shared/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/shared/command";
import BodyContent from "@/components/shared/layout/body-content";
import ModalConfirmAsync from "@/components/shared/modal-confirm-async";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/shared/popover";
import { Skeleton } from "@/components/shared/skeleton";
import errorResponse from "@/lib/error";
import { cn } from "@/lib/utils";
import ProgramService from "@/services/program/program.service";
import UserService from "@/services/user/user.service";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { CheckIcon, ChevronDownIcon, Loader2Icon, PlusIcon, TrashIcon } from "lucide-react";
import { useParams } from "next/navigation";
import * as React from "react";
import { LuRefreshCw } from "react-icons/lu";
import { toast } from "sonner";

const frameworks = [
  {
    value: "next.js",
    label: "Next.js",
  },
  {
    value: "sveltekit",
    label: "SvelteKit",
  },
  {
    value: "nuxt.js",
    label: "Nuxt.js",
  },
  {
    value: "remix",
    label: "Remix",
  },
  {
    value: "astro",
    label: "Astro",
  },
];

function TeacherProgramPage() {
  const { programId } = useParams();

  const [open, setOpen] = React.useState(false);
  const [isLoadingAssignment, setIsLoadingAssignment] = React.useState(false);
  const [value, setValue] = React.useState("");

  const queryClient = useQueryClient();

  console.log(value);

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
        with: "goal,guru",
        count: "guru",
      });
    },
  });

  const { data: teachers } = useQuery({
    queryKey: ["teachers", "select"],
    queryFn: async () => {
      return await UserService.getAllTeacher({
        select2: true,
      });
    },
  });

  console.log(teachers);

  const assignTeacher = async () => {
    try {
      if (program?.data) {
        setIsLoadingAssignment(true);
        const idTeachers = program.data.guru!.map((g) => g.id);
        const res = await ProgramService.updateAny(program.data.id, {
          guru: [+value, ...idTeachers],
        });
        if (res.success) {
          toast.success("Guru berhasil dimasukkan!");
          setValue("");
        }
        queryClient.invalidateQueries({ queryKey: ["program", +programId] });
      }
    } catch (error: any) {
      errorResponse(error);
    } finally {
      setIsLoadingAssignment(false);
    }
  };

  return (
    <BodyContent title={`Guru Program ${program?.data.title || ""}`}>
      <div className="flex flex-col lg:flex-row gap-3">
        <div className="basis-8/12 order-2 lg:order-1">
          {isLoading ? (
            <div className="space-y-3">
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
          ) : program.data.guru?.length === 0 ? (
            <div className="bg-background rounded-lg p-4 flex justify-center">
              <div className="text-center space-y-2">
                <p>Guru belum ada, harap masukkan terlebih dahulu!</p>
              </div>
            </div>
          ) : (
            <div className="bg-background rounded-lg p-4 space-y-2">
              <p className="font-bold">Total Guru : {program.data.guru_count}</p>
              <div className="space-y-2">
                {program.data.guru?.map((teach) => (
                  <div key={teach.id} className="border rounded-lg px-2 py-2 flex justify-between items-center hover:bg-gray-100 cursor-pointer transition-colors">
                    <div className="flex gap-2">
                      <Avatar>
                        <AvatarImage src={teach.avatar || "/images/avatar.png"} />
                      </Avatar>
                      <div className="text-sm">
                        <p className="font-bold">{teach.name}</p>
                        <p className="text-gray-400">{teach.email}</p>
                      </div>
                    </div>
                    <ModalConfirmAsync
                      title="Hapus Guru"
                      description="Guru akan di hapus dari program ini, apakah yakin?"
                      onConfirm={async () => {
                        try {
                          if (program?.data) {
                            const idTeachers = program.data.guru!.map((g) => g.id).filter((gId) => gId !== teach.id);
                            const res = await ProgramService.updateAny(program.data.id, {
                              guru: idTeachers,
                            });
                            if (res.success) {
                              toast.success("Guru berhasil dihapus!");
                              setValue("");
                            }
                            queryClient.invalidateQueries({ queryKey: ["program", +programId] });
                          }
                        } catch (error: any) {
                          errorResponse(error);
                        }
                      }}
                    >
                      <Button size="sm" variant="destructive" className="hover:bg-red-500">
                        <TrashIcon />
                      </Button>
                    </ModalConfirmAsync>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="basis-4/12 bg-background rounded-lg p-4 order-1 lg:order-2 flex gap-3 lg:self-start">
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <Button variant="form" role="combobox" aria-expanded={open} className="w-full justify-between">
                {value ? teachers?.data?.find((teach) => teach.id.toString() === value)?.name : "Select Guru..."}
                <ChevronDownIcon className="ml-2 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[320px] p-0">
              <Command>
                <CommandInput placeholder="Search Guru..." className="h-9" />
                <CommandList>
                  <CommandEmpty>Tidak ditemukan</CommandEmpty>
                  <CommandGroup>
                    {teachers?.data
                      ?.filter((t) => {
                        const gId = program?.data.guru?.map((g) => g.id);
                        return !gId?.includes(t.id);
                      })
                      .map((teach) => (
                        <CommandItem
                          key={teach.id}
                          value={teach.id.toString()}
                          onSelect={(currentValue) => {
                            setValue(currentValue === value ? "" : currentValue);
                            setOpen(false);
                          }}
                        >
                          {teach.name}
                          <CheckIcon className={cn("ml-auto h-4 w-4", value === teach.id.toString() ? "opacity-100" : "opacity-0")} />
                        </CommandItem>
                      ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
          <Button onClick={assignTeacher} disabled={isLoadingAssignment}>
            {isLoadingAssignment ? <Loader2Icon className="animate-spin" /> : <PlusIcon />}
          </Button>
        </div>
      </div>
    </BodyContent>
  );
}

export default TeacherProgramPage;
