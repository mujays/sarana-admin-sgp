"use client";

import useAuth from "@/hooks/useAuth";
import { Avatar, AvatarImage } from "../avatar";
import { FaChevronDown } from "react-icons/fa6";
import { Popover, PopoverContent, PopoverTrigger } from "../popover";
import Link from "next/link";
import { FaUser } from "react-icons/fa";
import {
  logout,
  logoutCMS,
  logoutCRM,
  logoutKeuangan,
  logoutProgram,
} from "@/lib/auth";
import { usePathname, useRouter } from "next/navigation";
import { LuLogOut } from "react-icons/lu";
import { RoleType } from "@/services/role/types";

function Navbar() {
  const { user } = useAuth();
  const router = useRouter();
  const pn = usePathname();
  return (
    <div className="h-14 bg-background z-50 sticky top-0 w-full flex justify-between items-center px-5 border-b">
      <div className="flex items-center gap-3">
        <div className="capitalize bg-green-50 py-1 rounded-md px-2 text-green-500">
          {pn.split("/")[1]}
        </div>
      </div>
      <div className="flex items-center">
        <div className="flex items-center mx-5 gap-3">
          <Avatar>
            <AvatarImage src={user?.avatar || "/images/avatar.png"} />
          </Avatar>
          <div className="flex flex-col">
            <span className="font-medium">{user?.name}</span>
            <span className="text-sm">
              {user?.roles && (user?.roles[0] as RoleType)?.nama}
            </span>
          </div>
        </div>
        <Popover>
          <PopoverTrigger asChild>
            <div className="border rounded-full w-5 h-5 flex justify-center items-center cursor-pointer">
              <FaChevronDown className="w-2" />
            </div>
          </PopoverTrigger>
          <PopoverContent className="w-44">
            <div className="space-y-2 w-full">
              <Link
                href="/core/profile"
                className="w-full hover:text-primary text-sm border-b flex items-center gap-2 pt-2 pb-4"
              >
                <FaUser />
                <span>Profile</span>
              </Link>
              <div
                onClick={() => {
                  logout();
                  logoutCMS();
                  logoutCRM();
                  logoutKeuangan();
                  logoutProgram();
                  router.replace("/login");
                }}
                className="w-full hover:text-primary text-sm cursor-pointer flex items-center gap-2 pt-2"
              >
                <LuLogOut />
                <span>Logout</span>
              </div>
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
}

export default Navbar;
