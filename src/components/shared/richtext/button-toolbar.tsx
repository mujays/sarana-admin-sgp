import { cn } from "@/lib/utils";
import * as React from "react";

type ButtonToolbarType = {
  onClick: () => void;
  isActive: boolean;
  icon: React.ReactNode;
};

function ButtonToolbar({ isActive, onClick, icon }: ButtonToolbarType) {
  return (
    <div
      className={cn("w-5 h-5 flex cursor-pointer hover:bg-blue-300 transition-colors justify-center items-center rounded-md", {
        "text-primary-foreground bg-primary": isActive,
      })}
      onClick={onClick}
    >
      {icon}
    </div>
  );
}

export default ButtonToolbar;
