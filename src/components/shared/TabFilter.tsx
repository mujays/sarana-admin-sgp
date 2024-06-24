import { cn } from "@/lib/utils";

const TabFilter = ({
  children,
  isActive,
  onClick,
  leftRound = false,
  rightRound = false,
}: {
  children: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
  leftRound?: boolean;
  rightRound?: boolean;
}) => (
  <div
    className={cn("w-full cursor-pointer bg-secondary py-2 text-center", {
      "bg-indigo-400 text-background": isActive,
      "rounded-l-lg": leftRound,
      "rounded-r-lg": rightRound,
    })}
    onClick={onClick}
  >
    {children}
  </div>
);

export default TabFilter;
