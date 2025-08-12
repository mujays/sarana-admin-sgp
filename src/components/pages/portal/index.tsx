"use client";
import { Avatar, AvatarImage } from "@/components/shared/avatar";
import CardLink from "@/components/shared/card-link";
import BodyContent from "@/components/shared/layout/body-content";
import useAuth from "@/hooks/useAuth";
import { loginCMS, loginCRM, loginKeuangan, loginProgram } from "@/lib/auth";
import errorResponse from "@/lib/error";
import AuthService from "@/services/auth/auth.service";
import { RoleType } from "@/services/role/types";
import {
  HandCoinsIcon,
  NewspaperIcon,
  NotebookPenIcon,
  UsersIcon,
  WorkflowIcon,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function Portal() {
  const router = useRouter();
  const { user } = useAuth();
  return (
    <BodyContent title={`Welcome, ${user?.name || ""}`}>
      <div className="flex justify-center pt-20">
        <div className="relative bg-background rounded-xl flex flex-col items-center gap-4 w-[20rem] pt-20 pb-2">
          <Avatar className="w-36 h-36 absolute -top-20">
            <AvatarImage src={user?.avatar || "/images/avatar.png"} />
          </Avatar>
          <div className="flex flex-col gap-1 items-center px-3 w-full">
            <span className="basis-1/2 text-end">Email</span>
            <span className="basis-1/2 font-bold">{user?.email}</span>
          </div>
          <div className="flex gap-3">
            {(user?.roles as RoleType[])?.map((role) => (
              <div
                key={role.id}
                className="bg-green-200 text-green-600 px-2 py-1 rounded-lg text-sm"
              >
                {role.nama}
              </div>
            ))}
          </div>
          <Link href="/core/profile" className="text-primary">
            View Profile
          </Link>
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-5 pt-10">
        <CardLink
          isConfirm
          onConfirm={async () => {
            router.push("/core");
          }}
          title="Anda akan masuk ke Core App"
          icon={<UsersIcon className="w-10 h-10" />}
          text="Core"
        />
        <CardLink
          isConfirm
          onConfirm={async () => {
            try {
              const response = await AuthService.loginProgram({
                email: user?.email,
              });
              if (response.success) {
                toast.success("Login Berhasil");
                await loginProgram(response.data.token);
                window.location.href = "/program";
              }
            } catch (error: any) {
              errorResponse(error);
            }
          }}
          title="Anda akan masuk ke Program App"
          icon={<NotebookPenIcon className="w-10 h-10" />}
          text="Pelatihan"
        />
        <CardLink
          isConfirm
          onConfirm={async () => {
            try {
              const response = await AuthService.loginFinance({
                email: user?.email,
              });
              if (response.success) {
                toast.success("Login Berhasil");
                await loginKeuangan(response.data.token);
                window.location.href = "/keuangan";
              }
            } catch (error: any) {
              errorResponse(error);
            }
          }}
          title="Anda akan masuk ke Keuangan App"
          icon={<HandCoinsIcon className="w-10 h-10" />}
          text="Keuangan"
        />
        <CardLink
          isConfirm
          onConfirm={async () => {
            try {
              const response = await AuthService.loginCRM({
                email: user?.email,
              });
              if (response.success) {
                toast.success("Login Berhasil");
                await loginCRM(response.data.token);
                window.location.href = "/crm";
              }
            } catch (error: any) {
              errorResponse(error);
            }
          }}
          title="Anda akan masuk ke CRM App"
          icon={<WorkflowIcon className="w-10 h-10" />}
          text="CRM"
        />
        <CardLink
          isConfirm
          onConfirm={async () => {
            try {
              const response = await AuthService.loginCMS({
                email: user?.email,
              });
              if (response.success) {
                toast.success("Login Berhasil");
                await loginCMS(response.data.token);
                window.location.href = "/cms";
              }
            } catch (error: any) {
              errorResponse(error);
            }
          }}
          title="Anda akan masuk ke CMS App"
          icon={<NewspaperIcon className="w-10 h-10" />}
          text="CMS"
        />
      </div>
    </BodyContent>
  );
}
