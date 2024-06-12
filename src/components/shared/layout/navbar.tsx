"use client";
import { Avatar, AvatarImage } from "../avatar";
import { FaChevronDown } from "react-icons/fa6";
import { Popover, PopoverContent, PopoverTrigger } from "../popover";
import Link from "next/link";
import { FaUser } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { LuLogOut } from "react-icons/lu";

function Navbar() {
  const router = useRouter();
  return (
    <div className="h-14 bg-background z-50 sticky top-0 w-full flex justify-end items-center px-5">
      <div className="flex items-center mx-5 gap-3">
        <Avatar>
          <AvatarImage src={"/images/avatar.png"} />
        </Avatar>
        <div className="flex flex-col">
          <span className="font-medium">Dummy Name</span>
          <span className="text-sm">Dummy Role</span>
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
            <Link href="/core/profile" className="w-full text-sm border-b flex items-center gap-2 py-2">
              <FaUser />
              <span>Profile</span>
            </Link>
            <div
              onClick={() => {
                router.replace("/login");
              }}
              className="w-full text-sm cursor-pointer flex items-center gap-2 pt-2"
            >
              <LuLogOut />
              <span>Logout</span>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}

export default Navbar;
