import { FaUserGear, FaUsersGear } from "react-icons/fa6";
import { FaUserCircle } from "react-icons/fa";
import { PATHNAME_APP } from "./route";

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
    ];
  }
  return [];
};
