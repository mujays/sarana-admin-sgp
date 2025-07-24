"use client";
import { Avatar, AvatarImage } from "@/components/shared/avatar";
import AvatarChange from "@/components/shared/avatar-change";
import { Button } from "@/components/shared/button";
import { Input } from "@/components/shared/input";
import { InputPassword } from "@/components/shared/input-password";
import BodyContent from "@/components/shared/layout/body-content";
import ModalAsync from "@/components/shared/modal-async";
import { Skeleton } from "@/components/shared/skeleton";
import { AVATAR_LISTS } from "@/configs/app.config";
import useAuth from "@/hooks/useAuth";
import errorResponse from "@/lib/error";
import { RoleType } from "@/services/role/types";
import UserService from "@/services/user/user.service";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { LuRefreshCw } from "react-icons/lu";
import { toast } from "sonner";

function Profile() {
  const { isError, isFetching, isLoading, refetch, user } = useAuth();

  const [valuePassword, setValuePassword] = useState("");
  const [isSubmitPassword, setSubmitPassword] = useState(false);

  const [avatarState, setAvatarState] = useState("");

  const queryClient = useQueryClient();

  return (
    <BodyContent title="Profile">
      <div className="bg-background p-5 rounded-lg border flex flex-col items-center gap-3">
        {isLoading ? (
          <>
            <Skeleton className="h-20 w-20 rounded-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </>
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
        ) : !user ? (
          <div className="flex justify-center">
            <div className="text-center space-y-2">
              <p>User Tidak Ditemukan</p>
            </div>
          </div>
        ) : (
          <>
            <AvatarChange
              onChange={(val) => {
                setAvatarState(val);
              }}
              onClose={() => {
                setAvatarState(user.avatar || "");
              }}
              save={async () => {
                try {
                  await UserService.updateOne({
                    email: user.email,
                    avatar: avatarState,
                  });
                  queryClient.invalidateQueries({ queryKey: ["me"] });
                  toast.success("Avatar berhasil diubah");
                } catch (error: any) {
                  errorResponse(error);
                }
              }}
              options={AVATAR_LISTS}
              value={avatarState}
            >
              <div className="flex flex-col items-center gap-3">
                <Avatar className="w-20 h-20 relative">
                  <AvatarImage
                    src={user.avatar || "/images/avatar.png"}
                    alt="avatar"
                  />
                  <label className="absolute z-10 inset-0 cursor-pointer"></label>
                </Avatar>
                <label className="text-sm text-primary font-medium cursor-pointer">
                  Ganti Photo
                </label>
              </div>
            </AvatarChange>
            <div className="flex gap-3 flex-wrap lg:flex-nowrap w-full">
              <div className="w-full">
                <label>Nama</label>
                <Input value={user.name} disabled placeholder="Nama" />
              </div>
              <div className="w-full">
                <label>Email</label>
                <Input value={user.email} disabled placeholder="Email" />
              </div>
            </div>
            <div className="w-full">
              <ModalAsync
                trigger={<Button variant="default">Ganti Password</Button>}
                title="Ganti Password"
                onConfirm={async () => {
                  try {
                    setSubmitPassword(true);
                    if (!valuePassword) {
                      throw new Error("form belum diisi");
                    }
                    await UserService.updateOne({
                      email: user.email,
                      password: valuePassword,
                    });
                    queryClient.invalidateQueries({ queryKey: ["me"] });
                    toast.success("Password berhasil diubah");
                  } catch (error: any) {
                    errorResponse(error);
                  } finally {
                    setValuePassword("");
                    setSubmitPassword(false);
                  }
                }}
              >
                <InputPassword
                  value={valuePassword}
                  onChange={(e) => setValuePassword(e.target.value)}
                  placeholder="Password"
                />
                {!valuePassword && isSubmitPassword && (
                  <span className="text-sm text-destructive">
                    password masih kosong
                  </span>
                )}
              </ModalAsync>
            </div>
            <p className="font-bold text-lg pt-4">Role</p>
            <div className="flex gap-3">
              {(user.roles as RoleType[])?.map((role) => (
                <div
                  key={role.id}
                  className="bg-green-200 text-green-600 px-2 py-1 rounded-lg text-sm"
                >
                  {role.nama}
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </BodyContent>
  );
}

export default Profile;
