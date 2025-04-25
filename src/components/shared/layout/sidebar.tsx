/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MenuType, getMenus } from "@/configs/menu";
import Link from "next/link";
import { cn, getLastPath } from "@/lib/utils";
import { FaHouse } from "react-icons/fa6";
import { LuLogOut } from "react-icons/lu";
import { FaChevronDown } from "react-icons/fa";
import { RxHamburgerMenu } from "react-icons/rx";
import { logout, logoutProgram } from "@/lib/auth";
import useMediaQuery from "@/hooks/useMediaQuery";

const renderTile = (path: string) => {
  if (path === "/") {
    return (
      <>
        <p className="text-info">Sekolah</p>
        <p className="text-accent">Guru Pemimpin</p>
      </>
    );
  }
  if (path.startsWith("/core")) {
    return <p className="text-info">Core Apps</p>;
  }
  if (path.startsWith("/program")) {
    return <p className="text-info">Program Apps</p>;
  }
  if (path.startsWith("/keuangan")) {
    return <p className="text-info">Keuangan Apps</p>;
  }
  if (path.startsWith("/crm")) {
    return <p className="text-info">CRM Apps</p>;
  }
  if (path.startsWith("/cms")) {
    return <p className="text-info">CMS Apps</p>;
  }
};

function Sidebar() {
  let isTabletMid = useMediaQuery("(max-width: 770px)");
  const [open, setOpen] = useState(isTabletMid ? true : true);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (isTabletMid) {
      setOpen(false);
    } else {
      setOpen(true);
    }
  }, [isTabletMid]);

  useEffect(() => {
    isTabletMid && setOpen(false);
  }, [pathname]);

  const Nav_animation = isTabletMid
    ? {
        open: {
          x: 0,
          width: "16rem",
          transition: {
            damping: 10,
          },
        },
        closed: {
          x: -540,
          width: 0,
          transition: {
            damping: 10,
          },
        },
      }
    : {
        open: {
          width: "16rem",
          transition: {
            damping: 10,
          },
        },
        closed: {
          width: "4rem",
          transition: {
            damping: 10,
          },
        },
      };

  if (
    getLastPath(pathname) === "classroom" ||
    getLastPath(pathname) === "add-template"
  )
    return null;

  return (
    <>
      <nav
        className={cn(
          "transition-all duration-500 opacity-0 bg-black/30 fixed inset-0 invisible z-10 top-0",
          {
            "visible opacity-100": open && isTabletMid,
          }
        )}
        onClick={() => setOpen(false)}
      />
      <motion.nav
        variants={Nav_animation}
        initial={{ x: isTabletMid ? -540 : 0 }}
        animate={open ? "open" : "closed"}
        className="text-gray bg-background shadow-xl z-[60] max-w-[18rem] w-[18rem] min-w-[18rem] md:sticky md:top-0 fixed h-screen flex flex-col"
      >
        <div
          className={cn(
            "absolute cursor-pointer opacity-100 visible -right-[300px] top-3 transition-all duration-1000",
            {
              "opacity-0 duration-0 invisible -right-0": open,
              invisible: !isTabletMid,
            }
          )}
          onClick={() => setOpen(!open)}
        >
          <RxHamburgerMenu className="w-7 h-7" />
        </div>
        <div className="text-2xl font-bold h-24 flex flex-col justify-center items-center">
          {renderTile(pathname)}
        </div>

        <div className="grow flex flex-col scrollbar-thumb-rounded-full scrollbar-thin scrollbar-track-rounded-full scrollbar-thumb-slate-700 scrollbar-track-slate-300 h-32 overflow-y-auto">
          <div className="grow flex flex-col gap-2">
            {getMenus(pathname).map((menu, i) => {
              return (
                <NavLink
                  key={menu.path}
                  menu={menu}
                  isActive={
                    i == 0
                      ? pathname === menu.path
                      : pathname.startsWith(menu.path)
                  }
                />
              );
            })}
          </div>
          <div className="py-10 sticky bg-background bottom-0 border-t">
            <div className="mx-4 rounded-md overflow-hidden mb-3 whitespace-nowrap">
              <NavLink
                isActive={false}
                isPortal
                menu={{
                  icon: <FaHouse size={24} />,
                  name: "Portal Home",
                  path: "/",
                }}
              />
            </div>
            <div
              onClick={() => {
                logout();
                logoutProgram();
                router.replace("/login");
              }}
              className="flex px-4 gap-2 py-4 items-center cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <LuLogOut />
              <p className="font-medium">Logout</p>
            </div>
          </div>
        </div>
      </motion.nav>
    </>
  );
}

const NavLink = ({
  menu,
  isActive,
  isPortal = false,
  isChild = false,
}: {
  menu: MenuType;
  isActive: boolean;
  isPortal?: boolean;
  isChild?: boolean;
}) => {
  const [subMenuOpen, setSubMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <Link
        href={menu.children ? "" : menu.path}
        className={cn(
          "relative text-text flex justify-between pl-8 pr-4 items-center gap-4 py-4 hover:bg-primary hover:text-primary-foreground transition-colors",
          {
            "bg-primary text-primary-foreground": isPortal,
          }
        )}
        key={menu.path}
        onClick={() => {
          if (menu.children) {
            setSubMenuOpen(!subMenuOpen);
          }
        }}
      >
        <div className="flex items-center gap-4">
          {menu.icon}
          <p className="font-bold">{menu.name}</p>
        </div>
        {menu.children && (
          <FaChevronDown
            className={cn("transition-all", {
              "-rotate-90": !subMenuOpen,
              "rotate-180": subMenuOpen,
            })}
          />
        )}
        {isActive && (
          <div className="absolute rounded-r-sm left-0 top-0 bottom-0 w-1 bg-primary" />
        )}
      </Link>
      {menu.children && (
        <motion.div
          animate={
            subMenuOpen
              ? {
                  height: `${(menu.children.length * 55).toString()}px`,
                }
              : {
                  height: 0,
                }
          }
          className={cn("transition-all overflow-hidden ml-6 border-l-2 h-0")}
        >
          {menu.children.map((child, i) => (
            <NavLink
              key={child.path}
              menu={child}
              isActive={
                i === 0
                  ? pathname === child.path
                  : pathname.startsWith(child.path)
              }
              isChild
            />
          ))}
        </motion.div>
      )}
    </>
  );
};

export default Sidebar;
