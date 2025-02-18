import { FaTicket, FaUserGear, FaUsersGear } from "react-icons/fa6";
import { MdStickyNote2 } from "react-icons/md";
import {
  FaHome,
  FaRegNewspaper,
  FaUserCircle,
  FaUserFriends,
} from "react-icons/fa";
import { PATHNAME_APP } from "./route";
import {
  BanknoteIcon,
  HandCoinsIcon,
  MedalIcon,
  SettingsIcon,
} from "lucide-react";

export type MenuType = {
  path: string;
  name: string;
  icon?: JSX.Element;
  children?: MenuType[];
};

export const getMenus = (pathName: string): MenuType[] => {
  if (pathName.startsWith(PATHNAME_APP.CORE)) {
    return [
      {
        path: "/core",
        name: "Dashboard",
        icon: <FaHome size={24} />,
      },
      {
        path: "parent-core",
        name: "Core",
        icon: <FaUsersGear size={24} />,
        children: [
          {
            path: "/core/users",
            name: "User",
            icon: <FaUsersGear size={24} />,
          },
          {
            path: "/core/roles",
            name: "Role",
            icon: <FaUserGear size={24} />,
          },
          {
            path: "/core/profile",
            name: "Profile",
            icon: <FaUserCircle size={24} />,
          },
        ],
      },
      {
        path: "/core/teachers",
        name: "Fasilitator",
        icon: <FaUserCircle size={24} />,
      },
      {
        path: "/core/students",
        name: "Murid",
        icon: <FaUserFriends size={24} />,
      },
    ];
  }
  if (pathName.startsWith(PATHNAME_APP.PROGRAM)) {
    return [
      {
        path: "/program",
        name: "Dashboard",
        icon: <FaHome size={24} />,
      },
      {
        path: "/program/list",
        name: "Program",
        icon: <MdStickyNote2 size={24} />,
      },
      {
        path: "/program/sertifikat",
        name: "Sertifikat",
        icon: <MedalIcon size={24} />,
      },
    ];
  }
  if (pathName.startsWith(PATHNAME_APP.FINANCE)) {
    return [
      {
        path: "/keuangan",
        name: "Dashboard",
        icon: <FaHome size={24} />,
      },
      {
        path: "/keuangan/transaksi",
        name: "Transaksi",
        icon: <BanknoteIcon size={24} />,
      },
      {
        path: "/keuangan/penarikan",
        name: "Penarikan",
        icon: <HandCoinsIcon size={24} />,
      },
      {
        path: "/keuangan/pengaturan",
        name: "Pengaturan",
        icon: <SettingsIcon size={24} />,
      },
    ];
  }
  if (pathName.startsWith(PATHNAME_APP.CRM)) {
    return [
      {
        path: "/crm",
        name: "Dashboard",
        icon: <FaHome size={24} />,
      },
      {
        path: "/crm/kupon",
        name: "Kupon",
        icon: <FaTicket size={24} />,
      },
    ];
  }
  if (pathName.startsWith(PATHNAME_APP.CMS)) {
    return [
      {
        path: "/cms",
        name: "CMS Dashboarde",
        icon: <FaHome size={24} />,
      },
      {
        path: "/cms/artikel",
        name: "Artikel",
        icon: <FaRegNewspaper size={24} />,
      },
      // {
      //   path: "/cms/project",
      //   name: "Project",
      //   icon: <FaTasks size={24} />,
      // },
      // {
      //   path: "/cms/banner",
      //   name: "Banner",
      //   icon: <FaImages size={24} />,
      // },
      // {
      //   path: "/cms/social-media",
      //   name: "Social Media",
      //   icon: <FaHashtag size={24} />,
      // },
    ];
  }
  return [];
};
